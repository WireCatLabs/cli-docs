---
title: "Ajustes"
---

Elige qué puede cambiar tu agente en Slack, qué canales sigue tu bandeja de entrada y qué guarda `slk` de cada
ejecución. Los ajustes están en un archivo, `config.json`, en la carpeta que muestra `slk doctor`. Cada perfil tiene
su parte, y `defaults` se aplica a todos los perfiles.

```sh
slk personal config show
slk personal config set inbox_channels "#general, #dev"
slk personal config unset inbox_channels
```

`config show` enumera cada ajuste y de dónde viene: el archivo, una variable o el valor predeterminado.

## Permisos

`permissions` decide qué puede hacer un comando para este perfil, por clave de permiso. Una clave es la ruta de un
comando con puntos, como `messages.send`, o una parte de ella, como `messages`. Hay cuatro niveles:

| Nivel | Qué pasa |
| --- | --- |
| `allow` | El comando se ejecuta. |
| `ask` | En una terminal, el comando espera tu sí; `--yes` lo responde. Por MCP, el comando se ejecuta. |
| `readonly` | Las lecturas se ejecutan, las escrituras se rechazan. |
| `deny` | El comando se rechaza. |

Las escrituras más habituales empiezan todas en `ask`:

| Clave | Qué cubre | Por defecto |
| --- | --- | --- |
| `messages.send` | enviar un mensaje o una respuesta en un hilo | `ask` |
| `messages.edit` | cambiar un mensaje que enviaste | `ask` |
| `messages.delete` | borrar un mensaje para todos; a un agente siempre se le rechaza | `ask` |
| `reactions.add` | añadir una reacción | `ask` |
| `chats.join` | unirse a un canal | `ask` |

En el grupo `api`, que ofrece cada método de la Slack Web API, un borrado y una escritura que toca mensajes también
empiezan en `ask`. Sus otras escrituras, como `api reminders add`, están permitidas.

Una app conectada por MCP no tiene a quién preguntar, así que allí `ask` actúa como `allow`. Antes de conectar una,
rechaza lo que no debe hacer:

```sh
slk personal config set permissions.messages.send deny
slk personal config set permissions.messages readonly
```

La primera línea solo detiene el envío. La segunda mantiene todas las lecturas de mensajes y rechaza cualquier cambio
en ellos. `slk personal config set permissions.api readonly` hace lo mismo con todo el grupo `api`. Para que un
servidor MCP sea más estricto que el perfil, arráncalo con `--permission`, como en
`slk personal mcp serve --permission messages.send=deny`. `SLACK_READ_ONLY=1` rechaza cualquier escritura, digan lo
que digan los permisos. `slk personal messages send "#general" "Ship it" --dry-run` muestra la clave y el nivel que
comprueba un comando, y no envía nada.

## Bandeja de entrada

| Ajuste | Qué hace | Por defecto |
| --- | --- | --- |
| `inbox_channels` | los canales cuyos mensajes sin leer muestra todos la bandeja de entrada, como `#general, #dev`; los mensajes directos siempre cuentan | ninguno |
| `inbox_all_channels` | cuenta cada canal en el que estás, dos llamadas por canal, así que la bandeja de entrada puede pararse antes de los últimos | `false` |
| `thread_window_days` | cuántos días atrás busca `messages sync` hilos con respuestas nuevas | `14` |

Los dos ajustes de la bandeja de entrada pertenecen a un perfil, porque los canales son de un espacio de trabajo.

## Registros de ejecución

Cada comando que falla se guarda como ejecución, así que `slk personal runs list` y `runs show` te cuentan qué pasó.
Un comando que habla con Slack se guarda también cuando sale bien. Con `record` en `false`, solo se guardan los
fallos, y `--record` guarda un comando de todos modos. `--no-record` no guarda nada, ni siquiera un fallo. Con
`record_input` en `false`, una ejecución guarda el comando sin las palabras que escribiste. Los secretos se ocultan en
cualquier caso. Mira [Seguridad](./security.md).
