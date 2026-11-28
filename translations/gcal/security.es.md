---
title: "Seguridad"
---

Lo que comparten las CLI de WireCat —el llavero, los permisos, MCP y lo que nunca llega a un registro— está en la
[página de seguridad común](https://wirecat.dev/en/docs/security). Esta página recoge solo lo propio de `gcal`.

`gcal` guarda sus ajustes en `config.json` y su estado en las carpetas que muestra `gcal doctor`. Solo se comunica con
Google, y pide acceso de lectura a Calendar y a tu dirección de correo. `session start --grant write` añade los
eventos, `--grant sharing` añade quién puede ver un calendario, y `--grant meetings` añade la lectura de tus llamadas
de Google Meet: nada más. La tabla está en [iniciar sesión en Google](./usage.md#sign-in-to-google).

Los nombres de los participantes de Google Meet y las transcripciones los escriben otras personas. `gcal` los marca como
no fiables para un agente, y guarda los archivos de Drive que hizo Google solo por su id: nunca los descarga.

Tras `--grant sharing`, un agente por MCP comparte tu calendario sin preguntarte, salvo que
`permissions.api.calendar.acl` esté en `deny`. Compartir está en `ask` por defecto, y por MCP no hay nadie que
responda a la pregunta, así que `ask` deja que se ejecute. Un agente conectado con `gcal personal mcp serve` puede
entonces compartir un calendario con cualquier dirección, hacerlo público o quitarle el acceso a alguien. Un agente no
puede hacer que Google envíe un correo a la persona con quien comparte: eso necesita `sharing.notify`, que está en
`deny`. Aun así puede compartir sin avisar, con `--send-notifications false`. Para decidir tú cada compartición,
ejecuta `gcal personal config set permissions.api.calendar.acl deny`, o inicia sesión sin `--grant sharing`.

Ceder un calendario a otra cuenta y borrar un calendario entero están en `deny` hasta que los permitas. Ceder uno,
además, solo funciona para un administrador de Google Workspace, y solo si la sesión tiene un permiso que `gcal` no
pide. Vaciar un calendario nunca se ofrece a un agente.

`events remind -- <program>` ejecuta un programa tuyo en este equipo, una vez por cada reunión que empieza pronto.
Está en `deny` hasta que ejecutes `gcal personal config set permissions.events.remind.hook allow`; `--yes` no lo
levanta, y `GCAL_READ_ONLY` lo rechaza en cualquier nivel. Ninguna herramienta MCP ofrece `events remind`. El programa
arranca sin shell, y el evento llega como JSON en su entrada estándar: el título, el lugar y la descripción los escribe
quien envió la invitación, así que nunca llegan a una línea de órdenes donde una shell podría ejecutarlos. Tu programa
también debe tratarlos como datos. Su entorno es el de la ejecución de `gcal`, más `GCAL_EVENT` y `GCAL_PROFILE`.

`schedule command` instala un temporizador (systemd, launchd o el Programador de tareas) que ejecuta `gcal` por su
cuenta, sin terminal. El temporizador ejecuta `gcal schedule exec <file>`, y el archivo de la programación, en la
carpeta de estado, guarda las palabras, el perfil y tu `PATH`, nunca una credencial. Instalar un temporizador no levanta
`events.remind.hook`: cada ejecución lo vuelve a comprobar. `GCAL_READ_ONLY` rechaza `schedule command`, `remove`, `run`
y `exec`. Por MCP, como en toda herramienta de WireCat, un agente puede listar las programaciones y ejecutar una con las
claves `schedule.run` y `schedule.exec` (`ask` por defecto); `mcp.authority` (`deny` por defecto) le impide instalar,
quitar, pausar o reanudar una.

Un feed que sigue `calendars add` se guarda por su dirección, y la dirección de un calendario publicado a menudo lleva un
token privado. `gcal` guarda los feeds del perfil en el llavero del sistema, con el servicio `gcal-cli` y la cuenta
`feeds:<profile>`, o en `credentials.json` (modo 600) cuando la sesión del perfil se guarda en el archivo. Ninguna
respuesta, error, registro ni registro de ejecución muestra la dirección: el registro de ejecución la guarda como
`[redacted]`, y un error nombra el feed por el id de su calendario y el estado HTTP del servidor. `gcal` lee un feed por
`https://` o `http://`, sigue como máximo 5 redirecciones y solo a `https://`, lee como máximo 10 MB y espera como
máximo 30 segundos. Una dirección `http://` envía el feed y su token sin cifrar, así que `calendars add` avisa una vez
en stderr. El texto de un feed es de otra persona, como el de una invitación: MCP marca como no fiables los eventos y los
nombres de los feeds. El `ETag` y el `Last-Modified` que envió el servidor de un feed se guardan en el almacén, junto al
estado de sincronización del calendario, y no contienen nada de la dirección. `calendars remove` borra la dirección, y
los eventos del feed del almacén.

La sesión de Google se guarda en el llavero del sistema, con el servicio `gcal-cli`, una entrada por perfil. Esa entrada
también guarda el ID y el secreto de tu cliente de OAuth, así que renovar la sesión no vuelve a necesitar el archivo del
cliente. Google dice que el secreto de cliente de una aplicación de escritorio no es confidencial, pero `gcal` nunca lo
muestra. Ningún comando, error, registro ni registro de ejecución muestra un token ni el secreto del cliente; la
dirección de la página de inicio de sesión no contiene ninguno de los dos. `session end` borra la entrada. Una
ejecución con carpetas movidas (`GCAL_CONFIG_DIR`, `GCAL_STATE_DIR` u otro `HOME`) lee esa entrada pero nunca la
cambia: su propio inicio de sesión va a una entrada aparte, `gcal-cli:<config folder>`, y su `session end` borra solo
esa.

Cuando el llavero falla, o con `session start --credential-storage file`, esa misma entrada va a `credentials.json`
en la carpeta de configuración de `gcal`, con modo 600: cualquiera que pueda leer tus archivos como tú puede leer la sesión.
`gcal` lo avisa una vez en stderr y nunca pregunta. Elige el archivo solo donde no funcione ningún llavero.

`gcal` rechaza un archivo de cliente de OAuth que puedan leer otros usuarios del ordenador. La dirección de correo de
la cuenta se guarda en la carpeta de estado de `gcal`, legible solo por ti, para que `session status` pueda responder
sin red.

Un registro de ejecución guarda la línea de comandos tal como la escribiste, así `gcal runs show` te dice qué se
ejecutó. Aun así, un secreto se guarda como `[redacted]`: una opción con nombre de token o contraseña, una contraseña
dentro de un enlace, una cadena larga y opaca. Un número de teléfono se sustituye por `[redacted]` dentro de la palabra
que escribiste, también en el texto de un mensaje: uno escrito con su "+" y el código de país, o de 11 a 15 dígitos
seguidos, así que también se oculta un id largo de esa longitud. Para no guardar ninguna de las palabras que escribes,
ejecuta `gcal personal config set record_input false`.

Un secreto también se detecta por su aspecto, en un registro de ejecución y en un mensaje de error guardado: un token
con un formato conocido (GitHub, OpenAI, Slack, AWS, Stripe, npm y similares), una credencial `Bearer`, una cadena de
aspecto aleatorio de 20 caracteres o más, y una secuencia de aspecto aleatorio de 20 o más caracteres hexadecimales en
minúscula, como una clave hexadecimal o el hash completo de un commit. También se oculta el valor que sigue al nombre de
un secreto, tanto si va tras `=`, `:` o un espacio: `password=`, `API_TOKEN=`, `password hunter2`, `pin 1234`. Algunos
secretos parecen palabras normales y se quedan: un valor solo de letras tras el nombre de un secreto y un espacio
(`pin this message` se queda), una clave hexadecimal en mayúsculas, un hash de commit corto o un UUID, una contraseña
corta escrita sin nombre de secreto delante, y un secreto dentro de un enlace o de una ruta de archivo, salvo que tenga
un formato conocido o vaya tras el nombre de un secreto.

`config.json` se guarda legible solo por ti (`0600`), y su carpeta se crea solo para ti (`0700`). Un archivo o una
carpeta creados por una versión anterior pueden estar abiertos a otros usuarios del ordenador: `gcal doctor` muestra
cada uno en `files.problems` e imprime el `chmod` que lo corrige. En Windows no se comprueba. Informa de una
vulnerabilidad como indica [SECURITY.md](https://github.com/WireCatLabs/gcal-cli/blob/main/SECURITY.md).
