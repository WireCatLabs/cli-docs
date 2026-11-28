---
title: "Configuración"
---

Usa esta referencia para consultar los ajustes y variables de entorno propios de wcat.
Rara vez necesitas editar el archivo a mano.
`files folders add` añade una carpeta y `wcat jobs start` activa el temporizador por ti. Edita el
archivo para indicar qué archivos se omiten y dónde van las notas exportadas.

El archivo es `~/.config/wcat/config.json`. Es un archivo JSON: mantén las comillas, las comas y
las llaves como en el ejemplo.

`wcat config show` muestra cada ajuste con su valor, su valor predeterminado y si el archivo lo define. `wcat config
migrate` escribe con su valor predeterminado cada ajuste que falta en el archivo, para que los veas y edites todos allí.
Tus valores, su orden y las claves que wcat no conoce se quedan como están. Añade `notes.embed` solo cuando el
archivo ya tiene `notes`. Cualquier escritura de wcat en el archivo, como `files folders add`, también los añade.

Un archivo con un problema detiene todos los comandos excepto `wcat doctor` y `wcat config unset`. El rechazo nombra el
primer problema y el comando que lo elimina; `wcat doctor` los enumera todos, cada uno con su línea o su `wcat config unset
<key>`. `config unset` elimina un ajuste por su ruta con puntos, también uno que wcat no conoce, como
`wcat config unset notes.colour` o `wcat config unset permissions.notes.edit`. Un archivo que no es JSON
válido se corrige a mano en la línea y la columna que indica `wcat doctor`.

```json
{
  "notes": {
    "folders": [{ "id": "1", "path": "/path/to/vault", "format": "obsidian" }],
    "ignore": ["Journal/Private.md", "Archive", "**/Private*"],
    "embed": true,
    "export": { "dir": "/path/to/vault/wcat", "format": "obsidian" }
  },
  "auto": { "enabled": true, "every": "5m" }
}
```

## `notes`

| Clave | Significado |
|---|---|
| `folders` | Tus carpetas de notas. Cada una tiene el `id` que le dio el almacén local, su `path` en este ordenador y su `format`: `obsidian` o `markdown`, que elige `files folders add` cuando no indicas `--format`. `files folders add` escribe una entrada; la importación rechaza una entrada sin `id`. Consulta [Markdown u Obsidian](../files/notes.md#markdown-or-obsidian). |
| `ignore` | Archivos y carpetas que la importación omite: una ruta dentro de la carpeta, una carpeta o un patrón como `**/Private*`. `--ignore` añade reglas para una sola ejecución. |
| `embed` | `false` deja las notas fuera de la búsqueda por significado. |
| `export` | `dir` y `format` para `files notes export` y `--export` cuando no indicas ninguna carpeta. |

El `id` de la carpeta es el mismo en todos los ordenadores; el `path` es distinto en cada uno.
Consulta [usar las mismas notas en otro ordenador](../files/notes.md#use-the-same-notes-on-another-computer).

## `mail`

Retirado. wcat ya no importa correo: el CLI [mail](./mail.md#bring-mail-in-with-mail) sincroniza cada buzón en el
almacén compartido, con sus propios ajustes. Una configuración antigua que aún tiene `mail` se carga y nada la lee. `wcat doctor`
nombra los buzones que enumera, y `wcat config unset mail` la elimina.

## `auto`

| Clave | Significado |
|---|---|
| `enabled` | `true` si el temporizador de importación está activo. |
| `every` | Frecuencia: `90s`, `5m`, `1h`; un minuto como mínimo. |
| `places` | Variables de ubicación de wcat y del almacén (`WCAT_CONFIG_DIR`, `MESSAGING_STORE`…) guardadas al ejecutar `wcat jobs start`; se pasan a cada ejecución del temporizador. |

`wcat jobs start` y `wcat jobs stop` escriben estos valores. Si los editas a mano, el temporizador los
sigue en su siguiente ejecución. Consulta [importar con un temporizador](./archive.md#import-on-a-timer-linux).

## `sources`

```json
"sources": { "reader": "ollama", "model": "llama3.2:latest" }
```

El lector al que `files sources suggest` envía el texto de una fuente, y su modelo. `files sources readers set <reader>
[--model <model>]` escribe los dos. Si no hay ninguno, `sources suggest` se niega. Claude Code y Codex usan su propio
modelo cuando `model` no está definido, y Ollama y los lectores de API necesitan uno.
[Un lector propone hechos](../files/sources.md#have-a-reader-propose-facts) lista los lectores.

## `update_check`

`false` desactiva la comprobación diaria de nuevas versiones de wcat. `WCAT_NO_UPDATE_CHECK=1` hace lo mismo para una sesión de terminal.

## `record`, `record_input` y `keep_runs_for_days`

wcat guarda un registro de ejecución de cada comando: el comando tal como lo escribiste, cómo terminó y las peticiones
que hizo, con sus tiempos y códigos de estado.
Un secreto en el comando (una opción con nombre de token, contraseña o clave de API, una contraseña en una URL, una cadena larga y opaca) y un número de teléfono se escriben como `[redacted]`.
Lo que el comando leyó o escribió nunca se guarda: ni una nota, ni el texto de un correo, ni el nombre de una carpeta a la que llegó.
`wcat runs list` los muestra, `wcat runs show <run-id>` muestra uno.

| Clave | Significado |
|---|---|
| `record` | `false` guarda solo las ejecuciones fallidas. Sin definir o `true`: todas las ejecuciones. `--record` guarda de todos modos la ejecución de un comando, `--no-record` no guarda nada para él. `wcat mcp serve` y otros comandos que se ejecutan hasta que los detienes guardan una ejecución correcta solo con `--record`. |
| `record_input` | `false` escribe como `[redacted]` cada valor escrito que pueda ser contenido y conserva solo las palabras del comando, los nombres de opciones, los números, las fechas y las opciones elegidas. `"failed"` hace eso en una ejecución correcta y conserva las palabras en una fallida. Por defecto, `true`: el comando se guarda tal como se escribió, con los secretos ocultos. |
| `keep_runs_for_days` | Cuántos días se guarda una ejecución fallida. Por defecto, 30. |
| `keep_successful_runs_for_days` | Cuántos días se guarda una ejecución correcta. Por defecto, 7. |
| `runs_size_limit_mb` | Lo máximo que puede ocupar la carpeta de ejecuciones; las ejecuciones correctas más antiguas salen primero. Por defecto, 200. |

Cambia las claves en `config.json` a mano (`wcat config migrate` las escribe). `wcat config unset <key>` elimina una.

## `agent_decisions`

De forma predeterminada, solo tú confirmas o rechazas una propuesta (un hecho, un recuerdo, una acción, una
[propuesta de proyecto](./recipes.md#review-project-facts-and-follow-ups)). Se rechaza el intento de un agente. Establece la clave
`agent_decisions` en `true` en el nivel superior para que un agente las decida por ti con un motivo registrado en la decisión, pero nunca
una que haya propuesto su propio bot:

```json
{
  "agent_decisions": true
}
```

Las conclusiones de reuniones mantienen sus propios permisos, diga lo que diga esta clave.

Añade la clave a tu configuración existente en vez de sustituir tus ajustes de notas y temporizador
por este breve ejemplo. Si la clave falta o es `false`, CLI y MCP rechazan toda decisión de un agente. Leer y preparar propuestas sigue disponible.
Las decisiones del propietario siguen disponibles en el terminal. En el terminal de un agente, `--as-owner` pregunta y/N en el terminal
antes de que una decisión cuente como tuya. El ajuste no cambia el permiso separado para confirmar conclusiones de reuniones
ni sustituye las demás comprobaciones de permisos de la herramienta.

## `agent_merges`

`strong`, el valor por defecto: un `wcat people link` de un agente une a dos personas al momento cuando wcat mismo
encuentra una prueba fuerte. Es un número de móvil o una dirección personal que nadie más tiene, o que cada titular
tiene desde una fuente distinta, se llamen como se llamen, y que dan dos fuentes distintas ([cómo](./people.md#link-a-persons-accounts)). Todo lo más débil te espera en `wcat people review`. `propose`: cada
vínculo de un agente te espera, como antes. `agent_decisions` no cambia esto, y las coincidencias las sigues confirmando tú.

```json
{
  "agent_merges": "propose"
}
```

## Variables de entorno

| Variable | Significado |
|---|---|
| `WCAT_CONFIG_DIR` | La carpeta que contiene `config.json`. |
| `WCAT_STATE_DIR` | La carpeta de estado de wcat: cómo era cada carpeta en la última importación. |
| `WCAT_MODELS_ANALYSIS_PROVIDER`, `WCAT_MODELS_ANALYSIS_MODEL` | El proveedor de IA y el identificador del modelo (el nombre que usa el proveedor para él) a los que llama `wcat answers create --analyze`. |
| `WCAT_MODELS_ANALYSIS_BASE_URL` | Opcional: la dirección del proveedor. |
| `WCAT_MODEL_API_KEY` | La clave del proveedor. |
| `WCAT_READ_ONLY` | Cualquier valor salvo `0` rechaza todo cambio con `permission_error` (código de salida 5): escrituras en el almacén, en tus archivos, en el correo del proveedor, en el temporizador y en los archivos de la skill, además de `upgrade` y `answers create --allow-remote`. Las lecturas, `wcat sync`, `tasks link` siguen funcionando (el vínculo solo se propone y se rechaza vincular dos tareas); `reminders claim` se rechaza; `wcat mcp serve` mantiene visibles los comandos de escritura, pero rechaza ejecutarlos. |

wcat llama a un proveedor fuera de tu ordenador solo cuando `wcat answers create` tiene a la vez `--analyze` y
`--allow-remote`. Consulta [dar las fuentes a tu agente](./search.md#give-your-agent-the-sources).

## `permissions`

Las rutas de comandos con puntos limitan las herramientas MCP. Una clave cubre el comando y sus subcomandos;
gana la clave guardada más específica. `deny` marca los comandos como no disponibles, `readonly` permite leer y `ask` o `allow`
permiten escribir. En MCP, una escritura con `ask` se ejecuta sin preguntarte. Solo la aplicación cliente puede preguntar,
según su propia configuración. Las escrituras sin un nivel guardado usan `ask`, así que en MCP también se ejecutan.

```json
{
  "permissions": {
    "notes": "readonly",
    "mail.delete": "deny",
    "mcp.authority": "deny"
  }
}
```

`mcp.authority` tiene `deny` por defecto para cambiar carpetas de origen.
`meetings.actions.confirm`, `meetings.actions.reject`, `messages.reset` y `projects.annotations.restore` también tienen `deny`.
Configura explícitamente la clave correspondiente como `ask` o `allow` para delegar una de esas operaciones.
Salvo que `agent_decisions` sea `true`, las decisiones sobre propuestas de proyecto siguen rechazadas. El límite compartido de lectura
de WireCat y `WCAT_READ_ONLY` restringen todos los permisos.

`search all` muestra a un agente los datos de negocio solo hasta donde se permiten sus listas: con `"invoices": "deny"` (o
`invoices.list`, `payments.list`, `orders.list`) deja fuera esos resultados y lo indica en sus avisos.
`business.list`, una clave que no nombra ningún comando, en `deny` lo deja todo fuera: facturas, pagos, pedidos,
contratos, suscripciones, productos y carteras.
Las negociaciones y los leads siguen `deals.list` y `leads.list` del mismo modo, y `crm.list` en `deny` deja fuera toda la parte
del CRM. `events.list` en `deny` rechaza `wcat events list` y deja fuera de `search all` los eventos del calendario y las llamadas
de teléfono. `tracker.list` en `deny` deja fuera de `search all` las incidencias, los proyectos y los comentarios de un gestor de
incidencias (Linear).

`wcat show` rechaza una referencia cuyo propio comando deniega una clave: con `"invoices": "deny"` (o `invoices.show`),
`wcat show invoice:4` de un agente da `permission_error`, igual que `wcat invoices show invoice:4`. Lo mismo vale para
notas, personas (`context`), organizaciones, proyectos, tareas, hechos, recuerdos, mensajes, pagos, pedidos, negociaciones, leads,
pipelines, productos, contratos, suscripciones, carteras, movimientos y eventos (`events.show`).

Los permisos cambiados se aplican en la siguiente búsqueda de comandos y llamada, también en las
conexiones abiertas. `wcat mcp serve --permission notes.edit=deny` restringe una clave para ese servidor sin cambiar
el archivo; se rechaza cualquier modificación que relaje una clave guardada.
