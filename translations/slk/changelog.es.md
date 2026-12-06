---
title: "Historial de cambios"
---

Cambios notables de `@wirecat/slack-cli`. Una sección por versión, la más nueva primero.

## 0.8.5 — 06.12.2026

### Corregido

- **Con cli-core 3.15.5, una sincronización de mensajes hace que lo guardado se encuentre por significado.**
  `slk <profile> messages sync` construye las conversaciones de los chats que cambiaron y las indexa después de la
  descarga, hasta su plazo, así que los mensajes nuevos no necesitan un `conversations rebuild` aparte
  (`--no-catch-up` lo omite). Sin el modelo de significado, sigue respondiendo como completa y nombra
  `models download <model>`. `conversations rebuild` y `messages sync` responden `meta.complete: false` mientras
  queden mensajes o chats sin vector, en vez de detenerse antes, y `next` es el mismo comando.

## 0.8.4 — 06.12.2026

### Añadido

- **`slk <profile> import <path>`** carga una exportación de un espacio de trabajo de Slack, el zip o su carpeta
  descomprimida, en el almacén local del perfil, con las mismas claves de chats y mensajes que una sincronización: una
  segunda importación o una sincronización posterior no añade copias, y lo que el almacén ya tiene se queda como está.
  Los hilos, las reacciones y los datos de los archivos vienen con ellos; los archivos se nombran y nunca se
  descargan, y el enlace de un archivo pierde el token que le pone la exportación. Las entradas a un canal, los cambios
  de tema y los cambios de nombre pasan a ser eventos del chat, y los mensajes de bots siguen marcados como de bots.
  Los mensajes directos, los mensajes directos de grupo y los canales privados en los que no está el propietario se
  omiten. Una exportación de otro espacio de trabajo se rechaza. `--dry-run` cuenta lo que añadiría y omitiría.
  Escribir pide `--yes` (`permissions.store.import`, `ask` por defecto).

### Corregido

- **Sobre cli-core 3.15.0.** El nombre del remitente de un mensaje ya no cambia el nombre de una persona que nombró la
  lista de personas. `search all` gana un apartado `code` para las pull requests sincronizadas de los servicios de
  código; Slack no tiene ninguna, así que las respuestas de slk no cambian.

## 0.8.3 — 05.12.2026

### Corregido

- **Los mensajes directos se encuentran por significado.** `slk conversations rebuild` y
  `conversations search --refresh` construían solo los chats de grupo salvo que se nombrara un chat con `--chat`, así
  que un mensaje directo nunca recibía vectores. Con cli-core 3.14.6 se construyen después de los chats de grupo,
  dentro del mismo límite de `--max-chats`; los canales siguen construyéndose solo cuando se nombran. Los eventos de
  calendario cancelados, las personas y las transcripciones de reuniones del almacén compartido también se encuentran
  por significado.

## 0.8.2 — 05.12.2026

### Añadido

- **`slk setup` en WireCat Desktop habla ruso y español.** Cada paso del inicio de sesión tiene su texto en ruso y en
  español.

### Corregido

- **Los pasos de configuración dicen dónde está el token.** Tras instalar, haz clic en el nombre de tu app en la lista
  de api.slack.com/apps, luego en **OAuth & Permissions** bajo **Features** en su menú izquierdo, y copia el **User
  OAuth Token** (`xoxp-`), que lee y escribe como tú, mensajes directos incluidos. Una página con solo un access token
  y un refresh token significa que la rotación de tokens está activada: crea una app nueva desde el enlace de
  configuración. Una sección nueva, «Otras formas de iniciar sesión», explica por qué `slk` rechaza un token de bot y
  un token de sesión del navegador (`xoxc-`), y qué significa **Request to install**. Una página titulada **Installed
  apps** es la lista del espacio de trabajo, no la tuya: haz clic en **Build** arriba. `session start` imprime los
  mismos pasos.
- **`conversations rebuild` se detiene antes de su límite de tiempo y dice qué queda, en lugar de fallar al llegar a
  él.** Una primera reconstrucción de un almacén grande podía tardar minutos y luego salir con 9
  (`command.timed-out`) después de guardar su trabajo, y ni `--timeout`, ni Ctrl-C ni SIGTERM actuaban hasta que
  terminaba. Ahora se detiene entre chats y lotes, responde con `left`, y la siguiente ejecución continúa.
- **Sobre cli-core 3.14.2 y cli-base 3.2.9.** Los comandos compartidos y los campos de la nota vuelven a coincidir
  con tg, max, wa y drive. `mcp add` y `mcp config` nombran el enlace estable de Node y el enlace pnpm del paquete,
  así que una entrada sobrevive a una actualización de Node o del paquete: ejecuta `slk <profile> mcp add <client>`
  una vez para reescribirla. Una escritura por el grupo `api` rechaza `SLACK_TOKEN` cuando el ordenador tiene varios
  perfiles, porque la variable inicia sesión en el perfil que se ejecute.

## 0.8.1 — 03.12.2026

### Corregido

- **Las horas se muestran en tu propia zona horaria, con el desfase** (cli-core 3.9.0). Las filas de texto y de
  `--compact` imprimen `2026-06-10 14:33 +02:00` en lugar de una hora UTC sin marca, o `06-10 12:33` sin año. Una
  respuesta `--json` conserva cada campo UTC y añade `<field>_local` al lado, con la zona en `meta.timezone`.
- **Una primera pantalla de `--help` y una lista `commands` más cortas** (cli-core 3.9.0): `--help` remite a los agentes primero a `slk skill
  show`, y una lista `commands` larga o el `--help` de un grupo imprime un índice de sus
  grupos.
- **`slk session start --help` cabe en su límite de tamaño.** La guía remite al paso 2 de la
  [sección de inicio de sesión](https://github.com/WireCatLabs/slack-cli/blob/v0.8.5/README.md#sign-in-with-your-own-slack-app) del README para el enlace de la app, que lleva todo el manifiesto,
  en lugar de imprimir ese enlace de 1,4 KB. `slk setup` y WireCat Desktop siguen dando el enlace en sí.
- **La referencia de la API de administración se divide en tres partes** (cli-base 3.2.1):
  `slk skill show api-admin-1`, `api-admin-2` y `api-admin-3`.
- **La descripción de la skill envía cada lectura y búsqueda a `wcat search all`**, incluso cuando la pregunta nombra
  Slack; la búsqueda y las lecturas propias de `slk` son la alternativa cuando wcat no está instalado. En una prueba,
  un agente eligió una skill por su descripción y nunca probó wcat.
- **Una skill de agente más corta.** `skill show` imprime lo esencial, el flujo típico y los errores comunes en 3,8 KB
  (antes 9,2 KB); leer, escribir e iniciar sesión están en `slk skill show reading`, `writing` y `setup`. Dice que se
  busque primero con `wcat search all` y que se use la búsqueda propia de `slk` cuando wcat no está instalado, o para
  lo que a wcat le falta.
- **`slk --help` enumera lo que puedes hacer** con slk, en siete líneas.

## 0.8.0 — 30.11.2026

### Añadido

- **`search all --quick`** busca solo palabras e inicios de palabra, para buscar mientras escribes: sin significado,
  sin corrección de erratas, y no escribe nada. Construido sobre @wirecat/cli-core 3.6.0 y @wirecat/cli-base 3.1.4
  (antes 3.4.1 y 2.1.0).

### Corregido

- **Una búsqueda nunca escribe en el almacén local**, así que también se busca en un almacén en el que este CLI no
  puede escribir. Un comando que escribe indexa lo que guardó al cerrar el almacén.
- **`session end` después de `session start --credential-storage file` borra `credentials.json`** cuando tenía el
  último inicio de sesión. Antes quedaba como `{}`. Un archivo que aún tiene el inicio de sesión de otro perfil se
  conserva.
- **Las comprobaciones de la versión siguen pasando después del 2026-12-11.** La auditoría de cli-base 2.x nombraba
  diferencias compartidas con fecha 2026-11-27, que cli-base 3.1.4 ya revisó.

## 0.7.0 — 30.11.2026

### Añadido

- **`slk <profile> messages sync --query <query>`** guarda lo que la búsqueda de Slack encuentra para una consulta,
  como lo guardaba antes la búsqueda.

### Corregido

- **Una búsqueda de contactos o personas de una o dos letras encuentra nombres** (cli-core 3.3.0, antes 3.2.0). Antes
  se rechazaba esa consulta. Ahora coincide con el inicio de cualquier palabra de un nombre, un nombre de usuario o un
  alias, sin distinguir mayúsculas: `an` encuentra `Anna` e `Ivan Andreev`, no `Svetlana`. Con tres letras o más
  sigue coincidiendo en cualquier posición.
- **El mensaje de un bot nunca es una pregunta que espera tu respuesta.** `review --unanswered`, las reglas de tareas
  y las estadísticas de chats ahora omiten los mensajes de bots, también cuando los leen del almacén. Las tareas
  abiertas antes para el mensaje de un bot siguen abiertas; ciérralas a mano.
- **El servidor MCP y la ayuda de slk nombran solo slk.** Las instrucciones que recibe un agente empiezan una búsqueda
  de texto con `search messages` y ya no lo envían a `search all`, a la búsqueda de correo de wcat ni a
  `wcat facts add`.
- **`search all` lee menos de un almacén grande**, así que una búsqueda en caliente es un poco más rápida. Los
  resultados son los mismos. Detalles en el
  [historial de cambios de cli-core](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md).
- **Una búsqueda ya no escribe en la copia local** (cli-core 3.4.1). `search messages` y `search all` guardaban lo que
  encontraba la búsqueda de Slack. Ahora un resultado que la copia no tiene sale primero, marcado `· server` en su
  línea (`found_in: "server"` en `--json`), y no se guarda. La respuesta nombra el comando que lo guarda.

### Seguridad

- **La búsqueda por significado ya no deja que ONNX Runtime informe a Microsoft** (cli-core 3.4.0, antes 3.3.0). ONNX
  Runtime de Microsoft ejecuta los modelos de significado una vez que `slk models download` los instaló. Su telemetría
  de uso está activada por defecto: en Linux y macOS guardaba un id de dispositivo y una cola de eventos en
  `~/.cache/Microsoft/DeveloperTools/.onnxruntime/` (macOS:
  `~/Library/Application Support/Microsoft/DeveloperTools/.onnxruntime/`) y enviaba eventos de uso a Microsoft. Ahora
  slk la desactiva antes de que se cargue el runtime. Una carpeta escrita antes de esta versión sigue ahí hasta que la
  borres. Medido antes y después en
  [cli-testing](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/onnx-telemetry/README.md).

## 0.6.0 — 29.11.2026

### Añadido

- **Un agente recibe respuestas más cortas de slk por MCP** (cli-core 3.2.0, antes 3.0.0). `slk_tools_search`
  devuelve como máximo 5 comandos, argumentos completos solo para los dos primeros y sin esquema de respuesta (el
  nombre exacto con `schema: true` lo da). `availability` aparece solo en un comando que se rechaza o que pregunta
  primero. Un listado sin consulta nombra los comandos de mantenimiento y `api *` una vez por grupo. Los registros que
  un agente lee por MCP omiten los campos vacíos (`null`, `[]`, `{}`). La terminal, `--json` y `--full` no cambian.
  Detalles en el [historial de cambios de cli-core](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md).

## 0.5.0 — 28.11.2026

### Añadido

- **WireCat Desktop lee de slk lo que necesita para slk.** El manifiesto (`slk --wcat-describe`) ahora indica el
  puerto del servidor MCP (8755) y la forma de iniciar sesión (el User OAuth Token, escrito en stdin). La lista propia
  de Desktop queda solo como respaldo. Desde cli-base 1.2.0 (antes 1.0.0).

### Corregido

- **La documentación dice qué puede cambiar un agente por MCP y cómo impedirlo.** La configuración lista las claves de
  escritura y su valor por defecto `ask`, y muestra `permissions.messages.send deny` y `mcp serve --permission`. Úsalo
  cubre la bandeja de entrada, los hilos, la búsqueda y las respuestas; la página de problemas añade los errores de
  Slack (un token de bot, la aprobación del administrador, `chat.not-joined`, `missing` en la bandeja de entrada).
- **El paquete de slack es más pequeño: ya no lleva su propia copia de cli-core.** Basado en @wirecat/cli-core 3.0.0
  y @wirecat/cli-base 2.1.0. Necesario para la versión 79 del almacén de WireCat (memo pasó a ser wcat).

## 0.4.0 — 27.11.2026

### Cambios — pueden romper scripts

- **cli-core 2.0.0 (versión 78 del almacén).** Todos los CLI de WireCat pasan a cli-core 2.0 el mismo día, porque
  comparten un almacén. En cuanto una versión 2.0 abre el almacén, una versión 1.x de cualquier CLI de WireCat lo
  rechaza, así que actualízalos todos a la vez. En la salida JSON, un agente ahora es `"agent"` (`agent:<id>`) donde
  antes era `"bot"`, y un bot remitente es `bot:<id>` donde antes era `sender-bot:<id>`. Antes de la actualización se
  hace una copia del almacén.
- **`slk account list` ya no existe: usa `slk session list`**, que lista los mismos perfiles y las cuentas con sesión
  iniciada. cli-core quitó el `account list` común de los mensajeros. La primera pantalla de ayuda remite a
  `slk session list`.
- **`session list` y `session status` ya no son herramientas MCP.** El servidor MCP ya nombra cada perfil, y si tiene
  la sesión iniciada, en el campo `profile` de cada herramienta.

### Corregido

- **`messages sync` ya no pierde una respuesta enviada mientras lee un historial largo.** La siguiente sincronización
  pide las respuestas de los hilos desde un momento anterior a la lectura de ese historial. Qué hilos vuelve a leer una
  sincronización es ahora un paso común de cli-core, así que funciona igual en todos los mensajeros de WireCat.
  [DESIGN.md](https://github.com/WireCatLabs/slack-cli/blob/v0.8.5/docs/dev/DESIGN.md) tiene los detalles.

## 0.3.0 — 25.11.2026

### Añadido

- **`inbox` muestra las respuestas nuevas en los hilos que sigues.** Slack considera seguido un hilo que empezaste,
  en el que respondiste o donde te mencionaron, y guarda hasta dónde lo leíste. Los mensajes sin leer de un canal
  ahora incluyen las respuestas posteriores a ese punto, cada una con `threadRootId`. Esas respuestas cuentan como
  dirigidas a ti, así que también aparece un canal que no sigues. Se revisan los hilos empezados en los últimos
  `thread_window_days` (14 días por defecto) entre los 100 mensajes más nuevos del canal. Las respuestas en hilos de
  mensajes directos todavía no se leen. Cuando se acaba el tiempo, `missing` indica cuántos hilos no se leyeron.

### Cambios — pueden romper scripts

- **Basado en cli-core 1.0.0 y cli-base 1.0.0.** Los archivos de API generados leen sus tipos de
  `@wirecat/cli-base/codegen/runtime`. Con cli-core 1.0 llega la versión 73 del almacén. En cuanto una herramienta
  1.0 abre el almacén, una herramienta 0.x lo rechaza, así que actualiza todos los CLI de WireCat a la vez.
  `store migrate` no se ejecuta sin una copia para revertir. Con `--no-backup` migra de todos modos.

## 0.2.0 — 25.11.2026

### Añadido

- **`inbox` cuenta la mención de un grupo de usuarios al que perteneces.** Un canal que no sigues ahora aparece cuando
  un mensaje posterior a tu última lectura nombra uno de tus grupos, por ejemplo `@devs`. La lista de grupos de Slack
  se pide una vez por ejecución y solo cuando un mensaje nombra un grupo. Si el espacio de trabajo la rechaza, se
  indica en `missing`.

### Corregido

- **`inbox` ya no se detiene en el mensaje directo con Slackbot.** Slack incluye ese chat en la lista, pero responde
  `channel_not_found` al preguntar por él. Ahora inbox lo omite y cuenta los demás chats.
- **`inbox` lee un canal que nunca has abierto.** Slack da a ese canal una marca de lectura a cero y luego no la
  acepta, así que inbox se detenía ahí. Ahora cuenta el canal desde su mensaje más nuevo.
- **La habilidad para agentes y el título de la documentación nombran `slk`.** La habilidad pedía a los agentes un
  programa `slack`, que el paquete no instala.

## 0.1.0 — 24.11.2026

### Añadido

- Creado a partir de `@wirecat/cli-template` 0.32.0.
- **`slk inbox` cubre los canales.** Nombra los canales en los que importa cada mensaje con
  `slk <profile> config set inbox_channels "#general, #dev"`, o cuéntalos todos con `inbox_all_channels true`.
  Cualquier otro canal aparece solo cuando un mensaje posterior a tu última lectura te menciona, o dice @here,
  @channel o @everyone. Slack no da a un canal un contador de no leídos, así que inbox lee lo que llegó después de tu
  última lectura, durante 15 segundos como mucho, y `missing` nombra a qué no llegó y por qué.
- **El historial y las lecturas de conversaciones van al ritmo de Slack, 50 por minuto.** `conversations.history`,
  `.info`, `.replies` y `users.conversations` tienen su propio ritmo, aparte de las 20 por minuto del resto de
  métodos, como permiten los [niveles de límite de Slack](https://docs.slack.dev/apis/web-api/rate-limits/).
- **`slk personal inbox`: los mensajes directos con mensajes sin leer, y los más nuevos.** Slack da contadores de no
  leídos solo para los mensajes directos, una llamada a `conversations.info` por cada uno, así que `inbox` pregunta a
  hasta 40 chats directos y grupales por ejecución, y `missing` dice cuántos contó y que los canales no se contaron.
  `chats list` sigue siendo una lista barata. `inbox --new` y `review` ven la hora del último mensaje de estos chats,
  así que ahora también encuentran mensajes directos nuevos.
- **Lee Slack con los comandos de mensajería.** `slk <profile> chats list|show|events`, `chats members list`,
  `contacts list|show`, `messages list|show|context|download` y `search` funcionan como en cada CLI de mensajería de
  WireCat. Un mensaje directo es un diálogo, y cada canal y chat grupal un grupo, con `slack_kind` y `slack_shared`
  (Slack Connect) al lado. El texto de un mensaje es plano, con nombres en lugar de `<@U…>` y `<#C…>`. Las menciones
  son ids de usuario, y las reacciones guardan quién reaccionó. Los mensajes de bots van marcados, y los mensajes de
  servicio (entradas, cambios de nombre, temas) son eventos del chat, no mensajes.
- **Hilos:** `slk <profile> messages list <chat> topic:<root ts>` lee un hilo, empezando por el mensaje raíz. Una
  respuesta enviada también al canal se guarda una vez.
- **`slk <profile> messages sync`** guarda el historial de un chat para la búsqueda, con las respuestas nuevas de
  los hilos que recorre y de los hilos de hasta `thread_window_days` (14 por defecto) días, a través de
  `threadReplies` de cli-core. Un mensaje que Slack deja de mostrar nunca se marca como borrado.
- **`slk <profile> setup`** inicia sesión paso a paso, con las mismas comprobaciones del token que `session start`.
- **Los archivos** se descargan solo de `files.slack.com`, con el token en la cabecera.
- **Escribe en Slack con los comandos de mensajería.** `messages send|edit|delete|pin|unpin|link`,
  `reactions add|remove` y `chats mark-read|join|leave`. El texto se envía tal como se escribe, y `--md` convierte
  Markdown en el mrkdwn de Slack. `--reply-to` responde en el hilo, y `--file` sube un archivo con la subida externa
  de Slack. Una escritura sin respuesta se informa como desconocida y nunca se envía dos veces. Repetirla con su
  `--operation-id` encuentra la copia que guardó Slack. Un mensaje a una persona sin chat directo abre uno. Los
  rechazos de Slack llevan un motivo propio, como `message.not-yours` y `chat.not-joined`, con el código de Slack en
  `details.slack_error`.
- **El grupo `api` responde según las claves de mensajería.** Un deny en `messages` detiene también
  `api conversations history`, `replies`, las búsquedas y las listas de archivos, fijados, destacados y reacciones, y
  estos toman el nivel de `messages list` en lugar de preguntar. Una escritura con `api` sigue preguntando. Un rechazo
  que Slack envía con HTTP 200 es el error de la ejecución. Un agente nunca ejecuta un borrado con `api`, y su
  `messages delete` se rechaza como permiso. Un perfil en el que nunca se inició sesión se nombra como desconocido
  junto con los perfiles de aquí, aunque no se pueda leer el llavero.
- **`reactions add` acepta el emoji en sí** (`👍`, `👍🏽`) además de su nombre en Slack (`thumbsup`,
  `thumbsup::skin-tone-4`).
- **`slk <profile> messages send --reply-to <ts> --also-to-channel`** muestra una respuesta del hilo también en el
  canal, como "Also send to #channel" de Slack.
- **`search messages` y `search all` preguntan también a la búsqueda propia de Slack.** Leen `search.messages` y la
  copia local a la vez, así que un mensaje se encuentra antes de cualquier sincronización, con el nombre de su chat.
  `--backend server` o `archive` pregunta solo a uno de ellos, y `chat:` acota la búsqueda con `in:` de Slack.
  Necesita el permiso `search:read`, que el manifiesto de la app ya pide.
- **`config show` muestra `thread_window_days`** con su valor por defecto, 14, y lo que hace.
- **`setup` y el README enlazan a la creación de la app de Slack con el manifiesto ya rellenado.** Un clic abre
  **Create New App** con los permisos de slk. Pegar `docs/slack-app-manifest.json` a mano sigue funcionando.
- **Inicia sesión con tu propia app de Slack: `slk <profile> session start`.** Crea una app en tu espacio de trabajo
  a partir del [manifiesto](https://github.com/WireCatLabs/slack-cli/blob/v0.8.5/docs/slack-app-manifest.json), instálala y pega su User OAuth Token (`xoxp-`) en la
  pregunta oculta o por stdin. slack lo comprueba con `auth.test` de Slack y lo guarda en el llavero del sistema, con
  el espacio de trabajo y la persona a la que pertenece. Un token de bot (`xoxb-`) y uno rotativo (`xoxe.`) se
  rechazan antes de enviar nada, porque slack lee como tú y no puede renovar un token que dura 12 horas.
  `session status --check`, `session list` y `session end` funcionan como en cada CLI de WireCat.
- **`slk doctor --online` pregunta a Slack de quién es cada token guardado,** cada perfil con sesión aquí con su
  propio nombre.
- **`slk <profile> api` llega a la Web API de Slack,** un comando por método, agrupados por la primera palabra de
  Slack: `slk <profile> api conversations history --channel <id>`, `slk <profile> api chat post-message --body …`.
  El token va solo en la cabecera `Authorization: Bearer`. Las escrituras van como JSON. `--all` lee todas las
  páginas de los métodos que Slack pagina por cursor, y de `files list` por página. Un método pide también la clave
  del comando de mensajería que hace lo mismo: `messages.delete` para `chat delete`, `messages.edit` para
  `chat update`, `messages.send` para `chat post-message`, `chats.leave` para `conversations leave`, `chats.archive`
  para `conversations archive`, `messages.unpin` para `pins remove`, `reactions.remove` para `reactions remove`.
  Cualquier otro borrado pide `slack.delete`. Once GET que envían, comparten o publican (`views publish`,
  `files remote-share` …) cuentan como escrituras: un perfil de solo lectura los rechaza, y nunca se envían dos veces.
  Los 15 métodos que solo aceptan un formulario y los cuatro que responden con un token o un enlace secreto quedan
  fuera, cada uno con su motivo en `slk api show` y en [cobertura de la API](https://github.com/WireCatLabs/slack-cli/blob/v0.8.5/docs/dev/API_COVERAGE.md).

### Cambios — pueden romper llamadas

- **Los comandos que Slack no puede hacer desaparecen de la ayuda, la página de comandos y MCP.**
  `chats links show|reset`, `chats requests`, `chats admins`, `chats folders`, `account sessions`,
  `contacts block|unblock` y `messages forward` se rechazaban al escribirlos. cli-core 0.730.0 ahora los oculta, junto
  con los grupos que quedan vacíos.
- **El comando es `slk`, con `wcat-slk` al lado**, no `slack`, porque el CLI de desarrollo de Slack se instala como
  `slack`. Las herramientas MCP son `slk_read`, `slk_write` y `slk_tools_search`.

### Corregido

- **`messages list --after` y `messages context` en un chat con mucho movimiento leen unas pocas páginas, no todos
  los mensajes desde ese punto.** La ventana posterior al punto se divide a la mitad mientras tenga demasiados
  mensajes, así que 50 000 mensajes en un día cuestan 10 llamadas, no 51.
- **Un permiso que falta lleva el motivo común `oauth.scope-missing`**, así que una búsqueda rechazada en el servidor
  dice qué añadir.
- **`slk session start` muestra sus pasos con títulos, y el enlace largo de la app como un enlace corto** en un
  terminal que muestra enlaces (GNOME Terminal, iTerm2, kitty, WezTerm, Windows Terminal, VS Code,
  `FORCE_HYPERLINK=1` para otro). En los demás muestra la dirección completa junto a las palabras.
- **Iniciar sesión ya no necesita ayuda.** `slk session start` muestra los pasos hasta el token antes de pedirlo: por
  qué una app propia, el enlace que la crea, dónde están **Install to Workspace** y el **User OAuth Token**
  (`xoxp-…`), y qué hacer cuando solo un administrador puede instalar apps. `slk <profile> setup`, WireCat Desktop y
  el README muestran los mismos pasos.
- **La petición de inicio de sesión nombra `slk`.** Antes hablaba del manifiesto que da "slack".
- **`slk inbox` responde dentro de los 30 segundos de un comando**: pregunta a los mensajes directos durante 20
  segundos como mucho y luego dice cuántos contó. Antes, 40 chats directos al ritmo de Slack tardaban dos minutos y el
  comando agotaba el tiempo sin nada.
- **Una búsqueda en el servidor se detiene cuando el límite de cli-core la termina.** Las llamadas a
  `search.messages` reciben la señal de parada de la propia búsqueda, así que una búsqueda lenta ya no gasta el ritmo
  de Slack después de dar su respuesta.
- **La skill del agente nombra `slk help`.** Antes decía `slack help`.
- **Un `messages sync` detenido conserva las respuestas de hilos que leyó.** Las respuestas llegan hilo a hilo, y
  cli-core 0.733.0 guarda cada hilo a medida que llega, así que una sincronización detenida en un chat con muchos
  hilos pierde como mucho el hilo que estaba leyendo.
