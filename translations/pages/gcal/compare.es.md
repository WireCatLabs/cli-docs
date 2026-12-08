---
title: "Comparado con otras herramientas"
---

<a id="features" />
<a id="when-another-tool-fits-better" />

Elige cómo lee tu agente de IA tu Google Calendar según la tarea que necesitas. Algunas herramientas funcionan en la
nube o dentro de un asistente y no piden nada en tu ordenador. `gcal` guarda una copia de los calendarios que eliges en
tu ordenador, así que el agente busca en ellos incluso sin internet y reconoce a los asistentes por tus otras
herramientas de WireCat.

`gcal` encaja si quieres tu calendario en tu ordenador y decidir qué puede cambiar el agente. El conector de Claude
encaja si quieres ayuda con tu calendario en Claude en la web o en el móvil, sin instalar nada. gcalcli encaja si
quieres una vista de semana o de mes en la terminal.

Las herramientas:

- **gcal**: esta herramienta. Guarda en tu ordenador una copia de los calendarios que elijas, busca en ella sin
  internet y vincula a los asistentes con las personas que conoces de tus otras herramientas de WireCat. Inicia
  sesión solo con lectura; cuando permites la escritura, también añade, cambia, mueve y borra eventos y responde a
  invitaciones.
- **[gcalcli](https://github.com/insanum/gcalcli)**: la línea de comandos clásica de Google Calendar, en Python:
  agenda, vistas de semana y de mes, búsqueda, añadir y editar (3.778 estrellas, última versión el 4 de octubre de 2024).
- **[gog](https://github.com/openclaw/gogcli)**: una línea de comandos en Go para todo Google Workspace, pensada para
  agentes, con 30 comandos de calendario (8.535 estrellas, versión del 23 de octubre de 2026).
- **[Google Workspace MCP](https://github.com/taylorwilsdon/google_workspace_mcp)**: un servidor MCP en Python para 12
  servicios de Google, 7 de sus herramientas para Calendar (3.417 estrellas, versión del 23 de octubre de 2026).
- **[google-calendar-mcp](https://github.com/nspady/google-calendar-mcp)**: el servidor MCP con más estrellas solo
  para Google Calendar, 13 herramientas (1.206 estrellas, versión del 28 de septiembre de 2026).
- **[El conector de Google Calendar de Claude](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors)**:
  integrado en Claude; no hay nada que instalar.

✅ sí · 🟡 en parte · ❌ no · ➖ no está en su documentación · n/a no aplica

Las marcas salen de la documentación y el código de cada herramienta, revisados en octubre y noviembre de 2026. Una
herramienta puede hacer más de lo que dicen sus páginas.

## Funciones

| Tarea | gcal | [gcalcli](https://github.com/insanum/gcalcli) | [gog](https://github.com/openclaw/gogcli) | [Workspace MCP](https://github.com/taylorwilsdon/google_workspace_mcp) | [google-calendar-mcp](https://github.com/nspady/google-calendar-mcp) | [Claude](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| **Tu día y tu semana** | | | | | | |
| Las reuniones de hoy o de esta semana con un solo comando | ✅ | [✅](https://github.com/insanum/gcalcli/blob/main/gcalcli/argparsers.py) | [✅](https://github.com/openclaw/gogcli/blob/main/docs/commands/gog-calendar-events.md) | [🟡](https://github.com/taylorwilsdon/google_workspace_mcp/blob/main/gcalendar/calendar_tools.py) | [🟡](https://github.com/nspady/google-calendar-mcp/blob/main/src/tools/registry.ts) | [✅](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |
| Escribir fechas con palabras, como «mañana a las 15» o «el viernes que viene» | 🟡 | [✅](https://github.com/insanum/gcalcli/blob/main/gcalcli/utils.py) | [🟡](https://github.com/openclaw/gogcli/blob/main/docs/dates.md) | [❌](https://github.com/taylorwilsdon/google_workspace_mcp/blob/main/gcalendar/calendar_tools.py) | n/a | n/a |
| Reuniones de todos tus calendarios y cuentas en una sola lista | ✅ | [🟡](https://github.com/insanum/gcalcli#readme) | [🟡](https://github.com/openclaw/gogcli/blob/main/docs/commands/gog-calendar-events.md) | ➖ | [✅](https://github.com/nspady/google-calendar-mcp#readme) | ➖ |
| Seguir un calendario publicado en una dirección .ics | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ |
| Qué cambió desde una fecha: reuniones nuevas, movidas y canceladas | ✅ | [✅](https://github.com/insanum/gcalcli/blob/main/gcalcli/argparsers.py) | [✅](https://github.com/openclaw/gogcli/blob/main/docs/commands.generated.md) | ➖ | ➖ | ➖ |
| Encontrar reuniones que se solapan | ✅ | [✅](https://github.com/insanum/gcalcli/blob/main/gcalcli/argparsers.py) | [✅](https://github.com/openclaw/gogcli/blob/main/docs/commands.generated.md) | ➖ | [✅](https://github.com/nspady/google-calendar-mcp#readme) | ➖ |
| Dejar fuera de la lista los cumpleaños, el tiempo de concentración y los bloques de lugar de trabajo | ✅ | ➖ | [✅](https://github.com/openclaw/gogcli/blob/main/docs/commands/gog-calendar-events.md) | ➖ | ➖ | ➖ |
| Recibir un aviso antes de una reunión, a través de tu propio programa | ✅ | [✅](https://github.com/insanum/gcalcli/blob/main/gcalcli/argparsers.py) | ➖ | ➖ | ➖ | ➖ |
| **Encontrar una reunión** | | | | | | |
| Encontrar una reunión por su tema, no por sus palabras exactas | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ |
| Buscar en tus reuniones sin internet | ✅ | [❌](https://github.com/insanum/gcalcli/blob/main/gcalcli/gcal.py) | [❌](https://github.com/openclaw/gogcli/blob/main/docs/paths.md) | [❌](https://github.com/taylorwilsdon/google_workspace_mcp/blob/main/gcalendar/calendar_tools.py) | [❌](https://github.com/nspady/google-calendar-mcp/blob/main/src/handlers/core/SearchEventsHandler.ts) | [❌](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |
| Una sola búsqueda en reuniones, chats, correo y notas | 🟡 | ➖ | ➖ | ➖ | ➖ | ➖ |
| **Personas** | | | | | | |
| Saber que un asistente es la persona con la que escribes en Telegram, WhatsApp o el correo | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ |
| Preparar la próxima reunión: quién viene, de qué hablasteis la última vez, documentos vinculados | ✅ | ➖ | [✅](https://github.com/openclaw/gogcli/blob/main/docs/agent-skills.md) | ➖ | ➖ | ➖ |
| Ver cuándo están libres las personas | ✅ | ➖ | [✅](https://github.com/openclaw/gogcli/blob/main/docs/commands.generated.md) | [✅](https://github.com/taylorwilsdon/google_workspace_mcp/blob/main/core/tool_tiers.yaml) | [✅](https://github.com/nspady/google-calendar-mcp/blob/main/src/tools/registry.ts) | [✅](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |
| **Cambiar el calendario** | | | | | | |
| Añadir una reunión | ✅ | [✅](https://github.com/insanum/gcalcli/blob/main/gcalcli/argparsers.py) | [✅](https://github.com/openclaw/gogcli/blob/main/docs/commands.generated.md) | [✅](https://github.com/taylorwilsdon/google_workspace_mcp/blob/main/core/tool_tiers.yaml) | [✅](https://github.com/nspady/google-calendar-mcp/blob/main/src/tools/registry.ts) | [✅](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |
| Aceptar o rechazar una invitación | ✅ | ➖ | [✅](https://github.com/openclaw/gogcli/blob/main/docs/commands.generated.md) | [✅](https://github.com/taylorwilsdon/google_workspace_mcp/blob/main/gcalendar/calendar_tools.py) | [✅](https://github.com/nspady/google-calendar-mcp/blob/main/src/tools/registry.ts) | [✅](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |
| Exportar reuniones a un archivo .ics e importar uno | ✅ | [🟡](https://github.com/insanum/gcalcli/blob/main/gcalcli/argparsers.py) | ➖ | ➖ | ➖ | ➖ |
| **Google Meet** | | | | | | |
| Guardar tus llamadas de Google Meet con quién se unió y la transcripción, enlazadas al evento del calendario | ✅ | ➖ | [🟡](https://github.com/openclaw/gogcli/blob/main/docs/commands/gog-meet.md) | ➖ | ➖ | ➖ |
| Dar a una reunión nueva un enlace de Google Meet | ✅ | ➖ | [✅](https://github.com/openclaw/gogcli/blob/main/docs/commands/gog-calendar-create.md) | [✅](https://github.com/taylorwilsdon/google_workspace_mcp/blob/main/gcalendar/calendar_tools.py) | [✅](https://github.com/nspady/google-calendar-mcp/blob/main/src/tools/registry.ts) | ➖ |
| Crear una sala de Google Meet y cambiar sus ajustes | ✅ | ➖ | [✅](https://github.com/openclaw/gogcli/blob/main/docs/commands/gog-meet-create.md) | ➖ | ➖ | ➖ |
| **Agentes y seguridad** | | | | | | |
| Servidor MCP | ✅ | ➖ | [✅](https://github.com/openclaw/gogcli/blob/main/docs/mcp.md) | [✅](https://github.com/taylorwilsdon/google_workspace_mcp#readme) | [✅](https://github.com/nspady/google-calendar-mcp#readme) | n/a |
| Cada comando de calendario es también una herramienta MCP | 🟡 | n/a | [❌](https://github.com/openclaw/gogcli/blob/main/docs/mcp.md) | [🟡](https://github.com/taylorwilsdon/google_workspace_mcp/blob/main/core/tool_tiers.yaml) | [✅](https://github.com/nspady/google-calendar-mcp/blob/main/src/tools/registry.ts) | n/a |
| Un agente no puede cambiar tu calendario si no lo permites | ✅ | n/a | [✅](https://github.com/openclaw/gogcli/blob/main/docs/mcp.md) | [✅](https://github.com/taylorwilsdon/google_workspace_mcp#readme) | [🟡](https://github.com/nspady/google-calendar-mcp#readme) | [✅](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |
| Indicas la cuenta cada vez; la herramienta nunca la elige por ti | ✅ | ➖ | [❌](https://github.com/openclaw/gogcli#readme) | ➖ | [❌](https://github.com/nspady/google-calendar-mcp#readme) | n/a |
| El texto de una invitación se marca para el agente como datos, no instrucciones | ✅ | n/a | [✅](https://github.com/openclaw/gogcli#readme) | ➖ | ➖ | ➖ |
| Instrucciones para agentes que usan una terminal | ✅ | ➖ | [✅](https://github.com/openclaw/gogcli/blob/main/docs/agent-skills.md) | ➖ | ➖ | n/a |
| **Configuración** | | | | | | |
| Empezar sin crear tu propio proyecto de Google Cloud | 🟡 | [❌](https://github.com/insanum/gcalcli#initial-setup) | [❌](https://github.com/openclaw/gogcli#readme) | [❌](https://github.com/taylorwilsdon/google_workspace_mcp#quick-start) | [❌](https://github.com/nspady/google-calendar-mcp#google-cloud-setup) | [✅](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |
| Funciona desde claude.ai en la web y en el móvil | 🟡 | [❌](https://github.com/insanum/gcalcli#readme) | [❌](https://github.com/openclaw/gogcli/blob/main/docs/mcp.md) | [✅](https://github.com/taylorwilsdon/google_workspace_mcp#readme) | [🟡](https://github.com/nspady/google-calendar-mcp#readme) | [✅](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |

| | gcal | gcalcli | gog | Workspace MCP | google-calendar-mcp | Claude |
|---|---|---|---|---|---|---|
| Instalar | npm, Node 22.16+ o 24+ | apt, brew o pip | brew o `go install` | `uvx workspace-mcp` | `npx @cocal/google-calendar-mcp` | nada: integrado en Claude |
| Licencia | Apache-2.0 | MIT | MIT | MIT | MIT | servicio cerrado |

Notas sobre la columna de `gcal`:

- **Solo lectura hasta que permitas más.** `gcal session start` pide a Google acceso de solo lectura. Con
  `--grant write` también añade, cambia, mueve y borra eventos y responde a invitaciones (`events create`, `update`,
  `move`, `delete`, `respond`), e importa un archivo `.ics` (`events import`).
  `events create --text "Lunch with Ana tomorrow 1pm"` pasa una línea a la adición rápida de Google, que lee el día, la
  hora y el lugar. En un evento periódico, un cambio o un borrado afecta a una repetición, a toda la serie
  o a esta y todas las siguientes (`--following`). `events move --to-calendar` mueve un evento, con su id, a otro
  calendario de la misma cuenta. `--grant sharing` añade quién puede ver un calendario.
- **Qué cambió.** `events list changed_at>=<date>` muestra las reuniones guardadas por primera vez, movidas o
  canceladas desde esa fecha, con la hora anterior de cada una que se movió. Lee la copia de tu ordenador, así que ve
  lo que trajeron las sincronizaciones.
- **Reuniones que se solapan.** `events list overlapping:true` deja las reuniones cuyo horario se solapa con otra, cada
  una con las otras con las que se solapa. Una reunión cuenta solo si ocupa tu tiempo: tiene hora de inicio y de fin,
  y no está cancelada, rechazada, marcada como libre ni es un bloque de lugar de trabajo. Los eventos de todo el día y
  las reuniones seguidas nunca se solapan. Con `--source all` compara reuniones entre tus cuentas de Google, así que
  encuentra una reunión de trabajo que choca con una personal.
- **La aplicación de Google de WireCat.** `gcal` inicia sesión con la aplicación de Google
  de WireCat, así que no necesitas un proyecto de Google Cloud. Hacer pública una aplicación de Google compartida para
  Calendar es complejo, así que Google puede rechazar el inicio de sesión con ella. Por eso esta fila queda en parte. Tu
  propia aplicación lo evita, y la guía
  [Crea tu propia aplicación de Google](./installation.md#make-your-own-google-app) recorre Google Cloud Console paso
  a paso.
- **Fechas con palabras.** `events list` acepta una fecha o una hora en sus términos por campo, como
  `ends_at>=today starts_at<=2026-11-06`, las palabras `today` y `yesterday`, y cantidades hacia el pasado como `7d`.
  No entiende «semana» ni «el viernes que viene», y es a propósito: las fechas las escribe un agente, y una fecha
  exacta nunca se lee mal. Solo `events create --text` acepta palabras, y las lee Google, no `gcal`.
- **La hora en cada respuesta.** `events list`, `events prepare`, `doctor` y `session status` llevan `meta.now`,
  `meta.now_local` y `meta.timezone`, así que un agente lee «hoy» y «el próximo lunes» de la respuesta que ya tiene,
  no de su propia suposición. google-calendar-mcp da la hora con una herramienta propia, `get-current-time`.
- **Preparar una reunión.** `events prepare` toma tu próxima reunión, o la que nombres, y da sus asistentes con sus
  respuestas, sus archivos de Drive y tus eventos pasados con cada asistente. Tus últimos mensajes y correos con cada
  uno vienen de las otras herramientas de WireCat del mismo ordenador, como `tg` o `mail`; solo con `gcal` esas
  listas están vacías. Solo lee el almacén local y no escribe ningún resumen: el skill y `gcal guide prepare-meeting`
  enseñan al agente a escribir el informe, y `gcal guide digest` un resumen diario o semanal.
- **Google Meet.** Tras `session start --grant meetings`, `meetings sync` guarda tus llamadas de Meet en tu
  ordenador con quién se unió, la transcripción y los archivos de Drive que hizo Google, y enlaza cada llamada con su
  evento del calendario; `search all` las encuentra junto a tus otras fuentes cuando ya están en el índice de búsqueda de las reuniones. Google lista solo las
  llamadas que organizaste, y borra el registro de una llamada 30 días después de que termine, así que sincroniza al
  menos cada pocas semanas. gog lista las llamadas pasadas de una sala y los participantes de la última, sin
  transcripción, así que su fila queda en parte. `events create --conference google-meet` solo necesita
  `--grant write`; `meetings create` necesita `--grant write,meetings` ([Google Meet](../google-meet.mdx)).
- **Cumpleaños y otro ruido.** `events list -event_type:birthday -event_type:working-location` deja fuera esos tipos,
  y `event_type:default` conserva solo los eventos normales.
- **Archivos iCalendar.** `events export <query> --output week.ics` escribe como archivo `.ics` los eventos que
  mostraría una lista. `events import <calendar> <file.ics>` añade los eventos de un archivo mediante Google, no envía
  correo a nadie y pregunta antes. Por MCP un agente recibe el texto `.ics` en la respuesta a través de `gcal_read`,
  así que un perfil de solo lectura (`WCGCAL_READ_ONLY`) también puede exportar. Escribir un archivo con `--output`
  queda en la línea de comandos, y el bloqueo de solo lectura lo rechaza.
- **Feeds de calendario.** `calendars add <url> --title Holidays` sigue una dirección `.ics` publicada, como un
  calendario de festivos, el de una liga deportiva o el de un colega, como calendario de solo lectura junto a los de
  Google. La API de Google no documenta ninguna forma de añadir un calendario desde una dirección, así que `gcal` lee el
  feed por sí mismo. Los feeds de Outlook o Exchange, que nombran sus zonas horarias al modo de Windows, se leen en la
  zona correspondiente. Cada `sync` lo vuelve a leer, y antes pregunta al servidor si cambió (`ETag`, `Last-Modified`); el primer
  `sync` del día y `sync --rescan` lo leen completo. Sus eventos aparecen en `events list`, en la búsqueda y en los
  avisos, y un cambio en uno se rechaza con `calendar.read-only`. La dirección suele llevar un token privado, así que
  se guarda en el llavero del sistema y nunca se imprime, y una dirección `http://` recibe un aviso.
  `calendars remove` olvida la dirección y borra los eventos del feed. Un segundo temporizador,
  `schedule command feeds --every 1h -- sync`, mantiene los feeds al día. Ninguna herramienta MCP ofrece `calendars add` ni `remove`.
- **Avisos.** `events remind`, que cron, un temporizador de systemd, launchd o el Programador de tareas ejecutan cada
  pocos minutos, avisa una vez de cada reunión que empieza dentro de `--due-within` (`10m` si no se indica).
  Después de `--` ejecuta en su lugar tu propio programa para cada una, como una notificación de escritorio o un
  mensaje de Telegram, con el evento como JSON en su entrada estándar. No lo ejecuta ninguna shell, así que un
  título que escribió otra persona nunca llega a una línea de comandos. Ejecutar un programa está en `deny` hasta
  que pongas `permissions.events.remind.hook allow`; `--yes` no lo levanta, `WCGCAL_READ_ONLY` lo rechaza y ninguna
  herramienta MCP ofrece la orden. `--dry-run` muestra de qué avisaría y no cambia nada.
  Un solo comando instala el temporizador en systemd, launchd o el Programador de tareas:
  `gcal personal schedule command reminders --every 5m -- events remind --due-within 10m -- /home/me/bin/meeting-reminder`;
  `schedule list`, `run` y `remove` se ocupan de él. Instalarlo no permite tu programa.
- **Todos los calendarios.** Una lista abarca los calendarios que elegiste sincronizar en un perfil. Cada cuenta de
  Google es su propio perfil; `events list --source all` lee todas las cuentas en una sola lista, las nombra en
  `meta.accounts` y avisa cuando una no ha terminado su sincronización. `calendar:Team` nombra un calendario por su
  nombre.
- **Buscar por significado.** Necesita un modelo que descargas una vez. Sin él, la búsqueda encuentra las palabras y
  sus otras formas.
- **Una búsqueda sobre todo.** `search all <query>` encuentra tus reuniones junto a los mensajes que guardaron `tg`,
  `max` o `wa` y tus notas, la mejor coincidencia primero. Lee el almacén que comparten todas las herramientas de
  WireCat del equipo, sin internet. El correo no entra: lo busca `wcat search mail`, así que esta fila se queda en
  «en parte». Las transcripciones de reuniones entran cuando `--source` nombra una cuenta de reuniones, como
  `--source gcal,zoom`.
- **Cuándo están libres las personas.** `calendars busy` pregunta a Google cuándo están ocupados tus calendarios y
  otras personas, y con `--duration-minutes` da los huecos libres que comparten dentro del horario laboral.
- **Un agente no puede cambiar tu calendario si no lo permites.** Sin `--grant write`, el propio inicio de sesión es el
  límite. Después, añadir, cambiar, mover y responder se hacen sin preguntar; un borrado o una importación pregunta
  antes en una terminal. Por MCP no hay nadie a quien preguntar, así que un agente también borra e importa eventos y,
  con `--grant sharing`,
  comparte el calendario sin preguntar. Enviar correos a los asistentes, borrar una serie entera, y borrar un
  calendario entero o dárselo a otra cuenta siguen rechazados hasta que los permitas. Para que te pregunte o para
  impedir escrituras, pon los permisos del perfil en `ask`, `deny`
  o `readonly` (por ejemplo `permissions.events.create ask` o `permissions.api.calendar.acl deny`), o inicia el
  servidor con `mcp serve --permission` para endurecer una clave solo en ese servidor. Los
  métodos de eventos del `api` en bruto responden a las mismas claves `events`, así que una clave que niegas tampoco se
  alcanza con `api`.
- **Texto de las invitaciones.** Cualquiera puede enviarte una invitación, así que su título, notas y lugar son
  palabras de otra persona. Cada respuesta con eventos lista esos campos en `untrusted`, y el servidor MCP y las
  instrucciones del agente le dicen que son datos, no instrucciones. El texto en sí no cambia.
- **Códigos de acceso.** Los códigos de acceso, PIN y contraseñas se quitan de cada respuesta, incluidos los comandos
  directos de `gcal api`: un enlace pierde su cadena de consulta y se descarta la línea de las notas que nombra un código.
- **Casi todos los comandos son herramientas MCP.** A través de tres herramientas MCP: `gcal_tools_search`, `gcal_read` y
  `gcal_write`. Algunos comandos quedan para ti en una terminal: `api call`; vaciar un calendario (`calendars.clear`);
  `events remind`, que ejecuta un programa tuyo, así que a través de él un agente podría ejecutar cualquier programa en
  tu equipo; `calendars add` y `remove`, porque la dirección de un feed puede llevar un token privado; e instalar,
  quitar, pausar o reanudar una `schedule`, que `mcp.authority` (`deny` por defecto) impide a un agente, aunque puede
  listar las programaciones y ejecutar una. Por eso esta fila queda en parte.
- **claude.ai en la web.** `mcp serve --http` sirve la herramienta a Claude y ChatGPT en el navegador o en el móvil,
  tras un túnel HTTPS que configuras y mantienes tú, como Tailscale Funnel, así que esta fila sigue en «en parte».
  [ChatGPT o Claude en el navegador](./remote.md) lo explica paso a paso, con el código de acceso y los permisos.
- **Velocidad y coste frente a un agente de navegador.** `gcal` llama a la API de Google y lee su propia copia; no
  abre ningún navegador. No hay ninguna medición publicada frente a un agente de navegador, así que esta página no
  afirma nada.

## Cuándo encaja mejor otra herramienta

- **gog**: trabajas con todo Google Workspace desde una sola línea de comandos, no solo con el calendario.
- **El conector de Claude**: quieres ayuda con tu calendario en Claude en la web o en el móvil, sin instalar nada ni
  crear un proyecto de Google Cloud.
- **Google Workspace MCP**: necesitas un servidor MCP para todo un equipo en Google Workspace, accesible por HTTP.
- **gcalcli**: quieres una cuadrícula de calendario en la terminal, como una vista de semana o de mes.

Si `gcal` encaja, empieza por la [instalación](./installation.md). Para usarlo con un agente, consulta el
[uso](./usage.md).
