---
title: Búsqueda híbrida para un agente que pregunta con frases enteras
description: "Con una pregunta escrita como frase entera, la búsqueda por palabras de wcat no encontraba ningún mensaje en 33 de 65 preguntas. Qué cambié, qué dio cada paso y qué no ayudó, desde un diccionario de sinónimos hasta los trozos de conversación."
seoTitle: "Búsqueda híbrida BM25 para agentes de IA: frases enteras"
seoDescription: "BM25, raíces, vectores de EmbeddingGemma y RRF en 65 preguntas reales. Por qué las palabras no encontraban nada con una frase entera y cómo lo arreglé."
date: 2026-12-22
tags: [search, ai-agents, benchmarks]
cover: ./cover.jpg
coverAlt: "Words 33 → 1, preguntas en las que la búsqueda por palabras no encontró nada. Una tarjeta oscura con una tabla por pasos, y un gato de tinta con delantal azul que duerme sobre una carpeta en su borde"
author: viacheslav-ptsarev
draft: true
---

Hago una búsqueda híbrida para agentes de IA (por palabras y por significado a la vez), y comprobé qué le pasa cuando un agente le manda una pregunta como frase entera. En mi archivo de Telegram de 10 años, un agente con la nueva versión de [wcat](/es/docs/wcat) respondió bien 63 de 79 preguntas (bien quiere decir que los dos jueces lo dieron por correcto). Con la versión publicada de wcat fueron 58, con qmd 55. La nueva versión incluye una búsqueda por palabras rehecha, que antes casi no encontraba nada con una pregunta entera.

En resumen:

- wcat busca mensajes por palabras y por significado (vectores de EmbeddingGemma), y luego junta las dos listas en una con RRF.
- Apagué la parte de significado y pasé 65 preguntas tal cual. La búsqueda por palabras no devolvió ningún mensaje en 33 de ellas, y tenía el mensaje con la respuesta entre sus 100 primeros solo en 16. O sea, "palabras más significado" era en la práctica solo significado.
- Ahora una frase de 4 o más palabras con contenido se lee como pregunta. Las palabras vacías se quitan, los mensajes se ordenan por raíces, y las dos listas votan por un mensaje. Solo 1 de 65 preguntas sigue sin nada por palabras, y el mensaje con la respuesta está entre los 100 primeros de la búsqueda por palabras en 40.
- La escritura en el otro alfabeto (zendesk y зендеск) añadió un poco más.
- Un diccionario de sinónimos y los trozos de conversación como lista aparte no ayudaron, y no están en la versión. También quité el plegado por chat de la página: una página de 20 resultados en orden mostraba más respuestas.

63 de 79 es toda la nueva versión. Frente a la publicada también cambiaron la página de resultados, el skill, `messages show` y mucho más, así que no medí qué parte de esos +5 viene de la búsqueda por palabras. Y la diferencia sigue dentro del ruido: la prueba pareada da p = 0.30, cada pregunta se pasó una vez, y no volví a pasar qmd, que conserva sus 55 de la prueba anterior. Todo sobre esa prueba está en [search-page-shape](https://github.com/WireCatLabs/cli-testing/blob/main/performance/agents/search-page-shape/README.md).

## De qué está hecha la búsqueda de wcat

`wcat search all '<consulta>'` busca en mensajes, correo y notas. Para los mensajes tiene 2 listas de candidatos.

**Palabras.** Un índice de texto completo de SQLite con las palabras tal como se escriben y un segundo índice de raíces (el stemmer Snowball corta las terminaciones, así que distintas formas de una palabra coinciden). Los mensajes se ordenan por bm25. Es la fórmula habitual de búsqueda de texto completo: cuanto más rara es una palabra en la base y más veces sale en un mensaje, más arriba va el mensaje.

**Significado.** Cada mensaje tiene un vector de EmbeddingGemma, que los calcula en local con la GPU integrada del portátil. La consulta también se convierte en un vector, y se buscan los más cercanos.

Luego las listas se juntan con RRF (reciprocal rank fusion). Cada lista le da un voto a un mensaje, mayor cuanto más arriba está en ella, y los votos se suman. Un mensaje que encontraron tanto las palabras como el significado sube por encima de los que encontró solo uno. Más sobre los índices en [arquitectura de la búsqueda](/es/docs/search-architecture).

El agente decide qué manda a la búsqueda, y puede ser 2-3 palabras clave o una pregunta casi como la hizo una persona. Quería saber qué hace la búsqueda con el segundo caso, porque desde fuera no se ve. El agente solo recibe una página y responde a partir de ella.

## Las palabras no encontraban nada en la mitad de las preguntas

Los datos son mi Telegram: 954 242 mensajes en 376 chats, de 2016 a noviembre de 2026. Las preguntas son las mismas que en la [prueba con datos reales](https://github.com/WireCatLabs/cli-testing/blob/main/performance/agents/memory-real-r1/README.md), tal como las hago yo, con erratas y sin nombrar el chat. Para esta comprobación tomé las 65 preguntas cuya respuesta está en los chats. El post solo tiene totales. Las preguntas y los chats se quedan conmigo.

Lo comprobé sin agente y sin LLM, solo corría el modelo local de los vectores. Tomé una copia de la base de solo lectura y sin red, y mandé cada pregunta a la búsqueda tal cual. Para cada pregunta miré en qué puesto de cada lista estaba el mensaje con la respuesta. No interviene ningún modelo de lenguaje, así que una pasada no cuesta nada, y la repetí después de cada cambio.

Medí en una versión de la rama con los cambios de la página, antes de los cambios de la búsqueda por palabras. La primera pasada dio esto (puesto del mensaje con la respuesta, de 65 preguntas):

| Lista | Entre los 10 primeros | Entre los 100 primeros | Vacía |
| --- | ---: | ---: | ---: |
| solo significado | 45 | 57 | 0 |
| solo palabras, como las busca wcat | 9 | 16 | 33 |
| lista final de wcat | 45 | 58 | 0 |

La lista final es casi igual a la de significado. Con una pregunta entera, la búsqueda híbrida funcionaba como una búsqueda vectorial pura, y las palabras no añadían nada.

Pero las respuestas estaban en el índice. Pasé aparte una consulta simple sobre el índice de raíces, las mismas palabras unidas con OR, y ahí el mensaje con la respuesta estaba entre los 100 primeros en 40 preguntas. O sea, era la propia búsqueda de wcat la que no llegaba a ellas.

La causa estaba en cómo decidía wcat si un texto es una pregunta. Era pregunta un texto con una palabra interrogativa de una lista, y solo con signo de interrogación o con esa palabra al principio. "Почему" (por qué) no estaba en la lista. Todo lo demás se leía como palabras clave, y las palabras clave necesitan todas las palabras en un mismo mensaje. Así se leyeron 36 de 65 preguntas, y las 33 vacías estaban entre ellas, porque todas las palabras de una pregunta larga casi nunca están en un mismo mensaje. Y aun cuando un texto contaba como pregunta, las palabras vacías ("и", "что", "это", en ruso "y", "qué", "esto") también contaban, y un mensaje que coincidía solo en una de ellas quedaba por encima de un mensaje con las raíces correctas.

## Una frase se lee como pregunta

Son 3 cambios, todos en [cli-core #3918](https://github.com/WireCatLabs/cli-core/pull/3918). Todas las cifras de abajo, cómo se midieron y los scripts están en [retrieval-lanes](https://github.com/WireCatLabs/cli-testing/blob/main/performance/agents/retrieval-lanes/README.md).

1. Un texto de 4 o más palabras con contenido ahora se lee como pregunta, con o sin signo de interrogación. 3 palabras o menos siguen siendo búsqueda por palabras clave, igual que las consultas entre comillas, con operadores o con `--exact`.
2. Las palabras vacías ya no participan en la búsqueda, y los candidatos se ordenan por el bm25 de las raíces. Un mensaje con un solo "esto" que coincide ya no sube arriba.
3. Si un mensaje lo encontraron las palabras y el significado, se suman los votos de las dos listas. Antes, para una pregunta, se tomaba solo el mayor de los dos. Con las palabras nuevas y un solo voto, habría 40 preguntas entre los 10 primeros. Con los votos sumados, 47.

| Paso | Lista final, 10 primeros | Palabras, 10 primeros | Palabras, 100 primeros | Palabras, vacía | Búsqueda más lenta |
| --- | ---: | ---: | ---: | ---: | ---: |
| antes | 45 | 9 | 16 | 33 | 22 s |
| frase como pregunta, raíces, votos sumados | 47 | 26 | 40 | 1 | 9 s |
| más el otro alfabeto | 48 | 28 | 40 | 1 | - |

El tiempo de la tabla es la búsqueda de mensajes más lenta de las 65 preguntas, antes y después de los cambios, en la versión todavía sin el otro alfabeto. La mediana fue 3.7 s y 3.3 s. La máquina es compartida y su carga variaba mucho: el mismo código dio un máximo de 12.7 s en otra pasada, así que los tiempos son aproximados. En la última versión la más lenta tardó 14 s. Volví a medir esa pregunta en las dos versiones seguidas, y las dos dieron unos 11 s. La búsqueda por palabras sola también se hizo más rápida, su caso más lento pasó de 16 s a 7 s.

Una pregunta sigue sin nada, y la causa probable es una barra en su texto: la búsqueda lee lo que hay entre barras como una expresión regular. Es un error aparte. Lo anoté y todavía no lo he tocado.

La lista final ganó menos que las palabras, y es lo normal, porque la lista de significado ya encontraba la mayoría de las respuestas. Los 100 primeros se quedaron en 58, la ganancia está arriba de la lista. 2 preguntas empeoraron (la respuesta bajó), y no ajusté nada para ellas.

## Latino y cirílico

En los chats la misma palabra se escribe de formas distintas, zendesk y зендеск, nombres de servicios, etc. Ahora, para cada palabra con contenido de una pregunta, la búsqueda también toma su escritura en el otro alfabeto, pero solo si esa palabra existe en el índice de la base. Los mensajes encontrados por la otra escritura reciben medio voto.

Para cada una de las 65 preguntas había al menos una escritura así en la base. Y en 6 preguntas el mensaje con la respuesta tenía solo la otra escritura, no la palabra de la pregunta. Las palabras entre los 10 primeros pasaron de 26 a 28, la lista final de 47 a 48. En la lista final 10 preguntas se movieron 1-2 puestos, 5 hacia arriba y 5 hacia abajo, así que la ganancia es pequeña.

Pensaba que el otro alfabeto solo hacía falta para palabras que parecen nombres (letras latinas en una pregunta en ruso, mayúsculas). Escribí esa regla antes de la pasada, y empeoró las cosas: palabras entre los 10 primeros 28 → 26, lista final 48 → 47. A veces una respuesta depende de una palabra corriente en minúsculas, así que todas las palabras conservan su otra escritura.

## Lo que no ayudó

**Un diccionario de sinónimos.** Quería comprobar si los sinónimos ayudan en una búsqueda amplia, por ejemplo cuando hay que encontrar personas por lo que escribieron. Tomé YARN, un tesauro ruso abierto. Tras un filtro (solo entradas de una palabra) tiene 40 155 grupos de sinónimos, 0.5 MB comprimido, y carga en unos 0.2 s. El proyecto no se actualiza desde 2018 y está hecho por voluntarios, así que tiene "mano" junto a "estilo".

Probé 2 variantes. Cuando un sinónimo le daba a un mensaje un cuarto de voto, 6 respuestas de la lista final bajaron y ninguna subió, una cayó del 1.er puesto al 86. Los mensajes que las palabras ya habían encontrado recibían además un voto por un sinónimo común y adelantaban a la respuesta. Cuando los sinónimos solo añadían mensajes que las palabras no habían encontrado, no se movió nada, y la búsqueda fue más lenta, cerca de medio segundo. Además, los sinónimos solo funcionan con una pregunta, y una búsqueda corta de 2-3 palabras, que es probablemente la que se usaría para buscar personas, nunca llega a ellos. Así que lo descarté.

**Trozos de conversación como tercera lista.** Además de los vectores de mensajes, wcat tiene vectores de trozos de conversación, unos cuantos mensajes seguidos. Por sí solos son fuertes: algún trozo con la respuesta está entre los 100 primeros en 55 de 65 preguntas. Los añadí a RRF como tercera lista, y los 10 primeros bajaron de 47 a 41. Las dos listas de vectores suelen estar de acuerdo entre sí, así que lo que encontraba el significado recibía 2 votos y enterraba lo que solo encontraban las palabras. En 5 preguntas una respuesta que las palabras ponían en el puesto 1-5 bajó al 17-99.

Luego dejé que los trozos solo rellenaran huecos, es decir, que añadieran mensajes que no estaban en ninguna lista, con medio voto. No se movió ni un puesto en las 65 preguntas. Casi siempre que un trozo contiene la respuesta, las palabras o los vectores de mensajes ya encuentran ese mensaje. Una simulación rápida en Python prometía +1 para el voto completo de los trozos, y la versión real perdió 6, así que ahora uso una simulación solo para ver si un cambio puede mover una respuesta.

**El plegado por chat.** La página mostraba 3 resultados por chat (5 del mejor) y plegaba el resto en una línea "+N more" con un comando que los lista. La idea era que un chat ruidoso no llenara la página. En 65 preguntas la respuesta se veía en 55 páginas con 20 resultados en orden sin más, y en 50 con el plegado, la cifra más baja de todas las variantes de página (un plegado más suave dio 54, 10 en orden 52, y entre los 10 primeros todas empatan en 48). Y el agente nunca desplegó el plegado, y con él la respuesta llegó al agente en 4 sesiones de 7, con la página de 20 resultados en las 7 (en 7 preguntas donde el plegado escondía la respuesta). Así que lo quité, la página ahora son 20 resultados en orden, detalles en [search-page-shape](https://github.com/WireCatLabs/cli-testing/blob/main/performance/agents/search-page-shape/README.md).

Otras 4 preguntas no las encuentra ninguna lista, ni el mejor trozo de conversación, cuando la consulta es la propia pregunta. El orden no arregla eso, ahí el agente necesita otra consulta, por ejemplo un nombre.

## Lo que no medí

- Qué parte de 63 de 79 es de la búsqueda por palabras. La misma versión cambió mucho más, y no volví a pasar qmd. El agente y el modelo fueron los mismos en todo (Hermes con gpt-5.6-terra).
- Las consultas del propio agente. En la comprobación de listas la consulta siempre es la pregunta tal cual, una por pregunta, y un agente suele escribir sus propias palabras y buscar varias veces.
- Cómo cambia la página nueva sin plegado los números de las listas. Las tablas de arriba salen de versiones que todavía tenían el plegado, y las listas ahí se cuentan después de él.
- Una comprobación con preguntas nuevas. Elegí cada variante con las mismas 65 preguntas, y algunas ya se habían usado antes al ajustar la búsqueda de tg.
- Datos de otras personas y otras fuentes. Una persona, solo Telegram.
- Mensajes sin texto. 3 mensajes con respuesta no tienen texto, y ninguna lista los encontrará.

Todo esto ya está en la rama principal de cli-core y sale con la próxima versión de cli-core, y llega a wcat con la próxima versión de wcat. Si también tienes una búsqueda híbrida para agentes, yo la comprobaría igual: apaga la parte de significado y mira qué devuelven las palabras con una pregunta entera.

Si lo pruebas con tu propia búsqueda, escríbeme con los números que te salgan.
