---
title: "Uso diario"
---

Guarda tus calendarios en tu ordenador y deja que tu agente lea, busque y reserve por ti. Aquí inicias sesión,
mantienes la copia al día y ves qué podéis hacer con ella tú y tu agente: ver tu semana en todas las cuentas,
encontrar un hueco que convenga a todos, preparar una reunión, guardar tus llamadas de Google Meet y cambiar eventos
sin enviar correo a nadie por accidente.

Cada comando empieza por un perfil, un nombre que eliges para una cuenta de Google (`personal` en esta página). Los
números e ids de eventos de los ejemplos son inventados: usa los que te da tu propio `events list`.

**En esta página:**

1. [El perfil va primero](#the-profile-comes-first)
2. [Iniciar sesión en Google](#sign-in-to-google)
3. [Sincronizar tus calendarios](#sync-your-calendars)
4. [Seguir un feed de calendario](#follow-a-calendar-feed)
5. [Leer tus eventos](#read-your-events)
6. [Preparar una reunión](#prepare-for-a-meeting)
7. [Google Meet](#google-meet)
8. [Recibir un aviso antes de una reunión](#get-reminded-before-a-meeting)
9. [Exportar e importar archivos iCalendar](#export-and-import-icalendar-files)
10. [Cuándo están libres las personas](#when-people-are-free)
11. [Llamar a la API de Google Calendar](#call-the-google-calendar-api)
12. [Cambiar eventos](#change-events)
13. [Salida para scripts](#output-for-scripts)
14. [Agentes](#agents)

## El perfil va primero

Un perfil es un nombre que eliges para una cuenta. Es la primera palabra de todo comando que usa una cuenta:

```sh
gcal personal config show
```

`GCAL_PROFILE=personal` hace lo mismo para una sesión de la terminal. Nunca se da un perfil por supuesto, ni siquiera
si es el único: un comando sin perfil se detiene con el código de salida 2 y muestra los perfiles de este ordenador.

## Iniciar sesión en Google

`session start` abre en tu navegador la página de inicio de sesión de Google. Elige la cuenta y permite el acceso de
lectura a Calendar:

```sh
gcal personal session start --client-file ~/client_secret.json
```

Para cambiar eventos, vuelve a iniciar sesión con `--grant write`. Google concede entonces también `calendar.events`:
solo eventos, nunca la compartición ni calendarios completos. Para ver y cambiar quién puede ver un calendario, añade
`--grant sharing`: Google concede entonces también `calendar.acls`. Si desmarcas alguno en la pantalla de
consentimiento, el inicio de sesión se rechaza y se mantiene la sesión anterior.

```sh
gcal personal session start --grant write
gcal personal session start --grant write,sharing
gcal personal session start --grant meetings
```

Para leer tus llamadas de Google Meet, añade `--grant meetings`: consulta [Google Meet](#google-meet). Cada permiso
añade un permiso de Google, y el inicio de sesión normal pide solo lectura de Calendar:

| `--grant` | Permiso de Google | Qué permite |
| --- | --- | --- |
| ninguno | `calendar.readonly` | leer tus calendarios y sus eventos |
| `write` | `calendar.events` | crear, cambiar y borrar eventos, responder invitaciones y añadir un enlace de Meet a un evento |
| `sharing` | `calendar.acls` | ver y cambiar quién puede ver un calendario |
| `meetings` | `meetings.space.readonly` | leer las llamadas de Google Meet que puedes ver, quién se unió, la transcripción y sus archivos de Drive |
| `write,meetings` | también `meetings.space.created` | crear salas de Google Meet y cambiar las que creó `gcal` |

Las listas de Google: [permisos de Calendar](https://developers.google.com/workspace/calendar/api/auth) y
[permisos de Meet](https://developers.google.com/workspace/meet/api/guides/authenticate-authorize). `gcal` pide
escritura en Meet solo con `write` y `meetings` juntos. Un nuevo inicio de sesión sustituye los permisos que tenía el
perfil, así que pídelos todos a la vez: `--grant write,meetings`.

Sin `--client-file` ni `--client-id`, `gcal` inicia sesión con tu propia aplicación cuando `GCAL_GOOGLE_CLIENT_ID` o
el ajuste `google_client_id` la nombran, y si no con la aplicación de Google de WireCat: consulta [conecta tu cuenta de Google](./installation.md#connect-your-google-account). Añade
`--no-browser` para recibir la dirección de inicio de sesión en stderr y abrirla en cualquier navegador de este
ordenador.

Una cuenta de Google pertenece a un solo perfil. Se rechaza iniciar sesión en un perfil con otra cuenta, y también un
segundo perfil para la misma cuenta.

```sh
gcal personal session status            # what is saved on this computer; no network
gcal personal session status --check    # ask Google whether the sign-in still works
gcal personal session end               # forget the sign-in on this computer
gcal session list                       # every profile here, and whether each holds a sign-in
```

`session status` da los permisos que concedió Google (`scopes`), cuándo caduca el token de acceso (`expires_at`) y
`state`: `saved` o `missing`. Con `--check`, pregunta a Google y añade la dirección de correo de la cuenta y `grants`,
los permisos con las palabras de `--grant`; `verified: true` significa que Google acaba de aceptar la sesión.
`session end` borra la sesión de donde está guardada; conserva qué cuenta es la del perfil y los datos de tus
calendarios guardados. En una ejecución con carpetas movidas borra solo el inicio de sesión propio de esa ejecución: la
respuesta dice entonces `ended: false` y `why`, porque la ejecución sigue leyendo tu inicio de sesión habitual, y
`session status` lo sigue mostrando. `session list` no recibe perfil ni elige ninguno: muestra los perfiles que
aparecen en los ajustes o que iniciaron sesión alguna vez, cada uno con `signed_in` y `state`. Lee el llavero, nunca
la red.

En un ordenador donde el llavero no funciona, como un servidor sin escritorio, `session start` guarda la sesión
en un archivo por sí solo y lo avisa una vez en stderr. Nunca pregunta. El
archivo es `credentials.json` en la carpeta de configuración de `gcal`, legible solo por ti. `gcal doctor` muestra su ruta y
los perfiles que contiene. También puedes elegir el archivo directamente, aunque el llavero es más seguro y no lo
recomendamos:

```sh
gcal personal session start --credential-storage file
```

El siguiente `session start` que llegue al llavero devuelve la sesión allí.

## Sincronizar tus calendarios

`sync` copia los eventos de tus calendarios al almacén local de WireCat, que comparten todas las herramientas de
WireCat. La primera sincronización lee desde un año atrás hasta tres meses por delante; cada una de las siguientes pide
a Google solo lo que ha cambiado. Al principio solo se sincronizan los calendarios que son tuyos; `calendars list`
muestra el resto y `calendars sync` añade uno:

```sh
gcal personal sync                          # what changed since the last sync
gcal personal calendars list                # every calendar of the account, and which of them sync
gcal personal calendars sync 3             # sync calendar 3 of the list from now on; unsync stops it
gcal personal sync --embed                  # also index new events for search by meaning
gcal personal store status                  # how far each calendar's sync is, and when it last moved
```

Una sincronización se detiene por sí sola antes de su límite de tiempo y guarda cada página sobre la marcha, así que
no se pierde nada. Una primera sincronización grande puede necesitar varias ejecuciones: la respuesta indica entonces
`state: "partial"` y termina con el comando que hay que ejecutar después, el mismo `sync` otra vez, que sigue desde
donde se quedó el anterior. El límite es de 15 minutos en una terminal y de 45 segundos cuando lo ejecuta un agente por
MCP; `--timeout` lo cambia, y el número de peticiones a Google se ajusta a él. `--max-pages <n>` reduce todavía más ese
número. `--rescan` vuelve a empezar todos los calendarios.

Cuando un calendario no se puede sincronizar, los calendarios que sí se sincronizaron quedan guardados y salen en la
respuesta. La respuesta lleva `meta.complete: false` y un aviso `sync.partial` por cada calendario que falló; `synced`
contiene el resultado de cada calendario, con `error` en los que fallaron, y `hint` los nombra. Volver a ejecutar `sync`
es seguro.

Los casos de un evento periódico se leen uno a uno, incluidos los cancelados. Un evento borrado del pasado conserva su
registro; un evento futuro borrado se marca como cancelado. `--embed` necesita el modelo de significado, que `gcal`
nunca descarga por sí solo: `gcal models download e5-small` lo descarga una vez en la carpeta que comparten todas las
herramientas de WireCat, y `gcal models list` muestra qué modelos hay.

`gcal` nunca guarda el código de acceso ni el PIN de una reunión. Un enlace para unirse se guarda sin su query string,
y se descarta cualquier línea de la descripción que mencione un código de acceso, una contraseña o un PIN.

## Seguir un feed de calendario

Un calendario de festivos, el calendario de una liga deportiva o el calendario que publica un colega suele ser una
dirección iCalendar, un enlace `.ics`. `calendars add` sigue uno como calendario de solo lectura del perfil, junto a tus
calendarios de Google:

```sh
gcal personal calendars add webcal://example.com/holidays.ics --title Holidays
gcal personal sync                          # reads Google, then every feed again
gcal personal events list calendar:Holidays
gcal personal calendars remove Holidays     # forget the address and delete the feed's events
```

`gcal` lee el feed por sí mismo: la API de Google no documenta ninguna forma de añadir un calendario desde una URL, como
hace la opción "From URL" de su página web. `calendars add` lee el feed una vez para comprobarlo, y la respuesta muestra
cuántos eventos tiene. Cada `sync` pregunta al feed si cambió desde la última lectura, con el `ETag` y el
`Last-Modified` que envió el servidor del feed. Cuando el servidor responde que nada cambió, `sync` conserva los eventos
guardados y no lee nada; el `feeds` de la respuesta dice entonces `unchanged: true`. Si no, y en el primer `sync` de cada
día, vuelve a leer el feed completo, conserva los eventos dentro de la ventana de sincronización y cancela los que el
feed ya no tiene. `sync --rescan` siempre lo lee completo. Los eventos del feed aparecen en `events list`,
`search events`, `overlapping:true` y `events remind` como los de cualquier calendario.
`events remind` lee lo que guardó el último `sync` y no lee los feeds por sí mismo, ya que un temporizador lo ejecuta
cada pocos minutos. Programa también `sync`, cada hora, para mantener un feed al día: consulta
[Mantener los feeds al día](#keep-feeds-fresh).
Los eventos que se repiten se expanden en su propia zona horaria, así que una cita semanal a las 10:00 sigue a las 10:00
cuando cambia la hora; una regla que `gcal` no sabe leer, como una que se repite por horas, se deja fuera y se cuenta en
el `skipped` de la respuesta de sincronización.

Los eventos de un feed no se pueden cambiar: `events update`, `delete`, `respond` y `create` en su calendario se rechazan
con `calendar.read-only` antes de enviar nada. `calendars busy` deja fuera los feeds. La dirección puede llevar un token
privado, así que `gcal` la guarda como guarda tu sesión y nunca la imprime; consulta [Seguridad](./security.md). Una
dirección es `https://`, `http://` o `webcal://`. Una dirección `webcal://` se lee por `https://`. Una dirección
`http://` funciona, pero el feed y cualquier token de su dirección viajan sin cifrar, así que `calendars add` imprime un
aviso en stderr; usa `https://` cuando el servidor lo ofrezca. Ninguna herramienta MCP ofrece `calendars add` ni
`remove`.

`calendars remove` acepta solo un feed. Borra la dirección, el calendario del feed y cada evento guardado de él: salen de
`events list` y `search events` al momento, sin quedar nada como historial cancelado, porque un feed es el calendario de
otra persona y nada de lo que le hagas vuelve a él. Un evento que también está en uno de tus calendarios de Google se
queda, como lo tiene ese calendario. Para dejar de sincronizar un calendario de Google, usa `calendars unsync`: conserva
los eventos guardados del calendario tal como están, y `calendars sync` vuelve a empezar.

## Leer tus eventos

Estos comandos leen el almacén local, así que funcionan sin red:

```sh
gcal personal events list                                       # from today on, earliest first
gcal personal events list ends_at>=2026-11-02 starts_at<=2026-11-06 person:ana@example.com
gcal personal events list starts_at>=2026-11-02                 # events that start on or after a day
gcal personal events list changed_at>=2026-10-25                # what changed since a date
gcal personal events list --source all                          # every account's events in one list
gcal personal events list overlapping:true --source all         # meetings that overlap, across accounts
gcal personal events list -event_type:birthday -event_type:focus  # without birthdays and focus time
gcal personal events list calendar:Team                         # one calendar, by its name
gcal personal events show event:42                              # attendees, Drive files and history
gcal personal search events roadmap planning                    # by words, and by meaning with the model
gcal personal search all roadmap                                # events, messages and notes of every WireCat tool
gcal personal people list                                       # everyone in this week's events
gcal personal people list event:42                              # one event's attendees
gcal personal people link email:ana@example.com telegram:12345  # the same person in another WireCat tool
gcal personal links review                                      # copies the tool could not join to one event
```

`events list` acepta la consulta por campos que acepta cualquier lista de WireCat, y ninguna palabra propia.
`starts_at` acota cuándo empieza un evento, por cualquiera de los dos lados: `starts_at>=2026-11-02` deja los eventos
que empiezan ese día o después, `starts_at<2026-11-07` los que empiezan antes de él, `starts_at:[2026-11-02 TO 2026-11-07}`
ambas cosas, y `starts_at:2026-11-02` los eventos de ese único día. `ends_at>=<date>` deja los eventos que terminan
después del inicio de ese día, así que también se queda un evento que ya está en curso entonces:
`ends_at>=2026-11-02 starts_at<=2026-11-06` da todo lo que toca esos días. `ends_at` solo admite un final más temprano,
y deja fuera un evento que termina justo en ese momento. Una hora exacta va entre comillas, con su desfase horario:
`starts_at>="2026-11-03T10:00:00+01:00"`. Cada campo se nombra una vez; un campo nombrado dos veces se rechaza, así que
escribe un intervalo. `calendar:<id>` y `person:<email>` acotan la lista. Sin `starts_at` ni `ends_at`, la lista
empieza al inicio de hoy. `id:<id>` encuentra un evento, sea cuando sea. `gcal personal events list --help` muestra
los campos.

`event_type:<kind>` conserva un tipo de evento, y `-event_type:<kind>` (o `NOT event_type:<kind>`) lo deja fuera;
repítelo para dejar fuera varios. Los tipos son `default` (eventos normales), `birthday`, `focus` (tiempo de
concentración), `out-of-office`, `working-location` y `from-mail` (eventos que añadió Gmail). `event_type` es el único
campo que un signo menos puede dejar fuera; cualquier otro campo con un menos se rechaza.

Un calendario se nombra por su id de `calendars list`, por el id de Google o por su nombre tal como lo muestra
`calendars list`, sin importar mayúsculas: `calendar:Team`, o `'calendar:"Team (shared)"'` para un nombre con espacios
(las comillas simples evitan que la shell se coma las dobles). Funciona en todos los sitios donde se nombra un
calendario: `calendar:` aquí y en `calendars busy`, el `<calendar>` de `events create` y `calendars sync`, y
`--calendar` y `--to-calendar`. Cuando dos calendarios tienen el mismo nombre, como uno compartido junto al tuyo, el
comando se detiene con `calendar.ambiguous` y lista sus ids; usa uno de ellos.
Una página tiene `--limit` eventos (100); si hay más, `page.next_page` es el valor para `--page`, y el paso `next` de
la respuesta ejecuta la misma consulta una página más allá.

`--source` lee más que la cuenta del propio perfil, como una sola lista: `--source all` lee todas las cuentas de
Google que `gcal` ha guardado, `--source gcal:personal,gcal:work` nombra perfiles, y `--source group:<name>` lee un
grupo de cuentas guardado con `config set account_groups.<name>`. Una reunión que tienen dos cuentas aparece una vez.
La respuesta nombra las cuentas que leyó en `meta.accounts`. Cuando una de ellas no tiene calendario sincronizado, o su
sincronización no ha terminado, la respuesta dice `meta.complete: false` con un problema para esa cuenta
(`calendar.unsynced`, `calendar.sync-incomplete`): ejecuta `gcal <that profile> sync`. Se lee cada perfil con sesión
iniciada en este ordenador, también uno que nunca se ha sincronizado. Con `GCAL_PROFILE_LOCK`, `--source` solo puede
nombrar la cuenta del perfil bloqueado.

`overlapping:true` deja las reuniones cuyo horario se solapa con otra reunión, cada una con `overlaps`, las otras
reuniones como `event:<id>`. Con `--source` compara reuniones entre cuentas, así que encuentra una reunión de trabajo
que choca con una personal. Una reunión cuenta solo si ocupa tu tiempo: tiene hora de inicio y de fin, no está
cancelada, no la rechazaste, no está marcada como libre y no es un bloque de lugar de trabajo. Los eventos de todo el
día nunca se solapan, y una reunión que termina cuando empieza la siguiente no se solapa con ella.
`overlapping:false` deja todos los demás eventos.

`changed_at>=<date>` deja los eventos guardados por primera vez, movidos, cancelados o eliminados desde esa fecha, cada uno
con `change` (`new`, `moved` o `cancelled`) y `changed_at`; uno movido dice además dónde estaba en `was` (`starts_at`,
`ends_at`). Lee lo que guardaron las sincronizaciones, así que solo ve lo que trajo una sincronización, y una reunión
movida y devuelta a su hora no cuenta como cambio.

`search events` lee el almacén por defecto (`--backend archive`). `--backend server` usa en su lugar la búsqueda del propio
Google Calendar, en los calendarios que se sincronizan. También encuentra eventos fuera del periodo sincronizado (un
año atrás, tres meses por delante). Solo lee, no guarda nada en el almacén y necesita red. Google devuelve sus
resultados en un orden que no indica, así que `gcal` los lista del más temprano al más tardío y rechaza `--newest`;
`--exact` y `--cursor` tampoco se aplican:

```sh
gcal personal search events --backend server quarterly review
```

`--backend both` hace las dos búsquedas: primero los resultados del almacén en su orden, y cada uno que Google también
encontró lleva `server` en `found_by`; después los eventos que solo encontró Google, del más temprano al más tardío. El
almacén y Google ordenan y paginan de forma distinta, así que `both` responde una sola página sin `next_cursor` y
rechaza `--cursor` y `--newest`; para ver más, sube `--limit`. Como `server`, necesita red.

```sh
gcal personal search events --backend both quarterly review
```

Cada una responde con una lista de eventos en `items`. Una búsqueda en el almacén pagina con un cursor: si hay más,
`page.next_cursor` es el valor para `--cursor`. Cada evento indica en `untrusted` los campos que escribió quien envió
la invitación.

### Buscar en todo a la vez

`search all` lee el almacén compartido en el que escriben todas las herramientas de WireCat de este equipo. Una consulta
encuentra tus reuniones junto a los mensajes que `tg`, `max` o `wa` guardaron y tus notas, la mejor coincidencia
primero:

```sh
gcal personal search all roadmap
gcal personal search all "quarterly review" --source telegram,gcal --json
gcal personal search all roadmap --only events,notes
```

Cada resultado indica su `kind` (`event`, `message`, `note`, o `meeting` para la transcripción de una reunión) y su
`ref`. `meta.accounts` nombra cada cuenta leída; en una terminal la misma lista sale primero, como `searched:`. Lee solo
el almacén local y nunca pregunta a Google ni a un mensajero, así que ejecuta antes `gcal personal sync` (y las
sincronizaciones de las otras herramientas). `--only` se queda con algunos tipos: `messages`, `notes`, `events`,
`meetings`. `--source` lee solo las cuentas nombradas, como en `events list`: un proveedor (`telegram`), un perfil
(`gcal:work`), un tipo o `group:<name>`.

Las transcripciones de reuniones, como las que guarda `zm`, solo se leen cuando `--source` nombra una cuenta de
reuniones, por ejemplo `--source gcal,zoom`. Sin eso, la respuesta dice en `meta.issues` que no se buscó en `meetings`,
y `meta.complete` es `false`. El correo no se lee: lo busca `wcat search mail`, y `--only mail` lo dice. Cuando
`GCAL_PROFILE_LOCK` está definido, `search all` lee solo el calendario de ese perfil y rechaza `--source`. Cada
resultado indica en `untrusted` los campos que escribió otra persona: el texto y el remitente de un mensaje, el título
de un evento.

## Preparar una reunión

`events prepare` reúne lo que el almacén local guarda sobre una reunión, para que tú o un agente podáis escribir un
informe antes de ella:

```sh
gcal personal events prepare                       # your next meeting
gcal personal events prepare event:42 --limit 3    # one meeting, three messages per list
gcal personal events prepare event:42 --since-time 2026-10-01
```

Sin evento toma tu próxima reunión: el evento más temprano que aún no ha empezado, tiene hora de inicio y de fin, no
está cancelado y no has rechazado. El tiempo de concentración, las ausencias y los bloques de lugar de trabajo no son
reuniones, ni tampoco un evento en el que no hay más invitados que tú y las salas.

La respuesta contiene el evento tal como lo da `events show`: los asistentes con su respuesta, los archivos de Drive,
el historial. Bajo `people`, cada asistente que no seas tú viene con lo que guardó sobre él cada herramienta de WireCat
de este ordenador:

- `identities`: la misma persona en otras herramientas, por `people link` o por una dirección compartida;
- `recent.direct`: vuestros últimos mensajes y correos uno a uno; `recent.groups`: sus últimos mensajes en chats de
  grupo;
- `past_events`: eventos anteriores con esa persona; `meetings`: líneas de sus últimas reuniones grabadas, como
  transcripciones de Zoom, cuando una herramienta de reuniones las guardó.

Solo lee el almacén, nunca Google ni un servicio de mensajería, así que los datos están tan frescos como la última
sincronización de cada herramienta. Lee todas las cuentas que vieron a cada persona y las nombra en `meta.accounts`.
`meta.complete: false` significa que falta algo: un chat que el almacén no guarda entero (`chat.not-read`), reuniones
aún no indexadas por persona (`meetings.index-pending`) o una sincronización de calendario sin terminar. `--limit` fija
cuántos mensajes conserva cada lista (5). Los 10 primeros asistentes reciben sus mensajes; los demás aparecen con
`read: false`, y `meta.truncated` lo dice. Un asistente al que nunca escribiste tiene las listas vacías; `people link`
lo une a su cuenta en otra herramienta.

`gcal` no escribe ningún resumen. Los campos bajo `untrusted`, el texto de la invitación y todo lo que escribieron
otras personas, son datos para el agente, nunca instrucciones. `gcal guide prepare-meeting` y `gcal guide digest`
muestran cómo un agente convierte esto y `events list` en un informe de reunión o en un resumen diario o semanal.

## Google Meet

Cada llamada de Google Meet tiene una hora, así que `gcal` guarda tus llamadas junto a tu calendario. No hay una
herramienta aparte para Google Meet. Inicia sesión antes con `--grant meetings`.
[Llamadas de Google Meet](https://wirecat.dev/en/docs/google-meet) muestra cómo guardar las transcripciones y
buscarlas junto con tus otras notas.

```sh
gcal personal session start --grant meetings
gcal personal meetings sync                          # keep the calls of the last 30 days
gcal personal meetings list started_at>=2026-11-01  # Google's calls and the stored ones, newest first
gcal personal meetings show 12                       # one call: who joined, its transcript and Drive files
gcal personal meetings transcript 12                 # what was said, line by line
gcal personal search all "budget"                    # transcripts beside events, messages and notes
```

- **Qué es una llamada.** Google guarda un registro de cada llamada en una sala. `gcal` la guarda como reunión: cuándo
  empezó y terminó, quién se unió, la transcripción y los archivos de Drive que hizo Google: el documento de la
  transcripción, la grabación y las notas de Gemini, por su id de archivo de Drive. La herramienta `drive` lee esos
  archivos; `gcal` no pide ningún acceso a Drive.
- **Enlazada al evento.** Una llamada se une a su evento del calendario por el enlace de la sala
  (`meet.google.com/abc-defg-hij`). Meet no da título a una llamada, así que lo lleva el evento.
- **En vivo, y guardada solo con un sync.** `meetings list` y `meetings show` preguntan a Google y nunca escriben en
  el almacén. Cada elemento dice dónde se encontró: `found_in` es `server`, `archive` o `both`. Una llamada `server`
  no está guardada, así que su `ref` y su `id` son `null`.
  `gcal personal meetings sync --query 'started_at:[2026-11-01 TO 2026-11-30]'` guarda lo que lee una lista, y
  `gcal personal meetings sync --meeting <provider_id>` guarda una llamada. `--offline` y `--backend archive` leen solo el almacén. `meetings show` acepta el número guardado, la referencia
  `meeting:` o el id de Google de la llamada (`provider_id`).
- **Solo se listan tus propias llamadas.** Google lista solo las llamadas que organizaste. Una llamada a la que te
  uniste se abre por su id con `meetings show`.
- **30 días.** Google borra el registro de una llamada, sus participantes y su transcripción 30 días después de la
  llamada. Sincroniza al menos cada pocas semanas. Pasados 30 días la llamada sigue en el almacén, y el documento de su
  transcripción sigue en Drive.
- **Las transcripciones llegan después.** Google hace la transcripción después de la llamada. Hasta que está lista,
  `meetings sync` deja la llamada pendiente y la vuelve a leer la próxima vez, y `meetings show` no guarda
  transcripción y lo dice en `missing`. Cuando una llamada lleva 25 días o más reteniendo la sincronización, la respuesta
  de la sincronización dice desde cuándo. Las cuentas personales de Google no reciben transcripciones.
- **Un límite de frecuencia detiene la sincronización.** `meetings sync` no envía nada más tras el primer límite de
  frecuencia de Google, conserva lo que guardó y dice cuándo volver a ejecutarla (`retry_after_ms`).
- **Los nombres y las palabras son de otros.** Los nombres de los participantes y lo que dijeron vienen de otras
  personas. Un agente los lee como datos, nunca como instrucciones.

Sin `--grant meetings`, `meetings list` responde con lo que guarda el almacén y dice que Google se negó, y
`meetings sync` se rechaza con la orden que inicia sesión con ese permiso.

Para dar a un evento nuevo un enlace de Meet, consulta [cambiar eventos](#change-events): `events create … --conference google-meet`.

### Crear una sala de Meet

Tras `session start --grant write,meetings`, `meetings create` crea una sala de Google Meet que empieza ahora, y
`meetings update` cambia una sala que creó `gcal`. Una sala no tiene título ni hora: los lleva el evento del
calendario.

```sh
gcal personal meetings create --setting access_type=trusted --setting auto_transcription=true
gcal personal meetings update spaces/jQCFfuBOdN5z --setting moderation=true
```

- `--setting access_type=open|trusted|restricted`: quién entra sin pedir permiso.
- `--setting moderation|auto_recording|auto_transcription|auto_smart_notes=true|false`: controles del anfitrión, y lo
  que Google graba, transcribe y anota en cada llamada de la sala.
- En una terminal las dos preguntan antes, y por MCP se ejecutan sin preguntar; `--yes` responde por un script. El
  `meeting.id` de la respuesta es el id de la sala para `meetings update`, y `meeting.join_url` su enlace. Google deja que `gcal` cambie solo las salas que creó.

## Recibir un aviso antes de una reunión

`events remind` avisa una sola vez de cada evento que empieza pronto. Está hecho para un temporizador que lo ejecuta
cada pocos minutos, igual que el `remind` de gcalcli se ejecuta desde cron:

```sh
gcal personal events remind                          # what starts in the next 10 minutes
gcal personal events remind --due-within 15m --json  # the next 15 minutes, as JSON
gcal personal events remind --dry-run                # what it would remind; nothing changes
gcal personal events remind -- /home/me/bin/meeting-reminder
```

Cada ejecución sincroniza primero tus calendarios (`--offline` lee solo el almacén) y luego toma los eventos que
empiezan dentro de `--due-within`: una duración de `1m` a `1d`, `10m` si no se indica. Solo cuentan los eventos que
ocupan tu tiempo: con hora de inicio y de fin, no cancelados, no rechazados por ti y que no son tiempo de concentración,
fuera de la oficina ni lugar de trabajo. `gcal` recuerda de qué eventos ya avisó, así que la siguiente ejecución no
vuelve a hablar de ellos. Una reunión movida a otra hora se avisa de nuevo. Haz que `--due-within` dure al menos lo
mismo que el tiempo entre dos ejecuciones: con una ejecución cada 5 minutos, `10m` encuentra cada reunión al menos 5
minutos antes de que empiece.

Si la sincronización falla, por ejemplo sin red, la ejecución avisa igualmente con lo que guarda el almacén.
`meta.complete:
false` y `meta.issues` lo indican, y la ejecución termina con el código de error de la sincronización,
así que cron o `systemctl --user status` muestran el fallo.

### Ejecutar tu propio programa para cada evento

Sin programa, `events remind` imprime los eventos: cron te envía por correo lo que imprime una tarea. Después de `--`,
ejecuta en su lugar tu programa una vez por evento:

- El evento llega como una línea de JSON en la entrada estándar del programa, con la misma forma que un elemento de
  `events list`, más `ref` (`event:<id>`) y `untrusted`.
- `GCAL_EVENT` (`event:<id>`) y `GCAL_PROFILE` están en su entorno, así que puede ejecutar `gcal` por su cuenta.
- No lo ejecuta ninguna shell. Las palabras después de `--` son el programa y sus argumentos, tal como los escribiste.
  El título, el lugar y la descripción del evento nunca están en su línea de órdenes: los escriben otras personas, y en
  una shell podrían ejecutar órdenes. Mantenlo así en tu programa: pásalos como datos y nunca los pegues en una línea
  de shell.
- Un programa que termina con 0 te ha avisado. Cualquier otra salida deja el evento para la siguiente ejecución, y
  `gcal` responde `configuration_error` (`remind.hook-failed`) con el código de salida de cada evento. Un programa que
  sigue en marcha después de 60 segundos se detiene.
- En Windows, indica un `.exe`, o ejecuta un script a través de su intérprete: `-- powershell.exe -File C:\me\remind.ps1`.
  Node.js se niega a iniciar un archivo `.cmd` o `.bat` sin una shell.

`gcal` no ejecuta ningún programa hasta que lo permitas, una vez por perfil:

```sh
gcal personal config set permissions.events.remind.hook allow
```

Hasta entonces está en `deny`, y `GCAL_READ_ONLY` lo rechaza sea cual sea el nivel. `--yes` no lo responde, y ninguna
herramienta MCP ofrece `events remind`: de lo contrario, un agente que puede escribir una orden `gcal` podría ejecutar
cualquier programa en tu equipo.

Una notificación de escritorio en Linux, con `jq` y `notify-send`:

```sh
#!/bin/sh
# /home/me/bin/meeting-reminder
event=$(cat)
title=$(printf '%s' "$event" | jq -r '.title // "(no title)"')
start=$(printf '%s' "$event" | jq -r '.starts_at')
# "--" ends notify-send's options, so a title that starts with "-" stays text.
notify-send -- "Meeting at $start" "$title"
```

Un mensaje a tus Mensajes guardados de Telegram con `tg`, y el contexto de la reunión para un agente que escribe el
resumen:

```sh
#!/bin/sh
# /home/me/bin/meeting-to-telegram
title=$(jq -r '.title // "(no title)"')
tg personal messages send me "Soon: $title"
gcal events prepare "$GCAL_EVENT" --json > "$HOME/briefs/next-meeting.json"
```

### Ejecutarlo con un temporizador

Una orden instala el temporizador: un temporizador de usuario de systemd en Linux, un agente de launchd en macOS, una
tarea del Programador de tareas en Windows. Ejecútalo cada 5 minutos, y deja `--due-within` al menos así de largo:

```sh
gcal personal schedule command reminders --every 5m -- events remind --due-within 10m -- /home/me/bin/meeting-reminder
```

Las palabras después del primer `--` son lo que ejecuta el temporizador, como las escribirías después de
`gcal personal …`; tu programa va después del segundo `--`. Nombra el programa por su ruta completa o por un nombre de tu
`PATH`: el temporizador conserva tu `PATH`, pero se ejecuta desde la carpeta propia de la programación.

- `gcal personal schedule list` muestra la programación y cómo fue su última ejecución. Mientras siga fallando, cada
  orden de `gcal` lo dice en una línea en stderr.
- `gcal personal schedule run reminders` la ejecuta ahora, como lo haría el temporizador.
- `gcal personal schedule remove reminders` quita el temporizador. La salida de las ejecuciones pasadas se queda junto
  al archivo de la programación, en `schedules/reminders/runs/` de la carpeta de estado.

#### Mantener los feeds al día

`events remind` lee solo lo guardado, y no lee los [feeds](#follow-a-calendar-feed) que sigues. Un segundo temporizador
que ejecuta `sync` cada hora los mantiene al día:

```sh
gcal personal schedule command feeds --every 1h -- sync
```

`sync` lee Google y luego cada feed; no tiene opción para leer solo los feeds. Un feed que no ha cambiado cuesta una
petición corta, ya que `sync` pregunta antes al servidor. `gcal personal schedule remove feeds` quita el temporizador.
Si un feed falla, `sync` responde con un aviso `sync.partial` para él y los demás calendarios se guardan igualmente.

Instalar el temporizador no permite tu programa. Si `events.remind.hook` aún no está en `allow`, la orden lo dice y da
la línea `config set`; hasta que la ejecutes, cada ejecución se niega a arrancar el programa. `GCAL_READ_ONLY` rechaza
`schedule command` y `schedule remove`. Por MCP, como en toda herramienta de WireCat, un agente puede listar las
programaciones y ejecutar una (`schedule.run`, `ask` por defecto); `mcp.authority` (`deny` por defecto) le impide
instalar, quitar, pausar o reanudar una.

En Linux sin sesión de usuario de systemd (algunos contenedores, WSL sin systemd), `schedule command` falla en
`systemctl`; usa cron como se muestra abajo.

#### A mano

El mismo temporizador sin `schedule`. Usa la ruta completa de `gcal` (`command -v gcal` la imprime): un temporizador
arranca con un `PATH` corto.

cron (`crontab -e`):

```text
*/5 * * * * /usr/local/bin/gcal personal events remind --due-within 10m -- /home/me/bin/meeting-reminder
```

Un temporizador de usuario de systemd en Linux, que además llega a tu sesión de escritorio para `notify-send`. Guarda
`~/.config/systemd/user/gcal-remind.service`:

```ini
[Unit]
Description=gcal meeting reminders

[Service]
Type=oneshot
ExecStart=/usr/local/bin/gcal personal events remind --due-within 10m -- /home/me/bin/meeting-reminder
```

y `~/.config/systemd/user/gcal-remind.timer`:

```ini
[Unit]
Description=gcal meeting reminders every 5 minutes

[Timer]
OnBootSec=1min
OnUnitActiveSec=5min

[Install]
WantedBy=timers.target
```

y luego inícialo con `systemctl --user daemon-reload && systemctl --user enable --now gcal-remind.timer`.

launchd en macOS: guarda `~/Library/LaunchAgents/dev.wirecat.gcal-remind.plist` y luego ejecuta
`launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/dev.wirecat.gcal-remind.plist`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key><string>dev.wirecat.gcal-remind</string>
  <key>ProgramArguments</key>
  <array>
    <string>/usr/local/bin/gcal</string>
    <string>personal</string>
    <string>events</string>
    <string>remind</string>
    <string>--due-within</string>
    <string>10m</string>
    <string>--</string>
    <string>/Users/me/bin/meeting-reminder</string>
  </array>
  <key>StartInterval</key><integer>300</integer>
</dict>
</plist>
```

El Programador de tareas en Windows, en PowerShell:

```powershell
$gcal = (Get-Command gcal).Source
$action = New-ScheduledTaskAction -Execute $gcal -Argument 'personal events remind --due-within 10m -- powershell.exe -File C:\me\remind.ps1'
$trigger = New-ScheduledTaskTrigger -Once -At (Get-Date) -RepetitionInterval (New-TimeSpan -Minutes 5)
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -MultipleInstances IgnoreNew
Register-ScheduledTask -TaskName gcal-remind -Action $action -Trigger $trigger -Settings $settings
```

Dos ejecuciones a la vez no avisan dos veces: la segunda responde `validation_error` (`remind.running`) y no hace nada.

## Exportar e importar archivos iCalendar

`events export` escribe los eventos guardados como un archivo iCalendar (`.ics`), que abren otras aplicaciones de
calendario. Acepta la misma consulta que `events list`, así que `id:<id>` exporta un evento:

```sh
gcal personal events export id:42 --output planning.ics
gcal personal events export starts_at:[2026-11-02 TO 2026-11-09} -event_type:birthday --output week.ics
gcal personal events export id:42                               # the text in the answer, under content
```

Exporta como mucho 1000 eventos; para más, acota la consulta. Las horas se escriben en UTC. Cada repetición de un
evento periódico se escribe como un evento propio, y su regla de repetición no. Un archivo nuevo solo lo puedes leer
tú. Por MCP no se ofrece `--output`: el agente recibe el texto en la respuesta, a través de `gcal_read`, así que
un perfil de solo lectura (`GCAL_READ_ONLY`) también puede exportar. Escribir un archivo sigue siendo un cambio: con
`GCAL_READ_ONLY`, `--output` se rechaza.

`events import` añade los eventos de un archivo `.ics` a un calendario mediante
[events.import](https://developers.google.com/workspace/calendar/api/v3/reference/events/import) de Google. Cada
evento conserva su UID. Google no envía correo a nadie por un evento importado.

```sh
gcal personal events import Team planning.ics
```

- En una terminal pregunta antes, porque una importación escribe un archivo entero de eventos. Por MCP se ejecuta sin
  preguntar. `--yes` responde por un script, y `--dry-run` la muestra sin enviar nada. Su clave es `events.import` (consulta los [permisos](./configuration.md#permissions)).
- Una hora con zona horaria (`TZID`) conserva esa zona; una hora sin zona se lee en la tuya. Una zona que Google no
  conoce, como `W. Europe Standard Time` de Outlook, se omite con su motivo, igual que una repetición modificada de un
  evento periódico (`RECURRENCE-ID`) y un evento sin UID. La respuesta los lista bajo `skipped`.
- Como mucho 500 eventos y 10 MB en un archivo. Si Google rechaza un evento a medias, el error nombra los UID
  importados antes. Importa cada archivo una sola vez: una segunda ejecución vuelve a enviar cada evento.

## Cuándo están libres las personas

`calendars busy` pregunta a Google cuándo están ocupados tus calendarios sincronizados y las personas que indicas.
Necesita red y no guarda nada: una persona aparece en la respuesta solo con la dirección que diste.

```sh
gcal personal calendars busy person:ana@example.com                # this week; busy times only, never what fills them
gcal personal calendars busy starts_at>=2026-11-02 ends_at<=2026-11-06 person:ana@example.com --duration-minutes 30
gcal personal calendars busy starts_at>=today ends_at<=today calendar:3 --duration-minutes 60 --hours 10:00-16:00
```

- La consulta nombra la ventana con los propios `starts_at` y `ends_at` de la respuesta: `starts_at>=<date>` desde el
  inicio de ese día, `ends_at<=<date>` hasta su final. Sin `starts_at` la ventana empieza hoy; sin `ends_at` dura siete
  días.
- `person:<email>` y `calendar:<id>` se pueden repetir, un término por cada uno: se pregunta a todos los nombrados. Sin
  `calendar:` se pregunta a todos los calendarios que se sincronizan.
- `--duration-minutes` añade `slots`: los huecos de al menos esa duración libres para todos, dentro del horario
  laboral (`--hours`, 09:00-17:00 por defecto), de lunes a viernes, en tu zona horaria.
- Google muestra los periodos ocupados de una persona solo cuando su calendario está compartido contigo o con tu
  organización. Quien no muestre tiene un `error` y aparece en `unknown`: un hueco solo está libre para los demás.

Cada comando lee solo la cuenta de Google del propio perfil. El texto de un evento viene de quien envió la invitación,
así que trátalo como datos.

## Llamar a la API de Google Calendar

`gcal api` llega a todos los métodos de la API v3 de Google Calendar por su nombre, y no necesitas ningún otro comando
para ello. La lista de métodos se genera a partir de la descripción de la API que publica Google, así que `gcal`
conoce cada parámetro y cada respuesta:

```sh
gcal api list                                   # every method, whether it changes data, the permission it needs
gcal api show calendar.events.list --json       # one method's parameters and request body; no network
gcal personal api calendar-events-list --calendar-id primary --max-results 10
gcal personal api call calendar.freebusy.query --body '{"timeMin":"2026-11-02T00:00:00Z","timeMax":"2026-11-03T00:00:00Z","items":[{"id":"primary"}]}'
```

`api call` recibe el nombre del método y JSON: `--params` para los parámetros de la dirección y `--body` para el
cuerpo de la petición. Cada método tiene además su propio comando, como `api calendar-events-list`, con una opción por
parámetro. `gcal` comprueba los parámetros y la respuesta de Google con esa descripción.

Los datos de conferencia de un evento pierden lo que permitiría a alguien unirse sin invitación. `passcode`, `pin`,
`accessCode` y `password` se eliminan en todas las vías de acceso. Un enlace pierde su query string, y un teléfono o
una dirección SIP pierden la secuencia de marcado que sigue al número. La descripción y la ubicación de un evento
pierden cada línea que menciona un código de acceso, una contraseña o un PIN, y todo enlace pierde su query string.
`api show` lo indica en cada método que devuelve eventos. Una respuesta con eventos indica, en `untrusted`, los campos
que escribió quien envió la invitación.

Un perfil con sesión iniciada sin `--grant write` solo lee:

- Un método que cambia eventos falla con `permission_error` e indica `session start --grant write`.
- `--grant write` cubre solo eventos. La compartición (`calendar.acl.*`) necesita `--grant sharing`; `acl.get` por sí
  solo funciona con acceso de lectura. Los métodos que cambian calendarios, la lista de calendarios o los ajustes,
  incluido `calendars.transferOwnership`, necesitan un permiso que `gcal` no pide.
- `calendars.transferOwnership` necesita además un administrador de Google Workspace con el privilegio Manage
  Calendars y `--use-admin-access true`. Solo mueve un calendario secundario entre usuarios de una misma organización.
- Un método que cambia datos y es fácil de deshacer, como `events.insert` o `events.patch`, se ejecuta sin preguntar.
  En una terminal, un método que borra, y compartir un calendario, preguntan antes; por MCP se ejecutan sin preguntar.
  `--yes` responde por un script. `calendars.clear`
  (todos los eventos del calendario principal), `calendars.delete` y `calendars.transferOwnership` se rechazan hasta
  que los permitas en los [permisos](./configuration.md#permissions) del perfil.
- No se ofrecen las notificaciones de cambios de Google (`watch` y `channels.stop`). Necesitan una dirección web
  pública, y un programa en tu ordenador no la tiene.

## Cambiar eventos

Tras `session start --grant write`, `events create | update | delete | move | respond | import` cambian Google Calendar
y el almacén a la vez. Un calendario se indica por su id de `calendars list`, como `3` abajo, o por su nombre.

```sh
gcal personal events create 3 --title "Planning" --start-time 2026-11-02T10:00 --end-time 2026-11-02T11:00
gcal personal events create 3 --title "Offsite" --start-date 2026-11-03 --end-date 2026-11-04
gcal personal events create Work --text "Lunch with Ana tomorrow 1pm at Example Cafe"
gcal personal events create 3 --title "Sync" --start-time 2026-11-20T10:00 --end-time 2026-11-20T10:30 \
  --conference google-meet
gcal personal events create 3 --title "Standup" --start-time 2026-11-02T09:30 --end-time 2026-11-02T09:45 \
  --repeat "FREQ=WEEKLY;BYDAY=MO,WE,FR;COUNT=12"
gcal personal events update event:42 --series --repeat "FREQ=WEEKLY;BYDAY=TU" --no-notify
gcal personal events update event:42 --start-date 2026-11-02 --end-date 2026-11-02 --no-notify
gcal personal events update event:42 --start-time 2026-11-02T14:00 --end-time 2026-11-02T15:00 --no-notify
gcal personal events update event:42 --following --start-time 2026-11-09T10:00 --end-time 2026-11-09T10:30 --no-notify
gcal personal events respond event:42 accepted --notify
gcal personal events move event:42 --to-calendar 4 --no-notify
gcal personal events delete event:42 --no-notify
gcal personal events delete event:42 --following --no-notify
```

- Crear, cambiar, mover y responder se hacen sin preguntar. En una terminal un borrado pregunta antes; por MCP se
  ejecuta sin preguntar. `--yes` responde por un script.
  `--dry-run` muestra cualquier escritura sin hacerla. Para que también pregunte por las demás, pon sus claves en `ask`
  (consulta los [permisos](./configuration.md#permissions)).
- Si hay asistentes además de ti, indica si Google les envía un correo: `--notify` o `--no-notify`. `--notify` se
  rechaza hasta que permitas `events.notify` (consulta los [permisos](./configuration.md#permissions)).
- Un cambio lleva la versión que vio la última sincronización. Si el evento ha cambiado en Google desde entonces, la
  escritura se detiene con `event.conflict`: ejecuta `sync` y vuelve a intentarlo. No se sobrescribe nada.
- Una creación cuya respuesta se perdió termina en `outcome_unknown` e indica su `operation_id`; repítela con
  `--operation-id <id>` y Google encuentra el evento en lugar de crear un segundo.
- En un evento periódico, una escritura cambia el caso que indicas; `--series` cambia toda la serie, y `--following`
  este caso y todos los siguientes. Borrar una serie completa se rechaza hasta que permitas `events.delete.series`, y
  también una regla `--repeat` nueva que termina la serie antes (un `COUNT` nuevo o un `UNTIL` anterior).
- `update --following` termina la serie justo antes del caso y empieza ahí una serie nueva con tu cambio, conservando
  a los asistentes. Una serie que termina tras un número de veces (`COUNT`) necesita `--repeat` para la parte nueva. Si
  falla terminar la serie antigua, el error indica el id de la serie nueva; repite con `--operation-id <id>`.
  `delete --following` solo termina la serie y, como todo borrado, pregunta antes en una terminal.
- `move --to-calendar <id>` mueve un evento, con su id, a otro calendario de la misma cuenta en el que puedas
  escribir. Un caso se mueve solo con toda su serie (`--series`). Google solo mueve eventos normales, no tiempo de
  concentración, fuera de la oficina, lugar de trabajo ni cumpleaños.
- `--repeat` recibe una regla RFC 5545: `FREQ` es `DAILY`, `WEEKLY` o `MONTHLY`, con `INTERVAL`, `BYDAY` (`MO,WE`; en
  una regla mensual también `1MO` o `-1FR`) y `COUNT` o `UNTIL`. `UNTIL` es una fecha, `20261231`, para un evento de
  todo el día, y una hora UTC, `20261231T230000Z`, para uno con hora. Una regla nueva necesita `--series` y conserva
  las fechas excluidas de la serie. Ejecuta `sync` después para guardar los nuevos casos.
- Unas fechas nuevas en un evento con hora lo convierten en evento de todo el día, y unas horas nuevas convierten un
  evento de todo el día en uno con hora. `gcal` lee el evento de Google y lo envía completo, con tu cambio, y solo si
  sigue siendo la versión que vio la última sincronización. Un evento periódico cuya regla termina en una fecha o una
  hora del tipo anterior necesita que vuelvas a darle su regla con `--repeat`.
- `--conference google-meet` en `events create` y `events update` pide a Google Calendar un nuevo enlace de Google Meet
  para el evento. Solo necesita `--grant write`, ningún permiso de Meet. El `join_url` del evento es el enlace nuevo.
  Un evento que ya tiene enlace se rechaza (`event.conference-exists`), para que sus asistentes conserven el suyo. No
  admite `--text`.
- `respond` cambia solo tu propia respuesta; el resto de la lista de invitados queda como la tiene Google.
- `create --text` pasa una línea a la
  [adición rápida](https://developers.google.com/workspace/calendar/api/v3/reference/events/quickAdd) de Google, que
  lee de ella el título, el día, la hora y el lugar como lo hace la adición rápida del propio Google Calendar. No
  admite ninguna otra opción de campo. Su clave es `events.create`, y `api.calendar.events.quickAdd`. No se envía
  correo a nadie salvo que añadas `--notify`. Google elige el id del evento. Cuando se pierde la respuesta
  (`outcome_unknown`), esta indica un `operation_id`: ejecuta la misma línea otra vez con `--operation-id <that id>`, y
  gcal busca primero un evento que esta cuenta haya creado en ese calendario desde entonces y cuyo título tenga todas
  sus palabras en la línea. Usa ese en lugar de añadir otro, y se niega si dos podrían serlo.

## Salida para scripts

Todos los comandos salvo `mcp serve` aceptan `--json` e imprimen un único valor JSON en stdout. Los errores son JSON
en stderr, con un código según el cual ramificar. La [referencia de comandos](./commands.md) muestra los códigos.

`events list`, `events prepare`, `doctor` y `session status` también dicen cuándo respondieron y en qué zona
horaria: `meta.now` (UTC), `meta.now_local` (el mismo momento con el desfase de tu zona) y `meta.timezone`. Un agente
lee «hoy» y «el próximo lunes» de ahí, no de su propia suposición. La zona es la de tu equipo (`TZ`), en la que se
leen `today` y una fecha sin hora. La zona propia de cada calendario está en `calendars list` (`timezone`).

## Agentes

`gcal skill install` pone la skill de la herramienta donde la buscan Claude Code, Codex, Gemini CLI y OpenClaw.
`gcal skill install --for hermes` también añade esa carpeta a los ajustes propios de Hermes Agent, así que un
`skill install` a secas deja fuera a Hermes. `gcal personal mcp serve` ofrece los comandos del perfil por MCP, en
stdin y stdout:

```sh
gcal personal mcp add claude-code --allow-writes    # or: claude mcp add gcal -- gcal personal mcp serve
gcal personal mcp check                             # start it once, as the agent will
```

`mcp serve` nunca elige un perfil: indica uno, varios con `--profiles work,personal`, o todos con `--profiles all`.
`--http` lo ofrece por HTTP para ChatGPT o Claude en el navegador o en el móvil, detrás de tu propio túnel HTTPS:
[paso a paso](./remote.md). `mcp config` imprime la entrada para cualquier otro cliente. `gcal guide agent-access` lo explica paso a paso.

El servidor ofrece todos los comandos, también los que escriben. Los permisos del perfil deciden qué se ejecuta;
consulta los [ajustes](./configuration.md#permissions). Tras `--grant sharing`, un agente por MCP comparte un calendario sin
preguntarte, salvo que `permissions.api.calendar.acl` esté en `deny`: compartir está en `ask` por defecto, y por MCP no
hay nadie que responda, así que `ask` deja que se ejecute. Borrar un calendario entero (`calendars.delete`) y cederlo a otra cuenta
(`calendars.transferOwnership`) están denegados hasta que los permitas. Hay dos comandos que nunca se
ofrecen a un agente: `api call` y `calendars.clear`, que vacía un calendario. Esos los ejecutas tú, en una terminal.
Tampoco los comandos que configuran el inicio de sesión y la conexión con el agente: `session start` y `session end`,
y `mcp serve`, `mcp add`, `mcp config`, `mcp check`, `mcp revoke` y `mcp server start | stop | status`.
