---
title: "Úsalo"
---

Pregunta a tu agente qué te perdiste en Slack, qué decidió un hilo, o pídele que responda a alguien, y ve cada comando
que ejecuta. Cada comando empieza con el nombre del perfil del espacio de trabajo, así que nada se lee ni se envía en
el espacio equivocado.

**En esta página:**

1. [Ponte al día con lo que te perdiste](#catch-up-on-what-you-missed)
2. [Lee un hilo entero](#read-a-whole-thread)
3. [Encuentra un mensaje](#find-a-message)
4. [Responde, edita o reacciona](#reply-edit-or-react)
5. [Primero el perfil](#the-profile-comes-first)
6. [Conecta un agente](#connect-an-agent)
7. [Salida para scripts](#output-for-scripts)

## Ponte al día con lo que te perdiste

```sh
slk personal inbox
```

Recibes los mensajes sin leer de otras personas en tus mensajes directos y de grupo, y las respuestas nuevas en los
hilos que sigues. En los canales, recibes los mensajes que te mencionan a ti o a un grupo de usuarios al que
perteneces. Para ver todos los mensajes sin leer de un canal, nómbralo una vez:

```sh
slk personal config set inbox_channels "#general, #dev"
```

`inbox --new` muestra solo lo que llegó desde el último `inbox --new`, cada mensaje una vez, lo que encaja con una
ejecución programada. La bandeja de entrada se detiene tras unos 15 segundos. Cuando no pudo leer todos los chats en
ese tiempo, su respuesta lista en `missing` lo que dejó fuera y por qué. Mira [Cuando algo falla](./troubleshooting.md).

## Lee un hilo entero

```sh
slk personal messages list "#general" topic:1732791234.123456
```

Recibes el primer mensaje del hilo y luego cada respuesta, de la más antigua a la más nueva. El número después de
`topic:` es el id del primer mensaje, que `messages list "#general"` e `inbox` muestran para cada mensaje.

## Encuentra un mensaje

```sh
slk personal search messages "invoice"
```

La búsqueda se hace a la vez en la búsqueda propia de Slack y en la copia de tu ordenador. Nunca escribe en esa copia:
un resultado que la copia no tiene sale primero, marcado `· server` en su línea (`found_in: "server"` en `--json`).
`slk personal messages sync --query "invoice"` guarda lo que encuentra la búsqueda de Slack.
`slk personal messages sync "#general"` guarda el historial de un canal en esa copia, con las respuestas nuevas de los
hilos de hasta 14 días de antigüedad.

## Carga una exportación del espacio de trabajo

```sh
slk personal import ~/Downloads/"Acme Slack export Jan 1 2025 - Dec 1 2026.zip" --dry-run
slk personal import ~/Downloads/"Acme Slack export Jan 1 2025 - Dec 1 2026.zip" --yes
```

Un administrador del espacio de trabajo hace la exportación en Slack, en **Workspace settings → Import/Export data**
([cómo leerla](https://slack.com/help/articles/220556107-How-to-read-Slack-data-exports)). `import` lee el zip o la
carpeta que sale al descomprimirlo, y guarda sus canales, canales privados, mensajes directos y mensajes directos de
grupo en la copia de tu ordenador, tal como los habría guardado una sincronización. Los hilos, las reacciones y los
datos de los archivos vienen con ellos; los archivos se quedan en Slack, y sus enlaces pierden el token de acceso que
les pone la exportación. Las entradas a un canal, los cambios de tema y los cambios de nombre pasan a ser eventos del
chat. Nada se conecta a Slack.

- La exportación tiene que ser del espacio de trabajo del perfil, y el perfil tiene que haber iniciado sesión una vez,
  para que `slk` sepa quién eres. En una exportación de Enterprise Grid (`org_users.json`) solo se comprueba tu id de
  usuario: elige tú el perfil del espacio de trabajo correcto.
- Lo que la copia ya tiene se queda como está: una segunda importación, o una sincronización después, no añade copias.
- Los mensajes directos, los mensajes directos de grupo y los canales privados en los que no estás se omiten. Un canal
  público en el que no estás se guarda, marcado `public`.
- Un zip de más de 2 GB se rechaza: descomprime el archivo e importa la carpeta.
- `--dry-run` cuenta lo que añadiría y omitiría, y no cambia nada. Escribir pide `--yes`
  (`permissions.store.import`, `ask` por defecto).

## Responde, edita o reacciona

```sh
slk personal messages send "#general" "Ship it" --reply-to 1732791234.123456
slk personal reactions add "#general" 1732791234.123456 eyes
```

`--reply-to` responde en el hilo; añade `--also-to-channel` para mostrar la respuesta también en el canal.
`messages edit` cambia un mensaje que enviaste, y `messages delete --for-everyone` lo borra para todos, porque Slack
no tiene borrado solo para ti. En una terminal, cada uno de estos te pregunta antes. A un agente conectado por MCP no
se le pregunta, así que envía, edita y reacciona enseguida, y nunca se le permite borrar. Decide qué puede hacer en los
[ajustes](./configuration.md#permissions) antes de conectarlo.

Un envío que no obtuvo respuesta de Slack termina con el código 14 y nunca se vuelve a enviar por sí solo. Lee el chat
antes de repetirlo.

## Primero el perfil

Un perfil es un nombre que eliges para una cuenta. Es la primera palabra de cada comando que usa una cuenta:

```sh
slk personal config show
```

`SLACK_PROFILE=personal` hace lo mismo para una sesión de la terminal. Nunca se da un perfil por supuesto, ni
siquiera el único: un comando sin perfil se detiene con el código de salida 2 y muestra los perfiles de este ordenador.

## Conecta un agente

`slk skill install` pone la skill de la herramienta donde la buscan Claude Code, Codex, Gemini CLI y OpenClaw.
`slk skill install --for hermes` además añade esa carpeta a los ajustes de Hermes Agent, así que un simple
`skill install` deja fuera a Hermes. `slk personal mcp serve` sirve los comandos del perfil por MCP, sobre stdin y
stdout:

```sh
claude mcp add slack -- slk personal mcp serve
```

El servidor ofrece todos los comandos, también los que escriben. Los permisos del perfil deciden qué se ejecuta. Mira
los [ajustes](./configuration.md#permissions).

Para ChatGPT y Claude en el navegador,
`slk personal mcp serve --http --public-url https://laptop.example.ts.net` escucha en `127.0.0.1` (puerto 8765, o
`--port`) detrás de tu propio túnel. Una aplicación del navegador inicia sesión con un código de un solo uso que
imprime el comando. `slk personal mcp revoke` termina todas las sesiones. `slk personal mcp server start`
ejecuta el mismo servidor en segundo plano, `mcp server status` muestra su puerto, el código de inicio de sesión y las
aplicaciones conectadas, y `mcp server stop` lo detiene.

## Salida para scripts

Todos los comandos, salvo `mcp serve` sobre stdin y stdout, aceptan `--json` e imprimen un solo valor JSON en stdout.
Los errores salen en JSON por stderr, con un código para decidir qué hacer. La
[referencia de comandos](./commands.md) enumera los códigos.
