---
title: El reranker nunca vio el mensaje que estaba puntuando
description: En uno de mis chats, en 18 de 119 pares con respuesta, el reranker puntuaba el mensaje al que se respondía y no el mensaje encontrado. Recorté ese mensaje a 300 caracteres, todas las respuestas siguieron en su sitio y la búsqueda ahora gasta alrededor de un 40% menos de tiempo de CPU.
seoDescription: En 18 de 119 pares, el reranker puntuaba el mensaje respondido y no el encontrado. Recortarlo a 300 caracteres ahorró un 40% de CPU sin perder respuestas.
date: 2026-12-05
tags: [search, benchmarks]
cover: ./cover.jpg
coverAlt: "Reranker 40%, menos tiempo de CPU. Una tarjeta oscura con una tabla, Respuestas en top 5, CPU, y un gato de tinta con delantal azul que tumbado sobre la tarjeta mira una nota que sostiene un ratón"
author: viacheslav-ptsarev
series: laptop-search
draft: false
---

El reranker de la búsqueda de WireCat en un archivo de mensajería a veces puntuaba un mensaje distinto del que había encontrado. Cuando en un chat alguien respondía a un mensaje largo, ese mensaje ocupaba toda la ventana del modelo, y el mensaje encontrado ni se llegaba a leer. Recorté el mensaje al que se responde a 300 caracteres, y ahora `search messages --discover` en las CLI tg y max de WireCat siempre ve al menos el principio del mensaje encontrado, con alrededor de un 40% menos de tiempo de CPU. Esta es la segunda parte sobre la búsqueda en un portátil. Lo vi mientras aceleraba el reranker en [la primera](/es/blog/making-a-reranker-fast).

`--discover` primero busca candidatos por significado y por palabras, y después un modelo pequeño (el reranker) lee los 50 primeros y los ordena. Lee la pregunta y un trozo de texto cada vez y le da una puntuación a ese par.

Un mensaje de chat suele ser demasiado corto por sí solo. "Sí, envíalo el viernes" no significa nada sin el mensaje al que responde. Por eso el trozo para el reranker se construía así: el chat, el autor y la fecha, luego el mensaje al que se responde y, al final, el mensaje encontrado. El modelo lee como mucho 512 tokens, y lo que pasaba de ahí se recortaba por el final.

## La ventana terminaba antes del mensaje encontrado

El mensaje al que se responde iba primero y el encontrado al final. Cuando el primero era largo, el recorte se llevaba el final, y al final estaba justo el mensaje encontrado.

En uno de mis chats reales pasó en 18 de los 119 pares con respuesta, más o menos uno de cada siete. En esos pares el mensaje al que se responde ya era más largo que la ventana, así que el reranker lo puntuaba a él y no al mensaje encontrado.

Nada parecía roto, porque las respuestas a mis preguntas de control seguían arriba, y un mensaje y su respuesta suelen tratar de lo mismo. Me di cuenta solo al contar los tokens de cada par.

## Por qué el conjunto de prueba no lo detectó

Mi conjunto sintético de evaluación también tiene respuestas, pero su par más largo no llega a 256 tokens y su mediana es 38. Los pares reales tienen una mediana de 153 tokens, y uno de cada diez supera los 762. Con mensajes tan cortos el mensaje al que se responde no puede llenar la ventana.

## 9 formas de recortar la entrada

Pasé por ese chat mis 6 preguntas de control con 9 formas de entrada, 2 veces cada una. La tabla muestra 6, las otras 3 las combinan con un recorte a 256 tokens. Conté las preguntas que mantienen una respuesta directa entre las 5 primeras y el tiempo de CPU por llamada a `--discover`, sumando todos los hilos. La máquina estaba ocupada con otro trabajo, por eso comparé tiempo de CPU y no tiempo de reloj, y los segundos aquí son mayores que en la primera parte.

| Entrada | Respuesta directa entre las 5 primeras | CPU por llamada |
| --- | ---: | ---: |
| Mensaje al que se responde, luego el encontrado, recorte a 512 tokens (antes) | 6 de 6 | 27.1 s |
| Recorte a 256 tokens | 6 de 6 | 16.3 s |
| Recorte a 128 tokens | 6 de 6 | 12.9 s |
| Mensaje encontrado, luego el mensaje al que se responde | 6 de 6 | 22.6 s |
| **Mensaje al que se responde recortado a 300 caracteres, luego el encontrado** | **6 de 6** | **16.0 s** |
| Sin el mensaje al que se responde | 5 de 6 | 14.9 s |

Sin el mensaje al que se responde se perdió una respuesta, así que el contexto hace falta. Recortar a 256 o 128 tokens también mantuvo las respuestas aquí, pero sigue cortando por el final, y un mensaje al que se responde lo bastante largo vuelve a empujar fuera el encontrado.

Recortar solo el mensaje al que se responde, a 300 caracteres, mantuvo todas las respuestas, y con ello el principio del mensaje encontrado siempre entra en la ventana. Además dejó la mayor cantidad de mensajes pertinentes entre los 5 primeros (26 de 30, respuestas directas y de contexto juntas) y gastó alrededor de un 40% menos de tiempo de CPU. Los mismos 300 caracteres más un recorte a 256 tokens salieron un poco más baratos (15.3 s), pero en el conjunto con mensajes largos 256 tokens pierden respuestas.

## Qué cambió

Desde finales de octubre la búsqueda recorta el mensaje al que se responde a 300 caracteres antes de construir el par. El chat, el autor y la fecha cuentan dentro de esos 300 caracteres, así que del mensaje queda un poco menos. El reranker siempre lee el principio del mensaje encontrado, con lo suficiente del mensaje al que se responde para saber a qué responde. En una versión con este cambio y el ONNX Runtime nativo de la primera parte lo comprobé otra vez en una copia de mi archivo. Las 6 preguntas tuvieron respuesta directa entre las 5 primeras, y la versión nativa y WebAssembly coincidieron en 29 de 30 resultados.

Después monté un conjunto sintético con mensajes largos, de hasta 7 KB, donde en la mayoría de las preguntas la respuesta está a propósito más allá de los primeros mil bytes. Para chats reales es un caso demasiado duro, pero prueba bien un recorte a menos tokens. Ahí, recortar a 256 tokens perdió 3 respuestas de 33 y a 128 tokens 6, así que mantuve 512 tokens. Recortar el mensaje al que se responde a 300 caracteres en ese conjunto ni ayudó ni empeoró, el resultado fue el mismo que con el mensaje entero. Y aun con 512 tokens se recortaron 598 de 2 100 pares, así que el reranker sigue sin leer el final de un mensaje encontrado muy largo. Sobre todo por eso, con mensajes largos hay bastantes menos respuestas entre las 3 primeras, 48% frente a 81% en el conjunto de mensajes cortos.

6 preguntas en un chat es una muestra pequeña, así que yo no me apoyaría en las cifras exactas. Pero si montas la entrada de un modelo con varios trozos, te recomendaría contar los tokens de cada par y mirar qué se recorta.

## Lo que no medí

- Tiempo de reloj para cada forma de entrada. La máquina estaba ocupada, por eso la tabla solo tiene tiempo de CPU, y el tiempo de todo el comando después de la publicación está en la primera parte.
- Otros chats. La medición con datos reales es de un chat y 6 preguntas.
- Comparé las formas de entrada en una versión donde la forma se cambiaba con variables de entorno, y ese cambio nunca se publicó. Las respuestas se puntuaron con valoraciones anteriores, y 1 o 2 resultados nuevos en las formas más cortas quedaron sin puntuar.

## Enlaces

- Las mediciones, la configuración y los scripts: [velocidad del reranker, "Reranker input"](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/rerank-speed/README.md#reranker-input-how-much-of-the-replied-to-message).
- [El conjunto con mensajes largos en cli-testing](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/evidence-pipeline/README.md#cancelled-decisions-and-long-messages).
- De mis mensajes reales aquí solo hay totales, las preguntas y las filas por pregunta siguen siendo privadas.

Si la entrada de tu reranker también está pegada a trozos y se recortó otra cosa, escríbeme, me interesa comparar.
