---
title: Memoria para agentes sobre 2 años de la vida de una persona - 7 sistemas, 90 preguntas y un grep que esta vez se quedó atrás
description: "El mismo agente con WireCat, qmd, Basic Memory, Mem0, MemPalace, OpenViking y Memory Bank sobre un archivo abierto de 2 años que cualquiera puede repetir. Cuántas respuestas acertó cada uno, cuánto cuesta en tokens, para quién sirve cada sistema y qué hacen todos con las preguntas que no tienen respuesta."
date: 2026-12-06
tags: [ai-agents, benchmarks, search]
cover: ./cover.es.jpg
coverAlt: "Una tarjeta de WireCat que dice Memoria y 7 × 90, junto a una ventana de terminal oscura con la tabla de resultados: qmd 61, WireCat 60, Basic Memory 56, Mem0 55, OpenViking 54, MemPalace 49 y Memory Bank 49 respuestas de 90, grep 50 como referencia, con los tokens por pregunta al lado de cada fila."
author: viacheslav-ptsarev
draft: false
---

En el [post anterior](/es/blog/memory-for-agents-benchmark) una carpeta normal con archivos no lo hizo peor que los motores de memoria. Entonces escribí que quería una prueba más grande, donde pensaba que los archivos empezarían a fallar. Aquí está: un archivo abierto de una persona durante 2 años, 9 778 registros, 7 sistemas de memoria y el mismo agente para todos.

| Memoria | Acertó, de 90 | Dijo "no lo encontré", de 20 | Tokens por pregunta sin caché, mediana |
| --- | ---: | ---: | ---: |
| qmd | 61 | 2 | 27 mil |
| WireCat | 60 | 4 | 14 mil |
| Basic Memory | 56 | 4 | 71 mil |
| Mem0 | 55 | 4 | 13 mil |
| OpenViking | 54 | 3 | 41 mil |
| MemPalace | 49 | 4 | 19 mil |
| Memory Bank | 49 | 8 | 55 mil |
| Grep sobre la exportación (referencia) | 50 | 3 | 63 mil |

WireCat (`wcat`) respondió 60 de 90 preguntas y qmd 61. Una pregunta de diferencia es ruido. Basic Memory, Mem0 y OpenViking tampoco se alejan mucho. MemPalace y Memory Bank sacaron 49 cada uno, y el agente que hace grep sobre la exportación en bruto, 50. La vez pasada grep iba a la par de los mejores, y esta vez WireCat lo superó con claridad, por 10 preguntas.

En tokens la diferencia es mayor que en precisión: con qmd el agente gasta más o menos el doble que con WireCat, y el que menos gasta es Mem0. En las preguntas cuya respuesta no está en ningún registro, casi todos los sistemas responden con el registro parecido más cercano, y el que más dice "no lo encontré" es Memory Bank, 8 de 20.

Además, si simplemente repites el mismo sistema otra vez, cambia el 15-20% de los veredictos (lo medí en 20 preguntas con Memory Bank y grep). Es más o menos lo mismo que la diferencia entre la mayoría de las filas de la tabla.

## Quién participó

- **WireCat** - el nuestro. Funciona en local, guarda los propios registros (chats, correo, calendario, etc.) y busca por palabras y por significado. El agente lo usa con la CLI `wcat` y su propio skill.
- [qmd](https://github.com/tobi/qmd) - búsqueda local en una carpeta Markdown, por palabras y por significado, y luego un modelo reordena los resultados. Funcionó en la GPU integrada del portátil. En la CPU (eso sí, ocupada) una sola consulta tardaba más de 2 minutos.
- [Basic Memory](https://github.com/basicmachines-co/basic-memory) - notas en Markdown con enlaces entre ellas, su propia CLI y skills de lectura.
- MemPalace - guarda las conversaciones tal cual en una base vectorial local y busca por significado. Lo usé con su CLI y no probé MCP.
- [Mem0](https://mem0.ai) - un servicio en la nube donde un modelo extrae hechos de los registros y los guarda. Dejé la extracción por defecto y no escribí instrucciones propias.
- [OpenViking](https://github.com/volcengine/OpenViking) - un modelo escribe un resumen de cada carpeta, y el agente baja por esos resúmenes como por un índice, además de buscar por significado dentro de la carpeta.
- [Memory Bank](https://github.com/dapi/memory-bank) - no es un motor sino un conjunto de archivos de conocimiento que el agente arma él mismo siguiendo las instrucciones de Memory Bank. A mí me salieron 100 archivos.

Además, el mismo agente sin memoria, solo con la exportación en bruto y los comandos de siempre (`rg`, `jq`, etc.). No es un producto y no entra en la clasificación, lo uso como punto de referencia de "búscalo tú mismo". También comparé los sistemas por precisión, coste y adónde van tus datos en la página [Comparación de sistemas de memoria](/es/docs/compare-memory), y WireCat con otras herramientas en general en la [comparación general](/es/docs/compare).

### Cómo funciona WireCat

WireCat guarda en tu ordenador los registros de exportaciones normales: el correo de Gmail Takeout, el archivo de un chat de WhatsApp, calendarios `.ics`, documentos, etc., cada uno con su autor y su hora ([cómo cargar exportaciones](/es/docs/load-exports)). Busca por palabras y por significado a la vez, y `wcat search all` reparte la primera página entre tipos de registros: un tipo, por ejemplo los documentos, ocupa como mucho 3 líneas de cada 10 mientras otro tipo tenga un resultado casi igual de cercano. Las copias de lo mismo, correos de un hilo o versiones de un documento, van de la más nueva a la más vieja, y debajo de un resultado una línea `later:` muestra un registro más nuevo que puede corregirlo. Cada resultado enlaza a su registro, así que la respuesta se puede comprobar en la fuente ([cómo funciona la búsqueda](/es/docs/search)). El agente trabaja con esto a través del skill de WireCat: empieza por la pregunta entera, compara cada resultado con los detalles de la pregunta y toma como respuesta el registro más reciente.

## Los datos: 2 años de la vida de una persona

Quería que todo el archivo se pudiera publicar y comprobar, así que creé una persona entera, con su vida, chats, correo, etc. Dirige la atención al cliente en una empresa B2B de unas 180 personas en el Reino Unido, tiene dos hijos y está en el comité de su club de running local. Trabajo y vida personal, todo en inglés, de diciembre de 2024 a finales de noviembre de 2026. No hice este benchmark solo para mí. Publico el archivo, las preguntas y sus respuestas, y cualquiera puede repetirlo, con su propia memoria o con su propio proyecto.

Todos los registros están como los da una exportación real: el correo como Gmail Takeout, WhatsApp como exportación de chat de iPhone, los calendarios en `.ics`, etc. Entran en WireCat por su importación normal. Slack, las llamadas y el extracto bancario llegan en el formato de WireCat, porque no tienen una exportación propia que WireCat lea.

Los hechos cambian, como en la vida. Primero se dice un importe y luego se corrige, una reunión se cancela y luego se recupera. Más o menos el 40% de los hechos necesitan 2 registros o más. Si 2 registros se contradicen, conté como respuesta el más reciente, y dar un valor antiguo como actual es un error.

Las preguntas las escribió un modelo que solo veía el hecho, nunca el texto del registro, así que las palabras de la pregunta casi no coinciden con el registro. Luego otra llamada añadió erratas, errores de dictado y detalles confundidos, como escribe una persona en un chat. Salieron 3 conjuntos con 90 preguntas con respuesta y 9 sin ella. Además, un conjunto aparte de 20 preguntas cuya respuesta no está en ningún registro.

Donde más tiempo se me fue fue en que los datos no delataran la respuesta. Tres revisiones independientes seguidas rechazaron la versión de prueba del archivo. En los registros con respuesta las fechas tenían una forma que no aparece en ningún otro sitio (tipo "Thu 27th"), y los correos automáticos con un hecho tenían su propio dominio en la cabecera, así que grep encontraba la respuesta por la forma, no por el significado. Un clasificador distinguía los registros con respuesta del ruido, y cuando leí una muestra yo mismo, las conversaciones sonaban poco naturales. Al final reescribí casi todas las conversaciones con modelos de 2 familias, con jueces revisando el resultado, y todos los sistemas trabajaron ya sobre esa versión.

Los registros con hechos aún se distinguen un poco de la charla: llevan números más a menudo y son más largos. No ajusté el archivo para esconderlo, es simplemente cómo son los datos que contienen hechos.

## Cómo preparé los sistemas y comprobé las respuestas

Cada sistema funcionó como lo instala una persona normal, según su propia documentación y con su propio skill para el agente si lo tiene. No ajusté a ningún rival para esta prueba (y a mi WireCat sí lo fui arreglando por el camino).

Eso sí, a 3 rivales los ayudé. qmd, Basic Memory y MemPalace leen una carpeta Markdown, no una exportación, así que les hice una copia limpia: un archivo por mensaje, correo o evento, con una cabecera de "quién y cuándo". Un usuario normal no haría eso, y puede que parte de su resultado venga de ahí. Memory Bank y grep leyeron la exportación en bruto.

Antes de cada ejecución comprobé el almacén: si los registros con respuestas estaban ahí, y si el propio sistema los encontraba con las palabras del registro. Durante la extracción de hechos Mem0 descartó un par de las respuestas necesarias, así que simplemente no están en su memoria. Además no guardó nada de 7 partes del archivo, y en el tercer conjunto un registro trampa no llegó a su memoria, así que una pregunta pudo resultarle más fácil. Y 13 de sus 13 765 hechos no se pudieron exportar para comprobarlos. La primera construcción de OpenViking se topó con el límite de uso del modelo que escribe los resúmenes, y hubo que reconstruir algunas carpetas. Antes de las preguntas no quedó ninguna sin resumen.

El agente es el mismo en todas partes: [Hermes](https://github.com/NousResearch/hermes-agent) con gpt-5.6-terra a través de una suscripción de Codex. Una sesión nueva por pregunta, sin internet. El prompt es lo que escribiría un usuario: la fecha de hoy, una línea diciendo qué memoria está conectada y la pregunta. No pedí la fuente ni di pistas de cómo buscar. Si el agente hacía 30 llamadas a la memoria, lo paraba sin avisar.

Las respuestas las revisaron 2 jueces de familias distintas, Claude Haiku y GPT. No veían qué sistema respondía y solo miraban el valor. No exigí la fuente, y "parcialmente correcto" contaba como error. Si los jueces no coincidían, leía la respuesta un tercero, Claude Sonnet. Para comprobar a los propios jueces, metí en cada hoja respuestas incorrectas creíbles, y los dos cazaron 115 de 116. Ejecuté cada sistema una vez, así que cada cifra tiene un intervalo (están en la [página de resultados](https://github.com/WireCatLabs/cli-testing/tree/main/performance/agents/memory-r3)), y comparé los sistemas sobre las mismas preguntas.

## Resultados

| Memoria | Conjunto 1, de 39 | Conjunto 2, de 14 | Conjunto 3, de 37 | Total, de 90 |
| --- | ---: | ---: | ---: | ---: |
| qmd | 25 | 11 | 25 | 61 |
| WireCat | 27 | 7 | 26 | 60 |
| Basic Memory | 25 | 8 | 23 | 56 |
| Mem0 | 24 | 7 | 24 | 55 |
| OpenViking | 25 | 8 | 21 | 54 |
| MemPalace | 21 | 7 | 21 | 49 |
| Memory Bank | 22 | 8 | 19 | 49 |
| Grep sobre la exportación (referencia) | 24 | 7 | 19 | 50 |

La fila de WireCat es una compilación local con la misma búsqueda y el mismo skill que la versión 3.10.36. Es primero en los conjuntos 1 y 3, y en el 2, de solo 14 preguntas, qmd va 4 por delante. Eso sí, en 1 de esas 4 preguntas apareció después una regla rota para el juez. Entre los cuatro primeros hay 6 preguntas, OpenViking también está detrás de WireCat dentro del ruido, y con tanto ruido yo no nombraría un ganador.

MemPalace y Memory Bank, en cambio, están 11 preguntas por detrás de WireCat, y eso ya es más que el ruido: ninguno de los dos intervalos llega a cero.

**¿Por qué grep no aguantó?** La vez pasada había 10 000 registros sobre 10 proyectos, y un modelo fuerte sacaba la respuesta de los archivos él solo. Aquí son 2 años de una vida, una docena de tipos de registros, un hecho suele cambiar varias veces, y hay que encontrar no cualquier registro sobre él sino el último. Creo que es por eso, aunque no lo comprobé por separado. El agente con grep hace 17 comandos por pregunta (mediana), encuentra algo parecido y responde, 50 de 90 en total. MemPalace y Memory Bank están dentro del ruido respecto a él, 49 contra 50.

## Cuánto cuesta

Conté los tokens del agente en las 99 preguntas de los tres conjuntos, incluidas las que no tienen respuesta. La entrada con caché es todo lo que leyó el agente, incluido lo que volvió a leer de la caché del prompt, y sin caché es solo lo nuevo. El tiempo por pregunta lo medí en un portátil que en ese momento estaba ocupado con otras tareas, así que los tiempos son aproximados. Habrá una ejecución en una máquina libre.

| Memoria | Entrada sin caché, mediana por pregunta | Entrada con caché, mediana por pregunta | Entrada en toda la ejecución, con caché (sin caché) | Llamadas a la memoria, mediana | Segundos por pregunta, mediana |
| --- | ---: | ---: | ---: | ---: | ---: |
| Mem0 | 13 mil | 34 mil | 5,3 M (1,8 M) | 3 | 39 |
| WireCat | 14 mil | 47 mil | 6,2 M (1,6 M) | 7 | 77 |
| MemPalace | 19 mil | 54 mil | 10,0 M (2,8 M) | 8 | 62 |
| qmd | 27 mil | 106 mil | 13,4 M (2,9 M) | 11 | 75 |
| OpenViking | 41 mil | 147 mil | 19,3 M (5,0 M) | 11 | 124 |
| Memory Bank | 55 mil | 183 mil | 27,3 M (5,8 M) | 15 | 89 |
| Basic Memory | 71 mil | 177 mil | 23,4 M (7,5 M) | 10 | 175 |
| Grep sobre la exportación (referencia) | 63 mil | 286 mil | 33,1 M (6,3 M) | 17 | 101 |

En precisión WireCat y qmd van a la par, pero en tokens no: con qmd el agente lee más o menos el doble, 106 mil tokens por pregunta contra 47 mil, y 13,4 M contra 6,2 M en toda la ejecución. En toda la ejecución el que menos gasta es Mem0, y lo que menos entrada nueva, sin caché, gasta en toda la ejecución es WireCat. Grep tiene 96 de 99 sesiones contadas, así que su total de la ejecución está un poco por debajo.

En tiempo, Mem0 es el más rápido aunque llama a la nube por la red, y Basic Memory el más lento, con una mediana de 25 segundos por llamada. Pero el portátil estaba cargado, así que yo no me fijaría mucho en quién va delante de quién.

## Para quién es cada uno

Si eligiera por estas cifras, lo vería así.

- **qmd** - la precisión más alta, 61 de 90, y primero en el conjunto 2 (11 de 14). Pero con él el agente lee el doble que con WireCat, 106 mil tokens por pregunta contra 47 mil, y es el que menos dice "no lo encontré", 2 de 20.
- **WireCat** - en el grupo de cabeza, 60 de 90, primero en los conjuntos 1 y 3, y el agente lee más o menos la mitad que con qmd. En las preguntas donde un hecho cambió después (hay 39) acertó 28, qmd 27, el resto 19-23. Su punto débil es el de todos: en las preguntas sin respuesta dice "no lo encontré" solo 4 veces de 20.
- **Basic Memory** - 56 de 90, dentro del ruido respecto a los líderes, pero el más caro en tokens nuevos, 71 mil por pregunta, y el más lento en el portátil cargado.
- **Mem0** - el menor gasto de tokens en toda la ejecución y el menor número de llamadas, 3 por pregunta, con 55 de 90. Pero en las 39 preguntas donde un valor cambió después, Mem0 dio el valor antiguo como actual 7 veces, y WireCat y qmd 2-3 veces (con una sola ejecución puede seguir siendo ruido). Y dentro de los conjuntos principales dijo "no lo encontré" solo en 1 caso de 9.
- **OpenViking** - 54 de 90, a la par de qmd y Basic Memory en el conjunto 1 (25 de 39). Necesita un modelo para los resúmenes de las carpetas, y gasta casi el triple de tokens que WireCat, 41 mil por pregunta.
- **MemPalace** - barato en tokens, 19 mil tokens nuevos por pregunta, pero por debajo del grupo de cabeza en precisión, 49 de 90.
- **Memory Bank** - el mejor diciendo con honestidad "no lo encontré": 8 de 20 en el conjunto aparte y 6 de 9 dentro de los principales, mientras que ningún otro pasa de 4 en ninguno de los dos casos. 49 de 90 respuestas correctas.

Sobre Memory Bank un poco más, porque funciona distinto que los demás. Según su protocolo, el agente recibe sus 100 archivos y al lado la exportación en bruto, y miré de dónde salió la respuesta en cada una de las 119 sesiones. El agente abría primero los archivos de Memory Bank, como un índice, y luego buscaba la respuesta en la exportación en bruto: 1 175 llamadas a la exportación, 303 a los archivos. Según una comprobación estricta, los propios archivos no tenían la respuesta a ninguna de las 90 preguntas, así que en esta prueba Memory Bank funcionó como un mapa del archivo. El protocolo se hizo para código y un proyecto, no para 2 años de mensajes, así que por esta prueba yo no juzgaría cómo funciona en su propia tarea.

## Dónde fallan todos

Revisé los fallos de WireCat y qmd en los 2 primeros conjuntos. De 8 preguntas que qmd acertó y WireCat no, en 3 el registro correcto nunca le apareció a WireCat, en 2 eligió el que no era entre los que encontró (uno más antiguo o sobre un evento cercano), otras 2 fueron errores de la clave o del juez, y en 1 leyó el registro correcto pero empezó la respuesta por el estado antiguo. qmd parece sacar sus preguntas de más leyendo más: páginas de 30-50 resultados y archivos enteros.

Con las preguntas sin respuesta es peor. Hice a propósito 20 preguntas sobre cosas que no están en el archivo: el tema solo aparecía en un proyecto parecido, o se habló de él pero sin ese detalle, etc. O sea, en 12-18 casos de 20 cada sistema da algún valor igualmente. En las respuestas que leí los valores no salen de la nada: casi cada respuesta incorrecta sale de un registro real del archivo sobre un evento, una fecha o una persona cercanos. El juez solo cuenta un "esto no está en los registros" explícito. Otro revisor, también a ciegas, aceptaba además "no hay nada exacto, pero lo más cercano es esto" (eso sí, en 7 de las 180 respuestas que leyó el propio agente nombró la herramienta). Le dio a cada sistema como mucho +2, Memory Bank siguió primero y el centro se movió 1-2 puestos.

Probé a añadir al prompt de WireCat una línea, "sigue buscando hasta encontrarlo" (solo a él, así que no entra en la clasificación). Las respuestas correctas no subieron (24 contra 26 de 37 en el tercer conjunto), y el "no lo encontré" en las preguntas sin respuesta se multiplicó por 2,5, 10 de 20 contra 4. Pero las llamadas se triplicaron, y en las preguntas sin respuesta hasta la mitad de las sesiones llegaba al límite de 30. El agente no se volvió más preciso, solo admite más a menudo que no encontró nada.

## Lo que corregí por el camino: las claves y el propio WireCat

También revisé las claves. Después de todas las ejecuciones di 24 claves dudosas a revisores independientes a ciegas: solo veían la pregunta, la clave y los registros. Se mantuvieron 10, se cambiaron 10, se descartaron 2, y en 2 no se pusieron de acuerdo. Las tablas de arriba usan las claves originales. Si se vuelven a puntuar las mismas respuestas con las claves corregidas, sin las 2 preguntas descartadas, de 88 WireCat tiene 65, Basic Memory 60, qmd y Mem0 59 cada uno. Una diferencia de 6 con qmd sigue dentro del ruido, así que la conclusión es la misma, pero las claves rotas no afectaron a todos por igual.

El límite principal aquí es el ruido. Repetí Memory Bank y grep en 20 preguntas, y el veredicto cambió en 3-4 de 20. Por eso yo no miraría preguntas sueltas, solo los totales.

A WireCat lo fui arreglando durante la prueba y a los rivales no los toqué. Cada arreglo salió de revisar los fallos en todos los conjuntos, son generales, ninguno está ajustado a una pregunta concreta, y después de cada versión volví a ejecutar los conjuntos enteros. El tercer conjunto lo escribí después de los arreglos de código, para que la versión corregida tuviera preguntas que nunca había visto. El skill del agente en la 3.10.36 es el que se escribió antes de la primera ejecución de WireCat en el tercer conjunto. Probé un skill reescrito y lo descarté, y entre los que quedaban elegí con una regla escrita antes de la ejecución decisiva. La versión 3.10.31 sacaba 45 de 90, la 3.10.36 ya 60, y en el tercer conjunto 19 y 26 de 37.

## Lo que no medí

- **Archivos de otras personas.** Aquí hay 1 persona y 1 plan de archivo. Con otro archivo las cifras pueden salir distintas, y eso no lo comprobé.
- **Más de 1 ejecución.** Solo se repitieron 2 sistemas, en 20 preguntas.
- **Cientos de miles de registros.** De momento son 9 778. Tengo planeado un archivo 10 veces más grande, pero aún no lo he ejecutado.
- **Espacio en disco y RAM.** No medí cuánto ocupa el almacén de cada sistema ni cuánta memoria usa.
- **Tiempo en una máquina libre.** Los tiempos de arriba se midieron en un portátil cargado, y habrá una ejecución en una máquina libre.
- **MCP.** Todos los sistemas fueron por su CLI, y no ejecuté el servidor MCP de MemPalace.
- **Otros agentes y modelos.** Solo Hermes con gpt-5.6-terra.
- **Hindsight, Graphiti y Zep.** No entraron en esta ronda.
- **Ruso.** Todo está en inglés.

En resumen, con 2 años de la vida de una persona el grep sobre la exportación ya no aguanta, y los mejores sistemas de memoria lo superan con claridad. Pero entre ellos van muy juntos, y con una sola ejecución no puedo nombrar al mejor. Se diferencian más en el coste y en lo que hacen con las preguntas sin respuesta, y en esas preguntas todos flojean. Creo que es lo más útil que se puede arreglar a continuación, y no solo en nuestra casa.

**¿Cómo repetirlo tú?** El archivo, las preguntas y las claves están en la [descripción del conjunto de datos](https://github.com/WireCatLabs/wcatbench/blob/main/docs/datasets/memory-r3.md), que también enlaza la descarga. El harness es abierto, es [wcatbench](https://github.com/WireCatLabs/wcatbench). Lo instalas (`task install`), añades tu memoria igual que se añadió qmd y ejecutas un comando por sistema y conjunto. El comando está en la [página de resultados](https://github.com/WireCatLabs/cli-testing/tree/main/performance/agents/memory-r3), junto con todas las tablas. No sale gratis: el agente y los jueces necesitan un modelo, y en mi ejecución Mem0 y OpenViking además llamaban a modelos externos por API. También puedes meter tu propio proyecto, si le preparas preguntas y una clave. WireCat está en [wirecat.dev](https://wirecat.dev). Si pruebas tu memoria y te salen otras cifras, escríbeme, me encantará comparar.
