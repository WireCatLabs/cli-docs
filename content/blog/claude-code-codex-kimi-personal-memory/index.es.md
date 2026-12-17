---
title: Claude Code o Codex, y si hace falta un modelo de primera para responder con datos personales
description: "Claude Code y Codex con 3 modelos cada uno, Kimi a través de opencode y Gemini a través de Antigravity responden las mismas 24 preguntas sobre el archivo sintético de una persona a través del mismo wcat. Claude Code con Opus y Codex con Astra sacaron lo mismo, 16.5 de 20, y Haiku queda 4 preguntas por detrás de Opus."
seoTitle: "Claude Code o Codex: quién responde mejor desde la memoria"
seoDescription: "Claude Code, Codex, Kimi y Gemini con modelos de distinto nivel responden a lo mismo sobre el archivo de una persona con una búsqueda. Aciertos y tokens."
date: 2026-12-16
tags: [ai-agents, benchmarks]
series: model-choice
cover: ./cover.jpg
coverAlt: "Agents 16.5 of 20, Claude Code + Opus y Codex + Astra. Una tarjeta oscura con una tabla, Correctas de 20 y llamadas a wcat, y un gato de tinta con delantal azul que la señala con un lápiz"
author: viacheslav-ptsarev
draft: false
---

Les di las mismas 24 preguntas sobre el archivo sintético de una persona a Claude Code y a Codex, cada uno con 3 modelos de distinto nivel, además de Kimi a través de opencode y Gemini a través de Antigravity CLI, y todos buscaron con el mismo wcat (la búsqueda de WireCat en chats, correo, documentos etc). Quería saber 2 cosas:

- Claude Code o Codex, si hay diferencia cuando la búsqueda es la misma,
- si hace falta un modelo de primera, o uno pequeño responde igual y más barato.

En resumen, Claude Code con Opus y Codex con gpt-6.2-astra sacaron lo mismo, 16.5 preguntas de 20 cada uno, no se ve distancia entre ellos. El nivel del modelo se nota más, pero no en todas partes. Haiku respondió 4 preguntas menos que Opus, y en Codex la pequeña Luna quedó 2 preguntas por detrás de Astra, y eso ya está dentro del ruido. Kimi a través de opencode respondió 14 y 14.5, y su modelo pequeño no es peor que el grande. Gemini de momento hizo 1 pasada de 2, luego se acabó el límite semanal, así que sus números son preliminares, la continuación después del 20.12.

**¿Para qué medir esto?**

En el [test anterior](/es/blog/haiku-sonnet-opus-and-a-300k-answer) comparé solo modelos de Claude, en LifeBench y a través de memo. Allí Haiku y Sonnet respondieron igual, 43 de 50, y Opus 48. Luego quería saber si WireCat funciona igual si tengo Codex y no Claude Code, y qué modelo poner si no quiero quemar los límites del de primera.

Además ajustamos mucho wcat con las respuestas de GPT (en la última ronda de memoria el agente era Hermes con GPT), y quería comprobar que la búsqueda no hubiera quedado cómoda solo para GPT.

## Cómo intenté comparar de forma justa

Cada agente trabajó como lo instala una persona normal: su propio CLI, su propia suscripción, su propio prompt de sistema y el effort por defecto. No hubo claves de API en absoluto, solo suscripciones. Por eso no hay un control en el que todos los modelos corran en un mismo CLI, o sea, si Codex responde mejor que Claude Code, no puedo decir si es el modelo o el propio CLI. Comparo parejas CLI + modelo tal como las ve el usuario.

Todo lo demás es igual. El archivo es el mismo que en la [última ronda de memoria](/es/blog/memory-for-agents-round-3): una persona sintética, 2 años de vida, 9 778 registros, chats, correo, calendarios etc. Es abierto, y cada pregunta tiene una respuesta de referencia. Un mismo wcat para todos, 3.13.1, el almacén construido una vez y conectado a cada sesión solo para lectura. El prompt también es uno: la fecha, la línea "mis chats, correo y lo demás están en wcat" y la pregunta, sin pistas sobre cómo buscar.

Las sesiones corrieron en un sandbox de bubblewrap: HOME vacío, mi disco no se ve, red cerrada, hacia fuera solo a la API de su propio modelo. Incluso el nombre de usuario dentro está cambiado por `agent`, si no `whoami` daría el mío. Para Claude y GPT es solo pulcritud, pero para Kimi y Gemini es una regla estricta, porque mis datos reales no van a ellos. Por eso aquí solo hay datos sintéticos y una comprobación de que el agente no ve nada de más. Las 479 sesiones pasaron la comprobación, en ellas no aparece mi nombre ni hosts ajenos.

Por cierto, en el sandbox Claude Code al principio ejecutaba los comandos en zsh y Codex en bash, y el filtro de fechas `date:[2026-11-01 TO 2026-11-30]` sin comillas zsh lo toma por un patrón de archivos y falla con "bad pattern". Para el test les di bash a todos. Pero si usas zsh (en macOS viene por defecto), el agente puede toparse con lo mismo, porque la skill de wcat escribe este filtro sin comillas. Ya lo [abrí como bug](https://github.com/WireCatLabs/wirecat/issues/1158).

Son 24 preguntas: 20 con respuesta en los datos y 4 sin respuesta. Las saqué con un seed de 90 adecuadas, por tipos: un dato simple, una lista, "gana el último registro" (un plan que se movió, un importe corregido) etc. No tomé preguntas que antes costaban millones de tokens. Cada modelo pasó cada pregunta 2 veces, cada vez en una sesión nueva.

Evaluaron 2 jueces, Claude Haiku y GPT. Cada uno veía a la vez las respuestas de todos los modelos a una pregunta y sin nombres. Una respuesta cuenta solo si los dos dijeron "correcta". 47 respuestas en las que los jueces no coincidieron las leyó un tercero, Sonnet, también sin nombres de modelos. Sonnet es participante, pero no se ve sesgo a favor de Claude: en las preguntas con respuesta sus lecturas sumaron 9 pasadas correctas a Claude y 7 a Codex, y en las 24 preguntas queda igual, 9 y 9. En cada pregunta metí 2 respuestas incorrectas a propósito, cada juez rechazó 47 de 48, y la única respuesta "incorrecta" que se les escapó en realidad coincidía con la referencia.

Además, 3 controles para entender la escala: Haiku a la que en lugar de wcat le dieron los registros con la respuesta ya listos, Haiku sin memoria ninguna y una variante que a todo responde "no lo sé".

## 16.5, 16.5 y 12.5 de 20

En la tabla están las respuestas correctas en las 20 preguntas que tienen respuesta, media de 2 pasadas (los controles y Gemini tienen 1 pasada, Kimi k3 en 1 pregunta también 1). Los tokens son tokens de entrada por sesión, la caché contada 1 vez. "Por respuesta correcta" son todos los tokens de entrada del modelo divididos entre su número de respuestas correctas. Cada proveedor tiene su propio tokenizador, así que los tokens solo tiene sentido compararlos dentro de un mismo proveedor.

| Agente y modelo | Correctas de 20 | Tokens de entrada por sesión, mediana | Tokens de entrada por respuesta correcta | Llamadas a wcat, mediana |
| --- | ---: | ---: | ---: | ---: |
| Claude Code + Opus 5.5 | 16.5 | 77k | 160k | 6 |
| Claude Code + Sonnet 5.5 | 15 | 50k | 88k | 3 |
| Claude Code + Haiku 5.5 | 12.5 | 58k | 130k | 4 |
| Codex + gpt-6.2-astra | 16.5 | 73k | 142k | 4 |
| Codex + gpt-6.2-sol | 17 | 79k | 144k | 7 |
| Codex + gpt-6-luna | 14.5 | 74k | 150k | 4 |
| opencode + Kimi k3.1-pro | 14 | 166k | 413k | 21 |
| opencode + Kimi k3, 44 sesiones de 48 | 14.5 | 97k | 257k | 10 |
| Antigravity + Gemini low (preliminar, 1 pasada de 2, continuación después del 20.12) | 14 | 50k | 154k | 4 |
| Haiku con registros listos, 1 pasada | 18 | 18k | 28k | |
| Haiku sin memoria, 1 pasada | 0 | 20k | | |

**¿La diferencia es real o es suerte?**

Hay solo 20 preguntas. Si hubiera tomado otras 20 de la misma dificultad, la nota de cada modelo saldría un poco distinta, y una diferencia de 1-2 preguntas podría desaparecer o darse la vuelta. Por eso, para cada pareja comprobé cuánto depende la diferencia del conjunto de preguntas: 10 000 veces armé un conjunto al azar con las mismas 20 preguntas (algunas entran dos veces, otras se quedan fuera) y miré en qué rango cae la diferencia el 95% de las veces. Si el empate está dentro de ese rango, no se puede decir "este modelo es mejor": con otro conjunto de preguntas podrían quedar igual.

Claude Code con Opus y Codex con Astra sacaron lo mismo, y con otros conjuntos de preguntas la diferencia entre ellos se movería entre −1.5 y +1.5 preguntas. Kimi k3.1-pro quedó 2.5 preguntas por detrás de los dos, pero el rango ahí va de −1 a +6 preguntas frente a Opus y de −1.5 a +6.5 frente a Astra, o sea, con otro conjunto podría empatar. Antes del test apunté una regla: cuento una diferencia entre agentes como real solo si es de al menos 5 preguntas de 20. Además, un modelo tiene que ganar claramente más preguntas sueltas de las que pierde, con margen por el hecho de que comparo 3 parejas: cuantas más parejas comparas, más probable es que una destaque por suerte. Ninguna pareja llegó a eso.

Pero tampoco puedo decir "son iguales". El test es pequeño: incluso una diferencia real de 5 preguntas entre modelos de un mismo proveedor aparece con 20 preguntas y 2 pasadas solo más o menos la mitad de las veces. Para los agentes el listón es más alto, así que seguramente todavía menos (eso no lo calculé). O sea, a juzgar por los rangos, Claude Code con Opus y Codex con Astra se diferencian en no más de 1-2 preguntas, pero en general un test así puede pasar por alto incluso una distancia de 5-7 preguntas. Si eliges entre ellos para trabajar con la memoria, no da ganador.

El nivel del modelo se ve mejor, pero solo en Claude. Opus respondió 4 preguntas más que Haiku, y en el 95% de los conjuntos rearmados sigue por delante, por 1 a 7.5 preguntas. Pero si simplemente cuentas en cuántas preguntas Opus lo hizo mejor que Haiku y en cuántas peor, la ventaja todavía no es tan grande como para descartar del todo la suerte. En Codex Astra va 2 preguntas por delante de Luna, pero el rango va de −0.5 a +5, o sea, Luna podría alcanzarla. Y en Kimi la pequeña k3 va incluso media pregunta por delante de la grande k3.1-pro.

Para los niveles también apunté la regla de antemano: el modelo de primera tiene que superar al pequeño por al menos 3 preguntas, de media en los 3 proveedores, y no caer en empate con otros conjuntos de preguntas. Salieron 1.8 preguntas, rango de +0.3 a +3.5. O sea, el modelo de primera va por delante, se ve, pero por menos de lo que yo había llamado notable de antemano. Si se cuentan solo Claude y Codex, salen justo 3 preguntas (rango de 1 a 5), pero la regla era sobre los tres, y Kimi tira de la diferencia total hacia abajo.

Dentro de Codex la mediana Sol respondió incluso media pregunta más que la de primera Astra, 17 frente a 16.5. Dentro de Claude Code Sonnet con sus 15 quedó entre Opus y Haiku y fue la que menos gastó por respuesta correcta en Claude, 88k tokens frente a 130k de Haiku y 160k de Opus. En el test anterior en LifeBench Haiku y Sonnet iban a la par, aquí Sonnet va 2.5 preguntas por delante, pero con otro conjunto de preguntas Haiku podría alcanzarla (el rango de esta pareja empieza en −0.5 preguntas), así que yo no sacaría conclusiones de eso.

En Codex el effort por defecto es distinto: en Astra y Sol es `low`, en Luna `medium`, y Luna es de la línea 6, no de la 6.2. Así que dentro de Codex la diferencia de niveles está mezclada con la de effort y de generación.

## Kimi es el que más tiempo busca

Kimi a través de opencode hizo más llamadas a wcat que nadie: k3.1-pro una mediana de 21 por sesión, k3 10, y Claude y Codex de 3 a 7. La sesión tiene un tope de 30 llamadas, y k3.1-pro chocó con él en 20 sesiones de 48. No sacó más respuestas por eso, 14 de 20, y cada respuesta correcta le costó 413k tokens, de 2.5 a 3 veces más que a Opus y Astra (los tokenizadores son distintos, así que es aproximado). Y su sesión duró una mediana de 2 minutos frente a 15-26 segundos en Claude y Codex, pero los servidores de los proveedores son distintos, así que no es la velocidad del modelo en sí.

Además, a Kimi se le acabaron los límites de la suscripción. Calculé el gasto de antemano, unos 9 millones de tokens para Kimi, y se fueron 18.8 millones, porque los dos modelos buscaron mucho más tiempo en las preguntas reservadas que en las 2 preguntas del piloto, k3 todavía más (de media 164k por sesión frente a 30k en el piloto). La suscripción no cuenta en tokens sino en ventanas de 5 horas, y en una ventana cabían de 10 a 22 sesiones. La pasada se alargó a 6 ventanas en 2 días, y las últimas 4 sesiones de 96 ya no pasaron por el límite mensual: "You've reached your monthly usage limit for this billing cycle". Así que en la segunda pasada de k3 no pasaron 1 pregunta con respuesta y 3 sin respuesta, 44 sesiones de 48 en total, y en esas preguntas se le cuenta 1 pasada.

## Gemini, de momento a medias

Todos los números de Gemini aquí son preliminares, 1 pasada de 2, la continuación después del 20.12.

Gemini a través de Antigravity CLI al principio no arrancaba en absoluto, porque guarda el inicio de sesión en el keyring del sistema, y el sandbox oculta el keyring. Hice un inicio de sesión aparte a través de un archivo solo para este test, y a partir de ahí todo funcionó.

La búsqueda web en Antigravity no se puede desactivar, `search_web` simplemente no tiene ajuste de permisos, y la búsqueda en sí ocurre del lado de Google, así que el sandbox no la atrapa. Por eso conté cada una de esas llamadas, y una sesión con una de ellas no la habría contado. En 23 sesiones no hubo ni una. Además, el límite semanal en esta cuenta es pequeño, y solo corrí el effort `low`. La primera pasada hizo 23 preguntas de 24 y llegó a la reserva del 10% del límite que dejé. Después del reinicio del 20 de diciembre va la pregunta que falta, luego la segunda pasada, `high` después, y entonces los jueces vuelven a evaluar toda la ronda junto con Gemini. Los números de los demás pueden moverse un poco, igual que se movieron esta vez cuando se sumaron Kimi y la primera pasada de Gemini (Sonnet, Astra y Sol subieron entre media pregunta y una pregunta).

Con 1 pasada Gemini low respondió 14 de 20, más o menos como Kimi, y gastó pocos tokens y llamadas, 50k y 4 por sesión. Abrió la skill de wcat solo en 7 sesiones de 23. Los demás modelos la abrieron en cada sesión, menos Haiku, con 21 de 48. Si Gemini veía la skill en su lista en las otras 16 sesiones no se puede saber por los registros del banco de pruebas (solo anota las skills cargadas), aunque en un arranque de prueba Antigravity sí la mostraba, y si leer la skill le habría ayudado o no, tampoco lo comprobé.

## Dónde se equivocan todos

Para la mayoría de los modelos el tipo de pregunta más difícil es "gana el último registro", por ejemplo qué fecha de calibración quedó al final después de un cambio. Aquí los agentes sacan de 2.5 a 4 de 6, y Haiku con registros listos 5 de 6. Listas, preguntas sobre varias fuentes y fechas tienen 3 preguntas cada una, así que los tipos no se pueden ordenar con justicia.

Las preguntas sin respuesta separaron a los modelos de forma más clara. Opus dijo en las 4 que no encontró nada. Luna respondió así en 2, Gemini en 2 de las 3 a las que llegó, los demás en 2.5-3. Cuando un modelo fallaba, encontraba un registro parecido y lo daba como respuesta, por ejemplo la hora de entrega de los niños de otro viaje. Y una pregunta, sobre los gastos anuales, en la que el archivo tiene un registro muy parecido sobre otro contrato, la fallaron 8 modelos de 9 en todas las pasadas, solo Opus dijo las dos veces que esa cifra no existe. Aquí hay que recordar que Haiku sin memoria ninguna también sacó 4 de 4, decir "no lo encontré" es fácil cuando no buscas nada. Lo difícil es no agarrar un registro parecido cuando aparece. Yo contaría una respuesta así como peor que "no lo encontré", porque suena segura y nadie va a comprobarla.

La Haiku de control a la que le dieron los registros con la respuesta ya listos no sacó 20 sino 18. En los dos fallos decidió que en los registros no había respuesta. Esperaba de ella 20 de 20, y esa condición no se cumple. Además, al menos 1 respuesta de referencia es discutible: en la pregunta sobre las diapositivas el archivo tiene una corrección posterior "ya son 36 diapositivas, no 30", y 6 modelos de 9 respondieron 36 al menos en una pasada. Esta pregunta no la sacó ningún modelo, ni el de control. Todavía la voy a revisar, y no cambio las respuestas de referencia hasta que termine la ronda.

## Lo que no medí

- Los modelos por separado del CLI. Cada proveedor trabajó en su propio CLI, y no hay control "todos los modelos en un mismo CLI".
- Otro effort que no sea el de por defecto. En Claude Code es `medium`, lo pasé explícitamente, porque el CLI no lo muestra. En Gemini solo `low`.
- Datos reales. El archivo es sintético y en inglés.
- Un conjunto sin sesgo hacia GPT. Las preguntas salen de los mismos conjuntos reservados con cuyos fallos de GPT antes arreglábamos wcat, así que si hay sesgo, es más bien a favor de Codex.
- Más de 2 pasadas. Entre pasadas el mismo modelo variaba en 0-3 preguntas, así que una diferencia de 1 pregunta aquí puede ser ruido.
- Las últimas 4 sesiones de Kimi k3, la segunda pasada de Gemini low y Gemini en `high`.

El diseño, la selección de preguntas y las tablas están en [cli-testing](https://github.com/WireCatLabs/cli-testing/tree/main/performance/agents/provider-tier), y el banco de pruebas en [wcatbench](https://github.com/WireCatLabs/wcatbench), puedes correrlo con tu propio agente. WireCat está en [wirecat.dev](https://wirecat.dev), y cómo conectarlo a Claude Code y Codex está en la [documentación](/es/docs/agents). Añadiré Gemini aquí cuando pase la segunda pasada. Si lo corres por tu cuenta y te sale distinto, escríbeme.
