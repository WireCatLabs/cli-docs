---
title: "La búsqueda te dice qué meses le faltan, y encuentra más"
description: "La búsqueda de WireCat muestra qué meses de tus chats y tu correo están sincronizados, lee una consulta igual en el correo, las notas y los recuerdos, deja de contar los bots como gente a la que responder y ya no intenta enviar telemetría a Microsoft."
seoDescription: La búsqueda de WireCat muestra qué meses de tus chats y tu correo están sincronizados, deja de contar a los bots y ya no intenta enviar telemetría a Microsoft.
date: 2026-12-14
tags: [release-notes, search, security]
cover: ./cover.jpg
coverAlt: "Search 2024-03, which months are synced. Sobre papel lila claro, una terminal con una búsqueda por mes, y un gato de tinta con delantal azul que está sentado en el borde de arriba con la cola colgando"
author: viacheslav-ptsarev
draft: false
---

Un resultado vacío ya no parece "eso nunca pasó". `wcat search all` te dice qué meses de mensajes y correo tiene, y te da el comando que carga lo que falta. Una consulta ahora funciona igual en el correo, las notas, las reuniones y los recuerdos, los bots salen de tu lista de "por responder" y la búsqueda por significado ya no intenta enviar telemetría a Microsoft.

## Mira qué meses están sincronizados

**Cobertura por fechas.** Cuando tu consulta pide fechas que una cuenta no tiene, o cuando no encuentra nada, `wcat search all` dice para cada mensajero y cada cuenta de correo desde qué día hasta qué día tiene tus mensajes. Si falta el periodo que necesitas, al lado aparece el comando de la herramienta de esa cuenta que lo carga.

```sh
wcat search all 'factura date:2024-03'
tg work messages sync --all --since-time 2024-03-01
```

El primer comando busca una factura de marzo de 2024. El segundo carga el perfil de Telegram work desde el 1 de marzo, si la búsqueda dijo que falta marzo. Para el correo es `mail personal sync --query` con una consulta de ese mes. Si escribes el periodo con palabras ("en marzo de 2024"), la cobertura aparece cuando las palabras no encuentran nada.

Tu agente también lo ve. La skill de wcat ahora le dice que mire estas fechas antes de responder "no hay nada", y que lance una sincronización solo cuando tú digas que sí.

## Escribe la consulta igual casi en todas partes

**Un solo lenguaje de consultas.** Una consulta ahora se lee igual en el correo, las notas y los recuerdos. Por ejemplo

- Una errata se corrige también en notas, eventos del calendario y documentos, `Valencai` encuentra Valencia.
- Un trozo de 3 letras o más busca dentro de los títulos, `miner` encuentra una nota, una reunión o una tarea llamada AsicMinerValue.
- Una consulta de 1 o 2 letras busca por el inicio de una palabra, `an` encuentra a Ana y a Iván Andreev, pero no a Svetlana.
- Primero van las coincidencias exactas, luego las palabras que empiezan por tu consulta, luego otras formas de la palabra. Dentro de cada grupo, lo más nuevo arriba.

**Los recuerdos (memories) se buscan como todo lo demás.** Antes un recuerdo necesitaba todas las palabras de la consulta, así que "¿dónde compro ahora el café en grano?" no encontraba nada. Ahora basta con algunas palabras, funcionan `OR`, `-palabra` y `"una frase"`, y después de `wcat sync` los recuerdos se encuentran también por significado.

**`wcat search all` encuentra personas, etiquetas, proyectos y organizaciones.** Escribe parte de un nombre y verás la ficha de la persona o el proyecto junto a los mensajes y el correo. `--only people,tags` deja solo esos.

**Encuentra una reunión de Zoom por su título o por un participante.** `zm personal search meetings 'miner'` encuentra la reunión AsicMinerValue, y parte de un apellido encuentra una reunión con esa persona, si está vinculada a una ficha de persona.

Estas reglas están en wcat, mail, files y zm, y con sus últimas versiones también en la búsqueda de mensajes propia de tg y wa. La búsqueda de contactos en tg y wa ahora acepta 1 o 2 letras, antes rechazaba una consulta tan corta. Cómo escribir una consulta está en la página [Búsqueda](/es/docs/search).

## Bots y desconocidos aparte de las personas

**Un bot no espera tu respuesta.** tg y wa ya no tratan el mensaje de un bot como una pregunta que tienes que responder. Un aviso de tu banco no se queda en tu lista de mensajes sin responder, y no se abre ninguna tarea por él. Las tareas que ya se abrieron por un bot se quedan, puedes cerrarlas a mano.

**Los desconocidos no llenan tu lista de personas.** `wcat people list` ya no muestra a quien te escribió en un chat privado de Telegram o WhatsApp si nunca le respondiste. Ahora son desconocidos, como ya pasaba con el correo. Respóndele una vez y vuelve a la lista. Un correo que le enviaste, una reunión que tuvisteis o una nota tuya sobre esa persona también cuentan. Para ver los desconocidos

```sh
wcat people list kind:stranger
```

Los bots siguen aparte, como antes, en `wcat bots list`.

## La búsqueda por significado ya no llama a Microsoft

**La telemetría de ONNX Runtime está apagada.** La búsqueda por significado funciona en tu ordenador con ONNX Runtime, una librería de Microsoft. Una vez descargados los modelos (`models download`), la librería encendía su propia telemetría por defecto. Creaba una carpeta con un id de dispositivo y una cola de eventos, e intentaba enviar eventos a un servidor de Microsoft. Lo probé con la red bloqueada, y en dos ejecuciones de 45 segundos la librería intentó conectarse 8 veces. Ahora las herramientas de WireCat apagan la telemetría antes de que se cargue la librería, y la misma prueba no mostró ni carpeta ni conexiones.

Lo ejecuté en Linux. En macOS el código es el mismo, y Windows lo comprobé solo leyendo el código fuente. Todas las herramientas de WireCat tienen el arreglo. Solo el antiguo memo no lo tiene, así que si aún no te has pasado a wcat, es buen momento. Qué se escribía y adónde intentaba ir está en [la medición en GitHub](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/onnx-telemetry/README.md) (en inglés).

La carpeta creada antes de la actualización se queda hasta que la borres. En Linux es `~/.cache/Microsoft/DeveloperTools/.onnxruntime/`, en macOS `~/Library/Application Support/Microsoft/DeveloperTools/.onnxruntime/`. Cualquier programa con ONNX Runtime crea la misma carpeta, así que la tuya puede no venir de WireCat.

## Cómo conseguirlo

En WireCat Desktop pulsa **Actualizar todo** en la página de herramientas. En un terminal cada herramienta tiene su propio comando upgrade, actualiza wcat y los mensajeros que uses

```sh
wcat upgrade
tg upgrade
```

Necesitas wcat 3.6 o más nuevo. Qué cambió en cada versión está en el [CHANGELOG de wcat](https://github.com/WireCatLabs/wirecat/blob/main/CHANGELOG.md) y el [CHANGELOG de cli-core](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md) (en inglés). Cómo decide WireCat quién es una persona y quién un desconocido está en [docs/people.md](https://github.com/WireCatLabs/wirecat/blob/main/docs/people.md) (en inglés).
