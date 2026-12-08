---
title: "Tu agente crea tareas en Linear, edita páginas en Notion y responde en Slack"
description: "En Linear el agente crea tareas con fecha límite e hito y escribe documentos, en Notion edita partes de una página sin pisar los cambios de otros y mueve páginas, y en Slack responde en hilos y pone reacciones. Qué puede hacer solo y cómo limitarlo."
seoTitle: Tu agente de IA ahora trabaja en Linear, Notion y Slack
seoDescription: En Linear el agente crea tareas con fecha límite, en Notion edita partes de una página sin pisar cambios ajenos y en Slack responde en hilos. Cómo limitarlo.
date: 2026-12-08
tags: [release-notes, ai-agents]
cover: ./cover.jpg
coverAlt: "Linear 0.9.0. Sobre papel lila claro, una terminal con comandos de Linear, Notion y Slack, y un gato de tinta con delantal azul que está tumbado sobre el borde de arriba"
author: viacheslav-ptsarev
draft: false
---

Tu agente ya crea solo una tarea en Linear para el viernes que viene, corrige un párrafo de una página de Notion y responde a un compañero en un hilo de Slack, con las mismas herramientas de WireCat con las que ya busca en estos servicios. WireCat copia Linear, Notion y Slack a tu ordenador para que el agente busque en ellos sin conexión, y lo que escribe va directo al servicio.

Lo más nuevo está en Linear, que tiene la versión 0.9.0. Notion y Slack aprendieron todo esto ya en la segunda quincena de noviembre, y no hubo post en el sitio. Para cada servicio verás qué hace el agente solo, dónde te pregunta y cómo prohibir lo que no debe hacer.

## Linear: una tarea con fecha límite e hito desde el principio

Una tarea ahora se crea ya con fecha límite e hito (milestone), y los hitos se pueden listar y crear:

```sh
lnr work issues create --title "Write the upgrade guide" --assignee ada@example.com --due 2026-12-10
lnr work milestones create --title "Beta" --project "Billing revamp" --due 2026-12-10
lnr work issues list milestone:"Beta" due:none
```

La fecha límite puede ser un día, `today` o `3d`, y la lista busca tareas por día, por un rango o sin fecha (`due:none`). Y en los filtros y al escribir tareas, donde antes hacía falta un id, ahora vale un nombre: un usuario, el nombre de una persona o parte del nombre de un proyecto, si solo un proyecto lo tiene. El agente ya no tiene que buscar primero un id para dar una tarea a un compañero en el proyecto correcto.

Los documentos de Linear antes solo se copiaban a tu ordenador y se encontraban buscando. Ahora el agente puede escribirlos, `documents create` y `documents update`, y la respuesta trae el enlace al documento:

```sh
lnr work documents create --title "Upgrade notes" --project "Billing revamp" --text "# Notes"
```

Desde 0.8.3 una tarea guarda también los enlaces que puso la integración de Linear con GitHub (rama, PR, commits) y sus relaciones con otras tareas, así que el agente ve qué PR están ligados a una tarea. Y una clave como `ENG-214` en un mensaje, una nota o un documento ahora enlaza a la propia tarea.

lnr envía tareas, comentarios y documentos sin preguntar, por defecto son `allow`. Para ver qué iría a Linear, usa `--dry-run`, y no se envía nada. Desde 0.9.0 además da un error cuando la copia no tiene ese id o nombre, en vez de decir que todo salió bien. El agente no puede dar una tarea a nadie más que a ti hasta que lo permitas, y ahora eso vale también para las peticiones directas a `api`:

```sh
lnr work config set permissions.issues.assign-others allow
```

Borrar y archivar preguntan por defecto (`ask`). Pero por MCP no hay nadie que responda, y allí `ask` deja pasar el comando. Si el agente no debe borrar nada en Linear, prohíbelo con una sola clave. El agente no puede aflojar los permisos él mismo, ese `config set` solo funciona desde tu propia terminal:

```sh
lnr work config set permissions.linear.delete deny
```

## Notion: corregir parte de una página sin pisar a nadie

El agente puede cambiar solo la parte de la página que necesita, en vez de reescribirla entera. Lee la página, obtiene su huella (sha256) y la devuelve al escribir. Si la página cambió desde entonces, la escritura se rechaza y tu cambio más reciente no se pisa:

```sh
notion personal documents update PAGE_ID --payload '[{"old": "Due Friday", "new": "Due Monday"}]' --expected-fingerprint SHA256
```

Notion no tiene escritura condicional, así que notion vuelve a leer la página justo antes de escribir, y un cambio que se cuele después de esa lectura no se detecta. Pero el texto viejo que la escritura reemplazó siempre queda en las versiones locales.

Las versiones de las páginas también se acumulan con cada sincronización, un año por defecto (`keep_versions_for_days`). Puedes ver cómo era una página antes y qué cambió en Notion durante el día:

```sh
notion personal documents history PAGE_ID
notion personal changes --since 1d
```

El agente también puede mover una página bajo otra página o a una base de datos (`documents move`), renombrarla (`documents rename`) y cambiar su icono o portada. Añade una fila a una base de datos con los valores de sus campos, cada valor comprobado según el tipo del campo, y busca filas por sus valores directamente en Notion:

```sh
notion personal rows list DATABASE_ID --filter Status=Open --filter "Due<2026-12-01"
```

El agente encuentra buscando los comentarios abiertos de las páginas, y puede editar o borrar su propio comentario.

notion crea y cambia páginas enseguida, y borrar pregunta por defecto. Como en Linear, por MCP esa pregunta no se hace. Si el agente no debe borrar páginas, prohíbelo, y eso también impide borrar comentarios y los borrados por `api` directa:

```sh
notion personal config set permissions.documents.delete deny
```

## Slack: responder en un hilo

El agente puede responder en un hilo, poner una reacción y adjuntar un archivo. `--also-to-channel` muestra la respuesta también en el canal, como la casilla del propio Slack, y `--md` convierte Markdown al formato de Slack:

```sh
slk personal messages send "#general" "Ship it" --reply-to 1732791234.123456
slk personal reactions add "#general" 1732791234.123456 👀
```

En una terminal, slk te pregunta primero. Por MCP no hay pregunta, así que el agente envía, edita y reacciona al momento, y nunca puede borrar un mensaje. Cada escritura queda en `slk personal runs list`. Y `mcp add` no conecta un perfil con herramientas de escritura hasta que revises sus permisos y añadas `--allow-writes`. Para que el agente no pueda enviar mensajes:

```sh
slk personal config set permissions.messages.send deny
```

Si no hay un comando para lo que necesitas, `slk personal api` tiene un comando para cada operación de la Slack Web API.

## Cómo actualizar

En WireCat Desktop pulsa Actualizar todo en la página Herramientas. En la terminal, `lnr upgrade`, `notion upgrade` y `slk upgrade`. El comando de Linear es `lnr` desde 0.10.0, y `linear` dejó de funcionar en 0.11.0. Si tu versión es anterior a 0.10.0, ejecuta `linear upgrade` una vez. Todo lo nuevo de Linear está en 0.9.0, salvo los enlaces de GitHub y los enlaces tipo `ENG-214`, que están en 0.8.3.

Más en la documentación de [Linear](/es/docs/linear), [Notion](/es/docs/notion) y [Slack](/es/docs/slk) y en los CHANGELOG de [lnr](https://github.com/WireCatLabs/linear-cli/blob/main/CHANGELOG.md), [notion](https://github.com/WireCatLabs/notion-cli/blob/main/CHANGELOG.md) y [slk](https://github.com/WireCatLabs/slack-cli/blob/main/CHANGELOG.md).

Si tu agente ya escribe en estos servicios, cuéntame en [Discord](https://discord.gg/DebENqbRrJ) qué le falta.
