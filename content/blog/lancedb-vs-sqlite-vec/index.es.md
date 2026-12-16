---
title: "Pasé la búsqueda en mis mensajes a LanceDB, y no fue más rápida"
description: "Con datos sintéticos la base de datos vectorial LanceDB buscaba 4-5 veces más rápido que el recorrido completo de sqlite-vec. Con mis 1.1 millones de vectores ocupó 7.2 GB, y la búsqueda se hizo más lenta. Cuento qué había en esos 7 GB, qué hacíamos mal con LanceDB y por qué SQLite sigue siendo la opción por defecto."
seoTitle: "LanceDB contra sqlite-vec con 1.1 M de vectores de mensajes"
seoDescription: "Con datos sintéticos LanceDB buscaba 4-5 veces más rápido que sqlite-vec. Con 1.1 M de vectores de mis mensajes ocupó 7.2 GB, y la búsqueda no mejoró."
date: 2026-12-15
tags: [search, benchmarks]
cover: ./cover.jpg
coverAlt: "LanceDB 7.2 GB para 1.1 M de vectores. Una tarjeta oscura con una tabla, Qué había en los 7.2 GB, y un gato de tinta con delantal azul tumbado a lo largo del borde superior de la tarjeta"
author: viacheslav-ptsarev
draft: false
---

Pasé la búsqueda por significado de WireCat de SQLite a LanceDB. Es una base de datos vectorial que corre dentro del propio proceso, sin servidor, y es la que se suele elegir cuando hay un millón de vectores y todo tiene que quedarse en local. Con datos sintéticos buscaba 4-5 veces más rápido. En mi base real `wcat search all` con la caché fría se hizo más lento, y la carpeta de LanceDB ocupó 7.2 GB. En este post:

- qué había de verdad en esos 7 GB
- por qué una prueba rápida con una sola consulta no decía nada de la búsqueda entera
- qué estaba mal en nuestro código y qué arreglé
- por qué después de todos los arreglos SQLite sigue siendo la opción por defecto

## De dónde sale un millón de vectores y por qué un recorrido completo

WireCat guarda mis mensajes, correo, notas, etc. en una sola base SQLite local, en mi caso de 9.4 GB. Los textos se cortan en trozos, y cada trozo tiene un vector de 768 números de embeddinggemma, unos 1.1 millones de vectores en total. `wcat search all` busca en todas las fuentes a la vez, por palabras y por significado, y es el comando principal con el que el agente busca en mis datos.

Para la búsqueda por significado usamos sqlite-vec. La versión 0.1.9, la que instalamos, no tiene ningún índice para búsqueda aproximada, solo recorrido completo. DiskANN e IVF ya están en la rama main (IVF además detrás de un flag experimental de compilación), pero no llegaron a nuestra versión, y si a 0.1.9 le pides una tabla `indexed by diskann(...)`, responde "could not parse vector column". Así que recorremos una copia comprimida int8 de todos los vectores (alrededor de 1 GB), tomamos los 200 mejores candidatos y los recalculamos con los vectores float completos.

Con un millón de vectores esto funciona, pero cada búsqueda lee la copia int8 entera. LanceDB como opción (`vector_backend: lancedb`) lo añadí antes de toda esta historia, después de una medición con 454 842 vectores de mi Telegram, donde el índice IVF_PQ de LanceDB buscaba en unos 0.1 s con la caché fría y el recorrido int8 en 1.1-1.4 s. Con la base entera no medí entonces, porque en el disco quedaban 1.8 GB, y construir la copia necesita más o menos el doble del espacio que ocupan los propios vectores.

## Al principio lo lento no eran los vectores

Antes de llegar a LanceDB, estuve averiguando por qué un `search all` en frío (cuando el archivo de la base no está en la caché del sistema operativo) tardaba 15-17 s. Resultó que la base simplemente se había fragmentado. 2.57 GB de 10.9 eran páginas vacías, y la tabla de vectores int8 estaba en el disco en 2 533 trozos, porque se había llenado poco a poco entre otras escrituras. Compacté la base con `VACUUM INTO`, se quedó en 8.9 GB (desde entonces ha vuelto a crecer), y un `search all` en frío bajó a 6-7 s.

Un día después volvía a tardar 21-23 s, en algunas ejecuciones hasta 31. Un poco lo añadió la propia consulta (aquella medición tenía filtro por fecha y esta no), un poco la tabla int8, que se había vuelto a fragmentar al añadir más filas. Pero sobre todo era nuestro código - a `search all` le habíamos añadido un apartado propio con mis propios mensajes, y una de sus consultas, para encontrar mis mensajes, leía cada fila de la tabla de mensajes y miraba el campo `outgoing`. Son 865 MB con la caché fría. La base ya tenía un índice que responde a eso al instante, SQLite simplemente eligió otro. Después del arreglo la misma consulta lee 40 MB, y cuando mis mensajes pasaron a ordenarse también con el índice int8, un `search all` en frío bajó de 23-31 s a 13-15 s y de 2.8 a 1.7 GB leídos.

De paso revisé las 258 consultas distintas de una búsqueda en frío, por si había más sitios donde recorremos una tabla aunque podríamos usar un índice. Todo lo demás iba por índices o leía tablas pequeñas. Solo quedaba el recorrido de los vectores, y para eso sqlite-vec no tiene índice.

## Por qué una consulta rápida no hizo rápida la búsqueda entera

Entonces probé LanceDB con datos sintéticos del tamaño que tenía mi base en ese momento, 988 000 vectores de 768 números. Una búsqueda en un proceso nuevo con la caché fría tardó 0.72-0.75 s y leyó 177-181 MB, y el recorrido int8 2.7-3.5 s y unos 970 MB. En la misma página ya ponía que se había medido una sola búsqueda en mensajes, mientras que `search all` hace unas 90, y que la copia ocuparía unos 6 GB. Pero era 4-5 veces más rápido y leía 5 veces menos, así que lo activé en mi base:

```sh
wcat config set vector_backend lancedb
```

El primer intento murió a los 30 s, con 68 000 vectores de 1.13 millones, porque el comando de configuración tenía un timeout corto, y no da tiempo a copiar un millón de vectores. Al segundo intento, con `--timeout 30m`, la copia se construyó. Un `search all` en frío después de eso:

| Backend | `search all` en frío | Leído del disco |
| --- | ---: | ---: |
| SQLite, recorrido int8 | 13-15 s | 1.7-1.8 GB |
| LanceDB | 16-17 s | 2.4-2.5 GB |

Fue peor. Y la carpeta con la copia pesaba 7.2 GB.

`search all` pasa por mensajes, correo, notas, etc., por separado para cada cuenta, y al final manda a LanceDB 83 consultas, una detrás de otra. 45 de ellas iban a pares "tipo de datos y cuenta" donde no hay ni una fila. La memoria, por ejemplo, preguntaba a cada cuenta por separado, 38 consultas. Una consulta suelta parecida sobre el grupo de mensajes más grande en mi carpeta real tardó 0.68 s y 196 MB, o sea que la medición en sí era correcta, solo que es 1 consulta de 83.

## Qué había en los 7 GB

Aquí ya me pregunté para qué queremos LanceDB, si lo estamos usando bien y qué son esos 7 GB, ¿de verdad son vectores?

Sí, la mitad son vectores. 1 127 158 filas de 768 números float32 a 4 bytes cada uno son justo 3.46 GB, y eso es lo que ocupa la columna de vectores. Los vectores float no se comprimen, todo lo demás LanceDB lo comprime bien. La otra mitad es fallo nuestro, una copia de los datos de antes de la compactación que ya no lee nadie.

| Qué | Tamaño |
| --- | ---: |
| Vectores en los que de verdad se busca | 3.46 GB |
| Otras columnas (id, hash, chat, fecha, etc.) | unos 48 MB |
| Índice IVF_PQ (48 bytes por vector) | 63 MB |
| Índices B-tree de los filtros | 28 MB |
| Copia de los datos de antes de la compactación | 3.53 GB |
| Índices de esa copia vieja | 116 MB |
| Total | 7.24 GB |

LanceDB guarda versiones de la tabla, y después de la compactación (compaction) los archivos viejos se quedan hasta que los borra cleanup. Nuestro código lanzaba la compactación y cleanup en una sola llamada, y cleanup borraba las versiones de más de 10 minutos. Las versiones que la compactación acababa de sustituir tenían unos segundos, así que cleanup no las tocaba. La siguiente oportunidad llegaba una hora después, y solo si la sincronización había escrito algo, o tras 10 000 filas nuevas. O sea que justo después de cada construcción la carpeta era el doble de lo necesario, y así se quedaba al menos una hora.

Además, si miras el disco entero, con LanceDB los mismos vectores están guardados tres veces: float32 en SQLite (3.18 GB, la fuente de verdad), la copia int8 en el mismo sitio (0.98 GB, se queda como plan B) y float32 otra vez en LanceDB.

**¿Lo usábamos bien?** Hice una [auditoría de la carpeta](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/lancedb-settings/README.md#before-the-fix-what-the-72-gb-held-read-only-audit-lancedb-0421) solo de lectura, con la misma versión de LanceDB que instala WireCat.

Con nprobes en todas las particiones todo estaba bien. Un índice IVF divide los vectores en particiones y normalmente mira solo las más cercanas. Nosotros mirábamos todas, y eso parecía un recorrido completo, pero no lo es, porque así solo se leen los códigos PQ comprimidos (63 MB para toda la carpeta, una vez por proceso), no los vectores en sí. Y no podemos usar menos por el filtro de cuenta, porque en las particiones más cercanas muchas veces no hay ni una fila de la cuenta que hace falta. En un grupo de documentos de unas 2 000 filas, 32 particiones encontraban 0.88 del top 10 correcto, 16 particiones 0.62, 8 particiones 0.42. En consultas más difíciles, la elección automática del número de particiones encontraba la mitad de la respuesta en los grupos pequeños.

Pero refineFactor 100 fue un error. PQ guarda un vector en 48 bytes, eso es poco preciso, así que LanceDB toma `limit × refineFactor` candidatos y para cada uno lee el vector completo para ordenarlos con exactitud. Nosotros ya le pedíamos a LanceDB 4 veces más resultados de los necesarios, así que una consulta en mensajes leía 400 × 100 = 40 000 vectores completos (123 MB de lectura aleatoria), y en el correo 80 000. Aquí refine solo decide qué filas devolver, y el orden nuestro código lo vuelve a calcular después con los vectores de SQLite, así que 100 era mucho más de lo necesario.

Si los filtros descartaban demasiados candidatos, el código multiplicaba la búsqueda por 4, y así hasta 4096. Con refine 100, una consulta así sobre el grupo más grande (unos 530 000 mensajes) leía 409 600 vectores completos, 1.6 GB en 6.3 s. Simplemente leer ese grupo entero y recorrerlo de forma exacta son los mismos 1.67 GB en 1.1 s. O sea que en este punto el índice era 5 veces más lento que el recorrido, porque leía lo mismo, solo que desordenado. Con qué frecuencia una búsqueda real llega a 4096 no lo medí, es el peor caso.

Quitar refine del todo tampoco se puede, porque entonces se pierde entre un cuarto y la mitad del top correcto. Con mis vectores, refine 20 dejaba entre los candidatos 0.998 del top 100 exacto en el grupo más grande y leía el 45 % de lo que lee refine 100. En los grupos más pequeños (ahí es el top 50 entre 200 candidatos) la media era 0.993, pero en el peor solo 0.64.

## Qué arreglé y qué salió en mi base

Arreglé 3 cosas: refine 20 en vez de 100 en cada paso de ampliación, saltar los pares "tipo y cuenta" sin filas (se comprueba en la tabla del índice int8, en los dos backends), y un cleanup que deja una sola versión después de la compactación. Lo último tiene un efecto secundario - una búsqueda en otro proceso que justo estaba leyendo la versión borrada recibe un error y pasa a int8. nprobes se quedó en todas las particiones.

En una repetición sintética de `search all` (253 000 vectores, consultas con la misma forma que en mi base, pero el grupo más grande es de 110 000, no de 530 000):

| | Antes | Después |
| --- | ---: | ---: |
| Consultas a LanceDB | 83 | 37 |
| Leído por LanceDB | 788 MB | 512 MB |
| Tiempo de LanceDB, caché fría | 5.7 s | 4.5 s |
| int8 SQLite en la misma repetición | 351 MB, 3.7 s | 351 MB, 3.7 s |
| Carpeta después del mantenimiento | 3.2 GB, 42 versiones | 0.8 GB, 1 versión |

int8 siguió siendo más rápido también aquí. Pero el arreglo también empeoró algo - en el grupo sintético más grande refine 20 encontraba 0.891 del top 100 exacto en vez de 0.997. Sin filtros el top 10 lo encontraba siempre, y con filtros 0.990. Con mis vectores reales la auditoría de antes del arreglo midió 0.998 con refine 20, pero después del arreglo no lo volví a comprobar con mis datos.

Luego el arreglo salió en una versión, y [lancé 3 consultas en mi base](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/lancedb-settings/README.md#after-the-release-cold-search-all-on-the-owners-store), cada una 2 veces con la caché fría (las páginas se descartaban con `posix_fadvise`) y con la caché caliente. Medí en un portátil con Linux (24 hilos, NVMe), con una carga de 1.4-2.5.

| Consulta | LanceDB, en frío | Leído | SQLite int8, en frío | Leído | En caliente, LanceDB / SQLite |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | 14.4 / 12.4 s | 1 972 / 1 874 MB | 12.0 / 13.4 s | 1 618 / 1 721 MB | 4.0 / 3.6 s |
| 2 | 19.6 / 20.0 s | 2 138 / 2 127 MB | 18.8 / 31.9 s | 1 856 / 1 856 MB | 5.6 / 6.0 s |
| 3 | 17.8 / 17.8 s | 2 146 / 2 147 MB | 17.4 / 17.4 s | 1 918 / 1 920 MB | 4.8 / 5.0 s |

Los 31.9 s de SQLite en la segunda consulta son un pico de carga en la máquina, otra ejecución de la misma consulta tardó 18.8 s. En tiempo salió casi un empate. Con la caché fría LanceDB es, de media en dos ejecuciones, 0.4-1 s más lento (en la primera consulta una ejecución es más rápida y la otra más lenta), pero con 2 ejecuciones eso está al nivel del ruido, y con la caché caliente unas veces es más rápido y otras más lento. LanceDB lee 150-350 MB más en cada consulta. Y encima está la copia en el disco, una carpeta limpia ocupa unos 3.6 GB según la auditoría, y mi carpeta después del arreglo todavía no la he vuelto a pesar.

Así que por defecto se queda SQLite con int8, y LanceDB será una opción. Además su librería pesa 240 MB, y no hay versión para Mac con Intel. Creo que la culpa aquí no es del propio LanceDB. El arreglo quitó unos 2/3 de las lecturas de más, así que la mayor parte estaba en nuestra configuración. Lo demás parece venir de cómo funciona, refine lee vectores completos desordenados, y el recorrido int8 los lee de forma secuencial (en los datos sintéticos es así, en mi base no lo he trazado). Con datos sintéticos una consulta de LanceDB era 4-5 veces más rápida. Pero en nuestro caso `search all` son varias decenas de consultas pequeñas con filtro de cuenta en un proceso nuevo, y una copia float de todos los vectores ya está en SQLite, así que para nosotros LanceDB es en el fondo una segunda copia de lo mismo.

Los números también muestran que un `search all` en frío tarda 12-20 s, y la parte de vectores lee bastante menos de 1 GB. O sea que la mayor parte del tiempo en frío ahora parece que no se va en los vectores. Esto lo calculé por bytes, el tiempo por partes no lo medí, así que todavía no sé adónde se va exactamente.

## Qué no medí

- Adónde se va el resto del tiempo en frío de `search all`, si no es en los vectores.
- LanceDB con menos particiones o con otros índices (IVF_SQ, HNSW), y vectores float16.
- El tamaño de la carpeta de LanceDB en mi base después del arreglo de cleanup. Los 3.6 GB los calculé por la auditoría, la carpeta en sí no la volví a pesar.
- La exhaustividad de la búsqueda con mis datos después del arreglo. 0.998 es una medición con mis vectores de antes, 0.891 con datos sintéticos de después.
- macOS y Windows. Todas las mediciones son en un solo portátil con Linux, y los tiempos en él varían con la carga, los bytes son más estables.

Todas las mediciones y scripts están en cli-testing (en inglés): [la configuración de LanceDB antes y después del arreglo](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/lancedb-settings/README.md), [por qué search all volvió a ser lento y LanceDB con 988 000 vectores](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/search-all-own-lane/README.md), [qué lee un search all en frío y la compactación de la base](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/search-all-cold-reads/README.md). Cómo funciona la búsqueda en WireCat está [en la documentación](/es/docs/search-architecture).

Si has probado LanceDB u otra base de datos vectorial con un millón de vectores tuyos y has encontrado una configuración con la que gana al recorrido completo, escríbeme y la pruebo en mi base.
