---
title: "Ajustes"
---

Decide qué puede cambiar un agente en tu calendario y con qué aplicación de Google inicias sesión. Los ajustes están
en un único archivo, `config.json`, en la carpeta que muestra `gcal doctor`. Cada perfil tiene su propia sección, y
`defaults` se aplica a todos los perfiles.

```sh
gcal personal config show
gcal personal config set limit 50
gcal personal config unset limit
```

`config show` muestra cada ajuste y de dónde viene: el archivo, una variable o el valor por defecto.

## Tu propio cliente de Google

`session start` inicia sesión con la aplicación de Google de WireCat salvo que indiques una tuya. Gana la primera de
estas:

1. `--client-file <file>`, el archivo de tu cliente Desktop app, o `--client-id <id>`, su ID de cliente;
2. `GCAL_GOOGLE_CLIENT_ID`;
3. el ajuste `google_client_id` del perfil, y luego el de los valores por defecto:
   `gcal config set --defaults google_client_id 1234-abc.apps.googleusercontent.com`;
4. la aplicación de WireCat.

Con 1 a 3, el secreto sale de `GCAL_GOOGLE_CLIENT_SECRET`, nunca del archivo de ajustes. Google rechaza una aplicación
Desktop app sin su secreto, así que `session start` avisa antes de abrir el navegador cuando no lo tiene. Solo tú
cambias `google_client_id`: `config set` se lo niega a un agente. `gcal doctor` muestra como `oauth_client` la
aplicación que usaría un perfil sin ajuste propio, con `source` `flag`, `env`, `config` o `constants`.

`gcal` rechaza un archivo de cliente que puedan leer otros usuarios del ordenador. El cliente solo hace falta al iniciar
sesión: `gcal` lo guarda junto con el inicio de sesión, así que los comandos siguientes y las renovaciones usan la misma
aplicación, incluso después de que cambies el ajuste.

[Crea tu propia aplicación de Google](./installation.md#make-your-own-google-app) recorre Google Cloud Console paso a
paso.

## Permisos

`permissions` decide qué puede hacer un comando en este perfil: `allow`, `ask`, `readonly` o `deny`, por clave de
permiso. Cada método de Google Calendar tiene su propia clave, `api.<method>`, como `api.calendar.events.insert`;
`api` y `api.calendar.events` abarcan todos los métodos que hay debajo. La misma clave cubre `api call <method>` y el
comando propio del método, `api calendar-events-insert`.

```sh
gcal personal config set permissions.api readonly                        # reads only, every method
gcal personal config set permissions.api.calendar.events.insert ask      # be asked before each new event
```

Si no defines nada:

- Un método que cambia Calendar y es fácil de deshacer, como `calendar.events.insert` o `calendar.events.patch`, está
  en `allow`, como `events create` y `events update`.
- Un método que borra, como `calendar.events.delete` o `calendar.calendarList.delete`, está en `ask`. En una terminal,
  `gcal` pregunta antes de llamar a Google; en un script, añade `--yes`. Por MCP no hay nadie a quien preguntar, así
  que `ask` deja que el comando se ejecute.
- Compartir un calendario (`calendar.acl.insert`, `patch`, `update`, `delete`) está en `ask`.
  Por eso, por MCP y tras `--grant
  sharing`, un agente comparte tu calendario con cualquiera sin preguntarte. Define `permissions.api.calendar.acl deny`
  para decidir tú cada compartición.
- Borrar un calendario entero (`calendar.calendars.delete`) y cederlo a otra cuenta
  (`calendar.calendars.transferOwnership`) están en `deny`: ninguna de las dos cosas se puede deshacer. Pon la clave
  en `ask` o `allow` para dejar que se ejecuten.
- `sharing.notify`, que deja a Google enviar un correo a la persona con quien se comparte un calendario, está en
  `deny`. Google envía ese correo salvo que `sendNotifications` sea `false`, así que mientras la clave esté en `deny`
  una compartición debe indicar `--send-notifications false`.
- Vaciar un calendario (`calendar.calendars.clear`, todos los eventos del calendario principal) está en `deny` y nunca
  se ofrece por MCP.
- Las escrituras de eventos fáciles de deshacer se hacen sin preguntar: `events create`, `update`, `move` y `respond`
  están en `allow`, cada una con su propia clave, como `events.create`. `events delete`, incluido `--following`, está
  en `ask`.
- `events.notify`, que deja a Google enviar un correo a los demás asistentes (`--notify`), está en `deny`. Por MCP,
  `ask` deja que un comando se ejecute, así que de otro modo un agente podría enviar correos a otras personas.
- `events.delete.series`, borrar todos los casos de un evento periódico (`events delete --series`), está en `deny`.
  También lo necesita un cambio de la serie cuya nueva regla `--repeat` la termina antes (un `COUNT` nuevo o un
  `UNTIL` anterior).

Para detener cualquier cambio en Google Calendar, define `permissions.api readonly`. También detiene `events create`,
`update`, `move`, `respond` y `delete`, porque cada uno llama a un método de Google. Cada comando `events` tiene
además su propia clave, como `events.create`, y una escritura te pregunta una sola vez aunque varias de sus claves
digan `ask`.

```sh
gcal personal config set permissions.events.notify allow     # let --notify mail attendees
gcal personal config set permissions.sharing.notify allow    # let a share mail the person it is shared with
gcal personal config set permissions.events.create ask       # be asked before each new event
```

`--dry-run` muestra todas las claves que comprueba una llamada, con su nivel, y no llama a nada.
`gcal api show calendar.events.insert` lista en `also_checks` las claves `events` que un método comprueba además.

Un comando `events` comprueba la clave de cada método de Google al que llama, pero solo cuando fijas esa clave. El
`ask` predeterminado de `api.calendar.events.delete` vale solo para los comandos `api`: `events delete` pregunta con su
propia clave, `events.delete`.

| Comando `events` | Claves de métodos de Google que también comprueba |
| --- | --- |
| `create` | `api.calendar.events.insert` (`quickAdd` para `--text`) |
| `update` | `api.calendar.events.patch`, y `api.calendar.events.update` cuando pasar de evento con hora a evento de todo el día, o al revés, envía el evento completo |
| `respond` | `api.calendar.events.patch` |
| `import` | `api.calendar.events.import` |
| `delete` | `api.calendar.events.delete` |
| `move` | `api.calendar.events.move` |

Un comando `api` comprueba la clave del comando `events` que hace el mismo trabajo, también para leer:

| Método de Google | Clave `events` que también comprueba |
| --- | --- |
| `calendar.events.list`, `instances` | `events.list` |
| `calendar.events.get` | `events.show` |
| `calendar.events.insert`, `quickAdd` | `events.create` |
| `calendar.events.import` | `events.import`, así que pregunta como `events import` |
| `calendar.events.patch`, `update` | `events.update` |
| `calendar.events.delete`, y un cambio a `cancelled` | `events.delete` |
| `calendar.events.move` | `events.move` |

Algunas llamadas necesitan una clave más:

- Un método que hace que Google envíe un correo a los asistentes (`--send-updates` distinto de `none`, o
  `--send-notifications true`) también necesita `events.notify`.
- Borrar un evento, o cambiarlo a `cancelled`, también necesita `events.delete.series` cuando el evento es periódico:
  `gcal` lee antes el evento de Google para saberlo.
- Compartir un calendario (`calendar.acl.insert`, `patch`, `update`) también necesita `sharing.notify`, salvo que la
  llamada pase `--send-notifications false` (`"sendNotifications": false` en `api call --params`); `gcal` nunca lo
  añade por ti. Quitar el acceso (`calendar.acl.delete`) no envía correo a nadie, así que no necesita ninguna clave
  adicional.

Frente a una clave más general, estos valores por defecto solo se vuelven más estrictos: `permissions.api allow`
mantiene tanto la pregunta como el `deny`. Para cambiar uno, define la clave propia de ese método, como
`permissions.api.calendar.calendars.clear ask`. Una clave que no corresponde a ningún método se rechaza, y
`gcal doctor` muestra las que haya en el archivo. `GCAL_READ_ONLY=1`, o `--read-only` para una ejecución, rechaza toda escritura, digan lo que digan los
permisos. `gcal <profile> mcp serve --permission api=readonly` hace una clave más estricta solo para ese servidor.

## Registros de ejecución

Un comando que falla se guarda como ejecución, para `gcal runs list` y `runs show`. `record_input` decide si una
ejecución guarda las palabras que escribiste; vale `true` salvo que lo pongas en `false`. Los secretos se ocultan en
ambos casos; consulta [Seguridad](./security.md).
