---
title: "El índice que SQLite no quería usar: por qué una búsqueda de 3 letras leía 45 MB del disco"
description: "Con la caché fría, una búsqueda de 3 letras en WireCat tardaba casi un segundo, y la de personas hasta 11 segundos. El tiempo en mi portátil mentía, así que medí los bytes leídos del disco, encontré con un bisect un solo commit y aprendí que SQLite nunca elige por sí mismo un índice que empieza por el rowid."
seoTitle: "SQLite no usaba el índice: 45 MB de disco para 3 letras"
seoDescription: Una búsqueda de 3 letras en WireCat tardaba casi un segundo con la caché fría. Medí los bytes leídos y encontré con bisect por qué SQLite ignoraba el índice.
date: 2026-12-10
tags: [search, benchmarks, cli]
cover: ./cover.jpg
coverAlt: "Index 44.8 MB, leídos por búsqueda de 3 letras, en frío. Una tarjeta oscura con una tabla, MB del disco, caché fría, y un gato de tinta con delantal azul que sentado sobre la tarjeta saca una llave de latón de un fichero"
author: viacheslav-ptsarev
draft: false
---

Pasé una semana haciendo que la búsqueda de WireCat se comportara igual en todas las fuentes, y al final resultó que con la caché fría (cuando el archivo de la base todavía no está en memoria) se había vuelto bastante más lenta. 3 letras tardaban casi un segundo, y la búsqueda de personas llegaba a 11 segundos. En este post:

- por qué el tiempo en mi portátil era una métrica inútil y qué medí en su lugar
- cómo un bisect señaló un solo commit y por qué ese commit triplicó las lecturas del disco
- el índice que SQLite nunca elige por sí mismo, y qué hacer con eso
- y por qué conviene ejecutar `wcat store migrate` una vez después de actualizar

## Para qué buscar desde 3 letras

WireCat Desktop tiene una ventana de búsqueda rápida. Desde la versión 0.11 se abre con Ctrl+Alt+Shift+Space desde cualquier programa (en macOS Cmd+Option+Shift+Space), o con Ctrl+K dentro de la app (en macOS Cmd+K), y busca mientras escribes. En una ventana así escribes 3 letras y ves resultados al momento, así que 3 letras tienen que encontrar el comienzo de una palabra. Antes el comienzo de palabra empezaba en 4 letras, así que `ana` buscaba la palabra entera "ana" y no encontraba nada. Ahora `ana` encuentra Anastasia.

Después de eso volví a pasar el benchmark de búsqueda. Con la caché caliente iba bien, el modo rápido daba 69 ms de mediana para 3 letras. Con la caché fría salió esto:

- modo rápido, 3 letras, 969 ms de mediana
- la búsqueda normal de 3 letras pasó de 198 ms a 1.1 s, y 32 de 50 consultas chocaron con el límite de 2 segundos
- la búsqueda de personas para `ana` y `mar` tardaba hasta 11 segundos, aunque con la caché caliente tardaba de 2 a 50 ms

Todo esto sobre una base sintética de 175 MB: 100 400 mensajes en 100 chats, 20 300 correos, notas, etc. No hay ninguna cuenta real.

## Los milisegundos mienten, los bytes no

Medir el tiempo en mi portátil resultó no servir. Leía 500 páginas aleatorias de 4 KB de un archivo que acababa de sacar de la caché, y una de esas lecturas tardaba unas veces 0.13 ms y otras 1.5 a 2.3 ms. Dentro de la misma hora. Por qué, no lo llegué a saber. La cola del disco estaba vacía, los demás procesos casi no leían nada. La CPU estaba caliente, 88 °C, y el modo era `powersave`, quizá sea eso, quizá no. Además, en la misma máquina corrían a la vez tareas de otros agentes.

Así que dejé de fiarme de los milisegundos y medí cuántos bytes leía el proceso del disco (`read_bytes` de `/proc/self/io`). Ese número no depende del humor del disco. Antes de cada búsqueda el archivo de la base se sacaba de la caché del sistema con `dd` e `iflag=nocache`, no hace falta root, y luego `fincore` mostraba 0 bytes en caché.

La diferencia entre un momento bueno y uno malo fue esta. La búsqueda de personas leyó 36.7 MB en 0.8 s en un momento tranquilo, y los mismos 36.7 MB en 7.1 s en uno lento. Parece que esos 11 segundos eran esos mismos 37 MB en un disco lento. Es mi interpretación, porque en la pasada que vio los 11 s no se registró la velocidad del disco.

## Bisect: la culpa es de un commit

Luego recorrí los 9 commits de merge, desde cómo estaba todo antes de este trabajo hasta el modo rápido. Cada commit construía su propia base con su propio código (el código viejo no abre una base de formato nuevo), pero el generador y la semilla eran los mismos, así que todas las bases tienen las mismas filas. Cada commit llevaba unos 5 minutos y unos 550 MB de disco.

| commit | qué cambió | caché fría, mediana | leído del disco, mediana |
| --- | --- | --- | --- |
| `3e19f1118` | punto de partida, cli-core 3.4.1 | 107 ms | 11.7 MB |
| `2e120376c` | erratas y formas de palabras | 95 ms | 11.7 MB |
| `89dff493e` | comienzo de palabra desde 3 letras | 416 ms | 37.5 MB |
| `2cf0e199b` | trozos dentro de títulos | 469 ms | 36.3 MB |
| `977a0e1d7` | modo rápido, búsqueda solo lectura, secciones nuevas | 1 005 ms | 38.0 MB |

Es la búsqueda entera, 50 consultas de 3 letras. Los otros 4 commits intermedios se quedaron a menos de 0.3 MB del anterior. La última fila se midió cuando el disco ya se había vuelto lento, así que su segundo es sobre todo el disco (repetido seguido, ese commit añadió unos 150 ms a la mediana). Los bytes lo muestran enseguida, 11.7 → 37.5 MB en un solo commit, y es justo el comienzo de palabra desde 3 letras.

`ana` antes no encontraba nada en los mensajes, y ahora encontraba 3 154 mensajes con una palabra que empieza por `ana`. En el correo 2 464 correos, el 12% de todo el correo. Para `mar` ya son 6 572 mensajes. Y SQLite reunía a todos los candidatos, leía la fila de cada uno por su id, y solo después filtraba, ordenaba y se quedaba con 20. El plan de la consulta:

```text
3/0 MATERIALIZE d
15/12 SCAN message_words VIRTUAL TABLE INDEX 64:M2
28/25 SCAN message_stems VIRTUAL TABLE INDEX 64:M2
352/0 SCAN d
356/0 SEARCH m USING INTEGER PRIMARY KEY (rowid=?)
```

3 154 candidatos a una página de 4 KB cada uno dan 12.3 MB, y la sección de mensajes leyó de hecho 12.6 MB. Con el correo es peor, la fila de un correo guarda el cuerpo, unos 10 KB por candidato, es decir 24.9 MB para 2 464 correos. Y los id están repartidos por toda la tabla, así que cada lectura es aleatoria y la lectura anticipada no ayuda.

La búsqueda de personas tenía su propio fallo, que añadió ese último commit. Para mostrar por qué una persona sale en los resultados, la búsqueda comprobaba si te había escrito en un chat privado. El único índice ahí era el del remitente, así que SQLite leía la fila de cada mensaje de esa persona para saber si era saliente y en qué chat estaba. La comprobación se para en el primer mensaje que encaja, y si no hay ninguno, los lee todos. En la base de prueba nadie tenía uno, así que se leyeron los 100 000 mensajes de 7 remitentes, 38.4 MB.

Por cierto, nadie lo tenía por culpa de mi propio generador. Escribía los chats privados con el tipo `private`, y en cli-core ese tipo no existe, existe `dialog`. Cambié esos 25 chats a `dialog` en una copia de la base, y aun así nadie tenía un chat que encajara (en cada uno o todos los mensajes eran salientes, o el dueño nunca había escrito). En una base real, una persona que solo escribe en grupos se lee igual, y en los grupos grandes la mayoría es así. Pero es una hipótesis, no lo medí en mi base.

Además la búsqueda de personas no tenía límite de tiempo. El límite de 2 segundos solo estaba en la consulta de mensajes y correo, así que esas se paraban a los 2 segundos, y la de personas seguía tranquilamente hasta 11. Ahora la de personas tiene el mismo límite de 2 segundos, y si una sección se queda sin tiempo, la búsqueda devuelve las demás y dice cuál se saltó, en vez de fallar entera.

## El índice está, pero SQLite no lo usa

El arreglo más barato era de un carácter: darle a las 3 letras en modo rápido la misma ventana que tienen 1 o 2 letras, o sea buscar solo entre las 2 000 filas más nuevas. La lectura en mensajes bajaba de 12.6 a 1.8 MB. Pero entonces la búsqueda rápida no encontraría un nombre raro si todos sus mensajes son más viejos que esas 2 000. Y yo pregunté otra cosa - ¿no hay índice? Tiene que haberlo, y la velocidad tiene que ser normal. Al final ese arreglo no se aplicó y fuimos por los índices.

La idea es esta. El orden de los candidatos sale del índice de palabras (primero la palabra entera, luego el comienzo de palabra, bm25), y entre iguales los más nuevos primero, lo que también puede dar un índice por tiempo. Entonces la página de 20 (más todos los empates en su borde) se puede cortar en los propios índices, y solo después se leen las filas, 20 y no 3 154. Para eso añadí un índice por tiempo para mensajes y para correo.

Pero para cortar la página también hay que comprobar que el candidato es de la cuenta y el chat correctos y que no está borrado, y contar cuántos se encontraron. Para eso hace falta un índice que empiece por el id de la fila y guarde al lado la cuenta, el chat, el remitente y la marca de borrado. Así SQLite lo saca todo del índice y no toca la fila.

Solo que un índice que empieza por el rowid SQLite no lo elige nunca por sí mismo, va por la clave primaria y lee la fila. Le da igual que la fila de un mensaje ocupe una página de 4 KB y que el índice guarde unos pocos números. Por eso las consultas nombran el índice con `INDEXED BY`, y solo donde no leen otras columnas. Si el índice no existe (una base en el formato viejo), la consulta vuelve al camino normal en vez de fallar.

La consulta más pesada de mensajes para `ana`, antes y después:

```text
before: SEARCH m USING INTEGER PRIMARY KEY (rowid=?)                             14.7 MB
after:  SEARCH m USING COVERING INDEX messages_by_id_scope (id=? AND account_id=?)  3.4 MB
```

Para personas bastó un índice normal por remitente, dirección y chat, y ese SQLite lo elige solo. La misma consulta leyó 1.8 MB en 12 ms en vez de 0.9 s.

En total 6 índices nuevos, en la base de 175 MB añadieron 5.8 MB, un 3.3%. Se construyen una vez, 2.3 s en esta base.

Cuánto lee del disco una búsqueda con la caché fría ahora, medianas. Para las secciones son 5 consultas cada una (`ana mar inf val pay`), para la búsqueda entera las 50 consultas de 3 letras:

| qué | MB del disco, antes → después | ms, caché fría | ms, caché caliente |
| --- | --- | --- | --- |
| búsqueda entera | 44.8 → 20.2 | 1 499 → 652 | 224 → 179 |
| búsqueda entera, modo rápido | 43.4 → 19.1 | 1 230 → 614 | 131 → 145 |
| búsqueda entera, `--exact` | 11.5 → 2.9 | 376 → 128 | 51 → 39 |
| mensajes | 12.5 → 5.0 | 389 → 202 | 42 → 79 |
| correo | 28.3 → 9.1 | 866 → 337 | 91 → 57 |
| personas | 38.0 → 1.4 | 1 547 → 53 | 617 → 18 |
| notas | 6.2 → 6.4 | 141 → 125 | 35 → 32 |

"Antes" aquí son 44.8 MB y no los 38.0 de la última fila del bisect, porque es otra pasada con código más nuevo. De dónde sale exactamente la diferencia, no lo investigué. Además del código cambió el generador, que ya escribe los chats privados como `dialog`, y eso manda la comprobación de personas por otro camino. Antes y después se midieron seguidos en una máquina cargada (load de 13 a 17), así que yo me fiaría menos de los milisegundos que de los bytes. Los 617 ms en caliente de personas también son de esta pasada, los 2 a 50 ms del principio del post son de otra.

También grabé todas las respuestas de la búsqueda de mensajes y correo antes y después: las 50 consultas de 3 letras y otras 7 (palabras enteras, una frase, una fecha, etc.), en modo normal, exacto y rápido. 684 respuestas, 8 456 resultados, 0 diferencias, el mismo orden y las mismas puntuaciones. Los 9 errores a ambos lados son consultas con una fecha rota y con un campo de correo que están ahí a propósito.

## Con la caché caliente, los mensajes se volvieron más lentos

En la tabla se ve que los mensajes se volvieron más lentos con la caché caliente, 42 → 79 ms en esa pasada (43 → 49 y 43 → 54 en dos más tranquilas). La ganancia en frío es mucho mayor, pero era lo siguiente que había que recortar. Primero pensé que la culpa era de las comprobaciones de palabras, que se repiten al ordenar los candidatos. No, esas comprobaciones tardaban unos 1.4 ms. Casi todo el tiempo se lo comía la función de ventana `DENSE_RANK()` sobre todos los candidatos, tardaba 25 ms con 6 572 candidatos, y ordenar sin más las mismas claves tardaba 14 ms.

Quité la ventana y ahora ordeno los candidatos por sus claves directamente en SQL. En una pasada tranquila la suma de 5 medianas de mensajes quedó en 134 ms contra 159 ms con la ventana, y 107 antes de todos los cambios. O sea, recuperé la mitad de lo añadido, 52 → 27 ms en 5 consultas. Los otros 5 ms más o menos por consulta son la propia consulta de la página y el recorrido del índice por tiempo. El correo con la caché caliente ahora es más rápido que antes de todo esto.

## Dónde construir los índices

Por el camino salió que la primera versión del arreglo abría la base en solo lectura, pero aun así actualizaba una base en el formato viejo. O sea que la primera búsqueda después de actualizar podía construir los 6 índices nuevos, que son 2.3 s en la base de prueba y una escritura dentro de una búsqueda, y una búsqueda no debería escribir nunca. Ahora la búsqueda lee una base más vieja tal cual, y los índices los construye `wcat sync` o `wcat store migrate`.

Luego apareció lo mismo en el servidor por el que busca la ventana de búsqueda rápida de Desktop. Desktop mantiene en marcha un `wcat commands --serve`, y cuando no llegan peticiones, el servidor hace trabajo de fondo, abre la base para escritura e indexa lo que trajo una sincronización. En una base en el formato viejo ese trabajo construía los índices justo en el hilo que responde a las peticiones, y la ventana de búsqueda esperaba. Esto se midió en el servidor de prueba de cli-core, no en el propio wcat. En una base sintética de 1.9 GB la primera búsqueda rápida después de actualizar respondía a los 2.8 a 2.9 s, y después del arreglo a los 0.6 a 0.8 s. Otros comandos de wcat que solo leen, como `people list` o `context`, hacían lo mismo, abrían la base para escritura y primero la pasaban al formato nuevo.

Hasta que se construyen los índices, la base se lee más o menos como antes de todo esto, 50.2 MB por búsqueda entera (mediana), 38 MB para personas. La construcción en sí es corta. En bases sintéticas de 647 MB y 1.9 GB tardó 0.7 y 1.5 s, pero es otra medición distinta de los 2.3 s de arriba (la diferencia entre abrir una base en el formato viejo y en el nuevo), y el disco iba rápido en esas pasadas. Para mi base de 5.3 GB salen unos 4 s, pero es una extrapolación, no una medición, y con el disco lento tardaría varias veces más.

## Qué hacer

Actualiza wcat con `wcat upgrade` (hace falta la 3.7 o más nueva) y ejecuta una vez:

```sh
wcat store migrate
```

Si no lo haces, los índices se construyen igual más tarde, solo que hasta entonces una búsqueda en frío lee tanto como antes. Y en Desktop 0.12 prueba Ctrl+Alt+Shift+Space y las 3 primeras letras de alguien con quien hablaste hace poco.

## Lo que no medí

- Mi base real de 5.3 GB. Todas las cifras son de una base sintética de 175 MB (y de otras de 647 MB y 1.9 GB para la construcción de índices). La búsqueda de personas tiene más candidatos y lecturas en una base grande, así que el coste ahí probablemente también es mayor. Es una hipótesis.
- Por qué el disco a veces iba 15 veces más lento. Los tiempos aquí son de una máquina en un día, la cifra estable son los bytes.
- El propio wcat y `commands --serve` con la caché fría. Medí la búsqueda de cli-core, con el código de Node y de wcat en caché.
- Las notas. No se volvieron más rápidas, porque la hora de una nota se calcula a partir de sus archivos y su front matter, y ese orden no cabe en un índice. Las secciones pequeñas (eventos, reuniones, tracker) tampoco las toqué, ya leen menos de 3.5 MB.
- La búsqueda por significado, las palabras enteras y 1 o 2 letras en el modo normal.
- Las peticiones de escritura a `commands --serve`, como añadir un recuerdo desde Desktop. En una base en el formato viejo esa petición todavía construye los índices en el hilo del servidor.
- Por qué el trabajo de fondo del servidor a veces retiene una petición incluso en una base ya construida. Un trozo de ese trabajo debería tardar 50 ms, y el más largo tardó 2 s en la base de 1.9 GB.

[Los scripts, los planes de consulta y todas las tablas](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/search-all-cold/README.md) están en cli-testing (en inglés), y [qué cambió en cada versión de wcat](https://github.com/WireCatLabs/wirecat/blob/main/CHANGELOG.md) en su CHANGELOG. Si lo repites y te salen otras cifras, escríbeme en #help de Discord y lo comparamos.
