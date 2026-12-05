---
title: "Historial de cambios"
---

Cambios destacados de `@wirecat/asterisk-cli`. Una sección por versión, la más reciente primero.

## 0.17.1 — 04.12.2026

### Corregido

- **`meetings transcribe --offline` rechaza un perfil configurado para transcribir con un servicio**, antes de leer o
  enviar ninguna grabación (`offline.refused`), e indica `pbx office config set transcribe_engine local` para
  transcribir en este ordenador. Antes, `--offline` seguía enviando el audio al servicio (cli-core 3.12.10).

## 0.17.0 — 03.12.2026

### Añadido

- **`transcribe_url` indica tu propio servicio de transcripción** para un perfil: https, o http simple solo en este
  ordenador. Consulta [transcripción en la nube](./installation.md#cloud-transcription).
- **El ajuste de voz compartido de WireCat se aplica a Asterisk.** `wcat models speech set openai …` elige el servicio
  de transcripción para todas las herramientas de WireCat; cada uno de los tres ajustes que un perfil no define sale
  de él. Un fallo dice si el valor vino del ajuste compartido o del perfil, y su arreglo funciona en ese nivel.

### Corregido

- **Una llamada que falla dice qué hacer.** `meetings transcribe` ahora funciona sobre el motor de transcripción
  compartido de cli-core, como Beeline y Zoom: cada llamada fallida lleva `engine` (quién escuchó el audio) y `fix`
  (el comando exacto que arregla la causa, o `null`), con la misma redacción. Una clave rechazada, la falta de saldo,
  un modelo desconocido o un servicio inalcanzable detienen la ejecución ahí con `stopped: true`, en lugar de hacer
  fallar cada llamada siguiente; `remaining` cuenta todas las llamadas que no se intentaron.
- **El comando de la clave no cambia nada más.** Una clave que falta o se rechaza indica
  `wcat models ai keys set <address>`, que guarda solo la clave; para la dirección propia de OpenAI, `OPENAI_API_KEY`
  sigue sirviendo para una ejecución.
- **Solo el propietario cambia `transcribe_engine`, `transcribe_model` y `transcribe_url`.** Si un agente lo intenta,
  por MCP o en un terminal, se le rechaza.

## 0.16.2 — 03.12.2026

### Corregido

- **Usa `@wirecat/cli-core` 3.12.0 y `@wirecat/cli-base` 3.2.5.** El almacén pasa a la versión 89, que añade
  notificaciones, así que `pbx` sigue leyendo un almacén que otra herramienta de WireCat con 3.12.0 ya movió. Una
  sincronización lanzada por WireCat Desktop imprime su progreso, que Desktop muestra.

## 0.16.1 — 03.12.2026

### Corregido

- **Basado en @wirecat/cli-core 3.9.0 y @wirecat/cli-base 3.2.1** (eran 3.6.3 y 3.1.4).
- **Las horas se muestran en la zona horaria de tu ordenador, con el desfase** (cli-core 3.9.0). Las líneas de texto
  imprimían las horas guardadas en UTC sin marca. Ahora se leen `2026-01-15 00:30 +01:00`, y una fila `--compact` da
  la fecha completa con su año. Una respuesta `--json` conserva cada campo UTC y añade `<field>_local` al lado, como
  `started_at_local`, con la zona en `meta.timezone`.
- **La primera pantalla de `--help` es más corta y envía primero a los agentes a `pbx skill show`** (cli-core 3.9.0).
  Una búsqueda con más resultados y sin página siguiente dice `# more: change the words`.
- **La skill envía «qué dijo quien llamó» primero a `wcat`.** Un agente elige una skill por su descripción, y la
  anterior reclamaba para `pbx` cualquier pregunta sobre las llamadas de la empresa. La descripción ahora deja a `pbx`
  importar, transcribir, contar y marcar llamadas, y envía la búsqueda de lo dicho a `wcat search all`. La búsqueda y
  las lecturas propias de `pbx` siguen siendo la alternativa sin wcat.
- **La skill del agente envía las búsquedas primero a `wcat` y da la lectura habitual en seis pasos.** Dice que
  `wcat search all` busca en las llamadas junto con el correo, los chats y las notas, y deja a `pbx` importar,
  transcribir, contar y marcar llamadas. Ya no dirige al agente a todo el árbol de `commands --json`.

## 0.16.0 — 30.11.2026

### Añadido

- **`pbx store migrate`, `pbx store info` y `pbx store recover`.** Una búsqueda que encuentra el almacén local por
  detrás de esta versión dice que ejecutes `pbx store migrate`, y este CLI no tenía ese comando. Un almacén dañado
  ahora indica `pbx store
  recover`.

### Corregido

- **Basado en @wirecat/cli-core 3.6.3 y @wirecat/cli-base 3.1.4** (eran 3.4.0 y 2.1.0).
- **Una búsqueda nunca escribe en el almacén local**, así que también se busca en un almacén en el que este CLI no
  puede escribir. Un comando que escribe indexa lo que guardó al cerrar el almacén.
- **`session end` después de `session start --credential-storage file` borra `credentials.json`** cuando tenía el
  último inicio de sesión. Antes quedaba como `{}`. Un archivo que aún tiene el inicio de sesión de otro perfil se
  conserva.
- **Las comprobaciones de la versión siguen pasando después del 11.12.2026.** La auditoría de cli-base 2.x nombraba
  diferencias compartidas con fecha 27.11.2026, que cli-base 3.1.4 ya revisó.
- **Una apertura de solo lectura ya no construye índices**, así que la primera búsqueda tras una actualización lee el
  almacén tal como está.

## 0.15.0 — 29.11.2026

### Corregido

- **La ayuda de `meetings show` y `meetings transcript` ya no envía al agente a wcat** (cli-core 3.3.0, era 3.2.0).
  Terminaba con «record it with `wcat facts add` or `wcat memories add`». pbx responde solo sobre sus propias
  llamadas.

### Seguridad

- **La búsqueda por significado ya no deja que ONNX Runtime informe a Microsoft** (cli-core 3.4.0, era 3.3.0). ONNX
  Runtime de Microsoft ejecuta los modelos de significado una vez que `pbx models download` lo instaló. Su telemetría
  de uso está activa por defecto: en Linux y macOS guardaba un id de dispositivo y una cola de eventos en
  `~/.cache/Microsoft/DeveloperTools/.onnxruntime/` (macOS:
  `~/Library/Application Support/Microsoft/DeveloperTools/.onnxruntime/`) y enviaba eventos de uso a Microsoft. pbx
  ahora la desactiva antes de que se cargue el runtime. Una carpeta escrita antes de esta versión se queda hasta que la
  borres. Medido antes y después en
  [cli-testing](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/onnx-telemetry/README.md).

## 0.14.0 — 29.11.2026

### Cambiado — puede romper a quien llama

- **cli-core 3.2.0.** `pbx_tools_search` da como máximo 5 coincidencias, con los argumentos completos para las 2
  primeras y sin el esquema `output` (`schema: true` con un nombre exacto lo da). Una coincidencia muestra
  `availability` solo cuando el comando está rechazado o pregunta antes. Un listado sin palabras pone los comandos de
  mantenimiento (config, inicio de sesión, el almacén, doctor y similares) en un solo grupo `service`.

## 0.13.0 — 28.11.2026

### Añadido

- **WireCat Desktop lee de pbx su inicio de sesión, su puerto MCP y sus llamadas.** El manifiesto (`pbx --wcat-describe`)
  ahora indica el puerto del servidor MCP, 8763, las tres formas de iniciar sesión (un archivo Master.csv, MySQL o
  PostgreSQL, con la contraseña de la base de datos escrita en stdin) y el nombre de proveedor `asterisk`, así que
  Desktop abre la llamada de un cliente con `meetings show` y `meetings transcript`. Basado en `@wirecat/cli-base`
  1.2.0.

### Corregido

- **El paquete de asterisk es más pequeño: ya no lleva su propia copia de cli-core.** Basado en @wirecat/cli-core 3.0.0
  y @wirecat/cli-base 2.1.0. Necesario para la versión 79 del almacén de WireCat (memo pasó a ser wcat).

## 0.12.0 — 27.11.2026

### Cambios — pueden romper scripts

- **Basado en cli-core 2.0.0.** El almacén migra a la versión 78 al abrirse por primera vez: los agentes pasan a ser
  `agent:<id>` y los bots remitentes `bot:<id>`. Cuando una herramienta 2.0 abre el almacén, una herramienta 1.x lo
  rechaza, así que actualiza todos los CLI de WireCat a la vez.
- **Las llamadas de un perfil nuevo son de trabajo.** pbx guardaba una cuenta nueva como personal, y beeline como de
  trabajo. Ahora los dos la guardan como de trabajo, así que una búsqueda de trabajo (`search all` de b24) encuentra
  las llamadas. Una cuenta ya guardada conserva el ámbito que tiene.

### Corregido

- **Una grabación MP3, Ogg o FLAC se transcribe hasta 640 MB, no 64 MB.** La decisión del propietario del 27.11.2026
  subió esos límites unas diez veces. El límite de una hora por grabación se mantiene. Un archivo así se lee entero en
  memoria.
- **El almacén del perfil se abre con `openProfileStore` de cli-core.** pbx tenía su propia copia. Una lectura sigue
  encontrando una cuenta que guardó una versión anterior, también con `PBX_READ_ONLY`.
- **`bin/release` vuelve a ser el de cli-template.** La copia antigua subía la versión menor para las correcciones y
  necesitaba una sección `## Unreleased` junto a los fragmentos `changes/`.

## 0.11.0 — 25.11.2026

### Corregido

- **Una lectura con `PBX_READ_ONLY` no crea ningún almacén.** Antes de cualquier sincronización, una lectura como
  `meetings list` abría el almacén compartido para escribir y creaba `wirecat.db`. Ahora responde desde un almacén
  vacío en una carpeta temporal, como hace beeline. Un almacén que necesita una migración se rechaza bajo ese bloqueo,
  no se migra.
- **El almacén se abre con `openAppStore` de cli-core.** pbx tenía su propia copia. Nada cambia para el usuario: el
  almacén, su entrada de proveedor y la apertura de solo lectura funcionan como antes.

## 0.10.0 — 25.11.2026

### Cambios — pueden romper scripts

- **Basado en cli-core 1.0.0 y cli-base 1.0.0.** El almacén migra a la versión 73 al abrirse por primera vez: cuando
  una herramienta 1.0 lo abre, una herramienta 0.x lo rechaza, así que actualiza todos los CLI de WireCat a la vez. La
  excepción de lint para el comando corto `pbx` desaparece: cli-base 1.0 lo acepta junto a `wcat-pbx`.

## 0.9.0 — 19.11.2026

### Añadido

- **`pbx <profile> account remove` cierra la sesión de un perfil y lo olvida en este ordenador.** Olvida la contraseña
  guardada de la base de datos o de SFTP y los ajustes del perfil. `--keep-data` deja sus llamadas en el almacén, donde
  la búsqueda las sigue encontrando, y `--delete-data` las borra. Pregunta antes o acepta `--yes`, y `--dry-run` muestra
  lo que quitaría. Por qué: WireCat Desktop elimina una cuenta con este comando, y pbx solo podía cerrar la sesión con
  `session end`. La contraseña sigue siendo válida en el servidor: solo el dueño del servidor la cambia.

### Cambios — pueden romper scripts

- **La entrada del MCP Registry pregunta qué perfiles servir.** Antes iniciaba `mcp serve --profiles all`, así que un
  cliente que instalaba el servidor desde el registro llegaba a todas las cuentas del ordenador sin que el dueño las
  eligiera. Ahora `--profiles` es un argumento obligatorio con el ejemplo `personal`: el cliente pide un perfil, una
  lista separada por comas o `all`. Por qué: una CLI nunca elige una cuenta por el dueño
  ([WC-MCP-9](https://github.com/WireCatLabs/cli-base/blob/main/docs/standards/mcp.md#wc-mcp-9--a-server-serves-the-profiles-it-is-told-with-one-connection-for-each)). Ten en cuenta: un cliente configurado con la entrada antigua mantiene `--profiles all` hasta que lo
  configures de nuevo. Un servidor añadido a mano o con `mcp config` no cambia.

### Corregido

- **WireCat Desktop puede eliminar una cuenta de pbx.** El manifiesto que lee Desktop (`contracts/wirecat.json`) ahora
  nombra `account remove` y `session end`.

## 0.8.0 — 17.11.2026

### Cambios — pueden romper scripts

- **`meetings transcribe` devuelve el mismo informe que las otras CLI de telefonía (beeline, b24).** La duración del
  audio es `audio_ms`, en milisegundos (antes `audio_seconds`). Cada llamada fallida tiene su `ref`. Una llamada sin
  grabación aparece en `failed` con el motivo `recording.missing`, y `without_recording` ya no existe.

## 0.7.2 — 16.11.2026

### Corregido

- **Una llamada muestra su dirección, el empleado y el número de quien llama en `memo context` y WireCat Desktop.**
  `pbx` los guardaba solo en los detalles de la llamada, así que otras herramientas mostraban la llamada como un
  título sin más. Una llamada sincronizada antes de esta versión los recibe en una sincronización que la vuelve a
  leer: `pbx office meetings sync --since-time <the first call's date>` (la fecha de la primera llamada). Una llamada
  interna, entre dos extensiones, no tiene ninguno. Consulta [lo que obtienes de cada
  llamada](./usage.md#what-you-get-from-each-call).

## 0.7.1 — 16.11.2026

### Corregido

- **Una sincronización ya no imprime el aviso sobre `asterisk.users`.** Cuando el usuario de una base de datos MySQL
  no puede leer la tabla `asterisk.users` de FreePBX, como en un Asterisk sin FreePBX, cada sincronización decía que
  no se leyeron los nombres de las extensiones, también la programada (cron). Ahora la comprobación de
  `pbx office setup`, `session start` y `session status --check` imprime el aviso una vez, donde estás mirando, y la
  sincronización no dice nada. Si das el permiso más tarde, la siguiente sincronización lee los nombres. Consulta
  [nombres de las extensiones](./installation.md#names-of-the-extensions).
- **La documentación dice que WireCat Desktop reproduce la grabación de una llamada.** Desktop la reproduce en la
  ficha de la llamada cuando la carpeta de grabaciones está en este ordenador, y el enlace que imprime
  `meetings show` abre la llamada. Una grabación que `pbx` lee por SFTP se queda en la centralita.

## 0.7.0 — 16.11.2026

### Añadido

- **`pbx office setup` conecta un perfil pregunta a pregunta, y WireCat Desktop muestra las mismas preguntas.**
  Pregunta dónde están los registros de llamadas (Master.csv, MySQL o MariaDB, PostgreSQL), si los archivos están en
  este ordenador o en la centralita por SFTP, la base de datos a través del servidor SSH de la centralita cuando solo
  escucha allí, la carpeta de grabaciones y los países de las líneas telefónicas. Lee la última hora de llamadas para
  comprobar las respuestas, la misma comprobación que `session start`, y guarda los ajustes y las contraseñas solo
  cuando funciona. Una contraseña o un ajuste rechazados lo devuelven al paso que los tiene. `setup show --json`,
  `setup apply --dry-run` y `setup run apply --answer-stdin` dan las mismas preguntas a WireCat Desktop, en inglés,
  ruso y español. Consulta [instalar y conectar](./installation.md#connect-from-the-terminal).
- **Un servidor cambiado nunca recibe la contraseña antigua.** Cuando `setup` cambia un servidor de base de datos,
  SSH o SFTP, su puerto, su usuario o la fuente, una contraseña vacía se rechaza (`validation_error`, `param` nombra
  el campo) en lugar de probar la guardada en el sitio nuevo.
- **Un perfil sin conectar señala `setup`.** El mensaje de un perfil que nunca se conectó, y la primera pantalla de
  `pbx`, nombran `pbx <profile> setup`.
- **`extension_names` da nombre a los empleados que nunca hacen una llamada.** Se define como
  `101=Anna Smirnova,103=Vera Orlova`, o en `pbx office setup` y WireCat Desktop. Antes, una extensión solo recibía
  nombre del identificador de llamada de una llamada que hizo, así que `stats calls show` mostraba como un simple
  número a un empleado que solo atiende. Un nombre de aquí gana. Consulta
  [nombres de las extensiones](./installation.md#names-of-the-extensions).
- **Los nombres de las extensiones del propio FreePBX.** En el MySQL de FreePBX, `pbx` lee `asterisk.users` con el
  mismo usuario de la base de datos, solo las dos columnas `extension` y `name`, así que el administrador da permiso
  sobre esas columnas y nunca sobre las contraseñas de los teléfonos de la misma tabla. Un usuario sin ese permiso
  sincroniza como antes; cada sincronización imprime un aviso. El orden: `extension_names`, después FreePBX, después
  el identificador de llamada.

### Cambios — pueden romper scripts

- **`phone_region` también acepta una lista.** El flujo de configuración guarda los países elegidos como lista
  (`["RU","ES"]`), y `config set phone_region es,ru` ahora también. Un texto separado por comas definido antes se lee
  como antes.

### Corregido

- **Una sincronización ya no pierde el nombre de una extensión en una llamada que vuelve a leer.** Si los registros
  leídos esta vez no tenían ninguna llamada que nombrara la extensión, la llamada se quedaba sin nombre para ella;
  ahora conserva el nombre con el que se guardó.

## 0.6.1 — 16.11.2026

### Corregido

- **`session start` ya no espera para siempre ante una tubería que sigue abierta.** Lee una línea por cada contraseña
  que necesita y se detiene ahí, así que un programa que deja stdin abierto tras la última contraseña, como hacía
  antes WireCat Desktop, recibe su respuesta. Una tubería que no envía nada se rinde a los 30 segundos con «no
  password was given».
- **Un perfil que nunca se conectó lo dice.** `meetings sync` y los demás comandos que leen la centralita ya no piden
  `cdr_csv_path` a un perfil sin ajustes de fuente propios. Dicen que el perfil no está conectado, señalan
  [instalar y conectar](./installation.md) y listan los perfiles de este ordenador. Un perfil que eligió
  `cdr_source csv` sigue recibiendo el nombre del ajuste que falta. El motivo sigue siendo `source.not-configured`.
- **La documentación:** la página de problemas nombra el motivo `network.failed`, como lo da el error; las páginas de
  ajustes y de seguridad tienen índice; el servidor MCP, el registro de ejecución y los archivos de este ordenador
  tienen sus propias secciones en la página de seguridad, fuera de «Grabaciones y consentimiento»; dos fragmentos de
  código ya no se parten entre dos líneas.

## 0.6.0 — 15.11.2026

### Añadido

- **`stats calls show` cuenta las llamadas guardadas.** Da las llamadas por dirección y resultado, por empleado, por
  hora y por día. También da las llamadas entrantes perdidas, si se devolvió la llamada al cliente, y las llamadas
  cortas. Solo lee el almacén local. Consulta [un informe de la semana](./usage.md#a-report-of-the-week).
- **`search meetings` encuentra una llamada por lo que se dijo.** Busca por palabras, y con `--model embeddinggemma`
  también por significado, con un modelo de texto en este ordenador (un programa que compara el significado de las
  frases). `meetings embed --yes` prepara antes los datos de
  búsqueda, un lote por ejecución. `models list` y `models download` ahora también ofrecen los modelos de texto.
  Consulta [encuentra llamadas por su significado](./usage.md#find-calls-by-what-was-meant).
- **`tags add`, `tags remove` y `tags list` etiquetan llamadas.**
  `tags add complaint --matching "refund OR complaint"` etiqueta cada llamada que encuentra la búsqueda. Una nueva
  ejecución etiqueta solo las nuevas. `--meeting <id>` etiqueta una llamada. Consulta
  [etiqueta todas las llamadas sobre devoluciones](./usage.md#mark-every-call-about-refunds).
- **Una base de datos que solo escucha en la centralita se alcanza por el SSH de la centralita.** Define
  `db_ssh_host`, `db_ssh_user` y un archivo de clave en `db_ssh_key_path`, o una contraseña. Antes, la clave del
  servidor se fija en `db_ssh_host_key`. `pbx` abre el túnel SSH (una conexión a la base de datos a través del acceso
  SSH del servidor) en cada comando y lo cierra después. Consulta
  [una base de datos detrás del SSH de la centralita](./installation.md#a-database-behind-the-phone-systems-ssh).
- **Un perfil puede guardar más de una contraseña.** Un perfil es el nombre que das a la conexión con la centralita.
  Un perfil de base de datos también puede entrar con contraseña en SFTP (transferencia segura de archivos por SSH) o
  en SSH. `session start` pide cada contraseña que necesita. Si se pasan por una tubería, van una por línea. Se
  guardan en la única entrada del perfil en el llavero (donde el sistema guarda las contraseñas).
- **Transcripción en la nube, de perfil en perfil.** `config set transcribe_engine openai` envía la voz de las
  grabaciones a OpenAI en lugar del modelo local, con la clave en `OPENAI_API_KEY`. Antes de que salga el primer
  fragmento, la ejecución dice adónde va el audio. Sigue desactivada salvo que la activen los ajustes del propio
  perfil. Consulta [transcripción en la nube](./installation.md#cloud-transcription).
- **`meetings show` imprime en la terminal un enlace de WireCat Desktop a la llamada**, `wirecat://open/v1/meeting/…`.
  Abrirá la llamada cuando Desktop admita enlaces a llamadas.
- **`meetings show` nombra el archivo de cada grabación en este ordenador** en `local_path`, para que WireCat Desktop
  pueda reproducirla. Es `null` cuando la grabación se lee por SFTP. Esto llega con cli-core 0.668.0.
- **Master.csv y las grabaciones de cualquier tamaño por SFTP.** Se leen por partes, y una conexión que se corta se
  vuelve a abrir donde se paró. Una grabación de la centralita se copia en un archivo temporal privado mientras se lee,
  y se borra después. Una grabación WAV, GSM o M4A de cualquier tamaño se transcribe, hasta una hora de audio.
- **Una grabación estéreo WAV, GSM o M4A conserva sus dos canales.** Así `recordings_channels` nombra a quien llama y
  al empleado en cada línea también en estos formatos.

### Cambios — pueden romper scripts

- **Una llamada estéreo WAV, GSM o M4A se transcribe como dos canales.** Sus líneas dicen `Channel 1` y `Channel 2`,
  o los nombres que da `recordings_channels`. Antes eran un solo texto mezclado. `meetings transcribe --replace` lo
  hace con las llamadas ya transcritas.
- **Una grabación MP3, Ogg o FLAC puede ocupar hasta 64 MB,** no 256 MB. Eso es más de una hora con la calidad
  telefónica habitual, y una grabación de más de una hora nunca se transcribía.
- **El registro de ejecución nombra las peticiones a la base de datos `sql.connect`, `sql.columns` y `sql.rows`,** no
  `cdr.connect`, `cdr.columns` y `cdr.rows`. Si la base de datos no responde a tiempo, el motivo ahora es
  `db.timeout`, y si no se puede alcanzar, `network.failed`.

## 0.5.0 — 14.11.2026

### Añadido

- **Una transcripción puede nombrar quién dijo cada línea.** Define `recordings_channels` como `caller,employee` o
  `employee,caller`, según cómo graba los dos lados tu plan de marcación (las reglas que dirigen las llamadas). Así
  cada línea de una grabación estéreo MP3, Ogg o FLAC nombra a quien llama por nombre y número, o al empleado por
  extensión y nombre. Sin el ajuste, las líneas dicen `Channel 1` y `Channel 2`, como antes.
  `meetings transcribe --replace` pone los nombres en las llamadas ya transcritas. Una llamada importada por una
  versión anterior recibe el número de quien llama en sus líneas solo cuando una sincronización la vuelve a leer. Por
  eso, antes de `--replace`, ejecuta `meetings sync` con `--since-time` en tu primera llamada. Una grabación WAV, GSM
  o M4A sigue siendo una sola pista mezclada. Consulta [transcribe](./installation.md#transcribe).
- **Master.csv de cualquier tamaño.** Un `Master.csv` en este ordenador o en una carpeta montada se lee línea a
  línea. Así un archivo de más de 512 MB ya no se rechaza, y solo quedan en memoria las llamadas que necesita una
  sincronización. Por SFTP se sigue leyendo entero, hasta 512 MB.
- **Grabaciones de una hora en WAV, GSM y M4A.** Estas grabaciones pueden ocupar hasta 2 GB, en lugar de 256 MB, así
  que se transcribe una hora de WAV estéreo a 48 kHz. Toda grabación sigue pudiendo durar hasta una hora, y MP3, Ogg
  y FLAC ocupar hasta 256 MB.
- Los metadatos de una llamada guardan el número de quien llama como `client`, con la misma forma que en su título.

### Cambios — pueden romper scripts

- **`meetings list` y `meetings show` admiten `--backend archive|server|both`** (cli-core 0.663.0, antes 0.656.0).
  pbx no consulta a Asterisk desde estos comandos, así que ambos responden desde el almacén y lo dicen en `missing`.
  `meetings show` admite el número de la llamada, su referencia `meeting:` o el id propio de Asterisk.
- **Los comandos `meetings` y `events` admiten los `--json [fields]` y `--jsonl` del programa.** Ya no tienen
  opciones propias de activar y desactivar, así que `meetings list --json id,title` conserva esos campos.
- **Una lista sin `--limit` muestra el `defaults.limit` del perfil, 20 si no se define.** Vale para `meetings list`,
  `events list`, `search meetings` y `runs list`. Antes las listas de reuniones mostraban 100.
- **Las fechas de una consulta de lista se leen en la zona del ordenador, no en UTC** (`started_at:today`).
- **Un nivel `readonly` ya no detiene `meetings sync`.** La sincronización solo copia registros de llamadas al almacén
  local. `deny` la sigue rechazando.
- **Todas las opciones de tiempo admiten los mismos valores** (cli-base 0.100.0, antes 0.98.0): ISO con o sin
  segundos y zona, una fecha sola, `today`, `yesterday`, o `30m`, `2h`, `7d` atrás. Ahora funciona
  `meetings sync --since-time 2h`.

### Corregido

- Los límites del README y el apartado «Lo que todavía no hace» de la introducción dicen primero lo que puedes hacer y
  luego lo que no, con palabras sencillas. Cubren las tres fuentes de registros de llamadas que lee `pbx`, SFTP y la
  única contraseña guardada, quién dijo qué en grabaciones mono y estéreo, y los tamaños.
  [Instala y conecta](./installation.md#connect-in-wirecat-desktop) nombra el campo **Countries of your phone lines**
  del formulario de conexión de WireCat Desktop.

## 0.4.0 — 14.11.2026

### Añadido

- La descripción de cada llamada dice cómo terminó, para `meetings show`, WireCat Desktop y un agente: `Incoming
  call to 600: answered by 101 Анна Смирнова after 0:03, talk 0:24. 102 Борис Кузнецов did not answer.`
- `phone_region` acepta varios países, `es,ru`, para una oficina cuyas líneas telefónicas atienden más de uno. Un
  número escrito sin `+` se lee en el país al que corresponde; uno que corresponde a dos de ellos se guarda tal como
  está escrito, sin enlazar a nadie, y `meetings sync` dice cuántas personas que llamaron quedaron así. Consulta
  [números, direcciones y personas](./installation.md#numbers-directions-and-people).

### Cambios — pueden romper scripts

- Una llamada es una reunión. Todas las filas del CDR (el registro de llamadas) de una llamada (los miembros de un grupo
  de timbrado, una cola, una transferencia) se unen por su `linkedid`, y el id de la reunión es ese `linkedid`. Sus
  personas son quien llamó, el empleado que la hizo y cada uno que contestó; sus metadatos dicen cómo terminó
  (`outcome`: answered, voicemail, busy, no_answer, failed), quién la hizo (`placedBy`), quién contestó (`answeredBy`),
  a quién le sonó sin contestar (`rang`), qué se marcó, la espera hasta la primera respuesta (`waitMs`), el tiempo de
  conversación (`talkMs`) y cada tramo. Las reuniones de una sola fila de 0.3.0 y anteriores se marcan como borradas en
  cuanto una sincronización vuelve a leer sus filas en una llamada; `meetings sync --since-time <first call>` las lee
  todas. Una transcripción hecha de una reunión de una sola fila se vuelve a hacer con `meetings transcribe`.
- La identidad de un empleado ahora es `extension:<profile>/<number>` (antes `extension:<number>`), así que la
  extensión 101 de un perfil y la 101 de otro son dos personas, no una. Un script que buscaba personas por
  `extension:101` añade el perfil: `extension:office/101`.
- El miembro de un grupo de timbrado o de una cola que contestó se nombra por el canal que llegó a él (`Local/101@…`),
  no por el número del grupo (`600`), y los empleados se nombran a partir del identificador de llamada de las
  llamadas que hacen.
- `meetings show --json` responde `{ "item": { … } }`; 0.3.0 envolvía la reunión dos veces, como `item.item`.
- **Construido sobre cli-core 0.656.0** (antes 0.648.0). Consulta el
  [historial de cambios de cli-core](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md).

### Corregido

- WireCat Desktop y el README enlazan a la guía en [wirecat.dev](https://wirecat.dev/en/docs/pbx), ahora que está
  publicada, en lugar del README en GitHub.
- Quien llama se enlaza con el contacto del CRM o la persona de mensajería que tiene el mismo número móvil, como
  ocurre con las llamadas de Beeline: el participante de quien llama ahora lleva su número de teléfono.
- Una grabación que no tiene más que su cabecera, la que deja MixMonitor cuando nadie habló, ya no se enlaza ni se
  envía a transcribir.
- Una compilación empieza con un `dist/` vacío, así que un archivo renombrado ya no se publica: 0.3.0 llevaba un
  `dist/bin/asterisk.js` sin usar.
- **La sincronización funciona en una instalación nueva.** Una configuración compartida de WireCat
  (`~/.config/WireCat/config.json`) que no se podía leer (una marca de orden de bytes, un JSON roto, una carpeta en su
  lugar, una forma antigua de `setup`) dejaba todas las herramientas de WireCat en solo lectura y rechazaba `sync`.
  Ahora solo la respuesta «solo lectura» del propio dueño limita una herramienta, y aun así una sincronización
  funciona: solo lee el servicio en el almacén local (cli-core 0.656.0).
- La guía empieza por lo que obtienes de tus llamadas y el trabajo que un agente puede asumir: la introducción dice
  qué hace `pbx` y qué no hace todavía, [instala y conecta](./installation.md) es una sola página desde la instalación
  hasta la primera sincronización, en WireCat Desktop o en una terminal, y [úsalo](./usage.md) se organiza en torno a
  las tareas diarias de un equipo, con peticiones para copiar y una programación.

## 0.3.0 — 13.11.2026

### Cambios — pueden romper scripts

- El comando ahora es `pbx`, también instalado como `wcat-pbx`. `asterisk` tapaba el programa propio de la centralita en
  un servidor que tiene los dos. Las variables empiezan por `PBX_` (`PBX_PROFILE`, `PBX_READ_ONLY`). La entrada MCP (la
  forma en que las aplicaciones conectan herramientas) es `pbx-<profile>` y sus herramientas son `pbx_read`, `pbx_write`
  y `pbx_tools_search`. El paquete, sus ajustes y las contraseñas guardadas mantienen el nombre `asterisk-cli`, así que
  no hay que configurar nada de nuevo.

## 0.2.0 — 13.11.2026

### Añadido

- `files_from sftp` lee `Master.csv` y las grabaciones en la centralita por SFTP, en solo lectura, con el cliente SFTP
  de cli-core: reintentos si se corta la conexión, tiempos de espera y cada petición en la traza de la ejecución. La
  clave del servidor se fija con `sftp_host_key` antes de enviar ninguna contraseña o clave, y el primer
  `session start` muestra la huella para comprobarla. Consulta
  [conecta tu Asterisk](https://github.com/WireCatLabs/asterisk-cli/blob/v0.17.1/docs/asterisk.md#files-on-the-pbx-over-sftp).

### Corregido

- `phone_region` ahora pasa los números a formato internacional para cualquier país, no solo `ru`: las reglas son las
  de cli-core (0.648.0).

## 0.1.0 — 13.11.2026

### Añadido

- Creado a partir de `@wirecat/cli-template` 0.23.0.
- Los registros de llamadas de Asterisk como reuniones en el almacén de WireCat: `meetings sync` lee `Master.csv` o
  una tabla de CDR de MySQL, MariaDB o PostgreSQL, en solo lectura, una reunión por fila del CDR, así que los tramos de
  una llamada transferida quedan separados.
- La grabación de una llamada se encuentra por el `recordingfile` de FreePBX o por su `uniqueid`, y se enlaza por su
  ruta. Un archivo que aún se está escribiendo espera a la siguiente sincronización.
- `meetings transcribe` convierte las grabaciones en texto con un modelo de voz local, una vez por archivo sin cambios.
- `session start` comprueba la fuente y guarda la contraseña de la base de datos en el llavero. Un `Master.csv` local
  no necesita ninguna.
- Los números externos se guardan en formato internacional con `phone_region`, como los guardan las demás
  herramientas de WireCat.
- `examples/` contiene un Master.csv inventado y dos grabaciones cortas.
