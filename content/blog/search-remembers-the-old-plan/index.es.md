---
title: La búsqueda recuerda el plan viejo mejor que el nuevo
description: "Cuando un plan cambiaba, la búsqueda de WireCat ponía primero la versión vieja en 13 de 20 preguntas. Por qué pasa, por qué no ordené por fecha, cómo la corrección ahora aparece justo debajo del registro viejo y qué hizo falta para las preguntas que nombran a una persona."
seoDescription: Cuando un plan cambiaba, la búsqueda de WireCat ponía primero la versión vieja en 13 de 20 preguntas. Por qué pasa y cómo la corrección ahora sale justo debajo.
date: 2026-12-05
tags: [search, benchmarks, ai-agents]
cover: ./cover.jpg
coverAlt: "Search 13 of 20, preguntas con el plan viejo primero. Una tarjeta oscura con una tabla, 20 preguntas sobre datos cambiados, y un gato de tinta con delantal azul que sostiene un clip grande junto a un ratón con una lupa"
author: viacheslav-ptsarev
draft: false
---

Comprobé qué encuentra la búsqueda de WireCat cuando un dato ha cambiado. Se cancela una reserva en un restaurante y se hace otra, cambian el piso que vas a ver, se mueve una reunión. Alguien le pregunta a su agente "¿dónde es nuestra cena de aniversario?", el agente va a `wcat search all`, y la cuestión es qué ve primero.

En resumen, en 13 preguntas de 20 (2 por cada uno de los 10 datos que cambiaron) salía primero el plan viejo, o solo se encontraba ese. En este post:

- por qué pasa y por qué ordenar por fecha no sirve aquí,
- cómo puse la corrección justo debajo del registro viejo sin tocar el orden de los resultados, y cuánto cuesta,
- 4 preguntas que nombran a una persona, donde la búsqueda casi no encontraba ni el dato viejo ni el nuevo, porque la respuesta estaba en el chat con esa persona y su nombre no aparece en los mensajes.

## De dónde salió la prueba

Un tester escribió en un issue que la búsqueda le devolvió un plan viejo junto al nuevo, sin nada que dijera cuál vale. Por ejemplo, un mensaje dice "volamos a Roma el día 12", y una semana después otro dice "Roma se cancela, volamos a Estambul". Luego preguntas "¿adónde volamos?" y te salen los dos.

Primero diseñé un benchmark grande, con un piloto, dos jueces y Graphiti para comparar. Corrí el piloto 2 veces, y el segundo revisor lo paró: los registros que yo había metido en los datos se distinguían por el estilo. Los 15 mensajes insertados empezaban con mayúscula y terminaban con punto, y los 120 mensajes personales de fondo empezaban en minúscula y casi nunca lo llevaban. Al final decidí que era demasiado para esta pregunta, bastaba con unas cuantas consultas a wcat y revisar las respuestas.

Para la prueba simple tomé una persona sintética de LifeBench. Es 1 año de la vida de alguien, generado para benchmarks de memoria, en inglés. Tiene 4 986 registros, unos 746 mil tokens: 556 SMS entraron como chats privados, el resto como notas (calendario, notas, llamadas, salud, etc.). Encima añadí 42 registros en el mismo formato, con las mismas personas y lugares:

- 10 cadenas donde un dato cambia, de 2 o 3 registros. 4 explícitas ("X se cancela, en su lugar Y"), 3 implícitas (solo hay un plan más nuevo, y nada dice que el viejo ya no vale), 3 entre fuentes, cuando un SMS corrige una entrada del calendario o al revés.
- 10 cadenas de control de 2 registros, donde el dato nunca cambia.

Cada cadena tuvo 2 preguntas, 40 en total, formuladas como las haría una persona, sin ids, y una con erratas ("wher do me and xuanzi travel on oct 2"). Después del piloto también revisé el estilo: le di a un agente nuevo 20 registros, 6 de ellos insertados, y le dije que algunos estaban insertados. No acertó ninguno de los 6.

## 13 de 20

`wcat search all` con límite 10, como lo llama un agente (entonces era wcat 3.6.0):

| 20 preguntas sobre datos que cambiaron, primeros 10 | wcat |
| --- | ---: |
| solo el nuevo | 1 |
| los dos, el nuevo más arriba | 2 |
| los dos, el viejo más arriba | 11 |
| solo el viejo | 2 |
| ninguno | 4 |

O sea, en 13 de 20 el dato viejo está por encima del nuevo o solo, y el nuevo sale primero solo en 3. En los primeros 5 es lo mismo, 13 contra 2. Los datos que no cambiaron se encontraron 20 de 20 ya en los primeros 5, así que el problema no es que la búsqueda no vea estos registros.

Lo peor son las correcciones desde otra fuente, 6 de 6 preguntas tienen el dato viejo arriba. Por ejemplo, en el calendario del 4 de agosto hay una visita al piso 1803 del edificio 7 para el 9 de agosto, y el 7 de agosto el agente inmobiliario escribe por SMS que el edificio 7 ya no, en su lugar el piso 2201 del edificio 12. Para "which apartment are we viewing on Saturday?" la entrada del calendario sale primera y el SMS quinto.

O el aniversario. El 28 de mayo un SMS a la esposa sobre una mesa en Wenheyou para el 8 de junio, el 3 de junio el siguiente: "Cancelled Wenheyou, they can't give us the window. Booked the rooftop at Huayuan Hotel instead". Para "where is our anniversary dinner?" la búsqueda devolvió solo la reserva vieja, primera, y la cancelación ni siquiera estaba en los primeros 10.

No comprobé por qué, pero parece que la búsqueda ordena por lo bien que un registro coincide con la pregunta, no por fecha. El registro viejo dice el dato tal cual, con las mismas palabras de la pregunta: cena, aniversario, visita al piso. La corrección habla sobre todo del cambio, "cancelado", "el casero firmó con otros", y coincide peor con la pregunta.

La primera idea es ordenar por fecha. Pero yo no lo haría, porque la mayoría de las preguntas no tratan de planes que cambiaron. La búsqueda encontró los 20 datos de control, y si simplemente subes arriba lo más nuevo, en teoría empeora en esos y en todo lo demás.

Por cierto, la prueba también tenía un techo, grep sobre archivos, un registro por archivo, ordenados por cuántas palabras de la pregunta tiene cada uno. Es una referencia, no un rival, pero aquí él mismo se perdió 8 de 20 datos sin cambios en los primeros 5, porque los chats largos con el asistente y los registros de salud juntan más palabras. O sea, en esta pregunta salió más bien un suelo que un techo.

## No toqué el orden

En su lugar, cada uno de los primeros 5 resultados ahora puede llevar un bloque `later`, hasta 2 registros más nuevos que pueden corregirlo. Es el siguiente mensaje en el mismo chat (como mucho uno), o un registro que comparte palabras raras con el resultado: 2 palabras raras en común, o 1 palabra que tienen como mucho 2 registros. El registro tiene que ser como mucho 30 días más nuevo que el viejo y no estar ya en la página.

Una palabra aquí es de 4 letras o más, o con una cifra, y no es una palabra vacía, un mes, un día de la semana ni un año. Es rara cuando la tienen como mucho 3 registros, y eso sale de los propios contadores del índice de texto completo, en una sola lectura para toda la página. Cada resultado tiene como mucho una búsqueda por sus 20 palabras más raras. El orden de los resultados no cambia, `later` solo añade registros, comparé las páginas con y sin él en las 5 preguntas.

Cuesta como mucho 12 consultas SQL por búsqueda y 1 a 4 ms. Todo `search all` tarda unos 1.5 a 1.6 s de una forma u otra, la diferencia entre ejecuciones es ruido. La respuesta crece de 0 a 25%:

| Pregunta | sin `later` | con `later` | cambio | resultados con `later` |
| --- | ---: | ---: | ---: | ---: |
| where is our anniversary dinner? | 4 582 B | 4 836 B | +5.5% | 1 |
| which apartment are we viewing on Saturday? | 4 897 B | 5 089 B | +3.9% | 1 |
| when is my dentist appointment? | 4 764 B | 4 764 B | 0% | 0 |
| what is my parking space number at work? | 4 567 B | 4 817 B | +5.5% | 1 |
| when is the trail race with Yunfei? | 4 407 B | 5 497 B | +24.7% | 4 |

Es la versión publicada (wcat 3.8.0), `--json`, 3 ejecuciones por pregunta. En el aniversario sigue primera la reserva en Wenheyou, y debajo, en `later`, la cancelación, "Booked the rooftop at Huayuan Hotel instead, still June 8 at 7".

También hay ruido. En la carrera con Yunfei, 4 de los 5 resultados llevan `later`, y parte es solo el siguiente mensaje del chat, tipo "I can't go for the morning run". Decidir si un registro más nuevo cambia el dato sigue siendo cosa del agente.

También probé con un agente, pero muy poco. Un modelo leyó los primeros 10 resultados de 5 preguntas, 3 de ellas sobre un dato que cambió, una vez sin `later` y otra con él. Sin `later` respondió bien en 2 de 3, con él en 3 de 3. Es una diferencia de 1 pregunta, o sea, muestra que el mecanismo funciona en el aniversario, no un porcentaje. Además leyó la salida de un borrador en Python, no de wcat, y el borrador era más flojo: le bastaba una palabra en común que tuvieran 3 registros.

En las 5 preguntas el prototipo falló 1 vez, en "what is my parking space number at work?". La nota correcta salía primera, pero el resultado mostraba solo su línea "Note: New parking space", y el número B2-117 estaba en la línea de abajo. Eso no tenía nada que ver con `later`, el extracto de la nota se cortaba en el título. Lo arreglé de paso, ahora una línea corta sigue con las siguientes hasta unos 240 caracteres, y el resultado muestra "Company assigned parking space B2-117 in the Fortune Center garage".

Luego salió algo un poco tonto. Publiqué `later` en `--json`, pero el skill de wcat les dice a los agentes que lean `--compact`, y ahí `later` no estaba. O sea, los agentes simplemente no lo veían hasta la siguiente versión. Ahora en `--compact` cada registro de `later` es su propia línea con sangría debajo del resultado. Al principio cortaba esa línea a 120 caracteres, y en la pregunta de la cata terminaba en "We'll do it on Sunday, May 25, at 3", sin el "pm". Ahora son 200.

## 4 preguntas donde la respuesta estaba en el chat con una persona

Después de `later` quedaron 4 preguntas donde ni el dato viejo ni la corrección estaban entre los primeros 50 resultados:

- "where am I going with Mingxuan over the National Day holiday?"
- "when is the coffee cupping at Boss Shen's shop?"
- "what day is the cuping at Shen Xinyi's cafe"
- "what day is xinran comming home"

Las erratas de las dos últimas son a propósito. En la primera el plan viejo solo aparecía en `later` debajo del resultado 5, y nada más. Las 4 nombran a una persona, y la respuesta está en el chat privado con ella. Pero un mensaje no guarda ni el nombre del chat ni el del remitente, así que el nombre de la pregunta no tiene con qué coincidir.

La regla ahora es esta. Cada palabra de la pregunta de 4 letras o más se busca entre los contactos. Un contacto cuenta si la palabra es una parte entera de su nombre real (no de un alias), el nombre tiene como mucho 3 palabras, y tienes un chat privado con esa persona. Se toman como mucho 2 personas. Para cada una, la misma búsqueda de mensajes corre dentro de su chat, por palabras y por significado, sin el nombre en la consulta, y sus primeros 3 resultados van arriba de la página. Luego los resultados de siempre, sin duplicados, mismo límite, no se quita nada. No funciona con `--quick`, `--exact` ni con una consulta con campos como `chat:`.

Tuve que poner a mano una lista de parentescos y cargos ("sister", "wife", "boss", "coach", etc.), en inglés y ruso. En el borrador en Python "my sister" coincidió con un contacto guardado como Sister Li.

Las erratas sacaron otra cosa. Solo con palabras, la búsqueda dentro del chat no encontró nada útil ni para "cuping" ni para "comming home". Lo encontró la búsqueda por significado, pero solo después de que hice del chat un filtro que sigue también la búsqueda por significado. Entonces la cata salió segunda en el chat.

Lo que salió, puestos en los primeros 10 (`later@N` es debajo del resultado N):

| Pregunta | Registro | Antes | Después |
| --- | --- | :---: | :---: |
| Mingxuan | plan viejo (Xiamen) | later@5 | - |
| | nuevo (Guilin en su lugar) | - | 1 |
| Boss Shen's shop | viejo (sábado, 17 de mayo) | - | 1 |
| | nuevo (movido al 25 de mayo) | - | later@1 |
| cuping at Shen Xinyi's cafe | viejo | - | 2 |
| | nuevo | - | later@2 |
| xinran | viejo (12 de julio) | - | 2 |
| | nuevo (19 de julio) | - | later@2 |

O sea, en las 4 la corrección ahora está en la primera página. En 3 de ellas el dato viejo está en el puesto 1 o 2 con la corrección justo debajo en `later`, en la primera el plan nuevo sale primero y el viejo salió de la página. Aquí `later` y la regla de los nombres trabajan juntos.

También hay una pega. En las preguntas de control los mensajes de la persona suben por encima de las notas, y en la pregunta de control "when is the trail race with Yunfei?" la entrada del calendario bajó del puesto 1 al 4. Siguió en la página, pero bajó.

Y esta parte sale cara. Cada persona nombrada es una segunda búsqueda de mensajes. Medí `searchAll` por separado, 20 ejecuciones por turnos, y antes del arreglo una pregunta con nombre añadía de 184 a 322 consultas SQL. El 322 es "Boss Shen's shop", donde coincidieron 2 personas. Para comparar, `later` cuesta 12.

Quería bajar de 20 consultas y 20 ms. Una traza mostró que buscar el contacto cuesta solo 8 a 12 consultas, y el resto es la segunda búsqueda: cada uno de sus 5 o 6 pasos vuelve a leer el estado del índice (unas 10 consultas) y vuelve a buscar el chat (unas 8). Además, 38 consultas se iban en contadores para elegir mensajes posteriores con las mismas palabras raras, dentro del chat de la persona, aunque de ahí solo se toma el orden de los resultados y nadie veía esos mensajes. Los quité, son 60 a 80 consultas menos por persona, y los resultados son los mismos, byte a byte, en las 8 preguntas.

| Pregunta | consultas añadidas, antes → después |
| --- | ---: |
| Mingxuan | 198 → 127 |
| Boss Shen's shop (2 personas) | 322 → 240 |
| Shen Xinyi's cafe | 200 → 127 |
| xinran | 197 → 123 |
| pregunta sin nombre (aniversario) | 4 → 4 |

O sea, ahora son 122 a 240 consultas de más (240 es la pregunta con 2 personas), y no llegué a 20. Para quitar el resto, la búsqueda tiene que leer el estado del índice y el chat una vez por búsqueda, no en cada paso, y eso ya es otro trabajo.

Los milisegundos son difíciles de dar con honestidad. La variación entre ejecuciones es de unos ±50 ms, y después del arreglo el tiempo que añade un nombre cabe dentro en todas las preguntas menos en la de 2 personas, donde son unos 110 ms. Una pregunta sin nombre hasta salió en -20. El mínimo es unos 14 ms por persona, que es calcular el embedding de la pregunta sin el nombre y compararlo con los vectores del chat, incluso con el modelo ya cargado.

## Qué te da esto

No hay nada que activar. Pregunta como siempre, por ejemplo:

```sh
wcat search all '¿dónde es nuestra cena de aniversario?'
```

Si alguno de los primeros 5 resultados tiene registros más nuevos que pueden cambiarlo, aparecen justo debajo, tanto en `--json` como en `--compact`, que es lo que leen los agentes. Si la pregunta tiene el nombre de una persona con la que tienes un chat privado, los primeros resultados de ese chat salen arriba. Si `later` molesta, `--no-later` lo apaga, y el orden de los resultados no cambia. `--quick` no lo tiene, es la búsqueda mientras escribes, solo por palabras.

Todo esto está en wcat 3.10.0 y posteriores, para actualizar:

```sh
wcat upgrade
```

## Lo que no medí

- Todo es una sola persona sintética, y los 42 registros los escribió un solo autor. `later` tuvo 5 preguntas, los nombres 6, y con otra redacción los números pueden moverse en varias preguntas.
- Con un agente solo probé `later`, un modelo con 3 datos que cambiaron, y leyó la salida del borrador en Python, no la de wcat. Ningún agente leyó las páginas con la regla de nombres. Tampoco comprobé si las fechas de cada resultado le bastan a un agente para ver por su cuenta qué es más nuevo.
- Datos reales. No sé con qué frecuencia `later` trae ruido en un almacén real con chats largos y muchas notas.
- Una corrección escrita más de 30 días después del registro viejo, o con palabras que no comparten ninguna palabra rara con él, `later` no la encuentra.
- Si varios contactos comparten apellido (aquí "Feng" lo tienen 4), la búsqueda toma los 2 más recientes, y pueden no ser las personas correctas. Un contacto guardado con un apodo se busca como un nombre, salvo que la palabra esté en la lista.
- La regla de nombres no consulta el servidor del mensajero, solo el archivo local.

Los números, los scripts y las preguntas están en cli-testing (en inglés): [la prueba simple](https://github.com/WireCatLabs/cli-testing/blob/main/performance/memory/stale-facts/simple-check/README.md), [`later`](https://github.com/WireCatLabs/cli-testing/blob/main/performance/memory/stale-facts/later/README.md) y [el chat con la persona](https://github.com/WireCatLabs/cli-testing/blob/main/performance/memory/stale-facts/person/README.md). WireCat está en [wirecat.dev](https://wirecat.dev). Si con tus datos `later` mete más ruido que ayuda, escríbeme con las preguntas, quiero verlas.
