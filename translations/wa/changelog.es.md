---
title: "Historial de cambios"
---

Cambios destacados de `@wirecat/whatsapp-cli`. Una sección por versión, la más reciente primero. Las versiones siguen
el [versionado semántico](https://semver.org), así que antes de `1.0.0` la interfaz de comandos aún puede cambiar.

## 0.55.2 — 04.12.2026

### Corregido

- **wa pasa a cli-core 3.12.0 y cli-base 3.2.5.** El almacén pasa a la versión 89, que añade notificaciones, así que
  `wa` sigue leyendo un almacén que otra herramienta de WireCat con 3.12.0 ya ha migrado. Una sincronización lanzada
  desde WireCat Desktop imprime su progreso, y Desktop lo muestra.

## 0.55.1 — 03.12.2026

### Novedades

- **`search all --quick`** encuentra solo palabras y comienzos de palabras, para buscar mientras escribes: sin
  búsqueda por significado, sin corrección de erratas, y no escribe nada. Construido sobre @wirecat/cli-core 3.6.0 y
  @wirecat/cli-base 3.1.4 (antes 3.4.1 y 2.1.0).

### Corregido

- **Las horas se muestran en tu propia zona horaria, con el desfase.** Las líneas de texto imprimían las horas
  guardadas en UTC sin marca, así que un mensaje enviado a las 00:30 en Madrid parecía del día anterior. Ahora
  muestran `2026-01-15 00:30 +01:00`, y una fila `--compact` imprime la fecha completa con el año
  (`2026-06-10 14:33 +02:00`, antes `06-10 12:33`). Una respuesta `--json` conserva cada campo en UTC y añade
  `<field>_local` a su lado, con la zona en `meta.timezone`. Construido sobre @wirecat/cli-core 3.9.0 y
  @wirecat/cli-base 3.2.0 (antes 3.6.0 y 3.1.4).
- **`wa --help` es más corto y envía a los agentes primero a la skill**, y `wa commands` imprime un índice de sus
  grupos cuando la lista completa es demasiado larga. `wa skill show follow-ups-agenda` y `follow-ups-tasks` imprimen
  las dos partes de la skill follow-ups, y `wa mentions rebuild` acepta `tracker-key`.
- **Una búsqueda nunca escribe en el almacén local**, así que también se busca en un almacén en el que este CLI no
  puede escribir. Un comando que escribe indexa lo que guardó al cerrar el almacén.
- **Las comprobaciones de la versión siguen pasando después del 2026-12-11.** La auditoría de cli-base 2.x señalaba
  diferencias compartidas con plazo el 2026-11-27, que cli-base 3.1.4 ya ha revisado.
- **La skill del agente empieza una pregunta con `wcat search all`** y recurre a la búsqueda propia de wa cuando wcat
  no está instalado; wa sigue siendo la herramienta para sincronizar, leer alrededor de un mensaje y enviar.
  `SKILL.md` pesa 5,6 KB (antes 8,2 KB). `wa --help` sugiere `search all … --compact` y `messages sync`, y
  `wa setup --help` es más corto.
- **La skill del agente ya no reclama cada pregunta sobre WhatsApp.** Su descripción deja a wa sincronizar, enviar,
  cambiar y vincular, y dice que primero busques o leas lo que se dijo con `wcat search all`, aunque la pregunta
  nombre WhatsApp; la búsqueda y las lecturas propias de wa son el respaldo cuando wcat no está instalado.
- **wa pasa a cli-core 3.10.1 y cli-base 3.2.3**, lo que evita el fallo cuando dos copias de cli-base comparten un
  mismo árbol de npm.

## 0.55.0 — 30.11.2026

### Corregido

- **wa se construye sobre cli-core 3.4.1** (antes 3.4.0). Nada cambia para quien usa wa: 3.4.1 impide que las
  búsquedas en el servidor de un mensajero y las lecturas de reuniones escriban en el almacén, y wa no tiene ninguna
  de las dos. Detalles en el
  [historial de cambios de cli-core](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md).

## 0.54.0 — 29.11.2026

### Seguridad

- **La búsqueda por significado ya no deja que ONNX Runtime informe a Microsoft** (cli-core 3.4.0, antes 3.3.0).
  ONNX Runtime de Microsoft ejecuta los modelos de significado una vez que `wa models download` lo ha instalado. Su
  telemetría de uso está activada por defecto: en Linux y macOS guardaba un id de dispositivo y una cola de eventos en
  `~/.cache/Microsoft/DeveloperTools/.onnxruntime/` (macOS:
  `~/Library/Application Support/Microsoft/DeveloperTools/.onnxruntime/`) y enviaba eventos de uso a Microsoft.
  Ahora wa la desactiva antes de que se cargue el runtime. Una carpeta escrita antes de esta versión se queda hasta
  que la borres. Medido antes y después en
  [cli-testing](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/onnx-telemetry/README.md).

## 0.53.0 — 29.11.2026

### Corregido

- **Una búsqueda de contactos o personas de una o dos letras encuentra nombres** (cli-core 3.3.0, antes 3.2.0).
  Antes, esa consulta se rechazaba. Ahora coincide con el comienzo de cualquier palabra de un nombre o un alias, sin
  importar mayúsculas: `ан` encuentra `Анна` e `Иван Андреев`, no `Светлана`. Tres letras o más siguen coincidiendo
  en cualquier posición.
- **El mensaje de un bot nunca es una pregunta que espera tu respuesta.** `review --unanswered`, las reglas de tareas
  y las estadísticas de chats ahora omiten los mensajes de bots, también cuando los leen del almacén. Las tareas
  abiertas antes por el mensaje de un bot siguen abiertas; ciérralas a mano.
- **El servidor MCP y la ayuda de wa nombran solo a wa.** Las instrucciones que recibe un agente empiezan una
  búsqueda de texto con `search messages` y ya no lo envían a `search all`, a la búsqueda de correo de wcat ni a
  `wcat facts add`.
- **`search all` lee menos de un almacén grande**, así que una búsqueda en caliente es algo más rápida. Los
  resultados son los mismos. Detalles en el
  [historial de cambios de cli-core](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md).
- **La skill del agente ahora se activa solo con peticiones sobre WhatsApp**: un chat, persona o grupo de WhatsApp
  con nombre, un mensaje allí, una respuesta que redactar o enviar, sincronizar un chat o vincular WhatsApp. Una
  pregunta que no nombra ningún canal va a la búsqueda de WireCat en todas las fuentes. La skill ahora empieza una
  búsqueda con `search messages`, los propios mensajes de WhatsApp, en lugar de `search all`, que añade notas.

## 0.52.0 — 29.11.2026

### Novedades

- **Un agente recibe respuestas más cortas de wa por MCP** (cli-core 3.2.0, antes 3.0.0). `wa_tools_search` devuelve
  como mucho 5 comandos, los argumentos completos solo de los dos primeros y ningún esquema de respuesta (el nombre
  exacto con `schema: true` lo da). `availability` aparece solo en un comando que se rechaza o que pregunta primero.
  Un listado sin consulta nombra los comandos de mantenimiento y `api *` una vez por grupo. Los registros que un
  agente lee por MCP omiten los campos vacíos (`null`, `[]`, `{}`). La terminal, `--json` y `--full` no cambian.
  Detalles en el
  [historial de cambios de cli-core](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md).

## 0.51.0 — 29.11.2026

### Corregido

- **La guía del bot nombra el nuevo puerto del receptor.** `wa <profile> bot watch --public-url` escucha en
  `127.0.0.1:9466` desde cli-core 3.0.0 (antes `8766`, ahora el puerto MCP de MAX). [La guía del bot](./bot.md) y
  [la guía de acceso remoto](./remote.md) decían `8766`. El ejemplo de un segundo servidor MCP en la guía de acceso
  remoto ahora usa `8768`, el puerto MCP propio de wa, así que ya no choca con MAX.
- **Una instalación global no ejecuta ningún script de instalación, así que pnpm y npm no tienen nada que pedirte
  que apruebes.** El postinstall de wa ya no existe. Instalaba la skill del agente solo cuando `WA_INSTALL_AGENT` lo
  pedía, y reparaba el PATH en Windows. `wa skill install --for all` o `wa personal setup` pone la skill en su sitio,
  y el instalador de Windows sigue configurando el PATH. `WA_INSTALL_AGENT` ya no hace nada.
- **pnpm es el primer comando de instalación en la documentación**, `pnpm add -g @wirecat/whatsapp-cli`, con npm
  como alternativa. pnpm comparte una copia de cada paquete entre todas las herramientas de WireCat.

## 0.50.0 — 29.11.2026

### Novedades

- **WireCat Desktop lee de wa lo que necesita para wa.** El manifiesto (`wa --wcat-describe`) ahora indica el puerto
  del servidor MCP (8768) y las dos formas de iniciar sesión (código QR y número de teléfono). La lista propia de
  Desktop queda solo como respaldo. De cli-base 1.2.0 (antes 1.0.0).

### Cambios — pueden romper scripts

- **`wa <profile> account sessions` es ahora `wa <profile> account devices`, sin alias.** `account sessions list` es
  ahora `account devices list`, y `account sessions end --others` es ahora `account devices end --others`. La clave
  de permiso `account.sessions.end` es ahora `account.devices.end`: un perfil que guardó la clave antigua se rechaza
  con un mensaje que indica la nueva.

### Corregido

- El paquete de whatsapp-cli es más pequeño: ya no lleva su propia copia de cli-core. Construido sobre
  @wirecat/cli-core 3.0.0 y @wirecat/cli-base 2.1.0. Necesario para la versión 79 del almacén de WireCat (memo pasó a
  ser wcat).

## 0.49.0 — 27.11.2026

### Cambios — pueden romper scripts

- **wa se construye sobre cli-core 2.0.0.** El almacén pasa a la versión 78 al abrirse por primera vez, y las
  herramientas con cli-core 1.x rechazan el almacén migrado. Antes de ejecutar esta versión, actualiza cada CLI de
  WireCat instalado a su versión con cli-core 2.0. La migración escribe primero una copia para revertir.
- **Un agente de IA se llama `agent:<id>`, y un bot remitente, `bot:<id>`.** En la salida JSON del almacén, el tipo de
  un agente es `agent`, no `bot` (`author`, `created_by`, `confirmed_by`, `decided_by`). El antiguo `sender-bot:<id>`
  se sigue leyendo como `bot:<id>`. Los bots de WhatsApp y los comandos `bot` no cambian.

## 0.48.0 — 26.11.2026

### Novedades

- **`wa <profile> session status` dice si el perfil tiene la sesión iniciada, y con qué cuenta**, solo desde este
  equipo. `--check` pregunta al servicio de mensajería si la sesión sigue funcionando, y no muestra el número de
  teléfono (lo tiene `account show`). De cli-core 1.3.0 (antes 1.0.0).

### Cambios — pueden romper scripts

- **`wa session list` enumera los perfiles de este equipo, y `wa account list` ya no existe** (WC-ACCT-12,
  WC-CMD-8). Responde con las mismas filas, acepta la misma consulta (`profile:`, `current:`) y no necesita perfil.
  No hay alias: un script que ejecuta `wa account list` debe usar `wa session list`. `account show`,
  `account update`, `account sessions` y el resto de `account` se quedan.
- **El almacén pasa a la versión 77** al abrirse por primera vez (cli-core 1.1.0 y 1.2.0). Como toda migración del
  almacén, solo va hacia delante.

## 0.47.0 — 25.11.2026

### Cambios — pueden romper scripts

- **wa se construye sobre cli-core 1.0.0 y cli-base 1.0.0.** El almacén pasa a la versión 73 al abrirse por primera
  vez: un id nunca se entrega dos veces, y a partir de ahí solo las herramientas con cli-core 1.0 abren el almacén.
  Actualiza cada WireCat CLI instalado antes de ejecutar esta versión. La migración escribe primero una copia para
  revertir y no se ejecuta sin ella.
- **Una llamada por MCP que indica un lugar no permitido responde `permission_error`**, no `validation_error`. Antes
  de ejecutar cualquier llamada por MCP, cada opción y argumento que recibe un archivo o una carpeta local se
  comprueba por su ruta real: una llamada no puede indicar una carpeta de credenciales, la carpeta de una herramienta
  de WireCat ni el almacén de mensajes. Una ejecución en la shell no cambia.
- **`schedule exec` ya no se ofrece por MCP.** Solo ejecuta un archivo de programación de la carpeta de
  programaciones de la propia herramienta. Un agente ejecuta una programación guardada con `schedule run <name>`.

## 0.46.0 — 21.11.2026

### Novedades

- **`wa server status` dice cuándo estuvo el almacén al día por última vez (`current_at` en `--json`).** WhatsApp no
  tiene sincronización completa: los mensajes nuevos llegan al almacén solo mientras se ejecuta `wa <profile> serve`.
  Ahora `serve` escribe la hora al conectarse, cada minuto mientras se ejecuta y al detenerse, y la conserva después
  de detenerse. Así WireCat Desktop puede mostrar lo recientes que son los mensajes de una cuenta de WhatsApp cuando
  `serve` está apagado, y la respuesta en texto dice "The store was current at …".

### Cambios — pueden romper scripts

- **Construido sobre cli-core 0.715.0** (antes 0.681.0) y cli-base 0.125.1 (antes 0.106.0). El almacén compartido
  pasa a la versión 71, así que actualiza también los demás WireCat CLI que lo comparten. WhatsApp no tiene mensajes
  programados, así que wa sigue sin comandos `messages scheduled`. Los archivos de clientes de un CRM tienen sus
  propios límites (`crm.<provider>:<account>.files.*` en `wa config set`), y `wa --wcat-describe` ahora le dice a
  WireCat Desktop cómo quitar una cuenta. Consulta el
  [historial de cambios de cli-core](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md).
- **La entrada del MCP Registry pregunta qué perfiles servir.** Antes iniciaba `mcp serve --profiles all`, así que un
  cliente que instalaba el servidor desde el registro llegaba a todas las cuentas del equipo sin que el propietario
  eligiera. Ahora `--profiles` es un argumento obligatorio con el ejemplo `personal`: el cliente pide un perfil, una
  lista separada por comas o `all`. Por qué: un CLI nunca elige una cuenta por el propietario
  ([WC-MCP-9](https://github.com/WireCatLabs/cli-base/blob/main/docs/standards/mcp.md#wc-mcp-9--a-server-serves-the-profiles-it-is-told-with-one-connection-for-each)).
  Ten en cuenta: un cliente configurado con la entrada antigua conserva `--profiles all` hasta que se configure de
  nuevo; un servidor añadido a mano o con `mcp config` no cambia.

### Corregido

- **Node 24.22 (SQLite 3.54) ya no rompe el almacén.** Los perfiles y grupos de cuentas guardados con él vuelven a
  leerse enteros, y una búsqueda de unas 53 palabras o más responde `query.too-large` en lugar de un error de SQLite
  sin procesar.

## 0.45.0 — 16.11.2026

### Cambios — pueden romper scripts

- **La skill para agentes es más corta.** `SKILL.md` conserva lo que un agente necesita en cada turno (la regla del
  perfil, responder a partir de los chats, los límites de envío, la salida y los códigos de salida) en unos 8 KB en
  lugar de 29 KB, y enlaza el resto en `skills/whatsapp-cli/references/`: búsqueda, historial, envío, la conexión,
  grupos, el almacén local, comandos y configuración. No se ha quitado ninguna regla. Un agente que lee la skill gasta
  unos 5.000 tokens menos en cada turno.

### Corregido

- **`wa skill install` instala las `references/` de la skill junto a `SKILL.md`,** en `~/.claude/skills/whatsapp-cli/`
  y `~/.agents/skills/whatsapp-cli/`, y `wa skill show <name>` imprime una de ellas (`wa skill show sending`). Antes
  solo se instalaba `SKILL.md`, y sus enlaces a las referencias no llevaban a ninguna parte. wa se construye sobre
  cli-core 0.681.0 y cli-base 0.106.0.

## 0.44.0 — 16.11.2026

### Cambios — pueden romper scripts

- **Construido sobre cli-core 0.674.0** (antes 0.665.0) y cli-base 0.103.0 (antes 0.101.0). El almacén compartido
  pasa a la versión 67, así que actualiza también los demás WireCat CLI que lo comparten. Un comando que se ejecuta
  sin un perfil que necesita lleva ahora el motivo `profile.missing`. Consulta el
  [historial de cambios de cli-core](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md).
- **El motor se construye con golang.org/x/sys 0.50.0 y modernc.org/sqlite 1.62.0** (antes 0.49.0 y 1.61.1), y sus
  avisos de terceros los nombran.

## 0.43.0 — 15.11.2026

### Cambios — pueden romper scripts

- **Un agente ya no puede borrar un chat ni vaciar su historial por MCP** (cli-core 0.664.0; construido sobre
  0.665.0, antes 0.662.0). Por MCP, un nivel `ask` seguía adelante sin preguntar, así que un agente podía quitar un
  chat entero de tu cuenta de WhatsApp sin preguntar. `chats delete` y `chats clear` se quedan ahora en la línea de
  comandos, donde `ask` sigue preguntando primero.
- **`store clear --allow-dangerous` es solo tuyo** (cli-core 0.663.0). Su herramienta MCP ya no acepta
  `allow_dangerous`: un agente previsualiza con `dry_run`, y tú ejecutas el comando en una terminal.
- **Las listas sin `--limit` muestran el `defaults.limit` configurado** (20 si no se define), así que `metadata sync`
  y `tags rebuild` bajan de 50 a 20 (cli-core 0.663.0).
- **`models chats show|set allowed|ask|denied`** decide si el texto de los chats puede ir a un modelo fuera de este
  equipo (cli-core 0.664.0). Con `denied`, `conversations embed` y `conversations links rebuild --analyze` con un
  modelo así se niegan incluso con `--yes`. Solo tú puedes hacerlo menos estricto.

### Corregido

- **Cada opción de tiempo entiende un mismo formato** (cli-core 0.663.0): ISO con o sin segundos y zona horaria, una
  fecha sola, `today`, `yesterday`, `30m`, `2h`, `7d`.
- **`tasks scan`, `conversations embed` y `conversations links rebuild` aceptan `yes` por MCP** (cli-core 0.663.0
  y 0.664.0), así que un agente ya no se queda atascado en una previsualización.
- **`search conversations` responde a una pregunta larga en un almacén grande**: cuando la parte de búsqueda por
  palabras se queda sin tiempo, la parte por significado sigue respondiendo (cli-core 0.664.0).

## 0.42.0 — 14.11.2026

### Cambios — pueden romper scripts

- **Un nivel `readonly` ya no detiene una sincronización** (cli-core 0.662.0, antes 0.659.0). Los comandos que solo
  descargan de WhatsApp al almacén local (`sync`, `messages sync`, `contacts sync`, `metadata sync`,
  `store gaps repair`, `--sync-first`) se ejecutan con `readonly`; `deny` sigue rechazándolos. Los comandos que
  escriben en los archivos del propietario o llaman a otro servicio siguen bloqueados por `readonly`. Un perfil que
  usaba `readonly` para detener la sincronización pone la clave en `deny`.
- **Las fechas de las consultas de listas se leen en la zona horaria del equipo** (cli-core 0.661.0). `today` y una
  fecha sola en `tasks list`, `chats list` y las demás consultas de listas empezaban en UTC y ahora empiezan a
  medianoche local, como hace la búsqueda.
- **La herramienta MCP `messages_photo` acepta `attachment`, desde 1** (cli-core 0.661.0), como `attachments_show`.
  Antes aceptaba `index` desde 0.

## 0.41.0 — 14.11.2026

### Cambios — pueden romper scripts

- **Borrar mensajes ya no pregunta, y las reglas de respuesta activadas envían** (cli-core 0.659.0, antes 0.656.0).
  `messages delete` sigue adelante sin preguntar ni pedir `--allow-dangerous`; un perfil que quiera la pregunta
  define `messages.delete: ask`. `replies.send` es ahora `allow`, así que `serve` envía las respuestas de las reglas
  que activaste; una regla nueva sigue empezando desactivada, y `replies.send: deny` detiene todas las respuestas
  automáticas. Consulta el
  [historial de cambios de cli-core](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md).

### Corregido

- **Una configuración compartida con un pequeño fallo se repara al leerla.** `~/.config/WireCat/config.json` con una
  marca de orden de bytes, un comentario, una coma final o una coma que falta entre dos líneas se corrige en el sitio,
  y el archivo anterior se guarda al lado como `config.json.bak-<time>`. Para otros daños se indican la línea, la
  columna y la corrección probable.

## 0.40.0 — 13.11.2026

### Novedades

- **La primera pantalla muestra `pbx`**, la herramienta para Asterisk, en "Works with" (cli-core 0.651.0).
- **`contracts/wirecat.json` enumera los hosts a los que llega cli-core en cualquier herramienta**: npm para
  `upgrade`, las descargas de modelos y los hosts a los que redirigen (cli-base 0.99.0). WireCat Desktop los muestra
  junto a los de wa.
- **`wa guide`**: escenarios cortos (ponerse al día, encontrar lo que se dijo, un agente que no puede enviar) y un
  bloque "What you can do" en la primera pantalla de ayuda, como en tg y max. Las secciones repetidas
  "Getting started" y "For agents" ya no están.

### Cambios — pueden romper scripts

- **Construido sobre cli-core 0.656.0** (antes 0.651.0). Consulta el
  [historial de cambios de cli-core](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md).

### Corregido

- **Las páginas decían que la vinculación se detiene tras 45 segundos sin actividad.** Se detiene cuando el teléfono
  dice que su historial está completo, o tras 5 minutos sin nada nuevo ([sesiones](./sessions.md)).
- **Una configuración compartida que no se puede leer ya no deja esta herramienta en solo lectura.** Una
  configuración de WireCat (`~/.config/WireCat/config.json`) con una marca de orden de bytes, JSON roto, una carpeta
  en su lugar o una forma antigua de `setup` limitaba cada perfil a solo lectura, y un servidor MCP ocultaba
  `messages sync`. Ahora solo la propia respuesta «solo lectura» del propietario limita una herramienta, e incluso
  entonces `messages sync` se ofrece por MCP: solo lee el servicio de mensajería hacia el almacén local
  (cli-core 0.656.0).

### Seguridad

- **Una ejecución con carpetas movidas nunca desvincula un dispositivo en WhatsApp.** Allí, `session end` borra solo
  las claves de dispositivo propias de esa ejecución y te dice que quites el dispositivo en el teléfono. Con solo
  `WA_CONFIG_DIR` o `WA_CACHE_DIR` definidos (u otro `HOME` junto a tu propia carpeta de estado), la ejecución lee tu
  dispositivo vinculado real: `session end` responde entonces `ended: false` y explica por qué, y `account remove` se
  niega (`device.owners`) y no borra nada ([sesiones](./sessions.md)).
- **Una descarga de medios de la Cloud API solo llega al host que Meta indicó para ella**, redirecciones incluidas.
  0.39.0 la limitaba a `graph.facebook.com`, así que se rechazaba una dirección de medios en cualquier otro host. Una
  función de descarga pasada desde fuera también pasa la comprobación del host. `contracts/wirecat.json` enumera los
  hosts de wa para WireCat Desktop, y el paquete lo incluye.

## 0.39.0 — 13.11.2026

### Cambios — pueden romper scripts

- **Construido sobre cli-core 0.648.0 y cli-base 0.98.0** (antes 0.641.0 y 0.93.0). El almacén sigue en la versión
  66. Detalles en el [historial de cambios de cli-core](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md).
- **El modo solo local mantiene cada llamada a modelos en este equipo.** Con el modo activado
  (`memo models local-only set on`), las llamadas a modelos de wa, los embeddings remotos y la transcripción con
  OpenAI rechazan cualquier dirección que no sea de este equipo antes de enviar nada (`local-only.refused`).
- **El http sin cifrar solo va a este equipo, en cada llamada a un modelo.** El enriquecimiento, la búsqueda a fondo,
  la vinculación, los borradores de respuesta, el OCR de adjuntos y los embeddings remotos rechazan una dirección
  `http://` en otra máquina (`model.address-refused`); usa https o ejecuta el modelo en este equipo.
- **Los mensajes de voz los transcribe primero el modelo descargado.** `auto` usa el modelo de voz local cuando está
  descargado y pregunta al servicio de mensajería solo cuando no lo está, y nunca en modo solo local.
- **Un perfil mal escrito es `not_found` (motivo `profile.unknown`) con los perfiles de este equipo**, no una
  petición de vincular un dispositivo; aquí cuenta como perfil uno con un dispositivo vinculado. La pista para
  vincular se queda en el mensaje para un perfil que es nuevo a propósito.
- **`stats tasks show` no tiene `--chat`: nombra el chat en la consulta**, `stats tasks show -- chat:"Project room"`.
- **`store reset` ya no se ofrece por MCP**: necesita `--yes`, que una llamada por MCP no puede pasar.
- **El bot de la Cloud API solo llega a `graph.facebook.com`.** Sus peticiones pasan por la misma comprobación del
  host que todas las demás.

## 0.38.0 — 11.11.2026

### Novedades

- **Parte de un nombre en `from:` y `chat:`, desde `@wirecat/cli-core` 0.640.0.** Un valor sin comillas con `*` o `?` es un patrón sobre nombres: `from:Ana*` encuentra «Ana» y «Ana Lopez», y `chat:*club*` cada chat que lo tiene en el nombre. Un patrón que no encaja con nadie falla con los nombres más cercanos. Uno que encaja con más de 50 se rechaza como `query.too-large`.
- **Una parte dentro de una palabra en el texto del mensaje, desde `@wirecat/cli-core` 0.641.0.** `*contract*` encuentra «Contract», «contracts» y «subcontractor», también en un almacén grande y dentro de `AND`, `OR` y `NOT`. La parte necesita tres letras seguidas.
- **`participants_count` en las consultas, desde `@wirecat/cli-core` 0.638.0.** `participants_count<10` encuentra mensajes en chats de menos de diez personas, según el tamaño que WhatsApp informó por última vez.
- **El registro de una ejecución guarda el progreso de `messages sync`** como eventos `sync.progress`, así que `runs show` dice hasta dónde llegó y cuándo.

### Cambios — pueden romper scripts

- **`wa` pide a WhatsApp como mucho 20 veces por minuto por perfil, 10 a la vez** (antes 60 por minuto, 20 a la vez). Cuenta cada solicitud, en todos los procesos del perfil y en `serve`: envíos, ediciones, reacciones, sincronizaciones de contactos y solicitudes de historial antiguo. Un script que envía más de 10 mensajes seguidos ahora espera unos 3 segundos antes de cada uno de los demás. `requests_per_minute` o `WA_REQUESTS_PER_MINUTE` lo cambian ([el ritmo](./limits.md#the-pace)).
- **Basado en cli-core 0.641.0** (antes 0.633.0). El almacén pasa a la versión 66 al abrirse por primera vez. Lo que cambió entre medias está en el [historial de cambios de cli-core](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md).
- **`contacts unlink` necesita `--from person:<uid>` o `--from person:me`**, la persona de la que sale la cuenta. Sin él, el comando se rechaza, y el error dice quién tiene la cuenta y con qué `--from` volver a ejecutarlo.
- **La `--pause` de `messages download --all`, `attachments download` y `store gaps repair` es de 5 segundos por defecto** (antes 2), la misma pausa que `messages sync`, así que estos comandos tardan aproximadamente el doble.
- **`*part*` en el texto del mensaje coincide tal como se escribe, salvo mayúsculas y ё/е.** Ya no encuentra «café» para `*cafe*`. Escribe la letra como la tiene el texto, o busca la palabra entera, que sigue ignorando los acentos.

### Corregido

- **El historial antiguo llega del teléfono más despacio.** `messages sync <chat>` pide una página cada 5 a 10 segundos en lugar de cada 2 a 4, porque WhatsApp puede bloquear un número que lee rápido ([límites](./limits.md#no-bulk-reads)).
- **Un reloj atrasado ya no detiene `wa` durante horas.** Un ordenador que arrancó con el reloj adelantado rechazaba cada solicitud a WhatsApp hasta que el reloj corregido lo alcanzaba. Ahora la espera se corrige según el tamaño del salto.
- **El motor se compila con Go 1.26.11**, que corrige GO-2026-6859 en `net/http` de Go. El motor llega a él a través de la conexión y las solicitudes de medios de whatsmeow. Nada cambia en cómo se comporta `wa`.

## 0.37.0 — 10.11.2026

### Novedades

- **`muted:` en la búsqueda y las estadísticas, desde `@wirecat/cli-core` 0.633.0.** `muted:false` deja fuera los chats que silenciaste, así que `stats messages show -- 'date>=30d muted:false'` cuenta solo lo que la sincronización sigue leyendo. `stats messages responses` y `stats messages waiting` también lo aceptan.
- **`store import`, desde `@wirecat/cli-core` 0.633.0.** Carga chats, personas y mensajes inventados desde un archivo marcado como sintético en un almacén de prueba, como el sandbox de Desktop. Rechaza el almacén real del propietario.

### Cambios — pueden romper scripts

- **Basado en cli-core 0.624.0** (antes 0.618.0). El almacén pasa a la versión 61 al abrirse por primera vez (vínculos de personas, solo añade). Lo que cambió entre medias está en el [historial de cambios de cli-core](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md).
- **`search messages --timeout 30s` puede buscar hasta unos 29 segundos.** Se detenía a los 2 segundos fuera cual fuera el tiempo dado a la ejecución, así que una consulta válida sobre un almacén grande fallaba en WireCat Desktop. Sin `--timeout` siguen siendo 2 segundos, también para agentes y MCP.
- **`schedule pause <name>` y `schedule resume <name>`** quitan una programación de su temporizador y la conservan. `schedule run` sigue ejecutándola. `--at` se puede repetir: `--at 08:30 --at 18:00` ejecuta dos veces al día.

## 0.36.0 — 09.11.2026

### Novedades

- **Un pull request añade sus entradas del historial de cambios como fragmento, `changes/<branch>.md`.** Los pull requests abiertos ya no entran en conflicto bajo `## Unreleased`. `pnpm docs:check` revisa cada fragmento, y `bin/release` los reúne en la sección de la versión. Una entrada bajo `## Unreleased` sigue funcionando durante el cambio.

### Corregido

- **`wa serve` termina cuando la compilación que ejecuta está desactualizada, para que su servicio arranque la nueva.** Cada minuto comprueba si el almacén compartido pasó a un formato que esta compilación ya no puede escribir, o si hay instalada una versión más nueva de wa. Si es así, registra `serve.outdated` y termina con el código 3, y la unidad de systemd (`Restart=on-failure`) arranca la versión instalada. Antes, un serve siguió en 0.30.0 durante un día después de instalar 0.33.0 y no guardó nada.
- **Después de `wa store recover run`, el almacén marca como no obtenido lo que tenía desde un día antes de la última comprobación profunda superada.** A WhatsApp no se le pueden pedir sus chats, así que solo vuelve lo que el teléfono envía mientras `wa serve` está en marcha. Desde cli-core 0.618.0 (antes 0.616.0).

## 0.35.0 — 09.11.2026

### Novedades

- **`wa account remove --keep-data|--delete-data` desvincula un perfil y lo olvida en este ordenador.** Quita el dispositivo del lado de WhatsApp y luego borra las claves del dispositivo del perfil, su carpeta y lo que cli-core guarda para él. `--keep-data` deja los mensajes en el almacén, donde la búsqueda los sigue encontrando. `--delete-data` los borra. Los demás perfiles se quedan. Un perfil cuyo dispositivo WhatsApp ya quitó se olvida igualmente. El token de Business API de un perfil de bot se queda: es una cuenta aparte. Mientras `wa serve` tiene el perfil, el comando se niega, como `session end`. Una ejecución con carpetas movidas solo borra sus propias claves y no desvincula nada.

## 0.34.0 — 08.11.2026

### Novedades

- **`contacts add` y `contacts rename` guardan a una persona en tus contactos de WhatsApp.** `add` usa el nombre que WhatsApp muestra para ella, y `rename` el nombre que tú le das. Es un nombre de contacto de WhatsApp: se ve en cada dispositivo de la cuenta, y a la persona no se le envía nada. Para alguien guardado en la app Contactos del teléfono, el teléfono sigue mostrando el nombre de esa app. wa rechaza el número propio de la cuenta. `contacts remove` e `import` siguen rechazados.

## 0.33.0 — 08.11.2026

### Corregido

- **`session start` espera hasta que el teléfono dice que la sincronización del historial terminó.** Antes se detenía tras 45 segundos sin recibir nada, así que una cuenta grande que hacía una pausa más larga se cortaba mientras el teléfono aún se vinculaba, y el teléfono acababa mostrando «couldn't link device» aunque wa había informado de éxito. Ahora wa termina la espera con la propia señal de fin del teléfono. Solo cuando el teléfono nunca la envía, wa se rinde tras cinco minutos sin noticias, lo dice en una línea de progreso `waiting` y pide mantener WhatsApp abierto en el teléfono hasta que termine de vincularse.
- **La guía dice que una foto y un vídeo se agrupan en un solo álbum solo con texto.** Sin pie de foto, un teléfono puede mostrarlos como dos mensajes. Con uno, se vieron como un solo álbum en un teléfono.

## 0.32.0 — 08.11.2026

### Cambios — pueden romper scripts

- **`--offline` en un comando que necesita la red se rechaza con `offline.refused`, código de salida 5**, antes de que el comando se ejecute. `upgrade`, `topics`, `chats inspect` y `chats send-as` respondían antes `validation_error`, código de salida 2.
- **`contacts context` lee solo cuentas del mismo ámbito que la cuenta consultada.** Una cuenta personal ya no muestra los mensajes de una persona vinculada desde cuentas de trabajo, y una cuenta de trabajo no muestra ninguno de las personales.

### Corregido

- **wa vuelve a abrir el almacén después de que otra CLI de WireCat lo actualizara.** Una CLI con un cli-core más nuevo pasa el almacén compartido a la versión 56 o posterior, que un wa anterior a esta versión rechaza. cli-core actualizado a 0.608.0.

## 0.31.0 — 08.11.2026

### Novedades

- **`wa session start phone --json --answer-stdin` pide el número de teléfono por stdin.** Imprime la pregunta como una línea `{"event":"needs","field":"phone",…}` en stderr y lee la respuesta, una línea, de stdin, así que una aplicación como WireCat Desktop puede vincular con un código de emparejamiento en su propia ventana. Sin el flag, vincular por número sigue necesitando una terminal.
- **La línea `{"event":"qr"}` de cada código QR dice cuándo caduca** (`expires_at`, una hora ISO), así que una ventana puede hacer la cuenta atrás y esperar el siguiente código. Antes era `null`.

### Cambios — pueden romper scripts

- **Con `--json`, `session start` y `setup` informan del código de emparejamiento y de la espera del historial como líneas JSON.** El código de emparejamiento es `{"event":"pairing_code",…}` en lugar de la nota `pairing code: …`, y la espera del historial del teléfono es `{"event":"progress","step":"history"}`, luego `"step":"waiting"` cuando tarda, en lugar de las dos notas. Quien leía esas notas lee ahora los eventos. La salida de la terminal sin `--json` no cambia.

### Corregido

- cli-core actualizado a 0.604.0.

## 0.30.0 — 07.11.2026

### Corregido

- **Abrir el almacén ya no suelta los bloqueos de archivo de SQLite.** Antes abría el archivo con truncado, lo que liberaba los bloqueos POSIX que tenían otros procesos, así que dos escritores podían solaparse (cli-core 0.599.0).

## 0.29.0 — 05.11.2026

### Novedades

- **`wa config migrate` escribe en `defaults` cada ajuste que le falta al archivo, con su valor predeterminado, y cada escritura de wa en el archivo también los añade.** Así encuentras y editas `limit`, `sends_per_hour`, `record` y los demás en `config.json` sin la documentación. Tus valores, su orden y las claves que wa no conoce se mantienen; `config unset` no vuelve a poner lo que quitó, y una simple lectura nunca reescribe el archivo. `wa config show` da el valor predeterminado de cada ajuste y lo que hace (cli-core 0.563.0).
- **Desde cli-core 0.563.0:** `config repair` repara la sintaxis JSON del archivo de ajustes; `stats messages responses` y `stats messages waiting`; `tasks status`, `tasks review` y `tasks acknowledge`; `tasks add --open-new`.
- **Desde cli-core 0.564.0–0.567.0:** `store chats status` cuenta los chats que el archivo guarda hasta el primer mensaje, en parte o nada; `stats tasks show` acepta una consulta y cuenta las tareas abiertas y cerradas en un periodo (`-- created>=30d`); `has:transcript` encuentra mensajes de voz que tienen transcripción.
- **`wa bot list` no necesita la palabra del perfil** (`wa <profile> bot list` sigue funcionando; cli-core 0.567.0).

### Cambios — pueden romper scripts

- **Un nuevo código de error, `conflict` (salida 15), está en `wa commands --json` y en el esquema de errores de las herramientas MCP** (cli-base 0.77.1). Significa que se rechazó una escritura porque lo que cambia ha cambiado desde que se leyó. Un cambio en una tarea que otra persona cambió después de que la leyeras ahora falla con él, no con `configuration_error` (salida 3); el motivo sigue siendo `task.stale` (cli-core 0.567.0).
- **`search all` ordena todas las fuentes en una sola lista, busca también el correo por significado y encuentra registros para una pregunta escrita como una frase** (cli-core 0.564.0). Antes, los resultados de cada fuente se turnaban, y una pregunta solo encontraba registros que tenían todas sus palabras.

### Corregido

- **`wa account list` ya no muestra un bot como una cuenta personal sin sesión iniciada.** Un nombre que solo usa la parte del bot (`config set --bot …`, `bot auth set`) se omite; un nombre que es tu cuenta y también un bot indica `bot: true`. `wa mcp serve --profiles all` omite los bots de la misma manera (cli-core 0.567.0).
- **`wa <profile> config set --bot phone_number_id 100000000000001` funciona como muestra `docs/bot.md`.** El identificador se leía como un número y se rechazaba; ahora se guarda con los dígitos tal como se escribieron (cli-core 0.567.0).

## 0.28.0 — 03.11.2026

### Novedades

- **`wcat wa` ejecuta la herramienta, y `wcat --help` la muestra en la lista.** El paquete instala `wcat-wa` junto a `wa`, y `wcat-wa --wcat-describe` imprime para `wcat` el nombre, la versión y la descripción de la herramienta.

## 0.27.0 — 02.11.2026

### Novedades

- **`messages sync` también respeta los límites del historial** (cli-core 0.551.0): a un chat individual se le piden como mucho `history_dialog_days`, a un grupo `history_group_days`, y a un grupo de más de `history_group_members_max` personas no se le pide nada; `--full-history` quita el límite para un chat, y la respuesta dice lo que dejó fuera (`limited`).
- **`--compact`: una línea por elemento** para un agente, a partir de la misma respuesta que imprime `--json`: `#<id> · time · sender ·
  text`, con la paginación y los siguientes pasos como líneas `#`; aproximadamente la mitad de bytes que el JSON (cli-core 0.550.0).
- **`server install` habilita el servicio**, así que `serve` se inicia en cada inicio de sesión y después de reiniciar. Un servicio que instaló un `wa` más antiguo no queda habilitado hasta que vuelvas a ejecutar `wa <profile> server install`; `server status` indica `starts_at_login` (cli-core 0.552.0).
- **`messages list` lee una ventana con un inicio y un final**: `'date>=2026-10-01 date<2026-10-20'`. Un inicio lee hacia adelante, del más antiguo al más reciente, y se detiene en el final; un final solo lee hacia atrás desde él, como antes (cli-core 0.547.0).

### Cambios — pueden romper scripts

- **whatsapp-cli requiere cli-base 0.75.0** (cli-core 0.551.0).
- **Una búsqueda que se queda sin tiempo se detiene en su límite de tiempo y dice que fue el tiempo, no la consulta.** Falla con `timeout` y motivo `query.time-limit` en unos 2 s. En un almacén grande antes seguía más de 90 s, más allá de `--timeout`, o fallaba con `validation_error` / `query.too-large`, como si la consulta estuviera mal. La consulta era válida: añade `chat:` o `date:` para buscar en menos parte del almacén. Un script que cambiaba la consulta ante `query.too-large` debe tratar `query.time-limit` como «acótala», no como «corrígela» (cli-core 0.552.0).
- **`server install` falla donde el gestor de servicios no responde** (`systemctl --user`, o `launchctl` en macOS), después de escribir la unidad. En macOS, `server stop` solo descarga el agente: vuelve a iniciarse en el siguiente inicio de sesión; `server uninstall` lo impide (cli-core 0.552.0).
- **Desde la 0.26.0, un chat indicado como `<kind>:<text>` se lee como una referencia** (cli-core 0.546.0, anotado aquí después de la publicación): `chat:whatsapp/…` y `msg:whatsapp/…`, tal como los imprimen otras herramientas de WireCat, funcionan dondequiera que se nombre un chat o un mensaje. Un chat cuyo título parece `note:plan` ya no se encuentra por ese título; indica su identificador o una parte del título. Una referencia a otra cuenta u otro servicio de mensajería se rechaza y nombra el perfil o la herramienta que la abre.
- **Desde la 0.26.0, una opción después de `--` se lee como la opción** (cli-core 0.546.0, anotado aquí después de la publicación): `messages sync -- <chat> --json` responde en JSON. Los comandos que aceptan texto libre, como `messages send` y `messages edit`, conservan como texto cada palabra después de `--`.

### Corregido

- **`messages delete` sin identificador de mensaje se rechaza con `validation_error`** antes de conectarse. Un identificador vacío llegaba antes a WhatsApp como un borrado de nada y respondía con éxito (cli-core 0.551.0).
- **Una sincronización cuyo lector desaparece termina su trabajo.** Cuando el programa que leía su salida (la aplicación de escritorio, una tubería) se cerraba antes, un `messages sync` largo terminaba con `write EPIPE`; ahora termina y su registro de ejecución dice cómo (cli-core 0.552.0).
- **`--brief` ahora acorta un resultado de `search messages`** a su referencia, chat, hora, remitente, extracto y puntuación (cli-core 0.550.0).
- **`messages list`**: un inicio como `date>=2026-10-01` incluye un mensaje enviado exactamente en ese momento, y el comando `page.next` de una respuesta funciona tal como está escrito (cli-core 0.547.0).
- **Una llamada MCP cuya respuesta nombra un paso que solo tú puedes dar** ya no falla como un error del programa; el paso se conserva (cli-core 0.551.0).

### Seguridad

- **Desde la 0.25.0, un agente ya no puede aflojar los permisos** (cli-core 0.544.0, anotado aquí después de la publicación). `wa <profile> config set|unset permissions…` ejecutado por un agente, por MCP o en su propio shell (Hermes, OpenClaw, Claude Code y otros que lo marcan con `AI_AGENT`, `CLAUDECODE` u `OPENCLAW_SHELL=exec`), solo puede bajar un nivel, nunca subirlo. Así, el modo de solo lectura que configura la aplicación de escritorio se mantiene, incluso cuando un mensaje de un chat convence al agente de ejecutar `config set`. Afloja los permisos en tu propio terminal. Desde la misma versión, la primera ejecución de una versión nueva también actualiza un `SKILL.md` desactualizado que instaló una anterior (`WA_NO_SKILL_REFRESH=1` lo desactiva).

## 0.26.0 — 02.11.2026

### Corregido

- **El «History: … kept» de una vinculación cuenta solo lo que llegó al almacén** (cli-core 0.546.0). La 0.25.0 ya contaba así; ahora está incluido el cli-core que le dice qué partes se guardaron.
- **`wa upgrade` ya no reinicia `serve` en una versión sin su motor.** Justo después de una publicación, el gestor de paquetes puede instalar la CLI y omitir el paquete del motor sin avisar; el `serve` reiniciado se detenía entonces con «the WhatsApp engine is not installed». Ahora comprueba primero el motor, no reinicia nada cuando falta y dice que ejecutes `wa upgrade` de nuevo.

## 0.25.0 — 02.11.2026

### Novedades

- **Límites del historial según el tipo de chat** (cli-core 0.545.0). El historial que envía el teléfono se guarda 3 años en los chats individuales (`history_dialog_days`), 1 año en los grupos de más de 2 personas (`history_group_days`) y nada en un grupo de más de 50 personas (`history_group_members_max`). Lo que quedó fuera se registra por chat: `store status` lo muestra, y `search messages`, `search all` y `messages list --offline` responden `meta.complete: false` con una entrada `history_limits` y el paso que lo descarga. `messages sync <chat> --full-history` conserva un chat completo. Los mensajes nuevos y lo que ya está guardado nunca se descartan.

### Cambios — pueden romper scripts

- **Al vincular se pide al teléfono el ajuste de historial más largo, 3 años de forma predeterminada**, en lugar de 10.

### Corregido

- **Una vinculación cuenta solo lo que llegó al almacén**: «History: N chats, M messages kept» ya no cuenta mensajes que un almacén que no podía escribir nunca guardó.

## 0.24.0 — 02.11.2026

### Cambios — pueden romper scripts

- **whatsapp-cli requiere cli-base 0.73.0** (cli-core 0.543.0).

### Corregido

- **La sincronización del correo ya no carga en cada ronda todos los correos guardados de una cuenta**, lo que ralentizaba cada comando que comparte el almacén (cli-core 0.541.0).
- **El historial que el teléfono envía después de vincular se conserva hasta que el almacén local lo tiene.** Una vinculación mientras no se podía escribir en el almacén (un archivo dañado) marcaba cada parte del historial como hecha, la borraba del servidor de WhatsApp e informaba de que los mensajes se habían guardado. Ahora una parte cuenta como hecha solo cuando cli-core la ha guardado; hasta entonces se queda en el archivo del dispositivo y en el servidor de WhatsApp, y el siguiente `serve` la vuelve a entregar.

## 0.23.0 — 01.11.2026

### Novedades

- **Un resultado de mensaje nombra sus archivos**: los resultados de `search messages` y `search all` llevan `attachments` (posición, tipo, nombre, tamaño) (cli-core 0.532.0).
- **`messages download --offline`** copia los archivos que este ordenador ya tiene y nunca se conecta; `--attachment
  <n>` elige uno. `messages download` también acepta un localizador `msg:` en lugar del chat y el identificador (cli-core 0.532.0).
- **`messages link` muestra los archivos de un mensaje** (`files`); WhatsApp no da a ningún archivo su propio enlace, así que cada `url` es null con el motivo `unsupported_provider` (cli-core 0.532.0).
- **`doctor` dice cuándo estuvo el teléfono en línea por última vez, y avisa a partir de 12 días.** WhatsApp desvincula un dispositivo cuyo teléfono está ausente unas dos semanas. El motor anota los propios recibos de lectura y respuestas de archivos del teléfono en una marca junto a las claves; `doctor` responde `whatsapp.phone: { last_seen, days_away, warning? }`.

### Cambios — pueden romper scripts

- **whatsapp-cli requiere cli-base 0.71.0** (cli-core 0.529.0).

### Corregido

- **Una unidad de `serve` sobrevive al siguiente `wa upgrade` con pnpm** (cli-core 0.534.0). `server install` escribía una carpeta con versión del almacén de pnpm que la actualización elimina; ahora escribe el enlace al que pnpm vuelve a apuntar. Ejecuta `wa <profile> server
  install` una vez después de esta actualización.
- **Una sincronización de ajustes rota se repara sola.** Cuando los ajustes sincronizados de WhatsApp (silencios, archivados, fijados, etiquetas, la libreta de direcciones) no se aplican, el motor ejecuta una sincronización completa de esa colección y, si también falla, pide al teléfono que la reconstruya, como mucho cada 48 horas. Antes, la colección seguía desactualizada hasta que se volvía a vincular el dispositivo.
- **Un mensaje que este dispositivo no pudo descifrar se pide al teléfono.** Si el remitente no lo reenvía en 5 segundos, el motor lo pide al teléfono del propietario (`AutomaticMessageRerequestFromPhone` de whatsmeow), y la respuesta se guarda como cualquier mensaje. Antes, ese mensaje se perdía.
- **El rechazo de WhatsApp a un mensaje para un contacto nuevo lo dice, y hasta cuándo.** El código de envío 463 responde `permission_error` con el motivo `account.reachout-restricted` y, cuando WhatsApp anunció la restricción, su final (`until`); los códigos 421 y 479 responden `message.rejected`. Antes, ambos eran un simple «WhatsApp refused the request».
- **Un mensaje enviado desde un comando puntual se puede volver a enviar cuando el teléfono del destinatario lo pide.** El motor guarda una copia de cada mensaje enviado en el archivo del dispositivo durante 7 días (`UseRetryMessageStore` de whatsmeow); antes, solo un proceso en ejecución podía responder a esa petición, y el mensaje seguía ilegible para ese destinatario.

## 0.22.0 — 01.11.2026

### Novedades

- **`doctor` cuenta las advertencias del motor del último día en `provider_log`** (cli-core 0.528.0). Ahora siempre se guardan, con los números de teléfono enmascarados, en un archivo privado por perfil de 1 MB como máximo con un archivo anterior; `decrypt` cuenta los mensajes que no se pudieron leer. `WA_ENGINE_LOG` ahora solo mueve el archivo.

### Corregido

- **El historial que el teléfono envía después de vincular ya no se pierde por un comando que no lo guarda.** El teléfono envía su historial por partes, durante minutos. Un envío, una descarga o un `messages sync` conectados en ese tiempo descargaban una parte, la descartaban y le decían a WhatsApp que había llegado. Ahora cada parte anunciada se escribe en el archivo del dispositivo antes de confirmarla, y solo `serve` o una vinculación la descargan; una parte que oyó otro comando espera hasta que `serve` se conecte. Una parte que no se puede escribir queda sin confirmar, así que WhatsApp la vuelve a enviar.
- **Una vinculación nueva ya no pierde los avisos de historial del teléfono por un archivo del dispositivo ocupado.** Dos mensajes descifrados a la vez fallaban con `database is locked`, y el teléfono no los volvía a enviar. Ahora se esperan el uno al otro.
- **Al vincular se piden al teléfono hasta diez años de historial.** Sin límite, la sincronización completa del teléfono cubre un año; los chats más antiguos solo tenían su último mensaje, y `messages sync` no podía contar hacia atrás más allá de ese año. Un perfil vinculado antes conserva su año hasta que se vuelva a vincular.
- **`messages sync` en un chat del que no hay nada guardado dice cuándo volver a intentarlo**: en cuanto `serve` haya guardado su siguiente mensaje. Su progreso indica hasta qué fecha llegó, y un chat sincronizado hasta su primer mensaje ya no se lee como «held from <date> only» (cli-core 0.517.0).
- **`conversations list` y `conversations show` ya no confunden un almacén que falla con «nada guardado»**, y la ayuda de `search messages` ya no dirige las búsquedas de correo a `wa` (cli-core 0.526.0).
- **La documentación dice que mantengas `serve` en marcha después de vincular**, y en Linux que habilites su unidad al iniciar sesión: `server install` la escribe pero no la habilita ([después de vincular](./installation.md#after-linking-keep-serve-running)).

## 0.21.0 — 31.10.2026

### Novedades

- **Una ejecución registrada lista cada solicitud bajo su operación (cli-core 0.467.0).** Cada solicitud al motor de WhatsApp, y cada llamada a la Graph API y cada descarga de medios de `wa <profile> bot`, es una línea `wire` en el `events.jsonl` de la ejecución con su duración, resultado y código de error. Las líneas del motor guardan el identificador de un mensaje, nunca el identificador de un chat, un número de teléfono ni texto; las líneas de Graph guardan la ruta con los identificadores como `:id`, nunca la dirección tal como se envió ni su consulta.
- **`search messages` dice cuántos mensajes coinciden en total: `page.total`** (cli-core 0.501.0). `--json` añade `page.total: { value, relation }`, con la forma de `hits.total` de Elasticsearch: `eq` es el recuento exacto, `gte` un límite inferior (el recuento se detiene en 10.000). El terminal añade `showing 1–20 of 144` debajo de los resultados.
- **`search messages --discover` muestra seguimientos**, mensajes posteriores que pueden cancelar o cambiar un resultado, y ya no falla con una pregunta que lleva una hora o una proporción («until 22:00?») (cli-core 0.492.0, 0.496.0).
- **`messages list --offline`, `search messages` y `search all` indican cuándo el almacén guarda un chat solo en parte**, con el paso `messages sync` que lo completaría (cli-core 0.493.0).

### Cambios — pueden romper scripts

- **`search messages --discover` busca por significado cuando la consulta usa `-`, `NOT`, `OR`, grupos, frases o `exact:`** (cli-core 0.506.0). Una consulta así ejecutaba solo la búsqueda estricta. Ahora sus palabras siguen coincidiendo con toda la consulta (`discovery.method: "lexical-strict"`), y se les suman los mensajes cercanos en significado a sus palabras buscadas. Cada resultado encontrado por significado, y cada respuesta y seguimiento añadidos, coincide con cada campo de la consulta y con cada palabra excluida.

- **whatsapp-cli requiere cli-base 0.67.0** (cli-core 0.501.0).
- **`search messages`, `search all` y `messages list --offline` responden `meta.complete: false`** cuando un chat que leen se guarda solo en parte, con `missing` y `next` que lo nombran (cli-core 0.493.0). Un script que leía `meta.complete` como «todas las fuentes respondieron» ahora también ve los huecos del archivo.
- **Un `transcribeWith` desconocido en un perfil se niega a transcribir** con `validation_error`, nombrando los cuatro valores; cualquier valor distinto de `local` significaba antes preguntar primero al mensajero (cli-core 0.499.0).

### Corregido

- **`search messages --discover` con un filtro estrecho (`chat:`, `date:`) ordena por significado los propios mensajes de ese filtro** cuando contiene como máximo 100.000 mensajes, en lugar de los 100 más cercanos en general, de modo que llena su página (cli-core 0.506.0).
- **`search messages --discover` funciona con un almacén de solo lectura** (cli-core 0.506.0).
- **Una reconstrucción larga en un proceso ya no hace que la escritura de otro proceso falle con "database is locked"** (cli-core 0.506.0).

### Seguridad

- **Una ejecución con carpetas movidas ya no copia el inicio de sesión del propietario en el llavero al renovar un token** (cli-core 0.494.0).

## 0.20.0 — 31.10.2026

### Cambios — pueden romper scripts

- **Las notas, los documentos y las notas de contactos se encuentran por cualquier parte de una palabra, en cualquier caso de letra.** `search notes 'bud'` encuentra «Budget», y una palabra en cirílico coincide sea cual sea su caso; también se busca el título, no solo el texto, y los resultados llegan en milisegundos. Una búsqueda de uno o dos caracteres se rechaza con "search needs at least three characters", como ya hace la búsqueda de mensajes; una vacía sigue sin filtrar nada. La primera ejecución tras la actualización pasa su almacén local a un formato nuevo (versión 40); las notas guardadas antes se indexan por lotes con `search notes` o `store migrate`, y hasta entonces coinciden como antes. No se descarga nada de WhatsApp. Actualice todas las herramientas de línea de comandos de WireCat a esta versión el mismo día: una más antigua no indexa notas nuevas en un almacén que ya está en la versión 40. cli-core 0.490.0.

### Corregido

- **Una sincronización de correo con presupuesto termina de localizar una carpeta grande** en el almacén compartido (`memo`, `mail`). cli-core 0.491.0.

## 0.19.0 — 30.10.2026

### Corregido

- **`tags list name:` ignora el caso de letra en cualquier alfabeto, no solo en el latino.** `tags list 'name:*ТАРТ*'` ahora encuentra un chat o contacto llamado «Тартус»; antes solo se igualaban A–Z, así que un nombre cirílico, griego o con acentos no se encontraba si el caso no coincidía. La primera ejecución tras la actualización pasa su almacén local a un formato nuevo (versión 38) y rellena las copias normalizadas de los títulos de chat y los nombres de contacto; no se descarga nada de WhatsApp. cli-core 0.484.0.

### Cambios — pueden romper scripts

- **La primera pantalla (`--help`) lista `gcal` en "Works with"**, junto a `drive`. cli-core 0.482.0.

## 0.18.0 — 30.10.2026

### Novedades

- **`messages transcribe` transcribe un archivo de audio que alguien envió, no solo una nota de voz.** Una grabación de iPhone llega a WhatsApp como un archivo `audio/mp4`; ahora la transcribe el modelo local. MP3, FLAC y Ogg Vorbis no necesitan nada más; AAC/M4A necesita `ffmpeg` en la máquina, y sin él el comando lo indica. Se rechaza el audio de más de una hora. cli-core 0.481.0.

## 0.17.0 — 29.10.2026

### Novedades

- **Una tarjeta de contacto compartida muestra su nombre y teléfono**, en línea y desde el almacén: en JSON el adjunto tiene `contact` (`name`, `first_name`, `last_name`, `phone`). La vCard en sí sigue sin imprimirse nunca. Requiere cli-core 0.477.0.
- **`reactions list <chat> <message>`** muestra quién reaccionó a un mensaje, de la más reciente a la más antigua, y acepta `reaction:🔥` y `--limit`/`--cursor`. WhatsApp no tiene una petición para esto, así que la lista es lo que recibió el almacén local (el envío del historial, `serve` y `watch`), no una respuesta en vivo: falta una reacción enviada con `reactions add` o una que llegó mientras nada escuchaba. Cada persona aparece una vez, con su reacción más reciente; una retirada se omite. Un canal la rechaza (`reactions.broadcast`). Requiere cli-core 0.480.0.

### Cambios — pueden romper scripts

- **`contacts info` pasa a ser `contacts show`**, que acepta `--offline` para responder solo desde el almacén. `--show-phone` desaparece, así que un script que lo pase falla como opción desconocida; quítalo. `--hide-phone` es la opción para dejar fuera un número (WhatsApp no da ninguno para la cuenta ni para una persona, así que aquí no cambia nada). La herramienta MCP `contacts info` desaparece y un permiso guardado `contacts.info` se rechaza con el `config unset` que lo elimina; `contacts.show` lo cubre.

## 0.16.0 — 29.10.2026

### Cambios — pueden romper scripts

- **La skill del agente figura en ClawHub como `wirecat-whatsapp`.** Instálala con `openclaw skills install @wirecat/wirecat-whatsapp`. La ficha `whatsapp-cli` ya no se actualiza. `wa skill install` sigue escribiendo `skills/whatsapp-cli/`.

## 0.15.0 — 29.10.2026

### Cambios — pueden romper scripts

- **`wa mcp serve` sin perfil se rechaza; indica qué sirve.** Ejecuta `wa <profile> mcp serve` para un perfil, `wa mcp serve --profiles work,personal` para una lista, o `wa mcp serve --profiles all` para todos los perfiles. Sin ninguno sale con `2` y `validation_error` y lista los perfiles. Lo mismo vale para `--http`, `mcp revoke`, `mcp server start|stop|status` y `mcp config`. Una entrada de app que ejecuta `wa mcp serve` sin perfil deja de funcionar: imprímela de nuevo con `wa mcp config --profiles all`, o `wa <profile> mcp config`. La entrada del MCP Registry ahora ejecuta `wa mcp serve --profiles all` (cli-core 0.470.0).
- **cli-core 0.473.0.** Cada mensaje que imprime `wa` dice si lo enviaste tú (`sender_is_me`). El registro de una ejecución fallida conserva el código de error de la red (`runs show`, `error.cause_code`). `--offline --transcribe` lista bajo `missing` los mensajes de voz que no pudo transcribir, con el comando que lo hace.

## 0.14.0 — 29.10.2026

### Cambios — pueden romper scripts

- **cli-core 0.469.0 y cli-base 0.65.0.** cli-core 0.469 acepta solo cli-base 0.65, así que ambas versiones fijadas se mueven juntas. cli-base 0.65 conoce los verbos `serve` y `revoke`, por lo que sus excepciones de lint desaparecen, y su `cli-dev bundle` encuentra un servidor iniciado con una opción antes de `mcp serve`. Desde cli-core 0.467 cada ejecución se registra por defecto, también las correctas, y dice quién la pidió (`via`); `record: false` ahora conserva los fallos. Desde cli-core 0.468, un servidor MCP ofrece mediante su herramienta de lectura un comando que solo descarga al almacén.
- **El servidor MCP es `wa <profile> mcp serve`; `wa <profile> mcp` a secas imprime la ayuda.** Los inicios de sesión del navegador se olvidan con `wa <profile> mcp revoke` en lugar de `mcp --revoke`, y `wa mcp serve` sin perfil sirve todos los perfiles. El servidor de un bot es `wa <name> bot mcp serve`. Una entrada de app que ejecuta `wa personal mcp` debe cambiar a `wa personal mcp serve`: ejecuta de nuevo `wa personal mcp add <app>` o `wa personal mcp config`. `mcp server start`, las entradas que imprime `mcp config` y la entrada del MCP Registry ya ejecutan el comando nuevo (cli-core 0.463.0).
- **`wa skill show|status|install --json` imprimen `{ item, meta }`.** Los campos de la skill pasaron a `item`; el instalador de Windows los lee de ahí (cli-core 0.462.0).
- **`wa account list` dice si cada perfil tiene la sesión iniciada en este equipo** (`signed_in`), y los resultados de búsqueda de todo tipo nombran los campos que un agente debe leer como datos (`untrusted`). Un llamador que los compare con una copia antigua y estricta del esquema rechazará el campo nuevo (cli-core 0.464.0 y 0.466.0).

### Novedades

- **`wa <profile> mcp server status` dice qué hizo por última vez cada app de navegador con la sesión iniciada** (cli-core 0.454.0).
- **`wa upgrade` reinicia el servidor MCP de navegador que lanzó `wa mcp server start`** con el mismo puerto, dirección y límites (`mcp_servers`, versión antigua → nueva); uno iniciado a mano se deja en marcha y se nombra. Las sesiones de agente por stdio que siguen en la versión antigua se listan (`stale_sessions`): reinícialas desde tu app de agente. Esto funciona a partir de la próxima actualización (cli-core 0.464.0).

### Corregido

- **`wa` arranca en aproximadamente la mitad de tiempo: el paquete se ejecuta desde un bundle.** Un comando cargaba unos mil archivos de módulos antes de hacer nada; ahora carga unas pocas decenas que contienen el mismo código, generadas por `cli-dev bundle` de cli-base. `wa messages list --help` en caliente pasó de 416 a 200 ms, `wa --version` de 39 a 18 ms. La salida no cambia; el motor de WhatsApp se sigue encontrando en su paquete de plataforma. Un `wa serve` o `wa mcp serve` en marcha carga todo su código poco después de arrancar, así que actualizar `wa` en el sitio no lo rompe. El paquete es más grande: 2,7 MB de descarga en lugar de 0,3 MB.
- **`wa mcp serve` sin perfil marca los perfiles que no tienen la sesión iniciada.** Listaba todos los perfiles, así que una app podía elegir uno sin dispositivo vinculado y fallar. Ahora cada perfil lleva una etiqueta (`default — not signed in`) en el menú de la app y en la descripción, y una llamada a uno sin sesión responde cómo iniciarla: `wa <profile> setup`, o desde WireCat Desktop.
- **La página de inicio de sesión del servidor MCP de navegador dice que cada código sirve para un solo inicio de sesión.** Cuando una app inicia sesión, aparece un código nuevo en WireCat Desktop y en `wa mcp server status` (cli-core 0.466.0).

## 0.13.0 — 27.10.2026

### Novedades

- **`wa mcp` sin perfil sirve todos los perfiles, por stdio y con `--http` (cli-core 0.450.0).** Una app de IA necesita un solo conector para WhatsApp, no uno por perfil. Cada herramienta recibe un `profile` obligatorio (todos los perfiles de aquí, sin valor por defecto) y se le dice al agente que pregunte cuando no nombraste la cuenta; la llamada se ejecuta en el propio `wa <profile> mcp` de ese perfil, así que sus permisos se aplican como antes. WhatsApp permite una conexión por cuenta: ejecuta `wa <profile> serve` mientras otro proceso `wa` pueda tenerla. `--public-url` acepta una ruta, `https://<name>.ts.net/wa`.
- **El error de un perfil sin vincular también ofrece WireCat Desktop.** `is not linked to WhatsApp` ahora dice: ejecuta `wa <profile>
setup` en una terminal, o vincula desde WireCat Desktop (Tools → WhatsApp → Manage). La skill ya no dice que `chats
delete|clear` quedan fuera de MCP: en el nivel `ask`, MCP los ejecuta.
- **`wa skill install --for hermes` da la skill a Hermes Agent, y `wa skill status` dice qué lee Hermes (cli-base 0.59.0).** Añade `~/.agents/skills` a `skills.external_dirs` de Hermes mediante `hermes config set`, conservando las carpetas ya listadas, o copia el archivo en el directorio de Hermes cuando eso falla. Sin Hermes instalado falla con `not_found` y no escribe nada. Un `wa skill install` a secas y `--for all` siguen escribiendo solo las copias de Claude Code y `~/.agents/skills`. `skill status --json` añade `hermes` junto a `targets`.
- **Una ejecución iniciada por OpenClaw o Hermes Agent nombra a ese agente (cli-core 0.437.0).** `runs show` da `agent` como `openclaw` para un comando que ejecutó el agente de OpenClaw, con `from_chat: true` cuando lo inició un mensaje de chat; una ejecución de Hermes lleva su sesión, así que una reclamación de tarea de Hermes se mantiene por sesión.
- **La skill `whatsapp-cli` le dice a OpenClaw y ClawHub que necesita `wa`, y cómo instalarlo** (`metadata.openclaw`: `requires.bins` y el paquete npm `@wirecat/whatsapp-cli`). Con `wa` ausente del PATH, OpenClaw marca la skill como no lista y ofrece instalar el paquete. Claude Code y Codex ignoran el bloque.
- **`wa <profile> mcp server start|stop|status` ejecuta el servidor MCP HTTP en segundo plano (cli-core 0.445.0).** `start` acepta `--public-url`, `--port` y `--permission` como `mcp --http` y vuelve cuando el servidor escucha; `status` da el puerto, la dirección, el código de inicio de sesión de un solo uso y las apps que iniciaron sesión; `stop` termina solo el servidor que inició.

### Cambios — pueden romper scripts

- **wa necesita cli-base 0.63.0 (cli-core 0.452.0).** Nada de lo que usa wa cambió en él.
- **El registro de una ejecución conserva la línea de comandos tal como se escribió (cli-core 0.439.0 a 0.447.0).** `runs show` y `run.json` llevan `argv`, las palabras después de `wa`, con los secretos como `[redacted]` (una opción con nombre de secreto, una contraseña en una URL, un formato de token conocido, una cadena de aspecto aleatorio) y un número de teléfono nunca se conserva. `wa <profile> config set record_input false` deja `[redacted]` en lugar de cada valor escrito que pueda ser texto. Los eventos registrados siguen guardando ids, nunca el título de un chat ni el texto de un mensaje.

### Corregido

- **La búsqueda por significado y `--discover` se ejecutan también en el ONNX Runtime nativo en Windows (cli-core 0.451.0).** Tras `wa <profile> models download`, los modelos de texto y el reranker usan la biblioteca nativa en Windows x64 y arm64, como ya hacían en Linux y macOS: de 2 a 3 veces más rápido que WebAssembly. La descarga toma `onnxruntime.dll` del paquete npm `onnxruntime-node` (113,5 MB, una sola vez, comprobado con sha256). Los modelos de imagen (CLIP, SigLIP2) también usan la biblioteca nativa, donde esté instalada. Los resultados son los mismos.
- **Cada comando tarda menos en prepararse (cli-base 0.62.0, cli-core 0.449.0).** La comprobación de los comandos compartidos ahora describe cada comando una vez, no de nuevo por cada grupo que tiene encima. Era cerca del 60 % de la preparación de cada comando; en tg un `run(["--version"])` en caliente pasó de 49 a 29 ms. Detecta los mismos cambios que antes.
- **La búsqueda por significado y el reranker de `search messages --discover` van de 2 a 3 veces más rápido en Linux y en Macs con Apple silicon tras el próximo `wa models download` (cli-core 0.448.0).** La descarga instala un ONNX Runtime nativo y los modelos se ejecutan en él; sin él se ejecutan como antes. El reranker ahora lee solo el comienzo del mensaje al que responde un resultado (cli-core 0.447.0).

## 0.12.0 — 26.10.2026

### Novedades

- **`search messages --discover` reordena sus primeros 50 resultados una vez descargado un reranker (cli-core 0.435.0).** Un modelo local lee la pregunta junto con cada resultado, y su puntuación se mezcla con la propia de discovery; los resultados posteriores a los 50 primeros conservan su orden. Por defecto es mMARCO (136 MB, `wa models download mmarco`); el ajuste de perfil `search_reranker` elige `bge-reranker-v2-m3` (588 MB) u `off`. Cada resultado reordenado tiene `discovery.reranker_score`; `score` sigue siendo el de discovery. Sin el modelo, discovery conserva su orden y dice `not reranked: …` (en `--json` y MCP: `missing` y `next`). Una búsqueda nunca descarga un modelo ni envía texto a ningún sitio; `--exact`, `--newest` y las consultas estrictas no se tocan.
- **`search all` también encuentra mensajes por significado, una vez descargado e5-small y con los mensajes ya vectorizados (cli-core 0.435.0).** Los resultados por significado se mezclan con los de palabras en una sola lista de mensajes; el `foundBy` de cada elemento dice qué búsqueda lo encontró. Una consulta con NOT, o con un filtro bajo OR o en un grupo, sigue usando solo palabras. Sin el modelo o los vectores, `search all` lee palabras como antes y dice por qué. `--exact` y `--backend server` siguen usando solo palabras.

### Cambios — pueden romper scripts

- **El almacén compartido pasa a la versión 34 (cli-core 0.434.0).** La búsqueda por significado ordena mediante un índice vectorial guardado en el almacén, construido en la primera apertura con esta versión. Una vez que esta versión abre el almacén, una CLI con cli-core 0.433.0 o anterior lo rechaza y pide actualizarse, así que actualiza juntas todas las CLI de WireCat que comparten el almacén. Cuando falta la extensión de SQLite del índice o no se carga, abrir el almacén falla con `store.vector-extension-missing` o `store.vector-extension-failed`: reinstala wa. `store check` informa de `vector_indexes` y falla cuando un índice no está sincronizado.
- **`wa upgrade --help` muestra solo `wa upgrade --check` como ejemplo (cli-core 0.433.0).** El ejemplo de `wa upgrade` a secas desaparece: copiado y ejecutado, actualizaba.
- **El análisis a través de Anthropic envía la clave como `Authorization: Bearer` (cli-core 0.433.0).** Antes enviaba `X-Api-Key`. Una pasarela en un `models.<purpose>.base_url` personalizado que lea `X-Api-Key` debe leer `Authorization`.

### Corregido

- **Un vector almacenado desaparece cuando ningún texto del almacén lo usa (cli-core 0.435.0).** Una imagen cuya foto cambió y un chat purgado (`store clear --left`, un chat fusionado con otro) dejaban vectores atrás, y ya no. `store rebuild` elimina los que dejaron versiones anteriores (`unused_vectors_dropped`), y `store check` los cuenta (`vectors.unused`).
- **`conversations embeddings clear --chat` también elimina los vectores de mensajes del chat (cli-core 0.435.0)**, no solo los de sus conversaciones.

## 0.11.0 — 25.10.2026

### Cambios — pueden romper scripts

- **La ejecución de un comando `bot` fallido nombra la llamada a la Cloud API que falló.** `runs show` y `runs list` dan a su `error.http` el `method` y el `endpoint_template` junto al estado — `{ "method": "POST", "endpoint_template": "/v23.0/:id/messages", "status": 400 }` — donde antes solo tenían el estado. Cada id de la ruta se escribe `:id`, así que el id del número de teléfono, el id de la cuenta de negocio y el id de un medio nunca llegan a una ejecución ni a una traza. Las peticiones del bot en `--trace` y en una ejecución registrada llevan los mismos dos campos, y una línea de traza legible los muestra tras el nombre de la operación. Un script que analice el texto de `--trace` verá esa columna extra.

### Novedades

- **`store reset --dry-run` lista lo que vaciaría un reset y no borra nada** (cli-core 0.429.0): los archivos del almacén y sus bytes, cada tabla de datos con sus filas, si antes se hace una copia de seguridad, y si un serve u otro proceso tiene el archivo abierto.
- **`search messages --discover` también encuentra mensajes cercanos en significado** una vez descargado e5-small y tras dar `conversations rebuild` a los mensajes sus propios vectores (cli-core 0.432.0). El `discovery.found_by` de cada resultado dice qué búsqueda lo encontró. Hasta entonces discovery busca por palabras como antes y dice por qué. No se descarga nada y ningún texto sale del equipo.

### Corregido

- **Un `--version` a secas responde antes de que se cargue el programa**: el bin arranca a través de `@wirecat/cli-core/cli/start` (cli-core 0.429.0).

## 0.10.0 — 25.10.2026

### Cambios — pueden romper scripts

- **Each command is checked under its own permission key (cli-core 0.421.0).** `chats unmute` is checked only as `chats.unmute`, so a level saved on `chats.mute` no longer applies to it. `messages sync` is checked as `messages.sync`; a level on `messages` still applies. A saved permission key that no command checks now stops every command, bot ones included, with the `config unset` that removes it.
- **`doctor --json` reports the config file's problems as `config.issues` (cli-core 0.423.0).** `config.error` is gone. Each issue has a `kind` (`invalid_json`, `unknown_setting`, `unknown_permission`, `missing_setting` or `invalid_value`), the `file`, the `profile` and `key` where they apply, `line` and `column` for invalid JSON, a sentence that says what the value has to be (never the value), and `fix`, the `config unset` command that removes it. `doctor` lists every problem in the file, still exits 0, and still answers when the JSON is broken. A profile lock, a flag or an environment variable the settings refuse is reported in `settings.error`.
- **`default_profile`, `analysis_provider`, `analysis_model` and `analysis_base_url` are unknown settings, and `WA_ANALYSIS_PROVIDER`, `WA_ANALYSIS_MODEL` and `WA_ANALYSIS_BASE_URL` are not read.** A file that has one is refused like any unknown setting, with the `config unset` that removes it. Analysis is set with `models.analysis.provider`, `models.analysis.model` and `models.analysis.base_url` (`WA_MODELS_ANALYSIS_*`); `--model` and `--base-url` of `conversations links rebuild` override those.
- **A command refused for a problem in the config file names the first problem and the command that removes it**, and says how many more `doctor` lists. `config show`, `set` and `unset` run on such a file, and `config unset` removes a setting no schema knows. An unknown permission key in any section of the file is refused, not only in the sections the command reads.
- **`config set` saves `config.json` readable by you only (`0600`) (cli-core 0.428.0, cli-base 0.57.0).** It used to rewrite the file as `0644`. Anything that reads the config as another user — a system-wide service, a container under another uid — can no longer read it after the next save; run it as the owner, or give it its own config.
- **A run record names how it was started and why it failed (cli-core 0.425.0).** `run.json`, `runs list`, `runs show` and `search runs` gain `cli_command` (the whole command, `wa messages list`), `argv` with every value that may be content written `[redacted]`, `agent` (the coding agent and its session, where it gives one) and, for a failed run, `error`. A run with no profile named leaves `profile` out instead of recording `default` (cli-core 0.424.0).
- **The first screen says zm and drive are "searchable with your other WireCat data"** (cli-core 0.426.0).

### Novedades

- **`wa skill status` and `wa skill show --for claude|agents`** (cli-base 0.56.0, through cli-core 0.427.0). `skill status` says, for Claude Code and for `~/.agents`, whether the installed SKILL.md matches this version; `skill show --for` prints the copy installed there.
- **`wa store tables list` lists every table of the local archive** with its kind and rows; `--full` adds each table's size (cli-core 0.427.0). `store info` also says which tools opened the store, its journal mode, pages, migrations and last backup, and counts by provider, chat kind, account, year and attachment kind.

### Corregido

- **A crash in the middle of a command is reported like any other failure.** It used to print Node's stack trace; now it prints the `internal_error` failure (`command.crashed`) — one line at a terminal, the JSON error object otherwise — and still exits 1. A stack trace tells a script nothing it can act on, and can carry text that should not reach the screen. A script that read the stack trace on stderr reads the error object instead.

### Seguridad

- **`doctor` reports a `config.json` or config folder that other users can read, with the `chmod` that fixes it (cli-core 0.428.0).** `files.problems` lists the config file (wants `0600`) and its folder (wants `0700`), also when `WA_CONFIG_DIR` names the folder, and stderr prints `to make it private: chmod 600 '<path>'`. `files` is in the answer also with no profile named and when the settings are refused. Nothing is changed on disk; Windows is not checked.

## 0.9.0 — 25.10.2026

### Novedades

- `wa --help` names `wa account list`, which lists your profiles and their logged-in accounts.

### Cambios — pueden romper scripts

- **The shared store moves to version 33 (cli-core 0.420.0).** Once this version opens the store, a CLI on an older cli-core refuses it and asks to be upgraded, so upgrade every WireCat CLI that shares the store together.

## 0.8.0 — 24.10.2026

### Novedades

- The owner-run `bin/live-oneshot-drop` can send its two test messages automatically with
  `--sender-profile`, using two explicitly confirmed accounts owned by the same person.

- **Session and setup receipts declare their actual provider schemas.** The complete contract audit checks them alongside shared entities.

- Preview a group or channel invite with `chats inspect` without joining it.
- `account sessions list` shows linked device ids and marks this device. Names and last-active times are unavailable.
- `chats folders list` and `show` read custom WhatsApp Lists and their chats from synced label state.
- Incoming community announcement comments are decrypted into their post's stored thread; `messages comments`
  reads the comments this device has received. Channels have no comments, and comment sending stays unavailable.

### Cambios — pueden romper scripts

- The one-shot regression checks the receiver's store before restarting `serve`; delivery only after restart
  is inconclusive. Lost messages and inconclusive checks now return nonzero.

- **Template lists use a query instead of a name flag.** Replace `bot templates list --name hello_world` with
  `bot templates list name:hello_world`. Meta applies the name predicate before paging; unsupported query fields
  are refused before a request. The retired flag has no compatibility alias.

- **Shared CLI contracts require explicit provider overrides.** Discovery includes the inherited definitions, schemas, reasons and exact deliberate differences. Contact activity filters with `scope:` and `at:`, and diagnostic run searches with `started_at:`. Unknown roster and webhook type lists are omitted instead of `null`.

### Corregido

- Permission-denied commands stay discoverable in CLI and MCP with current availability and reasons. Calls still enforce permissions; a listed command grants no execution access.
- The owner-run one-shot regression can pause and restore a persistent systemd user service, including one
  that selects its profile through its environment instead of a command argument.

- Full settings sync recovers stars and deletions as history updates, instead of presenting them as new live events.
- The installation guide explains how to allow the optional agent-skill hook with npm's scoped `--allow-scripts` flag.

## 0.7.0 — 24.10.2026

### Novedades

- The first command at a terminal asks once for your languages, other WireCat tools to install, and whether
  commands and agents may only read. Pipes, agents and noninteractive runs skip the questions.
- Preview a group or channel invite with `chats inspect` without joining it.
- `account sessions list` shows linked device ids and marks this device. Names and last-active times are unavailable.
- `chats folders list` and `show` read custom WhatsApp Lists and their chats from synced label state.
- Incoming community announcement comments are decrypted into their post's stored thread; `messages comments`
  reads the comments this device has received. Channels have no comments, and comment sending stays unavailable.

### Cambios — pueden romper scripts

- **Live JSON output uses item and end records.** `watch --jsonl` wraps each message or event in
  `{ "type": "item", "data": … }`, uses snake_case fields and finishes with a `type: "end"` record.
  Update scripts that consumed bare messages or events.
- **Diagnostic search is `search runs`.** Replace `runs search` and its filter flags with query terms such as
  `status:failed`, `error_code:timeout`, `operation:messages.download` and `profile:work`.
- **Duplicate-task lists require `tasks duplicates list`.** The bare group shows help.
- **MCP exposes more writes through permission keys.** Commands that change future permissions or automation
  require `mcp.authority: allow`; raw Cloud API calls require `bot.api: allow`. Both default to `deny` over MCP.
  Store maintenance and other writes follow their command permissions.
- **Shared commands use canonical names without compatibility aliases.** Use `contacts info|events|aliases`,
  `chats links`, `metadata show|sync`, `tasks update`, `commands info`, `mcp add|check` and
  `doctor reports show|create`. Models use `models list`, `models download` and `models keys`.

### Corregido

- Commands to end other sessions or remove contacts are hidden from help, discovery and MCP because a linked
  WhatsApp device cannot perform them.
- **The agent skill describes explicit read receipts correctly.** Reading changes no read state;
  `chats mark-read` clears the unread mark and sends the receipt. The top help points to linking examples
  without promising Windows instructions that setup help does not contain.
- Full settings sync recovers stars and deletions as history updates, instead of presenting them as new live events.
- The installation guide explains how to allow the optional agent-skill hook with npm's scoped `--allow-scripts` flag.

## 0.6.0 — 24.10.2026

### Novedades

- **`wa <profile> bot`: a WhatsApp Business number on Meta's Cloud API.** A bot profile keeps an access token in the
  system keychain (`bot auth set`) and the number's ids as settings (`config set --bot phone_number_id …`). `bot me`
  names the number; `bot api <operation>` runs any of 63 Cloud API operations generated from Meta's OpenAPI file, and
  asks before the ones that cannot be undone, such as `register-phone-number`. It never links a device or starts the
  engine. What to watch for: never register a number whose WhatsApp you use on a phone — that deletes its account.
- **A bot sends text, replies, files and templates.** `bot messages send` writes to a phone number in digits or to
  `user:<id>`; a file goes up once and is sent by its media id. `bot templates list` and `bot templates send <chat>
  <name> [language]` cover the approved messages, the only kind WhatsApp delivers more than 24 hours after a person
  wrote. `bot media download <id> --output <file>` saves a received file. WhatsApp has no silent message, edit or
  delete for a bot, so those are refused.
- **A bot receives messages by webhook: `bot watch --public-url <tunnel address>`.** Meta never lets a client poll,
  so `wa` listens on `127.0.0.1:8766` behind your tunnel, answers Meta's subscription check with the verify token,
  refuses any delivery not signed with your app secret, and acknowledges a delivery only once it is in the local
  store. Keep both with `bot auth set --secret app-secret` and `--secret verify-token`. `bot webhooks set <url>`
  points this number's webhook at the address. Delivery receipts arrive too. With the store holding a person's last
  message, a free-form send more than 24 hours later is refused before it leaves.
- **`bot mcp` serves the bot's commands to an agent**, as tg and max do, and [docs/bot.md](./bot.md) walks through
  Meta's test-number setup, the tunnel and each command.
- **Verified media backups.** `attachments download <dir>` archives available files across chats with size and
  SHA-256 manifests; `attachments check <dir>` verifies them offline. `attachments jobs` manages opt-in Linux
  daily timers. Completed copies survive interrupted runs and message-store deletion; interrupted files restart.
  `attachments move <dir> <archive-dir> --before-time <time>` moves older images into another verified archive,
  retaining relocation records so checks follow the copies and later downloads do not duplicate them.
- Saved voice-note transcripts match word forms and spellings that speech recognition may have garbled.
  `text:` searches written text only; `exact:` disables expansion for that word.
- **cli-core 0.394.0.** Store and statistics commands gain examples, and `contacts prepare` gives a cited brief before a conversation.
- **Upgrades are checked against saved state from version 0.2.0.** Offline validation uses a synthetic
  profile to check that configuration, stored messages and the device database location survive an upgrade.
- **Pull requests cannot grow the command-lint baseline.** New violations must be fixed or carry a dated,
  reasoned override, so adding a feature cannot silently weaken the existing checks.

### Cambios — pueden romper scripts

- **Shared flags use one meaning.** Analysis uses `--analysis-provider`, vectors `--embedding-provider`, consent removal `--consent-provider`, tag ownership `--claim` and stored-answer removal `--answer-model`. Contact notes read `--text-file`; group message lifetime is `--disappear-after`. Catch-up views use query terms such as `inbox kind:group`. Old CLI flags remain hidden aliases for one compatibility release and cannot be combined with their replacements; saved MCP requests must use canonical arguments.
- MCP message deletion takes `message`, chat export takes `chat`, and duplicate-task operations take `task`
  and, for a pair, `other_task`. Update saved MCP requests using `messages`, `chats` or `dup`.
  CLI positional arguments keep their order.
- Command discovery (`commands` and `commands schema`) rejects `--jsonl`; use `--json` for its single document.
- **Read commands no longer send read receipts.** `messages list`, `inbox` and `review` drop `--mark-read` and
  `--no-mark-read`; remove `catch_up_marks_read` from configuration and use `chats mark-read` explicitly.
- **Misspelled permission keys now stop the command.** Correct or unset keys such as `messages.sedn` before running.
- **A mistyped profile lists the real profiles.** An unlinked profile's login hint now points to `setup`.
- **Setup returns suggested commands in `item.commands` and login details in `item.session`.** Update scripts
  that read `item.next` or `item.device`; `next` is reserved for structured continuation steps.

### Corregido

- cli-core 0.399.0 supplies the shared flag migration, additional help examples, offline review and the updated MCP server dependency. The command-lint baseline drops from 52 entries to 38; guides, skill and the generated reference use the released flags.
- Message-search commands no longer list or delete saved meeting searches.
- Command corrections preserve the chosen profile; help shows concise descriptions and concrete examples.
- **More useful command discovery.** cli-core 0.396.0 adds shared examples, concise skill summaries and profile-preserving corrections for joined command paths; cli-base 0.50.2 recognizes the approved messenger vocabulary and flag roles. Command discovery uses `--json` and refuses `--jsonl`.
- **Input errors name the selected command's flags.** WhatsApp adapters report domain fields for unsupported invite-link filtering, conflicting name fields and privacy refusals; cli-core formats those fields at the CLI boundary.
- **CI scans the checked history.** An unrelated fetched branch no longer fails a clean pull request's secret check; findings in the checked commit or any ancestor still block it.
- **A ban's end is shown in the local time zone and names that zone.** Stored timestamps remain UTC.
- **Unexpected engine failures use the provider error code.** Known validation and messenger errors keep their codes.
- **Agents are no longer offered channel comments, which WhatsApp cannot read** (cli-core 0.393.0). A direct call
  fails before connecting. Commands also show more concrete examples in their help.

### Seguridad

- **The engine uses the patched Go certificate verification library.** Release and monthly checks now
  audit reachable Go vulnerabilities, and dependency updates cover the engine's Go module.
- **Local releases run engine tests, the coverage floor and security checks before publishing.** The npm token
  is supplied only to publishing, and publishing skips lifecycle scripts because validation already built the package.

## 0.4.0 — 22.10.2026

### Cambios — pueden romper scripts

- **A call with no `outcome` may have ended.** Before, a call message with no `outcome` in `provider_metadata` was
  always still ringing. Now a call that ends for a reason `wa` does not know is kept as "Voice call" with no
  `outcome`, so it does not pass as missed or answered. A script that reads a missing `outcome` as "ringing" should
  read the text as well: a ringing call's text starts with "Incoming".

### Corregido

- **A call answered or declined on your phone is stored as answered or declined, not missed.** While `serve` or
  `watch` runs, WhatsApp tells a linked device only that the call was taken or turned down on another device, and
  `wa` read every such end as missed. Now a call you answer on the phone is "Voice call" with `outcome: answered`,
  one you decline is "Declined voice call", and one that rang out or that the caller hung up before you answered is
  "Missed voice call", as the phone shows it. An answered call taken on the phone has no `duration`: this device does
  not hear when it ends, and `wa` no longer stores `0` for it. A call that rang while `serve` was not running, and
  whose end the reconnect does not bring, is stored as missed instead of staying "Incoming voice call".

## 0.3.0 — 22.10.2026

### Novedades

- **Date filters say how they read the date** (cli-core 0.384.0). The JSON answer of a command with a date filter,
  such as `contacts context`, `contacts timeline`, `messages sync`, `chats moderate` and `store export`, gives
  `meta.window` with the `since` and `until` it used, in UTC, and `meta.timezone` when a date you typed had no zone
  and was read in the local one.
- **cli-core 0.382.0.** The first run opens the local store as version 28, which adds columns and removes
  nothing.
- **Your messages show whether they were delivered and read.** In a one-to-one chat, a message you sent carries
  `delivery`: `delivered` once it reached the other person's phone, `read` once they opened it. It comes from
  WhatsApp's receipts, which `serve`, `watch` and any other command keep, and from the history push. It only moves
  forward. A group's messages have none. `watch --events` prints each receipt. Needs cli-core 0.382.0 (store version
  27). The engine speaks protocol 44.
- **A chat's mute, archive and unread mark from the phone are kept** (cli-core 0.382.0). While `serve` or `watch`
  runs, and from the history push, the local store saves whether a chat is archived, muted and until when, and
  marked unread. So `inbox` and `review` over the store leave out muted and archived chats, and `inbox` lists a chat
  you marked unread. A chat read on the phone loses its unread mark, and the store now counts each new message from
  someone else after that read, so `inbox` shows a chat again once a new message arrives. `chats show` shows
  `muted_until` and `marked_unread`. What to watch for: a read on the phone resets the chat's last-message time to the
  newest message the phone read. Engine wire change: `mutedUntil` and `markedUnread` on a chat. Engine protocol 45.
- **Calls to you are kept as messages, so `inbox` and `review` show who called.** While `serve` or `watch` runs, a
  call becomes a message in the caller's chat: "Incoming voice call" as it rings, then "Missed voice call", "Declined
  voice call" or "Voice call" when it ends. It carries `"action": "call"` in `provider_metadata`, as tg marks its calls,
  so chat stats do not count it as something said. A group call is kept as it rings. `wa` never answers or declines a
  call. The engine speaks protocol 42.

### Corregido

- **A store the pre-rename `cli-messaging` wrote is refused again, and left untouched** (cli-core 0.385.0). Since
  cli-core 0.382.0 such a file was opened and failed with `internal_error`; it now fails with `configuration_error`.
- **`chats list` shows the groups you are in.** WhatsApp has no chat list, so the store knew only the groups a
  history push or a message had named, and `chats list kind:group` could come back empty. Every connection now saves
  the groups you are in, with their names and member counts; run `serve` (or any command that connects) once for
  them to appear.
- **A chat is found by a name copied with its emoji, by part of its name and whatever the case.** "Семья❤️" copied
  from WhatsApp carries an invisible mark after the heart, and was refused as "no chat by that name or id" while
  "Семья❤" worked. Names now match without that mark, ignoring case, and by part of the name, as `wa` already finds
  a person (cli-core 0.381.0). A name that matches several chats is refused as before; the refusal now reads "N chats
  match that name". What to watch for: a part of a name that used to be refused may now name a chat, when exactly
  one chat matches it.
- **Reactions that other people send are stored** (cli-core 0.381.0). `serve` and `watch` keep each
  person's newest reaction, live and from the history push, and `watch --events` passes each one on as a
  `person_reaction` event. A message then shows its reaction counts and your own reaction, from the phone, in
  `reactions`. A reaction taken back is dropped, and an older history push no longer undoes a newer change. What to
  watch for: a reaction you send with `reactions add` still goes to WhatsApp only, not to the store. Engine wire
  change: a `reaction` event and a history push's `reactions`. Engine protocol 43.
- **`stats chats retention` and `chats stats show` read `--since-time`/`--until-time` in their `--timezone`**, and a
  date alone in retention's `--until-time` covers that whole local day (cli-core 0.380.0). `stats charts`, `contacts
  timeline` and the MCP `stats` tool name the zone in `meta.timezone` and give the UTC window in `meta.window`.
- **A chat you read on the phone stops counting as unread.** While `serve` or `watch` runs, reading a chat on the
  phone sets its unread count in the local store to 0, so `inbox` no longer shows it. Before, the count stayed until
  the next history push. What to watch for: new messages do not raise a stored count, here or in any other chat, so
  until the next history push `inbox` finds them only with `--new`. Archiving, muting, pinning, marking a chat unread,
  deleting or clearing a chat on the phone are not saved yet, so `inbox` still lists an archived or muted chat.
  `watch --events` prints none of these changes, as in `tg`.
- **The ban error says its end time is in UTC.** "the ban ends 2026-10-21T14:03:00.000Z" now ends in "UTC", so it is
  not read as local time. `standing.until` is unchanged.

### Cambios — pueden romper scripts

- **A typed date or time is read in your zone, and a date alone covers your whole local day** (cli-core 0.379.0).
  `--since-time 2026-10-01` used to start at UTC midnight; it now starts at local midnight, and `--until-time` with a
  date alone ends at the end of that local day. A time without an offset, such as `chats mute --until
  2026-10-09T09:00`, is read in the command's `--timezone` where it has one, else in the computer's zone. A value
  with `Z` or an offset means what it says, as before. What to watch for: a script that passed a date alone and
  expected the UTC day now gets the local one; pass `2026-10-01T00:00:00Z` to keep the old window. Stored and printed times stay
  UTC.

## 0.2.0 — 21.10.2026

### Cambios — pueden romper scripts

- **`--qr-file` is gone: without a terminal, `session start` and `setup` print the QR code as text** for an agent to
  paste into the chat, instead of a PNG the person opens in an image viewer. The text is plain half blocks, no
  colours, about 73 columns wide. Each code is followed by a note telling an agent to paste it, and with `--json` it is
  also one stderr line, `{"event":"qr","qr":{"text","expires_at","scan"}}`. A QR link no longer needs a terminal; a
  pairing-code link (`phone`) still does, and without one says that it asks questions. A script that passed
  `--qr-file` now fails with an unknown option. In a terminal the code is drawn as before, as in tg and max.
- **A one-to-one chat typed by its phone number is addressed by its LID**, the id WhatsApp files that chat under,
  when WhatsApp has already given it. WhatsApp answers a send by the number with the LID, so a later
  `messages delete`, `messages star`, `reactions add` or `polls vote` by the number could miss the message: the
  deleted text stayed searchable, the star was lost, and the vote made a second chat. Every command that names a chat now looks the
  number up in the LIDs this device knows; nothing is asked of WhatsApp and nothing is recorded. A number with no
  known LID, a group, a LID or a channel is used as typed. An `--offline` command reads the store by the id as typed,
  and finds a chat that moved from that number to its LID once the store recorded the move (see Added).
  Engine wire change: a `canonicalChat` request. Engine protocol 38. Two things the owner may notice:
  - A recipient list entry added by the phone number stops matching once that number has a LID, and a send to it
    is refused with exit 7. The refusal names the id to allow: run `recipients add` with it, or with the number
    again, which now saves the LID. An entry added by the number moves to the LID by itself at the next `serve` or
    `watch` start, when this device already knows the number's LID, whether or not the store holds a chat under it
    (cli-core 0.356.0). The number is not asked of WhatsApp and is not recorded. Engine wire change: `recipients` on
    the `storedChats` request. Engine protocol 40.
  - A chat the store already holds under the phone number, such as one wa 0.1.0 saved, moves to its LID on the spot
    (cli-core 0.356.0): the first command that names it by the number, a send, `delete`, `star` or reaction
    included, moves the stored chat, its messages and its recipient-list entry to the LID, then acts on the LID
    chat. An `--offline` command moves nothing; it finds such a chat by the number once the store recorded the move.
- **`wa --help` and a bare `wa` show a short first screen** instead of every command and option: what `wa` is for,
  the usage line, the other WireCat tools it works with, and where to start. `wa --help-all` prints the old help and `wa help options` the
  options of every command. Each command's own `--help` now ends with what it returns, the commands that usually
  come next, and an example. A bare `wa commands` prints a text list by section, also when piped; a script that read
  its JSON must pass `--json` (cli-core 0.344.0).
- **`chats mark-read` takes a mark-unread off, and needs WhatsApp's settings keys for it.** It sent a read receipt
  only, which leaves a chat marked unread on the phone, and in your own chat it sent nothing at all. It now first
  marks the chat read on your devices, up to `--until-id` or the newest message the store holds, then sends the
  receipt as before. The same goes for `--mark-read` on `messages list`, `inbox` and `review`, one more write per
  chat. Right after linking, before WhatsApp has sent the settings keys, these now fail with
  `settings.keys-missing` (safe to retry) and send no receipt, where they used to send it; keep `serve` running a few
  minutes and run them again. Engine protocol 34.
- **The MCP server's `wa_read` and `wa_write` take each command's own arguments, in snake_case.** `search messages`
  takes `query` (not `text`) and no `ast`; `polls create` takes `question`; `wa_tools_search` shows each command's
  fields. The agent is offered every command the profile's permissions allow, including some it was not offered
  before; marking read, `--as-owner` and `--allow-any-file` stay off MCP. An agent's runs are named `mcp <command>`
  in run history and the send journal. `conversations rebuild` replaces the agent-only `conversations_refresh`.
- **A global `npm install` no longer writes the agent skill into `~/.claude/skills` and `~/.agents/skills` on its
  own.** npm hides what an install script prints, so the files appeared without a word. `wa personal setup` still
  offers the skill, and `wa skill install` installs it; set `WA_INSTALL_AGENT` (`all`, `claude`, `codex`, `cursor` or
  `gemini`) to have the install do it as before. The Windows installer is unchanged: it says what it installs.
- **`session start phone` and `setup --method phone` refuse a number without `+` and the country code** (exit 2,
  `input.invalid`). WhatsApp reads the first digits of the number as the country code, so a number typed the way it
  is dialled at home asked for a pairing code on someone else's account. Nothing reaches WhatsApp until the number
  starts with `+`.
- **`messages delete` without `--for-everyone` deletes the message for you only, where it used to be refused** (exit
  2). `wa` asks WhatsApp to take the messages from this account's devices, to leave them with the
  others in the chat, and to keep the photos and files the phone saved from them. Each message must be in the local
  store, since WhatsApp names it by its sender and the time it was sent; one the store lacks is exit 6 and nothing is
  deleted. A device without WhatsApp's settings keys yet answers `settings.keys-missing`, as `chats mute` does. An
  agent's `messages delete` over MCP, which was refused too, now does the same, for the owner only; deleting for
  everyone stays the owner's `--for-everyone`. A deletion asks first by default, and over MCP that level lets the
  agent's call through, so at the default an agent can now delete the owner's copy. To keep agents from it, set
  `permissions.messages.delete` to `readonly` or `deny`: the MCP server then does not offer the command, and an
  agent's call is refused with `permission_error` (`access.denied`), as the owner's own `messages delete` at those
  levels is, with exit 5. A delete
  of several messages that fails partway, with or without `--for-everyone`, now names the ones already deleted and
  is not marked safe to retry: delete only the rest. A message you delete for yourself on the phone leaves the
  local store the same way while `serve` or `watch` runs. Checked live on the phone for your own message in your
  own chat; a message in a group or in a one-to-one chat with someone else, and a delete made on the phone, are not
  checked yet.
- **`messages download` asks your phone for a file WhatsApp no longer keeps**, as WhatsApp's apps do, instead of
  answering `not_found` (exit 6) at once. It waits up to 20 seconds for the phone to upload it again and fetches the
  new copy. A phone that does not answer ends the download with `timeout` (exit 9); exit 6 now means the phone no
  longer has the file either. A script that read exit 6 as "expired" must also expect exit 9, and give a slow phone a
  longer `--timeout`. A new copy that then fails to download is `provider_error` (exit 11, `media.retry-failed`),
  whatever the first failure's code was; when the phone answered an error but still gave a path, it is the phone's
  answer instead (see Fixed). The store keeps the new copy's address, so a later download or forward
  uses it and does not ask the phone again (see Fixed).
  **Known limitation: a file WhatsApp no longer keeps does not download yet.** On the phones tried, the phone answers
  that it uploaded the file again, but it encrypts the new copy with a new key that it does not send to linked
  devices, so `wa` cannot read it. The download then ends with `media.retry-failed` ("the phone uploaded this file
  again, but the new copy did not download") and saves nothing, rather than a broken file. A file WhatsApp still
  keeps downloads as before. For an old file, open it on the phone, or ask the sender to send it again.
- **`messages forward` sends a stored place or contact card, where it used to refuse it.** The store now keeps a
  place's coordinates, name and address, and a contact card itself, next to a file's keys, where no answer shows
  them. A place or card stored before this, a live location and several cards in one message are still refused.
- **A person's chat moves to their LID when WhatsApp gives them one.** WhatsApp names a one-to-one chat by the
  person's phone number until it gives them a LID, its private id for a person. `serve` and `watch` now move the
  stored chat and its messages to the LID, so `messages list` and `search` show one chat, and no chat is left under
  the phone-number id (`…@s.whatsapp.net`). A script that saved that id must take the new one from `chats list`. The
  move is repeated at each start for 30 days, so one that came while only a one-shot command ran still lands. A
  send typed to the old id stores a chat under it again, which a later repeat of the move merges. The merged chat
  keeps the stricter privacy of its two forms: hidden from search if either was, personal if they disagree, and a
  scope pinned on either stays pinned (cli-core 0.353.0). A chat stored under a phone number by wa 0.1.0 moves too:
  `serve` and `watch` hand the stored chat ids to the engine as they start, and one whose LID WhatsApp already gave
  moves at once (cli-core 0.350.0, `storedChats`). If that fails, `wa` says so once on stderr (`stored_chats_failed`
  in the run record) and goes on. Engine wire change: a `storedChats` request. Engine protocol 37.
- **`serve` asks WhatsApp for the LID of a chat still in phone form**, so that chat moves too. It asks a minute after
  history stops coming or `serve` or `watch` starts, for chats the account already has only: five people per
  request, one request every 10 seconds, at most 20 people per run, and each person at most once a week. The owner's
  own `lookup` keeps its own pace. If WhatsApp asks to slow down, the lookups stop for a week and the next write is
  refused with `account.rate-limited`, which holds the profile's writes for 15 minutes, also when `serve` restarts
  meanwhile. Not yet run against WhatsApp.
- **A command cut off by a dropped or ended connection no longer answers `network_error`** (exit 10), which invited
  a retry and a double send. A send, edit, reaction, group change or other write whose request left before the
  network dropped, and could not be sent again, now answers `outcome_unknown`: exit 14, `retry.safe: false`, also
  when WhatsApp handed the login to another connection meanwhile, since the write may have gone through. Check the
  chat before you send again. Otherwise, a command relayed through `serve` while another process took the login over
  now answers `device.replaced`, and after a ban or a logout `account.banned` or `device.logged-out`. A script that
  retried on `network_error` must not retry these.
- **`chats rules set` refuses a `newAccount` rule** with `validation_error` (exit 2) and saves nothing: WhatsApp does
  not say when an account was made, so the rule was saved and could never match. A script that sets one must drop it.
- **A send that waits on another `wa` process exits 9, not 1** (cli-core 0.338.0): when another process on the
  profile is sending or clearing the pace for longer than the 5 s wait, a send or `flood clear` answers `timeout`,
  since nothing was sent and a retry is safe. A change to the recipient list held elsewhere for 5 s is
  refused with exit 9 and the list stays as it was; two changes at once no longer undo each other.
- **`wa upgrade --offline` exits 2** instead of asking npm anyway.
- **`WA_READ_ONLY` refuses more, always with exit 5 and "this process is read-only (WA_READ_ONLY)"** (cli-core
  0.328.0 to 0.337.0). An agent that did any of these under the lock must do it in a process without
  it. Newly refused:
  - `session start`, `session end` and `setup`, before they act ("it cannot log in or out"); `session start` and
    `setup` on a profile linked before used to go ahead;
  - the message store: `store reset`, `restore`, `clear`, `migrate`, `repair`, `decrypt` and `copies delete`
    (`--dry-run` still previews);
  - what the owner saved: `searches create|delete|clear`, `contacts alias set|rm`, `contacts notes
    add|edit|remove` and `tags remove`;
  - other local writes: `tags add`, `tags auto`, `mentions confirm|reject`, `contacts link|unlink`, `attachments text
    set`, `chats tracking add|remove`, `conversations links add|clear`, `conversations consents revoke` and `tasks
    reject`; `tasks close` only suggests the close;
  - and their MCP tools.

  `messages delete` under the lock exits 5, not 7 ("asks before it acts"). `wa upgrade --check` now runs under the
  lock; `wa upgrade` without it is still refused.
- **`conversations embed` and `conversations build` count as writes to an outside service, and `search
  conversations` as a read from one** (cli-core 0.334.0, 0.336.0): a failed run is not marked safe to
  retry, and under `WA_READ_ONLY` each refuses before it sends chat text or the query to a remote provider; a local
  model still works. They always run in the calling process, never through `serve`. Their help now says "Changes
  something in WhatsApp", which here means the outside provider.
- **A ban or rate limit holds every write, for as long as it lasts** (cli-core 0.334.0): while WhatsApp has the
  account banned or rate-limited, a reaction, `chats mark-read` and a group title change are refused with exit `5`
  too, not only sends and edits. Reads still work; `inbox` and `review` with `--mark-read` still show what they read
  and warn that nothing was marked read. A temporary ban WhatsApp dates holds writes until its end, the error says
  when, and `standing.until` is that time. A ban with no end has `standing.state` `banned`, not `frozen`, and
  `until: null` in `doctor --json`, `flood clear --json` and `server status --json`, where it held for a year
  before; `wa <profile> flood clear` or a `doctor --online` that connects lifts it.
- **`serve` banned by WhatsApp is not restarted by its unit** (exit 5 joins exit 4 in the unit's no-restart list):
  a restart 30 s later connected again during the ban. `wa <profile> server status` says it stopped and will not
  restart; start it again with `wa <profile> server start` once the ban ends.
- **An older client's `session end` relayed into `serve` is refused** with `permission_error`, exit
  `5`, `sent: false`, naming `server stop`; it was `provider_unavailable`, exit `12`, `device.in-use`. `serve`'s
  connection and the keys stay as they were.
- **Ctrl+C or `--timeout` during the history wait after linking ends the wait, not the command**: `session start`
  keeps what arrived, counts it and exits 0. It exited 130 or 9, though the device was linked. `setup` goes on to
  its account, chat and agent steps, which get a deadline of their own (cli-core 0.334.0); a
  Ctrl+C after the wait ends setup (130). With `--timeout`, the link and the wait share that one deadline, and the
  steps after it get that long again.
- **`chats list` and `chats show` answer from the local store and never connect** (cli-core 0.328.0), so they run
  here while `serve` runs. `recipients add` runs through `serve` instead of being refused with exit 12.
- **A link without a terminal waits 5 minutes by default, not 30 seconds** (cli-core 0.328.0), so an agent's
  `session start` is not cut off before the code is scanned. `--timeout` still decides when given.
- **A command path given as one argument fails** (cli-core 0.328.0): `wa 'chats list'` printed the root help and
  exited 0; it now fails with `validation_error`.
- **`wa mcp` offers only what `wa` has** (cli-core 0.328.0, 0.335.0): `chats link create`, which failed, is gone,
  and a command that refuses `--offline` no longer has an `offline` input; an agent that passes one gets
  `validation_error`. `metadata get` and `metadata refresh`, which failed too, now work (see Added).
- **`chats events` answers from the local store** (cli-core 0.336.0): it no longer refuses with exit `2`, never
  connects, and works with `--offline`. What it lists, and how `stats chats show` counts members from it, is under
  Added.
- **A chat or person named by name is found in the local store first** (cli-core 0.337.0): part of the name is
  enough, and a name several stored chats match is refused with "… matches N chats", as `chats show` refuses it; a
  caller that matched the old "N chats share that name" must match the new text. Only a name the store does not hold
  is asked of WhatsApp's chat list, so a one-shot command now finds a stored group by its name. `watch` titles a
  chat from the store and follows its renames; a chat the store has never held has no title in `watch`.
- **A live edit or deletion of a channel post is no longer passed on**: `watch` and `serve` used to hand it on under
  an id the store does not file the post by. A channel's posts are now read with `messages sync <channel>`.

### Seguridad

- **The engine log (`WA_ENGINE_LOG`) no longer keeps media download links.** When a download failed on the network,
  whatsmeow wrote the whole link into the log: the file's path on WhatsApp's servers, its hash and the signed
  `oh`/`oe` values, which together fetch the file for anyone who has them; a failed delete of history-sync media wrote
  the media `auth` token the same way. Every link now becomes `[url]`, a server path `[path]`, and those values `…`,
  before the line is written.
- **A message sent to a phone number is saved in the chat WhatsApp answered, with that chat's privacy kept**
  (cli-core 0.356.0). `wa` answers a send to a person who has a LID with their LID chat, but the message was saved
  under the number that was typed, in a second chat. Now `messages send`, `polls create` and `messages forward` save
  it in the answered chat. A chat made for it takes the typed chat's search visibility and scope; a chat that exists
  already keeps the stricter of the two, so a chat hidden from search does not come back into search under its other
  id. `wa <profile> sends list` names the answered chat beside the typed one when they differ.
- **A failed background `messages sync` no longer writes a chat title or a name into its job file** (cli-core
  0.355.0). The file keeps the error's code and points at `wa store jobs show <id>`, which prints the path of the
  job's log. The full message stays in that log, which only you can read (mode `0600`).
- **A chat hidden from search no longer turns up in a search that does not name it** (cli-core 0.353.0). The
  messages by and about a person in `contacts context`, the pictures lane of `search messages`, and the meaning half
  of `search conversations` and `conversations related` left it in, and the search answers listed it as not yet
  embedded. A sender-only lookup no longer counts its messages. `wa` has no command that hides a chat from search,
  so only a store edited by hand was affected.
- **`WA_READ_ONLY` refuses a write to WhatsApp before anything connects.** `messages send`, `edit`, `delete`,
  `reactions add` and the other commands that change something on WhatsApp used to connect and find the chat first;
  now they exit 5 at once, and a broken login no longer turns the refusal into a network failure. A permission level
  of `readonly` or `deny` on the command does the same (cli-core 0.343.0).

### Corregido

- **An album wa sends shows on the phone as one album.** It showed as two messages, a photo and a video. Messages
  wa sends now carry a message secret and a reporting token (all but reactions and poll votes), as WhatsApp Web,
  Baileys and mautrix-whatsapp send them, and each file of an album points at the album by the chat id WhatsApp
  delivered it to (the LID when the chat was typed by its phone number). Checked on a phone.
- **Photos and videos wa sends show on the phone.** They never did, as an album or a forward either, while wa's own
  linked devices received them: the message lacked the file's URL. Photos, videos, voice notes, documents and
  stickers now carry it, as WhatsApp's own apps and mautrix-whatsapp send them. Checked on a phone. A message now
  also carries the time its file's key was made, as Baileys sends it, and a document with a caption goes in the
  wrapper WhatsApp's apps use. A file stored before this fix, or one the phone uploaded again, gets a URL built from
  its path when it is forwarded. The URL is kept with the file's keys in the store and is never printed. Engine wire
  change: `url` and `mediaKeyTimestamp` in a file's ref. Engine protocol 41.
- **A chat id works in a query without quotes.** `chat:100000000000002@lid` and `chat:120363000000000001@g.us`
  failed with `query.unsupported-operator`, because the `@` was read as an operator; only the quoted form worked.
  Both forms work now (cli-core 0.375.0, cli-base 0.47.3).
- **`session end` unlinks the device on WhatsApp's side, which it never did before.** Since the first release the
  engine sent the logout without connecting, so every `session end` stopped with "the connection to WhatsApp broke
  before it confirmed the change; it may have gone through — check first", sent nothing and kept the keys. If you
  deleted a profile's keys by hand after that, the device is still linked: remove it on the phone, in WhatsApp →
  Linked devices. `session end` now connects first, then logs out. When WhatsApp refuses the device on connect (logged
  out, or removed on the phone), the keys here are deleted, the command exits 0 and says "WhatsApp had already dropped
  this device". A network failure before the logout is sent keeps the keys; a connection cut after it was sent still
  answers "may have gone through". No engine wire change.
- **A group the owner left is found by its name or any id when a command reads its kept history** (cli-core
  0.368.0): `store export` (also `--output-dir` with named chats), `store status`, `messages context --thread`,
  `messages evidence`, a search's `--chat` and `chat:`, `metadata get`, `chats members`, `chats events`,
  `chats documents`, stats, tags, tasks, conversations, embeddings, pictures and attachments, as `chats show` and
  `messages list` already did. Before, these refused a left group by every name and id. `chats tracking add` and
  `store gaps plan` still refuse it.
- **More of `serve`'s warnings carry a code in its log**, so a script can match the code instead of the sentence: a
  flood wait (`flood_wait`) or a long pace wait (`pace_wait`), both with `counts.seconds`, a held account
  (`account_frozen`, `account_limited`, `account_banned`), a wait that could not be remembered
  (`wait_not_remembered`), a send missing from the send journal (`send_not_journaled`), a recipient list that could
  not be re-keyed or read, and the reply audience and template warnings. The log record holds no sentence, chat id or
  name; the sentence at a terminal is unchanged (cli-core 0.364.0).
- **The first `serve` after an upgrade hands its chat re-keys to the store together**, up to 500 at a time, instead
  of one at a time. On an account with thousands of chats stored by phone number, that start announces a re-key for
  each, and every one was saved as a batch of its own. A re-key that arrives alone waits at most 0.1 s. The store
  saves them in short passes with a pause after each, so another `wa` command run during that start no longer waits
  seconds for it; re-keys left when `serve` stops are one warning, and the next `serve` applies them (cli-core 0.359.0).
- **A group you left, were removed from, or that was deleted is marked left in the store**, so
  `wa <profile> store clear --left` finds it; until now it found nothing. The mark comes from WhatsApp's group
  notice while `serve` or `watch` runs, and from a `wa <profile> chats leave` that succeeds; a `chats join` that gets
  in takes it off (cli-core 0.356.0), and so does WhatsApp's notice that someone added you back (cli-core 0.357.0);
  a group you had archived stays archived. A group left while nothing was connected is not marked. A group marked
  left drops out of `chats list`; `chats show` shows it and says you left it, and its messages stay in the store and
  in search until you clear it.
  Engine wire change: `membershipState` on a pushed chat, `"left"` (protocol 39) and `"member"` (protocol 40).
- **`setup`'s link step is headed "Link this device"** and no longer asks you to scan a QR code before one is
  drawn. The line under the code says where to scan; a narrow terminal shows only the hint to widen it.
- **A terminal too narrow for the QR code no longer asks you to scan it** (cli-core 0.350.0). `session start` and
  `setup` said where to scan in WhatsApp before the code; when the code did not fit, only the hint to widen the
  terminal followed. Now the scan line comes after the drawn code, and a narrow terminal shows only the hint.
- **A one-shot command now saves the history WhatsApp pushes to it.** WhatsApp sends a history push to a linked
  device once. A command such as `messages send` with no `serve` running received it and dropped it. It is now saved
  to the store like the messages queued for it, and the command waits up to 3 seconds at exit for a push still
  downloading (cli-core 0.348.0, `listenHistory`). `session end` ends this quietly; when the phone logs the device out
  mid-command, `wa` says on stderr that history batches arriving were not saved.
- **A group taken out of its WhatsApp community no longer names it in the store.** `wa` saves WhatsApp's notice that
  a group left its community, or that the community was deleted, and clears the group's `parent_chat_id`; its title,
  unread count, member count and last activity stay. Each followed channel's push at connect, and any chat whose
  source does not say, no longer erases a stored unread count and last activity either (cli-core 0.348.0). Engine
  wire change: `unread` and `lastMessageAt` may be absent, and `name` and `participants` too, on that notice. Engine
  protocol 36.
- **A group added to a WhatsApp community names it in the store at once.** `wa` saves WhatsApp's notice that a group
  joined a community and sets the group's `parent_chat_id`, keeping its title, counts and last activity. Before, the
  parent showed only after a live read of that one group.
- **`session start` no longer gives up right after the phone confirms the link.** WhatsApp restarts the connection
  once pairing is done, and wa took the start of that restart for a failure: it said "linked, but could not reconnect
  to WhatsApp in time" and exited 10, the device linked but the history never received, while the phone's linking
  screen hung waiting for it. wa now waits for the new connection, up to a minute, and then receives the history as
  before. Both the QR code and the pairing code went this way. If that new connection fails, wa connects once more
  itself a few seconds later, within the same minute, instead of waiting the minute out. Every other command's wait
  for its connection uses the same loop now, so it no longer spins while the old connection is being closed. When the
  phone has pushed nothing after 20 seconds, `session start` says once that it is still waiting, so the pause does not
  look like a hang.
- **A pushed community no longer loses its mark.** The store replaced a chat's `provider_metadata` whole on every
  push, so a later push that did not say a group was a community took `community: true` off it. A key a push leaves
  out now keeps its stored value, and so does a group's `parent_chat_id` (cli-core 0.346.0). Engine protocol
  35.
- **`inbox` and `review` check `--json=<fields>` against the message summary's fields**, and refuse a name it does
  not have instead of printing empty items. `--brief` and `--full` no longer mention mail (cli-core 0.345.0).
- **`session start` and `setup` link a new profile.** They failed before showing a code with "cannot open the lock
  beside the device store": nothing made the profile's own folder before the engine opened its lock there. The engine
  now makes it, mode 700, before it takes the lock.
- **One pushed event that `wa` cannot handle no longer stops the ones after it.** `serve` and `watch` handle what
  WhatsApp pushes one event at a time, in order. A history push or a live message whose handling failed used to stop
  the queue, so no later history reached the local store until `wa` restarted. Now that event is skipped, a warning
  on stderr names its kind and error code (never its content), the next event goes on, and when `wa` stops listening it
  says how many were skipped if there was more than one. A failure that means the engine or the connection is gone
  still ends the listening, as before.
- **A message that arrives while no `serve` runs is no longer lost.** WhatsApp keeps messages for a linked device
  while it is offline and hands each one over once, to the next connection. When that connection was a one-shot
  command (`messages send`, `doctor --online`, an MCP session), `wa` received the messages and saved none of them. Now
  every connection saves what arrives, and the command waits for those saves before it exits (cli-core 0.343.0). A
  history push that arrives during such a command is saved too (above).
- **A file your phone uploaded again stays downloadable, once its new copy downloaded.** On the phones tried so far
  it does not (see the known limitation under `messages download`). `wa` keeps the new copy's address in the store,
  so a later `messages download` of it no longer asks the phone again, and `messages forward` sends a file that opens
  instead of the expired one. The same holds for `attachments extract --download`, `messages transcribe --local` and the
  picture index (`images embed`).
- **A history push after linking again keeps that address.** The phone pushes each file with the address it had
  before, and the store used to save it over the new one, so the next download asked the phone again. A message the
  store does not hold yet still takes the pushed address.
- **A download your phone could not give back says why, in its `reason`**, not only in its words. A file
  WhatsApp no longer keeps fails, per file in `batch.failures`, with `media.not-on-phone` (the phone has it no more),
  `media.phone-cannot-decrypt` (the phone could not read the request), `media.phone-failed` or
  `media.phone-answer-unreadable` (the phone answered an error), `media.phone-timeout` (no answer in 20 s),
  `media.retry-failed` (the new copy did not download) or `engine.stopped`; branch on those, never on the message.
  A download the phone's new upload served writes one line, `media.reuploaded`, to the engine's log when
  `WA_ENGINE_LOG` is set: the download's answer has no field for it.
- **A new copy that did not download says why.** The failure's message ends with the cause in fixed words: the HTTP
  status WhatsApp answered, a checksum or key that did not match, a file too short, a network error or the time
  running out, and whether the phone gave the expired path back. With `WA_ENGINE_LOG` set, a `media.refetch-failed`
  line adds the first download's cause and the phone's result. A phone that answered an error but still gave a path is tried as before; when that path
  does not download either, the reason is the phone's answer (`media.phone-failed`, `media.not-on-phone` or
  `media.phone-cannot-decrypt`), not `media.retry-failed`, which now means the phone said it uploaded the file.
- **A new copy that no longer matches the message's checksums is checked against the message's key before it is
  refused.** If the phone encrypted the old file again under the same key, `wa` accepts the copy when its MAC
  matches that key, which proves it was encrypted by someone holding the key, and stores the new checksums with the
  new address; a copy whose MAC does not match is still refused with `media.retry-failed` ("the file did not match
  its key"). On the phones tried so far, every new copy was encrypted under a different key and was refused this way
  (see the known limitation under `messages download`).
- **Node 22 no longer prints `ExperimentalWarning: SQLite is an experimental feature`** on every command that opens
  the store. Other warnings still print.
- **`wa mcp --help` and the root help suggest `claude mcp add wa -- wa <profile> mcp`**, where they suggested a
  command without a profile that always failed.
- **The commands page labels `conversations embed`, `conversations build`, `search conversations` and the model
  downloads as sending text to, or reading from, an outside service**, not as changes in WhatsApp.
- **A chat muted for good on the phone is stored as muted**, so `inbox` leaves it out. The history the phone sends
  marks such a mute with an end no clock can read (WhatsApp writes -1 into an unsigned field), and `wa` took that for
  a mute that had already ended. Any end past the year 9999 now reads as muted with no end, as whatsmeow reads it in
  app state. How the phone writes it in history is not yet checked live.
- **A lock another process holds no longer stalls `serve`** (cli-core 0.340.0): the send journal, the request pace
  and `recipients add` used to wait for it by blocking, so every relayed command and the connection's keep-alives
  stopped for up to 5 seconds. They now wait without blocking; the `timeout` (exit 9) is unchanged.
- **`setup` without a terminal no longer waits 5 minutes on a dead connection after the history push** (cli-core
  0.340.0): the steps after it get the usual 30 seconds. At a terminal they stay unbounded.
- **The MCP `messages list` tool no longer offers `topic:`** (cli-core 0.340.0): WhatsApp has no forum topics, and a
  `topic:` term is refused as an unknown field, as on the command line.
- **`chats admins add` has a summary that fits in 80 characters** (cli-core 0.340.0): "make a member an admin, with
  every right"; `--help` still names the seven rights.
- **A late answer from the phone no longer ends the next `messages sync` page early**: each request for older messages
  goes under its own id, and an answer that names an earlier request is saved like any history the phone sends instead
  of being taken for the current page. An empty late answer used to read as the chat's start. This holds if the phone
  names the request by that id, which is not yet checked live; otherwise answers are matched by their chat, as before.
- **A page the phone sends in pieces is filled**: when the phone sends fewer messages than asked, `wa` asks again from
  the oldest one it sent, one second apart, at most three asks and 25 seconds per page; what arrived before a
  timeout is kept.
- **A rate limit or a ban that ends `watch` or `serve`'s feed holds the next command's writes** as a one-shot
  command meeting it would.
- **`images embed` runs inside `serve` when `serve` holds the connection** (cli-core 0.337.0): it
  downloads pictures through WhatsApp, so it is a read from WhatsApp, and its MCP tool has no `offline` input.
- **Model downloads no longer go through a running `serve`** (cli-core 0.336.0): `models text download`, `models
  audio download` and `images models download` fetch from a model host, so they run in the calling process.
- **`wa chats list --json | head` ends quietly** (cli-core 0.328.0): through a running `serve` the client kept
  writing into the closed pipe and printed a stack trace; it now exits 0.
- **The phone-number and agent prompts of `session start` and `setup` go to the run's own stderr**, so a test or an
  embedding program that captures the run sees them.
- **`polls vote` and `polls voters` no longer mention anonymous polls** in their help and their agent tools
  (cli-core 0.328.0): WhatsApp has none.
- **`--json=item.<field>` keeps that field** (cli-base 0.44.0): `--json=item.profile` printed `item: {}`.
- **A query with a `/` that opens a regular expression and never closes it says to quote the value** (cli-base
  0.44.0): `text/plain` now hints `"text/plain"`. The error code and reason are unchanged.

### Novedades

- **`messages list <old id> --offline` finds the chat that id moved to**, and so does every other command that
  names a chat by the phone-number id it had before WhatsApp gave the person a LID. The store now keeps each chat's
  history: its id, title, membership, scope, search visibility and parent, one row per change. A read by an old id
  follows it within the account, also for a chat the account left when the command reads its kept history (cli-core
  0.368.0). Only a move the store
  recorded is followed: one `serve` or `watch` makes from now on, or one they repeat. The engine repeats the moves of
  the last 30 days at each start, so those are recorded at the first `serve` or `watch` start after the upgrade. An
  older move, and a number that was never a stored chat, still read as typed. The store moves to version 25 the
  first time this version opens it. That cannot be undone, so take a copy first (`wa <profile> store backup <file>`).
  `wa` 0.1.0 and older tg and max builds still open the upgraded store and write to it.
- **`wa <profile> store clear --left` lists the chats it would delete**, by id, title and message count, when it
  refuses without `--allow-dangerous`, and after deleting lists what it deleted; `--dry-run` lists them all and
  deletes nothing (cli-core 0.353.0).
- **`wa <profile> chats events <group>` lists who joined, left, was added, removed, promoted or demoted, and each new
  title**, from the local store, without connecting. `wa` keeps the group service messages the phone pushes with the
  history and, under `wa serve` and `wa watch`, each change as it happens; a change seen both ways is kept once.
  `wa watch --events` prints them as `chat_event` lines, and `stats chats show` counts the joins and leaves in
  `members`, where it used to leave them out. Changes from before the link that the phone did not push are not
  there. Engine protocol 33.
- **`wa <profile> messages send <chat> --sticker-file <file.webp>`** sends a `.webp` as a WhatsApp sticker, alone,
  with no text; agents send `sticker_file` through `wa_write` (`command: "messages send"`). It is a message like any
  other: the profile's permissions, the send journal and `--operation-id` apply, and so does the file guard
  (`--allow-any-file` for a file in `wa`'s own folders). A file that is not a WebP, or is larger than 500 KiB, is
  refused before connecting. A sticker to a channel is refused for now.
- **`wa <profile> chats update <group> --remove-photo`** takes a group's photo away; agents send `remove_photo`
  through `wa_write` (`command: "chats update"`). The members see it. It goes through the profile's permissions
  under `chats.update`, as `--photo` does, and is refused beside `--photo` before connecting. The photo goes first: if a
  title, description or setting given with it then fails, the error says the photo was removed.
- **`chats update --photo` and `account update --photo` say they take a `.jpg` or `.jpeg` file**, and refuse a file
  named otherwise, as they already refused one whose first bytes are not a JPEG's, before connecting. The engine still
  checks the photo is a square of 190 to 720 pixels a side.
- **`wa <profile> conversations rebuild`** builds, then embeds on this machine, the chats that changed and the group
  chats never built, or only `--chat`, bounded by `--max-chats` and `--max-chunks`. It sends nothing anywhere.
- **`setup` and `session start` warn about bans before they show the QR code or the pairing code.** The warning
  says that `wa` is an unofficial client, that WhatsApp may ban an account for using one or for bulk or unsolicited
  messages, what `wa` does to keep the risk low, and what not to do. It goes to stderr once per link, in every
  output mode and with `--quiet` too, since it belongs to the code the person is about to scan; stdout and the JSON
  answer are unchanged. In machine mode, a link that fails after this point now has the warning on stderr before the
  error JSON, so read the error from the last line. A device that is linked already, and every later command, prints
  nothing new. The README, the installation and linking pages and the agent skill carry the same warning. The MCP
  page has its own: by default an agent may send up to 30 messages an hour without asking, and how to lower that.
- **`wa <profile> chats mute` and `chats unmute`**: stop a chat's notifications for good or `--until` a time (`2h`,
  `7d`, `2026-09-25T09:00`), and hear it again; agents run both through `wa_write`. It is the account's own
  setting, which WhatsApp syncs to the other devices; nobody in the chat is told (not yet checked live on the phone).
  It is a write and goes through the profile's permissions, under `chats.mute` and `chats.unmute`; a setting for
  `chats.mute` alone still covers both. A device linked minutes ago may not have WhatsApp's settings keys yet: the
  command then answers exit 12 with reason `settings.keys-missing` and says to keep `serve` running a few minutes. A
  channel is muted on the phone.
- **`wa <profile> chats archive` and `unarchive`, `chats pin` and `unpin`, and `chats mark-unread`**: move a chat
  into WhatsApp's archive and back, keep it at the top of the chat list, or mark it unread, on the account's
  devices; nobody in the chat is told. Agents run them too, through `wa_write` (`command: "chats archive"` and the
  rest). `chats pin` pins the chat, not a message (`messages pin` does that). Archiving a chat also
  unpins it. Archive, unarchive and mark-unread name the chat's newest stored message, as `chats delete` does, and
  refuse a chat the store holds nothing of (exit 6); pin needs no message. WhatsApp's apps keep three pinned chats;
  `wa` does not count them. A mark-unread sends no receipt; `chats mark-read` takes the mark off (see Changed).
  Channels are refused. Each answers `settings.keys-missing` as `chats mute` does, and has its own
  permission key (`chats.archive`, `chats.unarchive`, `chats.pin`, `chats.unpin`, `chats.mark-unread`), allowed by
  default. Not yet checked live on the phone.
- **`wa <profile> chats delete` and `chats clear`**: delete a chat, or every message in it, from this account's
  devices; the others in it keep theirs. WhatsApp deletes up to a message it is told of, so `wa` names the chat's
  newest message in the local store, the owner's own or not, and refuses a chat the store holds nothing of (exit 6)
  rather than guess. A message that arrived after the store last heard should stay. `chats clear` deletes starred
  messages too; neither asks WhatsApp to delete the photos and files the phone saved from the chat. Both ask first
  at the default permission level (`chats.delete`, `chats.clear`; `--allow-dangerous` skips the question), are not
  offered over MCP, and answer `settings.keys-missing` as `chats mute` does. The local store keeps the chat's
  messages. Not yet checked live on the phone.
- **`wa <profile> messages star` and `messages unstar`**: star one message so it is easy to find again, or take the
  star off. It is the account's own mark, which WhatsApp syncs to the other devices; nobody in the chat is told. The
  message must be in the local store, since WhatsApp names it by its sender; one the store lacks is exit 6 and
  nothing is sent. A channel's post is starred on the phone. It goes through the profile's permissions
  (`messages.star`, `messages.unstar`), an agent can do it over MCP, and it answers `settings.keys-missing` as `chats
  mute` does. The local store keeps a star set with `wa`, so `messages list <chat> starred:true` and `search
  messages is:starred` find it. While `serve` or `watch` runs, a star set or taken off on the phone reaches the
  store too, and `watch --events --jsonl` prints it as `{ "event": "star", "chatId", "chatTitle", "messageId",
  "starred" }`; the messages the phone pushes after linking keep their stars. The store moves to version 24
  for this the first time this version opens it; `wa` 0.1.0 still opens it. Not yet checked live on the phone.
- **`wa <profile> messages pin` and `messages unpin`**: a message in the local store is pinned for the whole chat; a
  message the store lacks is `not_found`. WhatsApp tells the chat's members about every pin, so each one notifies and
  counts toward the hourly limit; `messages pin` takes no `--notify`, and an agent's `wa_write` call no `notify`.
  `--expire-time 24h`, `7d` or `30d` (MCP `expire_time`) says how long it lasts; without it the pin lasts 7 days, as
  the help says; any other length is `validation_error`, over MCP before it connects.
- **`wa <profile> account privacy show` and `account privacy set`**: who sees last seen (`--last-seen`), the
  profile photo (`--profile-photo`) and the about text (`--about-text`), whether online and last seen are hidden
  (`--hide-online`), whether read receipts go (`--read-receipts`; off also hides others' receipts from the owner, as
  on the phone), who may add the account to groups (`--chat-invites`) and whose calls ring (`--calls`). `show` asks
  WhatsApp each time, and reports a setting kept on the phone as "my contacts except…" as `contacts_except`, which
  `set` refuses; for groups that value is left out. `set` changes only the settings named and answers them all; it
  is a write under `permissions.account.privacy.set`. WhatsApp has no setting for who finds the account by its
  number or who sees the number, so `--find-by-phone` and `--phone-number` are not offered. Refused before anything
  is sent: `--chat-invites nobody` (WhatsApp is reported to refuse it), `--calls nobody`, and `--hide-online` with
  `--last-seen`, which both set last seen. `--calls contacts` sends the value meant as the phone's "silence unknown
  callers" (not yet checked on a real account). `--hide-online off` shows last seen to contacts. `set` sends one
  request per setting: if WhatsApp fails one, those sent before it stay changed, and the error says so; a change cut
  by a dropped connection answers `outcome_unknown` (exit 14), since it may have gone through.
- **`wa <profile> account update` sets the owner's WhatsApp name, about line and profile photo**: `--first-name` sets
  the name people see, with `--last-name` joined to it after a space (WhatsApp keeps one name, so a last name alone is
  refused), and `--description` the "about" line. The name is a setting WhatsApp syncs to the other devices; others
  probably see it only once the phone next comes online, since a device tells WhatsApp its name when it says it is
  online and `wa` never does (not checked live). `--photo` sets the profile photo (not checked live): `wa` takes
  a square JPEG of 190 to 720 pixels a side, as for a group's photo, checked before anything changes. The answer is
  the account with the new name. A device without WhatsApp's settings keys yet answers `settings.keys-missing`, as
  `chats mute` does; the name goes first, then the about, then the photo, and a step WhatsApp refuses after another
  changed says which did. The permission key is `account.update`.
- **`wa <profile> chats update <group> --photo <file>` sets the group's photo.** WhatsApp takes only a square JPEG
  of 190 to 720 pixels a side, and `wa` does not convert one: anything else is refused with `validation_error`
  before WhatsApp is asked, a PNG or WebP by its bytes whatever its name. The photo is set before the title,
  description or settings given with it, so a refused photo leaves the group unchanged, and a `--title` over 25
  characters is refused before the photo is set. If the rest of the change then fails, the error begins "the photo
  was set", keeping its code. It runs under the same permission and hourly limit as the rest of `chats update`.
  `--remove-photo` takes it away (above).
- **A group says which WhatsApp community it is in.** A group linked to a community answers with `parent_chat_id`,
  the community's id; the community itself is a group with `provider_metadata.community: true`. They come with the
  group as WhatsApp gives it: the answers of `chats update`, `chats create` and `chats join`. `wa` also reads them
  from the history the phone pushes, so the local store keeps them and `chats list` and `chats show` show them, and
  follows WhatsApp's notices that a group joined or left a community (see Fixed). Listing a community's groups, and
  linking or unlinking one, are not built.
- **A photo and a video in one send go as an album** (`messages send --photo … --file clip.mp4`): one message that
  announces the album, then each file tied to it. The text is the photo's caption and the answer is the photo's
  message, under the send id. A repeat with the same `--operation-id` after an unknown outcome sends the same message
  ids, which WhatsApp takes as the same messages, as it does for a single send. A document beside a photo is still
  refused. Checked on a phone: it shows as one album.
- **A sent photo carries its preview**: the chat shows a small blurred picture before the download. Not yet for a
  video or a WEBP photo.
- **`wa <profile> metadata get` and `metadata refresh`** read a group's title and description into the store for
  `tags auto`; the group is not changed, and agents get both. A channel in the list answers with an error of its
  own.
- **`tasks agenda` lists what others owe you** (cli-core 0.328.0): `assigned` in JSON and an "assigned — others owe
  you" section hold the open tasks someone else does, oldest first, each with its `assignees`.
- **`wa commands --json` has two new keys** (cli-base 0.44.0): `runnable: true` on a group that runs on its own, and
  `offline: false` on a command that cannot answer offline. A reader that rejects unknown keys must accept them.
- **`wa` follows and reads WhatsApp channels**, the one-way chats whose ids end in `@newsletter`: `chats join
  https://whatsapp.com/channel/<code>` follows one and `chats leave <channel>` unfollows it, both through the
  profile's permissions, and the channel's admins see that you followed. The channels you follow reach `chats list`
  as `kind: "channel"` when `serve` or `watch` connects. `messages sync <channel>` reads its posts into the local
  store from WhatsApp's servers, not from your phone: newest first, 50 at a time. Each post keeps its message id, and
  WhatsApp's number for it is in `provider_metadata.serverId`. Every post's sender is the channel, so a post you
  made shows `outgoing: false`. See [channels](./usage.md#channels).
- **`wa` posts to a WhatsApp channel you run**: `messages send <channel> <text>` asks WhatsApp for your role in the
  channel first and refuses anyone but its owner and admins with `permission_error` (exit 5) before anything is sent.
  The channel's followers see the post at once. Not a reply; a poll, a vote, a forward, an edit or a deletion in a
  channel is refused before anything is sent. A refused post still passes the profile's send permissions first, so
  under `ask` it asks before it is refused. Not yet checked live.
- **`wa` posts a photo, a video, a voice note or a file to a WhatsApp channel you run**: `messages send <channel>
  --photo/--file/--voice <path>`, the text as the caption. The role is asked first, as for a text post, so a channel
  you only follow is refused (exit 5) before anything is uploaded. A channel's files are not encrypted: `wa` uploads
  them as WhatsApp's apps do for channels, and the post carries no file key. One file per post; an album to a channel
  is refused (exit 2). A forward of a channel's file into a chat is refused too (exit 2,
  `media.channel-file-forward`), since it would arrive as a file that does not open. Not yet checked live: that needs
  a channel you own or administer.

## 0.1.0 — 17.10.2026

### Cambios — pueden romper scripts

- **The engine dying during a write answers `outcome_unknown`** (WC-LIFE-9): exit 14, `retry.safe: false`, the
  `operation_id` kept, reason `engine.stopped-mid-write`. It answered `provider_unavailable` (exit 12), which
  invited a retry and a double send. A read cut the same way still answers `provider_unavailable`.
- **Device and account states carry a `reason`** (WC-OUT-15), so an agent branches on it instead of the message:
  `device.in-use` (another `wa` process holds the login: stop it, or run the command through `serve`),
  `engine.stopped`, `client.outdated` (update `wa`) and `device.replaced`, all `provider_unavailable`;
  `device.logged-out` (`authentication_error`); `account.banned` (`permission_error`); `account.rate-limited`
  (`rate_limited`). After WhatsApp ends the connection for one of these, later requests in the same process answer
  with it instead of connecting again. Engine protocol 10.
- **WhatsApp's rate limit and a ban hold the profile's sends** (WC-PERM-18). After WhatsApp asks the account to slow
  down, sends, edits and the other writes counted toward the send limit are refused for 15 minutes and reads go on;
  after a ban, until `wa <profile> doctor --online` connects again. Reactions and read receipts are not held.
  `doctor --online` reports a ban as `standing.state: "frozen"` (it said `banned`, which held nothing).
  `wa <profile> flood clear` lifts either hold. Both lengths are a default the owner may change.
- **`commands --json` marks more commands `mcp: false`** (cli-core 0.326.0, WC-MCP-2): `store`, `server`, `config`,
  `mcp`, `models`, `images models`, `skill`, `runs`, `doctor report`, `upgrade`, `complete`, `commands schema`,
  `account sessions end`, and the commands that change a later run's authority (`recipients`, `chats rules`). The
  MCP tool list `wa mcp` serves is unchanged.
- **In a group tagged `watch-tasks`, any member's direct reply closes a question** (cli-core 0.325.0), with the
  resolution "answered in the group". Before, only your answer closed it; a later message that does not reply to the
  question still closes nothing.
- **A device linked before answers without counts** (WC-OUT-13). `session start --json` leaves out `received`, and
  `setup --json` leaves out `history`, when the profile was already linked: nothing was pushed, so nothing was
  counted. They used to say 0, which read as "the phone pushed nothing".
- **Refusals that need a terminal say so in `reason`** (WC-OUT-15). `session start` and `setup` without a terminal,
  and `session start phone` without one, answer `reason: "input.required"`; `--qr-file` with the phone method names
  `param: "--qr-file"`.
- **No automatic replies** (cli-core 0.324.0). `wa` no longer has `replies`, and `serve` never answers by reply
  rules, even with `permissions.replies.send` at `allow`: WhatsApp bans accounts that answer like a bot, and `wa`
  sends nothing the owner did not ask for. A rules file left in the config folder is ignored.
- **Options WhatsApp has no counterpart for are no longer offered** (cli-core 0.324.0): `--silent` and `--send-as` on
  `messages send`, `messages forward` and `polls create`, `--at-time` on `messages send`, `--anonymous` on
  `polls create`, and the commands `chats send-as` and `messages scheduled`. They were refused before; now they are
  unknown, still with exit 2, and the MCP tools no longer take `silent`, `send_as`, `at_time` or `anonymous`.
- **Commands WhatsApp lacks refuse before connecting** (cli-core 0.324.0): `account update`, `account sessions list`
  and `end`, `chats events`, `chats inspect`, `chats folders *`, `contacts add`, `remove`, `rename` and `import`,
  `messages pin` and `unpin` refuse with exit 2 before connecting to WhatsApp.
- **`watch --events` no longer prints the votes of the phone's history push** (cli-core 0.322.0). They were
  printed as new votes; they are old ones, and the store now saves them with the push, together with their poll and
  dated when each person voted, so an older one never replaces a newer live vote. A script that read history votes
  from `watch` reads `polls voters` instead. Engine protocol 9.
- **An agent never deletes for everyone** (cli-core 0.321.0). Every WhatsApp delete `wa` makes is for everyone, so
  `messages delete` through MCP is refused with `permission_error`, before `wa` connects, whatever the profile's
  level; the owner still has `wa <profile> messages delete --for-everyone`.
- **`mcp --permission <key=level>` only narrows** (cli-core 0.321.0). An override that would give the server more
  than the profile — `readonly` to `allow`, a `deny` to anything — stops it at startup with `validation_error` naming
  the key. To let an agent do more, set the level in the profile. The browser setup no longer starts the server with
  `--permission messages.send=allow`.
- **Tasks open only where something is asked of you** (cli-core 0.318.0). In a one-to-one chat every question you did
  not answer opens one, as before; in a group only a question in reply to your message and a mention of you; in a
  channel or the chat with yourself nothing.
- **`tasks apply` is now `tasks scan`** (cli-core 0.320.0); MCP `tasks_scan`, permission key `tasks.scan`.
- **No setting picks a profile any more** (cli-core 0.319.0). A command names its profile with the first word or
  `WA_PROFILE`. A config file that still has `default_profile` stops a command that names no profile, with the profile
  to type and `wa config unset default_profile`; `wa config set default_profile` is refused. A profile called `default`
  is an ordinary name: `wa default mcp config` names its server `wa-default`, not `wa`.
- **`polls close` and `polls create --revote` are gone** (cli-core 0.317.0): a WhatsApp poll never closes and every
  vote can change. A script that closed a poll or asked for revoting drops that call.
- **`chats admins add` takes no `--can`**: a WhatsApp admin has every right, so it gives them all. A script that
  passed `--can` drops it.

### Seguridad

- **`WA_ENGINE_LOG` no longer writes phone numbers** (WC-SECR-1): every user id (phone, device and hidden-id forms)
  and any other long run of digits is masked before a line reaches the file.
- **A release from GitHub Actions publishes the engine packages validation built and tested** (WC-REL-12): it checks
  each against the SHA-256 that validation recorded, and builds nothing again. This first release was published from
  the maintainer's machine, which builds them itself.
- **`WA_READ_ONLY` also stops linking and unlinking the device**: `session start` and `setup` refuse to link a new
  device, and `session end` refuses to log out, with `permission_error`.
- **An interrupted or timed-out login closes the engine and removes its QR image**, instead of leaving both behind.
- **The account name shown after linking is printed as plain text**, never as terminal control codes.
- **Media keys stay inside the client**: internal attachment references stay out of live-event, JSON and MCP output
  (cli-core 0.315.0).
- **Invite links must name WhatsApp's exact invite host**; unrelated URL prefixes are refused before connecting.
- **WhatsApp state is safe from the other messengers' uploads** (cli-core 0.314.0), and a running server's read-only
  lock holds when a command is relayed to it.
- **The Go engine builds with Go 1.26.9 and `golang.org/x/net` 0.60.0**, clearing the affected runtime and
  networking advisory paths while retaining the current Go release branch.

### Corregido

- **`session end` no longer runs through a running `serve`**: it logged out `serve`'s own connection and then
  deleted the device keys under it. It now refuses with `provider_unavailable`, reason `device.in-use` (exit 12),
  and says to stop `serve` first (`wa <profile> server stop`, or Ctrl+C).
- **The command reference no longer says `defaultProfile` in the config file picks a profile** (WC-ACCT-1): no
  setting does; the first word or `WA_PROFILE` names it.
- **Refusals name the whole command to run next**: `wa <profile> chats list`, `wa <profile> serve` and
  `wa <profile> session start`, where they said only `chats list`, `serve` or `session start`.
- **No `messages sync` advice `wa` cannot follow** (cli-core 0.322.0): where a command points at the store's gaps it
  names `messages sync <chat>` for one chat, never `--all`.
- **`wa upgrade`'s "held back" hint names the package and keeps pnpm's release-age exemption** (cli-core 0.320.0).
- **An agent's `chats members list` and `chats send-as` follow their own permission keys**, `chats.members.list` and
  `chats.send-as`, so a deny on those keys reaches the MCP agent too (cli-core 0.321.0).
- **A reply names the quoted message's sender and carries its text** when the local store holds that message, so
  phones show the quote instead of "unavailable"; a reply to one the store lacks still goes, with the message's id
  alone.
- **An edit keeps the message's own time**: one that `serve` or `watch` hears keeps the message's time, reply and
  reactions in the local store; before, it took the edit's time as the message's.
- **Tests on Windows check file access rules** instead of Unix mode bits. Group administration tests verify
  stranger refusals and unsupported changes before writes.
- **The search and query language pages said the file fields find nothing**; `has:file`, `filename:`, `mime:` and
  `content:` work on every message stored since `wa` handled files. The README and the docs start page no longer list
  files and group administration as coming next.
- **Release and monthly source checks include the Go engine**, using its module toolchain. Local tests resolve the
  shared TypeScript config directly so they run in isolated worktrees.

### Novedades

- **`wa <profile> flood clear`** (cli-core's, as in tg and max): forgets the waits WhatsApp asked for and lifts the
  hold on writes. The refusal during a hold already named it; `wa` did not have it.
- **`session`, `session start`, `session end` and `setup` carry `mcp: false`** in `commands --json` (WC-CMD-21):
  linking waits for a person and unlinking removes the owner's device, so neither will be offered to an agent once
  MCP tools are built from commands. `setup` and `upgrade` list examples there too (WC-CMD-24).
- **The engine packages are GPL-3.0-only**: `@wirecat/whatsapp-engine-*` and the `engine/` folder they are built
  from, because the engine links `go.mau.fi/libsignal` (GNU General Public License 3.0). Each package carries the
  GPL text as `LICENSE` and a README that points at the commit it was built from. `@wirecat/whatsapp-cli`
  stays Apache-2.0: it runs the engine as a separate program over stdin and stdout, and its package never carries
  the engine.
- **Each engine package carries `THIRD_PARTY_NOTICES`**: the licence of every Go module the engine links and of Go
  itself, with where each module's source is. whatsmeow and `go.mau.fi/util` are under the Mozilla Public License
  2.0 and `go.mau.fi/libsignal` under the GNU General Public License 3.0, all unmodified.
- **Tasks have assignees** (cli-core 0.320.0): `tasks add` and `tasks plan` take `--assignee sender` (whoever sent
  the message) or `--assignee person:<id>`; `none` clears it. `tasks list "assignee:any state:open"` is what others
  owe you.
- **`wa <profile> tags add --chat <group> watch-tasks`** records every question in that group as a task, whoever it
  is for.
- **Poll votes are counted**: `serve` and `watch` keep each person's newest vote, from the phone's history push and
  as votes arrive (`watch --events` prints them), so `polls show` counts the answers and says which you chose, and
  the new `polls voters` lists who voted for what. A poll made with `polls create` is kept in the local store, so it
  can be shown and voted on. Engine protocol 8; cli-core 0.317.0.
- **Commands while `serve` runs**: a send, an edit, a reaction, `watch`, `wa <profile> mcp` and every other command
  that connects run inside a running `serve`, on its one connection, instead of being refused. Permissions and the
  send guard still apply; a write at `ask` needs `--yes`. On Windows they do not go through `serve`.
- **The foundation**: the shared cli-core commands over a WhatsApp adapter that reads from the local store, an
  engine contract, and the same linters, checks and CI as tg-cli and max-cli.
- **Older history from the phone**: `wa <profile> messages sync <chat>` asks the phone for the 50 messages of a chat
  before the oldest one the local store holds, page after page, and waits up to 30 seconds for each answer (engine
  protocol 5; cli-core 0.316.0). `--all` is refused: WhatsApp has no chat list to walk.
- **More group settings**: `chats update --only-admins-send`, `--only-admins-edit-info` and `--disappear-time`
  (24h, 7d or 90d, the times WhatsApp offers; `off` keeps messages). A group's answer shows them in `settings`
  instead of `provider_metadata`. Engine protocol 7.
- **The WhatsApp engine**: `wa` connects through a Go program built on whatsmeow, started for each command that
  connects and stopped when it ends. One command at a time may connect a profile; a second is told which one holds it.
- **Installs with its engine**: `npm install --global @wirecat/whatsapp-cli` also installs the engine for your system,
  a small package of its own, for Linux, macOS and Windows on x64 and arm64. `WA_ENGINE` still runs another one. A
  global install also installs the agent skill and, on Windows, puts `wa` on the user's PATH, as tg does.
- **`wa <profile> session start [qr|phone]`** links the profile by QR code or pairing code and keeps the history the
  phone sends right after linking. **`session end`** unlinks the device and deletes its keys.
- **Changing messages**: `messages edit` (your own, within WhatsApp's 20 minutes), `messages delete --for-everyone`
  (your own, or another's in a group you administer), `reactions add` and `reactions remove`, and `chats mark-read`
  and `--mark-read`, which send a read receipt only when asked. Each needs the message in the local store, which
  `serve` keeps filled; WhatsApp addresses a message by its sender. Deleting for you alone is not built yet.
- **Files**: photos, videos, voice notes, audio, documents and stickers arrive as attachments, with places and contact
  cards named; `messages send --file`, `--photo` and `--voice` send one file with its caption; `messages download`
  saves a stored message's file; `messages transcribe --local` reads a voice note with a model on this machine
  (`wa models`); `messages forward` sends a stored message again, marked forwarded, file included; `wa images` searches
  pictures by what they show. The engine protocol is now 3.
- **Groups and people**: `chats create`, `join`, `leave`, `update` (name, description, admin-only adds, join
  approval), `chats link show|reset`, `chats members add|remove`, `chats admins add|remove`, `chats requests
  list|accept|decline`, `contacts profile`, `contacts block|unblock`, `contacts lookup` and `contacts sync` (the
  phone's address book), and `doctor --online` now connects to check the account. Group changes go through the send
  guard like a send; adding people is refused for anyone not in the address book or written to before, since
  WhatsApp bans accounts that add strangers. A number lookup is one per call, one every 10 seconds per profile.
  Engine protocol 4.
- **Formatting and polls**: `messages send --md` and `messages edit --md` write Markdown as WhatsApp's own marks
  (bold, italic, strike, code, quotes; a link becomes its label and address; underline and spoilers become plain
  text). `polls create` (one answer or `--multiple`), `polls show` and `polls vote` (`--retract` too) work on polls
  in the local store. Engine protocol 6.
- **`wa <profile> setup`** is the guided first run, as in tg: it checks this computer, links the device or reuses it,
  reads the account and five chats from the local store, and installs the agent skill (`--agent`). Agents use
  `--qr-file`.
- **`wa upgrade`** installs the newest version with the package manager that installed `wa` and restarts running
  servers; a daily line on stderr says when a newer version exists.
- **`wa doctor`** reports whether the engine program is found, whether the device keys exist with private file
  modes, and who last held the device's lock and whether that process still runs.
- **Documentation like tg's**: pages on linking and profiles, the local store, search and its query language,
  groups, people, MCP and the browser, permissions, limits, the CLI contract, diagnostics and recipes, each limited
  to what WhatsApp can do today. The agent skill (`wa skill show`) is rebuilt on tg's: setup without a terminal,
  the traps, the exit codes, and what one connection per device means for an agent.
- **A page on file attachments** ([docs/attachments.md](./attachments.md)): sending one file per message, what the
  local store keeps, downloading, forwarding, voice notes as text with a model on this machine, and reading the text
  of files for `content:` search. The README gains tg's sections on linking and profiles, groups you run, limits
  and the list of pages.
