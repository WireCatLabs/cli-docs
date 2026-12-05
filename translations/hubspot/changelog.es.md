---
title: "Historial de cambios"
---

Cambios destacados en `@wirecat/hubspot-cli`. Una sección por versión, la más nueva primero.

## 0.12.2 — 04.12.2026

### Añadido

- `activities create --text-file <path>` lee el texto de un comentario de un archivo o de stdin (`-`), así que las
  reglas de grabación de WireCat se lo pasan sin la línea de comandos (cli-core 3.12.10).

## 0.12.1 — 04.12.2026

### Corregido

- **El sitio web de una empresa de HubSpot ahora la une a la misma empresa del correo y de otras herramientas.**
  `sync` da el sitio web de la empresa como su sitio web, no como su página en el CRM, y hubspot pasa a cli-core
  3.12.4, que al final de una sincronización fusiona las empresas que comparten el dominio de su sitio web.

## 0.12.0 — 03.12.2026

### Añadido

- **Nombra a tu propietario de HubSpot, y la copia guarda tus negociaciones.** Una clave de HubSpot pertenece a la
  cuenta, no a una persona, así que `session start --owner <id>` nombra qué propietario de HubSpot eres tú. Sin él no
  se guarda nada, y el error muestra los propietarios activos de la cuenta con sus ids, nombres y correos.
  `session status --check` muestra el tuyo, `users list` muestra los propietarios y `session update --owner <id>`
  cambia el tuyo. Con `WCHUBSPOT_TOKEN`, nómbralo en `WCHUBSPOT_OWNER`. `owner:me` ahora encuentra tus negociaciones.

### Cambios — pueden romper scripts

- **`sync` copia tus negociaciones, no toda la cuenta.** Guarda tus negociaciones y prospectos, los que no tienen
  propietario, y los contactos y empresas que son tuyos o que esas negociaciones nombran, como hacen b24 y amo. Una
  copia hecha antes de esta versión se reduce a tus negociaciones en la primera sincronización después de nombrar a tu
  propietario. Un perfil sin propietario nombrado se niega a sincronizar y muestra los propietarios
  (`hubspot.owner-missing`), y un alcance `all` se rechaza (`hubspot.scope-all-refused`). El cliente de un compañero
  se sigue leyendo en vivo con `people list` y `organizations list`.
- **La primera sincronización después de esta actualización lee una vez todos los contactos y empresas de la
  cuenta,** para quedarse solo con los tuyos. En una cuenta grande puede detenerse en el límite de peticiones y
  necesitar `sync` unas cuantas veces más. Un cambio de propietario en medio de esa lectura la empieza de nuevo, así
  que no se queda fuera ningún contacto del nuevo propietario.

### Corregido

- **Las horas se muestran en tu propia zona horaria, con el desfase.** La salida de texto imprimía las horas
  guardadas en UTC sin ninguna marca; ahora muestra la zona del ordenador, como `2026-01-15 00:30 +01:00`, y una fila
  de `--compact` da la fecha completa con su año. Una respuesta `--json` conserva todos los campos en UTC y añade
  `<field>_local` al lado, con la zona en `meta.timezone`.
- **Una primera pantalla de `--help` más corta** que remite a los agentes primero a `hubspot skill show`, y una lista
  de `commands` de más de 8 KB imprime un índice de sus grupos.
- **Las referencias grandes de la skill para `api` vienen en partes** (de `api-basic-1` a `api-basic-5`, de
  `api-batch-1` a `api-batch-3`), así que un agente lee solo la parte que necesita. `skill show api` las enumera.
- Construido sobre @wirecat/cli-core 3.9.0 y @wirecat/cli-base 3.2.1 (antes 3.6.0 y 3.1.4).
- **La skill envía «encuentra una negociación por lo que dicen sus notas» a `wcat search all`.** Decía que wcat
  encuentra los registros del CRM solo por el título. En realidad wcat encuentra una negociación también por las
  palabras de sus actividades, y por su significado cuando `hubspot <profile> sync --embed` ha construido sus
  vectores. El propio `search all` de `hubspot` sigue como alternativa sin wcat, y en los campos personalizados del CRM
  solo busca `hubspot`.
- **La skill envía primero a `wcat` cada lectura del CRM sincronizado.** Un agente elige una skill por su descripción,
  y la antigua reclamaba para `hubspot` cada pregunta sobre HubSpot. Ahora la descripción deja a `hubspot` la
  sincronización, los cambios en registros y la configuración, y envía «cómo va una negociación, qué está abierto,
  quién es este cliente, qué se dijo» a `wcat search all`, `wcat deals list` y `wcat deals context`. La búsqueda y las
  lecturas propias de `hubspot` siguen como alternativa sin wcat.
- **La skill del agente es un núcleo de 6 KB que envía las búsquedas primero a `wcat`.** `SKILL.md` conserva qué hace
  hubspot, la regla del perfil, la lectura habitual en seis pasos, los límites de escritura y los errores que
  cometieron los agentes en las pruebas. El detalle pasó a los nuevos `references/reading.md`, `writing.md`,
  `setup.md` y `output.md`. Dice que `wcat search all` busca en el CRM junto con el correo, los chats y las notas, y
  que el propio `search all` de `hubspot` es el que encuentra negociaciones por el significado de sus notas y
  llamadas. Nombra `close_date`, no `closed_date`, como la fecha de cierre de una negociación.
  `references/reading.md` remite a `skill show api` para la API directa, no a un archivo de grupo, así que sigue
  funcionando cuando un grupo grande se divide en partes.
- **hubspot pasa a cli-core 3.12.0 y cli-base 3.2.5.** Un sync iniciado desde WireCat Desktop imprime su progreso, y
  el almacén local pasa a la versión 89, que añade notificaciones. Todas las herramientas de WireCat pasan a esta
  versión a la vez: una herramienta con un cli-core anterior no puede leer un almacén que uno más nuevo ya migró.

## 0.11.2 — 30.11.2026

### Añadido

- **`search all --quick`** busca solo palabras e inicios de palabra, para buscar mientras escribes: sin significado,
  sin corrección de erratas, y no escribe nada. Construido sobre @wirecat/cli-core 3.6.0 y @wirecat/cli-base 3.1.4
  (antes 3.4.1 y 2.1.0).

### Corregido

- **Una búsqueda nunca escribe en el almacén local**, así que también se busca en un almacén en el que este CLI no puede
  escribir. Un comando que escribe indexa lo que guardó al cerrar el almacén.
- **`session end` después de `session start --credential-storage file` borra `credentials.json`** cuando tenía el
  último inicio de sesión. Antes se quedaba como `{}`. Un archivo que aún tiene el inicio de sesión de otro perfil se
  conserva.
- **Las comprobaciones de publicación siguen pasando después del 2026-12-11.** La auditoría de cli-base 2.x señalaba
  diferencias compartidas con fecha límite del 2026-11-27, que cli-base 3.1.4 ya ha revisado.

## 0.11.1 — 30.11.2026

### Seguridad

- **La búsqueda por significado ya no deja que ONNX Runtime informe a Microsoft** (cli-core 3.4.1, antes 3.2.0). ONNX
  Runtime de Microsoft ejecuta los modelos de significado una vez que `models download` de una herramienta de WireCat
  los ha colocado. Su telemetría de uso está activada por defecto: en Linux y macOS guardaba un id de dispositivo y una
  cola de eventos en
  `~/.cache/Microsoft/DeveloperTools/.onnxruntime/` (macOS:
  `~/Library/Application Support/Microsoft/DeveloperTools/.onnxruntime/`) y enviaba eventos de uso a Microsoft.
  hubspot ahora la desactiva antes de que se cargue el runtime. Una carpeta escrita antes de esta versión se queda
  hasta que la borres. Medido antes y después en
  [cli-testing](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/onnx-telemetry/README.md).

## 0.11.0 — 29.11.2026

### Corregido

- **Los agentes de IA reciben respuestas más cortas de hubspot por MCP.** `hubspot_tools_search` devuelve como mucho 5
  coincidencias, con los argumentos completos solo de las 2 primeras. Un nombre exacto con `schema: true` da el esquema
  completo de un comando. Los registros que lee un agente omiten los campos vacíos. Las respuestas de la terminal,
  `--json` y `--full` no cambian. Basado en @wirecat/cli-core 3.2.0.
- **Un agente al que se le pide añadir una nota a una negociación o a un contacto encuentra `activities create`.**
  HubSpot guarda un comentario como nota, y la ayuda del comando ahora lo dice en un ejemplo.

## 0.10.0 — 28.11.2026

### Añadido

- **WireCat Desktop lee el inicio de sesión y el puerto MCP de hubspot del propio hubspot.** El manifiesto
  (`hubspot --wcat-describe`) ahora nombra el puerto del servidor MCP, 8758, y el inicio de sesión que ejecuta
  Desktop: una clave de servicio o un token de acceso, escrito por stdin.

### Corregido

- **El paquete de hubspot es más pequeño: ya no lleva su propia copia de cli-core.** Basado en `@wirecat/cli-core`
  3.0.0 y `@wirecat/cli-base` 2.1.0. Necesario para la versión 79 del almacén de WireCat (`memo` pasó a ser `wcat`).

## 0.9.0 — 27.11.2026

### Cambios — pueden romper scripts

- **hubspot se basa en cli-core 2.0.0.** Tras su primera ejecución el almacén está en la versión 78, y solo lo abren
  las herramientas con cli-core 2.0: actualiza a la vez todos los CLI de WireCat y WireCat Desktop de este ordenador,
  y detén `serve`, `mcp` y las sincronizaciones mientras migra. La migración guarda antes una copia para revertir. En
  `--json`, un agente que escribió un registro es `type: "agent"` donde era `"bot"`, y la referencia de un bot
  remitente es `bot:<id>` donde era `sender-bot:<id>`.
- **`session` es la sesión de token compartida de cli-core** (`@wirecat/cli-core` 2.0.0). Los inicios de sesión
  guardados se quedan como están, así que nadie vuelve a iniciar sesión. Lo que ve quien llama con `--json`:
  - `session start` y `session status` ya no responden `kind` (siempre era `token`).
  - Las filas de `session list` tienen `state` (`saved`, `missing` o `unknown`). Un perfil cuya entrada no se puede
    leer es `state: "unknown"` con `signed_in: null`, y la causa va a stderr como aviso, en lugar de un campo `error`
    en la fila.
  - `session status` sin `--check` muestra `account: null` para un `WCHUBSPOT_ACCOUNT` mal formado; `--check` y todos
    los demás comandos lo siguen rechazando con `account.id-malformed`.

### Corregido

- **Un almacén que tiene otro proceso da `store.busy`, no un fallo** (cli-core 1.3.0): `conflict` (código de salida 15)
  en lugar del error crudo de SQLite `database is locked`.
- La primera pantalla de ayuda nombra `hubspot session list`.

## 0.8.0 — 25.11.2026

### Cambios — pueden romper scripts

- **hubspot se basa en cli-core 1.0.0 y cli-base 1.0.0.** Tras su primera ejecución el almacén está en la versión 73,
  y solo lo abren las herramientas con cli-core 1.0, así que actualiza todos los CLI de WireCat de este ordenador a la
  vez. La migración guarda una copia para revertir y no se ejecuta si no puede escribirla (`store migrate --no-backup`
  migra de todos modos).
- **`sync --rescan` ya no deja que una sincronización marque como borrada la mayor parte de un tipo.** Solo vuelve a
  listarlo todo. Cuando la protección retiene una pasada, `sync --allow-deletions <count>` deja marcar como borrados
  como mucho ese número de registros. La opción es para el propietario en una terminal, y el servidor MCP no la
  ofrece.
- **Una sincronización ya no marca registros como borrados cuando HubSpot no pudo listar un tipo entero.** La pasada
  de ids espera hasta que llega una lista completa.
- **Una llamada MCP que nombra una carpeta denegada responde `permission_error`**, no `validation_error`.

## 0.7.0 — 24.11.2026

### Añadido

- `sync --embed` indexa las notas, llamadas, reuniones y tareas copiadas con un modelo ya descargado, y `search all`
  encuentra entonces negociaciones y prospectos por lo que significan sus actividades, no solo por sus palabras
  (cli-core 0.743.0). La skill le dice a un agente que pregunte por significado antes de leer cada nota.

### Cambios — pueden romper scripts

- **`activities create --subject person:<n>` y `organization:<n>` nombran el registro por su referencia, tal como la
  da `deals show`.** Un contacto o una empresa por el id de HubSpot, tal como lo imprime `people list`, es ahora
  `person:crm:<id>`. Antes la misma forma significaba el id de HubSpot, así que una referencia copiada de `deals show`
  ponía la nota en el contacto de otra persona.

### Corregido

- `search all` lista después del nombre que coincidió un nombre que difiere en una letra (Ferrara, luego Ferraro), y
  encuentra un nombre latino escrito en cirílico (`феррара`), cada uno marcado `match: corrected`.
- El día de cierre de una negociación ganada o perdida es la fecha de cierre de HubSpot (`closedate`), no el día en que
  la copia vio cambiar la negociación por última vez. Una negociación ganada hace meses ya no cuenta como ganada en el
  mes de la primera sincronización, y `deals show` da el mismo día en `close_date` y `closed_date`.

## 0.6.0 — 23.11.2026

### Añadido

- `activities create comment|task` añade una nota o una tarea a una negociación, un contacto o una empresa, y
  `activities close` marca una tarea como hecha, con las escrituras de actividades del CRM comunes de cli-core. El
  texto de una nota o una tarea conserva sus saltos de línea.

### Cambiado: puede romper a quien lo usa

- **`account remove` y la comprobación contra un segundo inicio de sesión en la misma cuenta son ahora las comunes
  del CRM, de cli-core** (`@wirecat/cli-core` 0.722.0). Los motivos siguen siendo `account-remove.account-shared` y
  `session.duplicate`, con los mismos detalles, y la vista previa sigue avisando. El rechazo dice ahora
  `HubSpot account <id>`. `account remove` también olvida una entrada `oauth:hubspot:<profile>` del llavero del
  sistema, que hubspot hoy nunca escribe.
- **`account remove --delete-data` se niega cuando hubspot no puede saber qué cuenta tiene otro perfil**
  (`account-remove.account-unknown`, detalle `profile`): un perfil cuyo inicio de sesión guardado no se puede leer y
  que `session start` nunca recordó. Con `--keep-data` se sigue eliminando.
- **`session start` rechaza un perfil llamado `files` o `foreign-contacts`** (`profile.reserved`): todas las cuentas
  comparten esas carpetas dentro de la carpeta de estado.

### Corregido

- **`account remove` y `account rename` de un perfil que no existe fallan igual, con `profile.unknown`.**
  Respondían con dos motivos distintos para un mismo fallo (cli-core 0.721.0).
- `api notes-create`, `api tasks-create` y sus creaciones por lotes también comprueban `activities.create`, así que
  denegarla detiene una nota o una tarea por cualquier camino.
- La skill nombraba un grupo `api-<object>` que no existe. Ahora nombra los cuatro grupos reales y los ids que lleva
  una nota en una negociación.

## 0.5.0 — 21.11.2026

### Cambiado: puede romper a quien lo usa

- **El borrado GDPR de un contacto está desactivado hasta que lo permitas.** `api contacts-gdpr-delete` borra un
  contacto y todo lo que tiene para siempre, y bloquea que su dirección vuelva. Su clave `people.erase` era `ask`, y por
  MCP `ask` sigue adelante sin preguntar. Ahora es `deny` por defecto: la llamada responde `permission_error` y no
  envía nada. Los borrados normales siguen preguntando. Atención: para borrar contactos, ejecuta
  `hubspot <profile> config set permissions.people.erase allow`. Mira [permisos](./permissions.md).

### Corregido

- **Una llamada `api` denegada se rechaza antes de leer su cuerpo.** Una llamada cuya clave es `deny` respondía
  `validation_error` cuando no tenía cuerpo o lo tenía mal, y ahora responde `permission_error`, en la línea de
  comandos y por MCP (cli-core 0.715.0).

## 0.4.0 — 19.11.2026

### Cambiado: puede romper a quien lo usa

- **`deals.write`, `people.write` y `organizations.write` ya no existen.** Solo detenían el camino de `api`, así que
  `deals.write: deny` seguía dejando pasar `deals update`. Una escritura con `api` en negociaciones, contactos o
  empresas comprueba ahora la clave del comando que hace lo mismo (`deals.update`, `people.create`), como en amoCRM y
  b24, y una fusión comprueba `<group>.update`. Así una escritura directa en una negociación, un contacto o una empresa
  avanza igual que su comando, y los borrados siguen preguntando. Atención: un ajuste que nombra una de las tres claves
  antiguas ya no coincide con nada. Pon en su lugar `deals.update`, `deals.create` o la clave de grupo `deals`.

### Corregido

- **Una lectura denegada en un comando del CRM también se deniega con `api`.** `config set permissions.people deny`
  detenía `people list` pero no `api contacts-list`, que leía los mismos contactos. Ahora cada lectura directa
  comprueba la clave del comando que lee los mismos registros: `people`, `organizations`, `deals`, `leads`,
  `activities`, `users`, `pipelines`, `stages` y `fields`. Mira [permisos](./permissions.md).

## 0.3.2 — 19.11.2026

## 0.3.1 — 19.11.2026

### Corregido

- **Las notas, reuniones y tareas se leen como texto limpio.** Los códigos HTML como `&#8217;` y `&mdash;` se
  convierten en los caracteres que representan y los bloques de estilo se descartan, así la búsqueda encuentra las
  palabras. Antes solo se decodificaban seis códigos.
- **El límite diario de HubSpot dice «no reintentar» en todos los caminos.** Los comandos del CRM lo daban por
  reintentable y `api` no, así que un agente podía reintentar durante horas.
- **`session start --help` ya no dice que hubspot no cambia nada.** La escritura llegó en 0.2.0.

## 0.3.0 — 18.11.2026

### Cambiado: puede romper a quien lo usa

- **La entrada del MCP Registry pregunta qué perfiles servir.** Antes arrancaba `mcp serve --profiles all`, así que un
  cliente que instalaba el servidor desde el registro llegaba a todas las cuentas del ordenador sin que el dueño
  eligiera. Ahora `--profiles` es un argumento obligatorio con el ejemplo `personal`: el cliente pide un perfil, una
  lista separada por comas o `all`. Por qué: una CLI nunca elige una cuenta por el dueño
  ([WC-MCP-9](https://github.com/WireCatLabs/cli-base/blob/main/docs/standards/mcp.md#wc-mcp-9--a-server-serves-the-profiles-it-is-told-with-one-connection-for-each)).
  A tener en cuenta: un cliente configurado con la entrada antigua conserva `--profiles all` hasta que se configure de
  nuevo. Un servidor añadido a mano o con `mcp config` no cambia.

### Corregido

- **`mcp serve` arranca en un ordenador que aún no tiene perfil.** Muestra sus herramientas, y cada llamada responde
  con el comando que configura un perfil. Antes el servidor se detenía al arrancar, así que un directorio que revisa
  servidores no podía listarlas. Desde cli-core 0.699.0.

## 0.2.0 — 17.11.2026

### Añadido

- **`deals create`, `update`, `move`, `close` y `delete` cambian negociaciones en HubSpot, y la copia toma cada
  respuesta.** `close` mueve una negociación a la etapa de ganada o perdida de su embudo y guarda `--reason` como el
  motivo de cierre de HubSpot. `delete` archiva la negociación y pregunta antes. Consulta el [uso](./usage.md).
- **`people create|update` y `organizations create|update` cambian contactos y empresas.** Un contacto guarda un
  correo y dos números, una empresa un número y ningún correo. Una lista más larga se rechaza antes de enviar nada.
- **`api` ofrece también las escrituras y los borrados de HubSpot: 66 escrituras y 33 borrados de la API del CRM,
  versión 2026-03.** Cada escritura comprueba `api.<command>` y la clave `<group>.write` de su grupo, cada borrado su
  `<group>.delete`, y ambos preguntan por defecto. Una escritura que hace lo mismo que un comando comprueba también la
  clave de ese comando (`deals.update`), un cuerpo que cambia la etapa de una negociación comprueba `deals.move` y
  `deals.close`, y uno que asigna un propietario comprueba `crm.assign-others`, que por defecto es `deny`.
  `api contacts-gdpr-delete` comprueba además `people.erase`, para negar solo el borrado definitivo. `--dry-run`
  nombra cada clave. Consulta los [ajustes](./configuration.md#permissions).
- **Los scopes de escritura son opcionales.** La configuración y la [instalación](./installation.md#make-a-key)
  enumeran `crm.objects.{deals,contacts,companies}.write`. Sin ellos la clave solo lee.

### Corregido

- **`api` envía la clave con cada operación.** Las especificaciones de objetos de HubSpot marcan 115 operaciones como
  si no necesitaran inicio de sesión, así que en 0.1.0 `api deals-get`, `api contacts-list` y las demás operaciones de
  registros salían sin la clave y HubSpot respondía 401. Las operaciones de embudos, propiedades, propietarios y cuenta
  no estaban afectadas.

## 0.1.0 — 17.11.2026

### Añadido

- Partió de `@wirecat/cli-template` 0.25.0.
- **`session start` inicia la sesión de un perfil con una clave de servicio de HubSpot o un token de app privada.** La
  clave se lee oculta o desde stdin, nunca como argumento, se comprueba contra la cuenta y se guarda en el llavero con
  el id de la cuenta. Se rechaza un segundo perfil en la misma cuenta. `WCHUBSPOT_TOKEN` funciona en CI junto a
  `WCHUBSPOT_ACCOUNT`, el id de la cuenta. Consulta la [instalación](./installation.md).
- **`sync` copia el CRM de la cuenta en el almacén compartido de WireCat.** Negociaciones, contactos, empresas, leads
  (Sales Hub Professional o Enterprise), propietarios, embudos y propiedades, y las notas, llamadas, correos, reuniones
  y tareas cuando el ajuste de actividades está activado. `deals list`, `pipelines`, `changes list` y `search all`
  responden después sin conexión. Una clave no nombra a ningún usuario, así que cada perfil lee toda la copia: filtra
  por `owner:<owner id>`, no por `owner:me`.
- **`people`, `organizations` y `users` leen contactos, empresas y propietarios en directo desde la cuenta.**
- **`api` ofrece todas las operaciones de lectura de la API del CRM de HubSpot, versión 2026-03, a partir de sus 15
  especificaciones.** Un comando por operación, cada uno con su propia clave de permiso. Esta versión solo lee: las
  escrituras de la API no se ofrecen, y `api show` sobre una de ellas lo dice.
- **Un límite diario agotado termina la petición enseguida y dice cuándo vuelve.** HubSpot reparte un límite diario
  entre todas las apps de la cuenta. `hubspot` informa `hubspot.daily-limit` con la espera hasta la medianoche de la
  cuenta, y evita que cualquier proceso de la cuenta vuelva a preguntar antes. El límite de diez segundos se espera.
- **`WCHUBSPOT_ACCOUNT` se comprueba contra `WCHUBSPOT_TOKEN` antes de escribir nada.** Un `sync` con el id de otra
  cuenta se detiene con `account.mismatch` y nombra ambos ids, así el CRM de una cuenta nunca se archiva bajo otra.
  `session status --check` solo con el token imprime el id que hay que poner. Consulta la
  [resolución de problemas](./troubleshooting.md).
