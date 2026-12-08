---
title: "Después de una llamada, el resumen llega solo a tu CRM, a Notion o a tu carpeta de notas"
description: "Las reglas de grabaciones de WireCat ya se ejecutan. Una grabación nueva de una llamada o reunión pasa por tu prompt, y el resumen y las tareas salen como comentario en el CRM, página de Notion o archivo en una carpeta. WireCat Desktop tiene una página Grabaciones para ello, y dónde se transcriben las llamadas es ahora un solo ajuste compartido, que Zoom, Beeline y Bitrix24 ya siguen."
seoTitle: El resumen de cada llamada llega solo a tu CRM o a Notion
seoDescription: Cada grabación de una llamada o reunión pasa por tu prompt, y el resumen y las tareas llegan al CRM, a Notion o a una carpeta. Funciona con Zoom y Bitrix24.
date: 2026-12-04
tags: [release-notes, ai-agents]
cover: ./cover.jpg
coverAlt: "Calls → CRM. Sobre papel lila claro, una captura de la página de grabaciones, y un gato de tinta con delantal azul que se asoma por el borde de arriba"
author: viacheslav-ptsarev
draft: false
---

Hablas con un cliente, y un rato después el contacto en tu CRM ya tiene un resumen corto de la llamada, y las tareas de la conversación están en HubSpot o Attio. Nadie copió nada a mano. Lo hacen las reglas para las grabaciones de llamadas y reuniones.

Una regla toma las grabaciones nuevas de Beeline, Zoom, Google Meet y otros, pasa la transcripción por tu prompt y envía el resultado como comentario en el CRM, página de Notion o archivo Markdown en una carpeta, por ejemplo un vault de Obsidian. El resumen se queda en WireCat en cualquier caso, y tu agente lo encuentra al buscar, junto a tus mensajes y tu correo.

El 3 de diciembre escribí que las reglas, por ahora, solo se podían guardar. Ahora se ejecutan y envían su resultado, y WireCat Desktop tiene una página Grabaciones para ellas.

## Una regla: qué grabaciones, qué hacer con ellas y adónde enviar el resultado

Una regla tiene 3 partes. Las fuentes son las herramientas y los perfiles cuyas grabaciones toma, por ejemplo `beeline` con el perfil `work`. Los pasos son un prompt y el modelo que lo ejecuta. Y los lugares adonde va el resultado.

Hay 5 prompts listos, en inglés y en ruso, por ejemplo un resumen de llamada, una nota para el CRM o un acta de reunión. Puedes cambiarlos o escribir el tuyo. Un prompt es una plantilla Liquid que recibe la transcripción, los participantes, el cliente, etc.

Por defecto un paso usa el modelo que elegiste en WireCat como modelo de IA compartido. También puedes dejar un paso a tu agente. Entonces WireCat no llama a ningún modelo, y el paso espera hasta que tu agente lo complete. Claude Code o Codex lee el prompt y escribe la respuesta cuando se lo pides, o con un horario:

```bash
wcat recordings list status:pending
wcat recordings show meeting:1/42
wcat recordings update meeting:1/42 "sales calls" summary --file answer.json
```

Así no necesitas una clave de API aparte si ya pagas un agente.

En Desktop la regla se arma en el editor de la página **Grabaciones**, en la pestaña **Reglas**. En la terminal está `wcat recordings rules create` con un archivo JSON, y `wcat recordings rules show` muestra la regla entera con todos sus valores por defecto.

![La pestaña Reglas de la página Grabaciones: la regla follow ups toma llamadas de Beeline, tiene 2 pasos, 4 lugares para el resultado y un límite diario de 1.000.000 de tokens](./rules.webp "El procesamiento está apagado hasta que tú lo enciendas.")

Nada se ejecuta hasta que enciendes el procesamiento, con el interruptor **Procesar grabaciones automáticamente** o con `wcat recordings start`. Desde entonces, cada 15 minutos cada regla activa toma las grabaciones que llegaron después de crearla. Las grabaciones antiguas no las toca, para eso está `wcat recordings rules run "sales calls" --since 30d`. Si una llamada de Beeline o Asterisk todavía no tiene transcripción, WireCat le pide a su herramienta que la haga.

## Adónde va el resumen

**CRM.** El resumen se convierte en un comentario en el contacto del cliente en HubSpot, Attio, Bitrix24 o amoCRM. Con `"on": "contact+deal"` también va al trato, si el contacto tiene un solo trato abierto. Las tareas de la llamada se crean en HubSpot y Attio. Bitrix24 y amoCRM, por ahora, solo aceptan el comentario. WireCat usa el contacto vinculado a la persona de la llamada. Si no se sabe quién es el cliente, o no hay tal contacto, o hay más de uno, no se envía nada, y el registro dice por qué y qué comando lista los contactos. También hace falta la herramienta de WireCat para ese CRM, con permiso para crear actividades (comentarios y tareas), o el envío en segundo plano falla y el registro dice qué ajuste cambiar.

**Notion.** El resumen se convierte en una página nueva bajo la página que elegiste, o en una fila nueva de una base de datos.

**Carpeta.** Un archivo Markdown por grabación, normal o en formato Obsidian.

Cada comentario, página o archivo se envía una sola vez. Si un lugar no acepta el resultado, los demás reciben el suyo igualmente, y el que falló tiene un botón **Reintentar** en Desktop (`wcat recordings retry` en la terminal). A veces un CRM no responde en 2 minutos y no se sabe si el comentario llegó. WireCat no vuelve a enviarlo por su cuenta, para que no haya dos comentarios iguales, sino que te pide mirar antes en el CRM.

![El registro de una grabación: 2 pasos hechos, WireCat recibió el resumen, HubSpot omitido porque no se sabe quién es el cliente, Notion falló con un botón Reintentar, y la carpeta te espera](./recordings.webp "Cada lugar tiene su estado, y cada error dice qué hacer.")

Si enviar al CRM sin mirar te da reparo, activa **Preguntarme primero** en la regla. Entonces todo, salvo WireCat, te espera en la pestaña **Grabaciones**. Ves exactamente qué saldría y pulsas **Enviar** o **Descartar**. Y si el agente escribió casi lo que necesitas, puedes editar el texto antes de enviarlo, y el registro muestra que fue editado.

![La ventana Editar antes de enviar a una carpeta: un resumen de llamada y un próximo paso que puedes cambiar, y un botón Enviar](./edit-proposal.webp "Editas el texto y lo envías, el registro lo marca como editado.")

Sin Desktop, `wcat recordings confirm 7`, `wcat recordings confirm 7 --file edited.md` y `wcat recordings reject 8` hacen lo mismo.

## Cuántos tokens gasta

Cada regla tiene límites. Por defecto son 20 grabaciones y 60.000 tokens por ejecución y 1.000.000 de tokens al día. Antes de un paso, WireCat calcula cuánto ocupará, y si el paso no cabe en un límite, se detiene antes de él. Las grabaciones que quedan esperan a la siguiente ejecución, o a medianoche si se acabó el límite diario. El error se ve así:

```text
Rule "sales calls": daily token limit reached (18,000 of 19,000 tokens used today)
Why: the next step needs about 1,312 tokens, which would go over 19,000
Fix: wcat recordings rules update "sales calls" --field tokens_per_day=38000
Next: 1 recording waits and runs after the limit resets at 00:00 (in 3 h 20 min)
```

Cada error del procesamiento dice qué pasó, qué comando lo arregla y qué pasará después. Para una tarea en segundo plano eso importa, porque suele fallar cuando nadie mira.

Para no gastar tokens a ciegas, una regla se puede probar. **Probar la regla** en Desktop o `wcat recordings rules test` muestra qué grabaciones de los últimos 7 días tomaría la regla, cuántos tokens necesitarían más o menos, y el prompt entero de una grabación. No se guarda ni se envía nada. Con `--draft` el modelo además escribe un borrador, que cuesta tokens y envía la transcripción a ese modelo.

El procesamiento en segundo plano no puede preguntarte nada, así que un modelo que no es local necesita `wcat models chats set allowed`. Sin eso la transcripción no va a ese modelo, y el paso se detiene.

Solo tú puedes crear, cambiar y ejecutar reglas. Un agente por MCP o en la terminal solo puede leerlas.

## Un ajuste de transcripción en lugar de uno en cada perfil

Antes cada herramienta configuraba la transcripción en su propio perfil. Ahora hay un solo ajuste compartido para todas las herramientas de WireCat, en Desktop la sección **Transcripción** de Ajustes. Eliges **En este equipo** o **Un servicio de voz**, que es OpenAI o cualquier servicio con la misma API, también uno tuyo. La sección dice enseguida si el audio sale de tu equipo y hacia qué dirección.

![La sección Transcripción en Ajustes: un servicio de voz elegido, un aviso de que el audio sale hacia api.openai.com, la dirección del servicio, el modelo gpt-transcribe y una clave en el llavero del sistema](./transcription.webp "Ves adónde va el audio antes de pulsar Guardar.")

Los comandos:

```bash
wcat models speech set local
wcat models speech set openai --base-url https://speech.example.com/v1 --model whisper-large-v3
wcat models ai keys set https://speech.example.com
```

La clave se escribe en un campo oculto y va al llavero del sistema (o a un archivo que solo tú puedes leer si no hay llavero), nunca a los argumentos del comando. Además `keys set` no cambia el modelo de IA que elegiste. Antes, guardar una clave obligaba a elegir el modelo otra vez. Si el perfil de una herramienta fija su propia transcripción, ese ajuste gana al compartido.

Zoom (0.86.7), Beeline (0.12.1) y Bitrix24 (0.35.0) siguen ya el ajuste compartido. Asterisk sigue transcribiendo como dice su perfil. Si no elegiste un servicio tú mismo, todo se transcribe en local, como antes, y nada sale de tu equipo.

## Cómo conseguirlo

Desktop te ofrece la actualización solo. La página Grabaciones y la sección Transcripción llegaron en 0.12.8, y 0.12.9 añadió la edición antes de enviar y páginas en la lista de grabaciones, 50 por página. Necesitan wcat 3.10.19 o más nuevo, y Desktop ofrece actualizarlo también. En la terminal es `wcat upgrade`, y Zoom, Beeline y Bitrix24 se actualizan con `zm upgrade`, `beeline upgrade` y `b24 upgrade`.

Además, 0.12.7 recuperó el botón de la ventana de actualización que abre una terminal con el comando de actualización cuando WireCat está instalado desde apt.wirecat.dev. Allí escribes tu contraseña.

Los detalles están en las [notas de versión de Desktop](https://github.com/WireCatLabs/wirecat-desktop/releases) y en el CHANGELOG de [wcat](https://github.com/WireCatLabs/wirecat/blob/main/CHANGELOG.md), [Zoom](https://github.com/WireCatLabs/zoom-cli/blob/main/CHANGELOG.md), [Beeline](https://github.com/WireCatLabs/beeline-cli/blob/main/CHANGELOG.md) y [Bitrix24](https://github.com/WireCatLabs/bitrix24-cli/blob/main/CHANGELOG.md).

Si configuras una regla con tus propias llamadas, cuéntame en [Discord](https://discord.gg/DebENqbRrJ) qué funcionó y qué faltó.
