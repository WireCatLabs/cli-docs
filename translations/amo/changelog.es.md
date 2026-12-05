---
title: "Historial de cambios"
---

Cambios destacados en `@wirecat/amo-cli`. Una sección por versión, la más nueva primero.

## 0.8.5 — 04.12.2026

### Añadido

- `activities create --text-file <path>` lee el texto de un comentario de un archivo o de stdin (`-`), así que las
  reglas de grabación de WireCat se lo pasan sin la línea de comandos (cli-core 3.12.10).

## 0.8.4 — 04.12.2026

### Añadido

- **`activities create task` y `activities close`.** amo añade una tarea a una negociación, un contacto o una empresa,
  con `--title` como texto de la tarea, `--due` como su plazo (el final de hoy si se omite, porque amoCRM necesita uno)
  y `--owner` como su usuario. `activities close task:<id>` la completa con el resultado «Done». La API de amoCRM no
  permite borrar tareas. Las `tasks` de una regla de grabación ahora llegan a amoCRM: WireCat las envía con estos
  comandos. Un `api call "POST /api/v4/tasks"` directo comprueba `activities.create`, y una edición directa de una
  tarea comprueba `activities.close`, así que `deny` en cualquiera de ellos también detiene `api call`.

### Corregido

- **Una empresa de amoCRM se une a la misma empresa del correo y de otras herramientas por su sitio web.** La
  sincronización lee el campo estándar del sitio web de la empresa (código `WEB`) como el `website` de la empresa, su
  dirección sin ruta, que es lo que lee la fusión de empresas de cli-core. Antes solo se guardaba entre los demás
  campos de la empresa.

## 0.8.3 — 04.12.2026

### Corregido

- **Una empresa de amoCRM se une a la misma empresa del correo y de otras herramientas.** amo pasa a cli-core 3.12.4,
  que al final de una sincronización fusiona las empresas que comparten un dominio de correo de empresa. El sitio web
  de una empresa de amoCRM aún no se lee para esto.

## 0.8.2 — 04.12.2026

### Corregido

- **amo pasa a cli-core 3.12.0 y cli-base 3.2.5.** Un sync iniciado desde WireCat Desktop imprime su progreso, y el
  almacén local pasa a la versión 89, que añade notificaciones. Todas las herramientas de WireCat pasan a esta versión
  a la vez: una herramienta con un cli-core anterior no puede leer un almacén que uno más nuevo ya migró.

## 0.8.1 — 03.12.2026

### Añadido

- **`search all --quick`** busca solo palabras e inicios de palabra, para buscar mientras escribes: sin significado,
  sin corrección de erratas, y no escribe nada. Construido sobre @wirecat/cli-core 3.6.0 y @wirecat/cli-base 3.1.4
  (antes 3.4.1 y 2.1.1).
- `activities create comment` añade una nota a una negociación, un contacto o una empresa
  (`POST /api/v4/<type>/notes`, una nota `common`). Una nota va en un solo registro, así que `--subject` se da una vez.
  Se vuelve a leer con el id que le da una sincronización, así que la copia la guarda una sola vez. El escritor de CRM
  de `cli-core` y `wcat` ahora saben que `amo` escribe comentarios.

### Corregido

- **Las horas se muestran en tu propia zona horaria, con el desfase.** La salida de texto imprimía las horas guardadas
  en UTC sin ninguna marca, así que una tarea con plazo a las 00:30 en Madrid parecía del día anterior. Ahora imprime la
  zona del ordenador, como `2026-01-15 00:30 +01:00`, y una fila de `--compact` imprime la fecha completa con su año y
  su desfase en vez de `06-10 12:33`. Una respuesta `--json` conserva todos los campos en UTC y añade `<field>_local`
  al lado, con la zona en `meta.timezone`. Construido sobre @wirecat/cli-core 3.9.0 y @wirecat/cli-base 3.2.1 (antes
  3.6.0 y 3.1.4).
- **`--help` y `commands` son más cortos para los agentes.** La primera pantalla de `--help` remite primero a
  `amo skill show`, y una lista de `commands` o una ayuda de grupo que crece demasiado imprime en su lugar un índice de
  sus grupos.
- **Una búsqueda nunca escribe en el almacén local**, así que también se busca en un almacén en el que este CLI no puede
  escribir. Un comando que escribe indexa lo que guardó al cerrar el almacén.
- **`session end` después de `session start --credential-storage file` borra `credentials.json`** cuando tenía el
  último inicio de sesión. Antes se quedaba como `{}`. Un archivo que aún tiene el inicio de sesión de otro perfil se
  conserva.
- **Las comprobaciones de publicación siguen pasando después del 2026-12-11.** La auditoría de cli-base 2.x señalaba
  diferencias compartidas con fecha límite del 2026-11-27, que cli-base 3.1.4 ya ha revisado.
- **La skill envía «encuentra una negociación por lo que dicen sus notas» a `wcat search all`.** Decía que wcat
  encuentra los registros del CRM solo por el título. En realidad wcat encuentra una negociación también por las
  palabras de sus actividades, y por su significado cuando `amo <profile> sync --embed` ha construido sus vectores. El
  propio `search all` de `amo` sigue como alternativa sin wcat, y en los campos personalizados del CRM solo busca
  `amo`.
- **La skill envía primero a `wcat` cada lectura del CRM sincronizado.** Un agente elige una skill por su descripción,
  y la antigua reclamaba para `amo` cada pregunta sobre amoCRM. Ahora la descripción deja a `amo` la sincronización,
  los cambios en registros y la configuración, y envía «cómo va una negociación, qué está abierto, quién es este
  cliente, qué se dijo» a `wcat search all`, `wcat deals list` y `wcat deals context`. La búsqueda y las lecturas
  propias de `amo` siguen como alternativa sin wcat.
- **La skill del agente es un núcleo de 6 KB que envía las búsquedas primero a `wcat`.** `SKILL.md` conserva qué hace
  amo, la regla del perfil, la lectura habitual en seis pasos, los límites de escritura y los errores que cometieron
  los agentes en las pruebas. El detalle sigue en `references/`. Dice que `wcat search all` busca en el CRM junto con
  el correo, los chats y las notas, y que el propio `search all` de `amo` es el que encuentra negociaciones por el
  significado de sus notas y tareas.
- `api call POST /api/v4/<type>/notes` también comprueba `activities.create`, así que denegarlo detiene una nota por
  cualquier camino.
- **Un token que amo no puede enviar ya no parece un «no se pudo conectar con amoCRM».** Un token con un carácter que
  una cabecera HTTP no puede llevar, como un salto de línea o una letra no latina, ahora falla antes de cualquier
  petición con `configuration_error` (`account.token-unsendable`): copia el token otra vez y ejecuta `session start`.

### Seguridad

- **La búsqueda por significado ya no deja que ONNX Runtime informe a Microsoft** (cli-core 3.4.1, antes 3.2.0). ONNX
  Runtime de Microsoft ejecuta los modelos de significado una vez que `models download` de una herramienta de WireCat
  los ha colocado. Su telemetría de uso está activada por defecto: en Linux y macOS guardaba un id de dispositivo y una
  cola de eventos en
  `~/.cache/Microsoft/DeveloperTools/.onnxruntime/` (macOS:
  `~/Library/Application Support/Microsoft/DeveloperTools/.onnxruntime/`) y enviaba eventos de uso a Microsoft. amo
  ahora la desactiva antes de que se cargue el runtime. Una carpeta escrita antes de esta versión se queda hasta que la
  borres. Medido antes y después en
  [cli-testing](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/onnx-telemetry/README.md).

## 0.8.0 — 30.11.2026

### Corregido

- **Los agentes de IA reciben respuestas más cortas de amo por MCP.** `amo_tools_search` devuelve como mucho 5
  coincidencias, con los argumentos completos solo de las 2 primeras. Un nombre exacto con `schema: true` da el esquema
  completo de un comando. Los registros que lee un agente omiten los campos vacíos. Las respuestas de la terminal,
  `--json` y `--full` no cambian. Basado en @wirecat/cli-core 3.2.0.

## 0.7.0 — 28.11.2026

### Añadido

- **WireCat Desktop lee el inicio de sesión y el puerto MCP de amo del propio amo.** El manifiesto
  (`amo --wcat-describe`) ahora nombra el puerto del servidor MCP, 8761, y el inicio de sesión que ejecuta Desktop:
  un token de larga duración, escrito por stdin. Basado en `@wirecat/cli-base` 1.2.0.

### Corregido

- `amo guide` pone el perfil de ejemplo `work` en cada paso, así que un paso funciona tal como lo copias. El escenario
  de la primera sincronización nombra el inicio de sesión con un clic junto al token.
- Las guías dicen que un administrador de amoCRM inicia sesión con un clic, y que la lista de compañeros cuyas
  negociaciones copia una sincronización sustituye a la tuya.
- El paquete de amo es más pequeño: ya no lleva su propia copia de cli-core. Basado en @wirecat/cli-core 3.0.0 y
  @wirecat/cli-base 2.1.1. Necesario para la versión 79 del almacén de WireCat (memo pasó a ser wcat).

## 0.6.0 — 27.11.2026

### Cambios — pueden romper scripts

- **amo se basa en cli-core 2.0.0.** Tras su primera ejecución el almacén está en la versión 78, y solo lo abren las
  herramientas con cli-core 2.0: actualiza a la vez todos los CLI de WireCat y WireCat Desktop de este ordenador, y
  detén `serve`, `mcp` y las sincronizaciones mientras migra. La migración guarda antes una copia para revertir. En
  `--json`, un agente que escribió la tarea o la nota de una negociación es `type: "agent"` donde era `"bot"`, y la
  referencia de un bot remitente es `bot:<id>` donde era `sender-bot:<id>`.

### Corregido

- **Un almacén que tiene otro proceso da `store.busy`, no un fallo** (`@wirecat/cli-core` 1.3.0). Cuando una
  sincronización programada de un perfil mantenía el bloqueo de escritura, una segunda ejecución fallaba con el error
  crudo de SQLite `database is locked`, como un bug. Ahora responde `conflict` (código de salida 15) con el motivo
  `store.busy`.
- La primera pantalla de ayuda nombra `amo session list` (cli-core 1.3.0).

## 0.5.0 — 25.11.2026

### Añadido

- **`search all` encuentra negociaciones y prospectos por el significado de sus notas, llamadas y tareas**, con otras
  palabras o en otro idioma, con el fragmento de la nota en el resultado. `amo work sync --embed` crea el índice con un
  modelo ya descargado (`amo models download embeddinggemma`); hasta entonces `search all` avisa de que solo buscó por
  palabras (`@wirecat/cli-core` 0.751.0).
- **`people show` y `organizations show` aceptan el `person:<id>` y el `organization:<id>` que da una negociación.**
- **`sync --embed` y `search all` por significado** (cli-core 0.751.0). Con el ajuste `activities` activado,
  `sync --embed` indexa los comentarios y las tareas copiados con un modelo ya descargado, y `search all` encuentra
  entonces negociaciones por lo que significan, en ruso o en cualquier idioma, no solo por sus palabras. La skill le
  dice a un agente que pregunte por significado antes de leer cada nota.

### Cambios — pueden romper scripts

- **`synced[].saved` en la respuesta de `sync` cuenta solo las filas que cambiaron** (nuevas, distintas, borradas o
  que volvieron), así que una sincronización sin nada nuevo responde 0.
- **amo se basa en cli-core 1.0 y cli-base 1.0.** Tras su primera ejecución el almacén está en la versión 74, y solo
  lo abren las herramientas con cli-core 1.0, así que actualiza todos los CLI de WireCat de este ordenador a la vez.
  La migración guarda una copia para revertir y no se ejecuta si no puede escribirla (`store migrate --no-backup`
  migra de todos modos).
- **`sync --rescan` ya no deja que una sincronización marque como borrada la mayor parte de un tipo.** Solo vuelve a
  listarlo todo. Cuando la protección retiene una pasada, `sync --allow-deletions <count>` deja marcar como borrados
  como mucho ese número de registros. La opción es para el propietario en una terminal, y el servidor MCP no la
  ofrece.
- **Una llamada MCP que nombra una carpeta denegada responde `permission_error`**, no `validation_error`.

### Corregido

- **Una negociación movida en el mismo segundo en que se fijaron las reglas de tareas de su etapa abre su tarea.**
- `search all` lista después del nombre que coincidió un nombre que difiere en una letra, y encuentra un nombre latino
  escrito con letras cirílicas y un nombre ruso escrito con letras latinas, cada uno marcado `match: corrected`.
- `people show` y `organizations show` aceptan el `person:<id>` y el `organization:<id>` que da una negociación.

## 0.4.0 — 24.11.2026

### Cambios — pueden romper scripts

- **`account remove` y la comprobación de un segundo inicio de sesión son ahora los comandos de CRM compartidos de
  cli-core** (`@wirecat/cli-core` 0.722.0). Los motivos siguen siendo `account-remove.account-shared` y
  `session.duplicate`, con los mismos detalles, y una prueba (`--dry-run`) sigue solo avisando. El rechazo ahora dice
  `amoCRM account <host>`.
- **`account remove --delete-data` se niega cuando amo no sabe qué cuenta tiene otro perfil**
  (`account-remove.account-unknown`, detalle `profile`): un perfil cuyo inicio de sesión guardado no se puede leer y
  que `session start` nunca recordó. `--keep-data` sigue eliminando.
- **`session start` rechaza un perfil llamado `files` o `foreign-contacts`** (`profile.reserved`): todas las cuentas
  comparten esas carpetas en la carpeta de estado.

### Corregido

- **La guía de instalación cita el rechazo de amoCRM para un usuario que no es administrador.** El inicio de sesión
  con un clic también muestra su cuenta, pero amoCRM lo rechaza bajo «Разрешить»: «Первичная установка интеграции
  доступна только администраторам аккаунта». La guía decía que solo mostraba las cuentas donde uno es administrador.

## 0.3.0 — 23.11.2026

### Añadido

- **Inicio de sesión con un clic: `amo <profile> session start --host https://<subdomain>.amocrm.ru --one-click`.** El
  navegador abre una página en connect.wirecat.dev, un servidor de WireCat en Rusia al que amoCRM puede llegar. La
  persona elige la cuenta y pulsa «Разрешить», y amoCRM crea en ella una integración de WireCat. Nadie copia un ID de
  integración, una clave secreta ni un token. amoCRM envía la clave secreta de la integración a connect.wirecat.dev, y
  `amo` la recoge una vez. `amo` canjea el código solo con la cuenta que nombra `--host`, y rechaza uno permitido en
  otra cuenta. Guarda y renueva el inicio de sesión igual que con `--client-id`. amoCRM solo deja permitirlo a un
  administrador de la cuenta ([amoCRM: el botón](https://www.amocrm.ru/developers/content/oauth/button)). Por ahora
  solo cuentas de amoCRM; Kommo inicia sesión con un token.
- **`amo setup` ofrece primero «Войти через amoCRM» a un administrador,** y el token en segundo lugar. WireCat Desktop
  muestra el enlace que hay que abrir y espera hasta que se permita el acceso.
- **`amo setup` pregunta si eres administrador de la cuenta.** Un administrador crea la integración como antes. Un
  usuario que no lo es recibe la petición que enviar a un administrador para un token de larga duración, un aviso de
  que el token lleva los permisos del administrador y, una vez conectado, cómo sincronizar sus propias negociaciones en
  lugar de las del administrador. WireCat Desktop muestra los mismos pasos. La página de instalación tiene el mismo
  camino en "Si no eres administrador".

### Corregido

- **La ayuda compartida del CRM ya no menciona leads ni los campos de Bitrix24.** amoCRM no tiene leads aparte:
  `changes list`, `search all` y los demás comandos compartidos describen ahora solo negociaciones.
- La configuración y la página de instalación ya no dicen que cualquiera puede iniciar sesión con la integración en el
  navegador: la guía de amoCRM dice que ofrece ese inicio de sesión solo en cuentas donde la persona es administradora
  ([amoCRM: paso a paso](https://www.amocrm.ru/developers/content/oauth/step-by-step)).

## 0.2.0 — 19.11.2026

### Añadido

- **`amo guide` lista escenarios de tareas frecuentes**, cada uno como comandos en orden y para qué sirve cada uno: la
  primera sincronización y el tablero del embudo, mantener la copia al día, y dejar que un agente cambie el CRM sin
  sorpresas.
- El README empieza con el banner de WireCat, y la página de instalación explica cómo WireCat Desktop conecta `amo`.

## 0.1.1 — 18.11.2026

### Corregido

- Publicado desde GitHub Actions con la firma de npm (provenance), así WireCat Desktop lo instala: Desktop rechaza la
  versión de una herramienta integrada que no compiló el workflow de su propio repositorio, y 0.1.0 se publicó desde un
  ordenador.
- La documentación para usuarios está al nivel de la de bitrix24-cli: páginas de MCP y de permisos, una página de inicio
  completa, `amo <profile> setup` en el inicio rápido del README, variables de entorno en la página de configuración y
  más filas en la resolución de problemas.

## 0.1.0 — 17.11.2026

### Añadido

- Partió de `@wirecat/cli-template` 0.24.0.
- Un ajuste de perfil `host` y el flujo de conexión de WireCat Desktop para un token de larga duración, en inglés, ruso
  y español (`amo setup`, `src/setup/`). `session start` guarda también `host`.
- Con cli-core 0.676.0: un perfil lee sin conexión solo las negociaciones de su propio usuario en una copia que hizo
  otro perfil de la misma cuenta (el administrador sigue leyéndolo todo), `organizations create|update --email|--phone`
  escriben los campos propios de la empresa o se niegan si la cuenta no los tiene, y `pipelines show --since-time|--until-time`
  dan el embudo de un periodo.
- Con cli-core 0.681.0 y cli-base 0.106.0: `setup apply --dry-run` nunca abre el llavero, y las partes de una skill se
  sirven junto a ella.
- Con cli-core 0.683.0: `changes list` y el resumen funcionan en Node 22.16, una nota aparece una sola vez en
  `changes list`, y se rechaza `config set crm.amocrm:<host>.self` (solo una sincronización con sesión iniciada fija el
  usuario de la copia).
- Con `config set crm.amocrm:<host>.activities on`, `sync` copia las tareas, los comentarios y las llamadas de tus
  negociaciones y sus clientes (90 días atrás la primera vez). `activities list` los lista, `changes list` muestra qué
  cambió y `schedule command crm-digest --at 08:30 -- changes list --format report` envía un resumen cada mañana. Una
  tarea borrada en amoCRM sale de la copia en la siguiente sincronización. Una llamada no guarda el número de teléfono
  ni la grabación, y el resumen no imprime el texto de las notas.
- `session start --host <address>` inicia sesión en una cuenta de amoCRM o Kommo con un token de larga duración, leído
  sin mostrarlo o desde stdin y guardado en el llavero con la dirección. `session status --check` muestra la cuenta y el
  usuario.
- `api list`, `api show` y `api call` llegan a cada operación de la referencia de la API v4 de amoCRM, cada una con su
  propia clave de permiso, los parámetros de consulta en `--params` y el cuerpo en `--body`. Las lecturas propias y los
  cambios de negociaciones, contactos y empresas están permitidos, y las demás lecturas, escrituras y borrados
  preguntan. Conversaciones, chats, Salesbots, webhooks, widgets, llamadas, añadir usuarios y escribir tareas están
  denegados hasta que los permitas.
- Solo el administrador de la cuenta borra, deja un campo vacío, desvincula registros o lee contactos, empresas, notas y
  eventos con `api call`, digan lo que digan los permisos.
- `sync` copia las negociaciones asignadas a ti y a los compañeros que elija un administrador, con sus embudos, su
  historial de etapas y sus borrados, y solo los contactos y empresas de esas negociaciones. Reduce sus lecturas con el
  complemento de filtros de la API de amoCRM cuando la cuenta lo tiene.
- `deals list`, `show`, `create`, `update`, `move` y `close` trabajan sobre la copia y escriben en amoCRM.
  `close lost` acepta un motivo de pérdida por su nombre. No hay `deals delete`: la API v4 no puede borrar una
  negociación.
- `people`, `organizations` y `users` leen la cuenta en directo. Se pueden crear y cambiar contactos y empresas. Quien
  no es administrador ve los teléfonos y correos del cliente de otro usuario como mucho 100 veces al día con `show`.
- `session start --client-id <id>` inicia sesión con tu propia integración privada por OAuth y renueva el token de
  acceso por sí mismo. La Redirect URI de la integración es `https://wirecat.dev/webhooks/apps/amo-callback`.
- `account remove` olvida el inicio de sesión y los archivos de un perfil. `--delete-data` además borra la copia de la
  cuenta, y se niega mientras otro perfil lee la misma cuenta (`--dry-run` lo lista todo y avisa).
- `schedule` ejecuta `sync` con un temporizador.
- `sync` continúa dentro de una página cuando se acaba el presupuesto de peticiones de una ejecución, y lee los clientes
  solo por los ids que nombran sus negociaciones. Un cliente de un compañero que no está en ninguna de tus
  negociaciones nunca entra en la copia, y un registro recuperado de la papelera de amoCRM vuelve sea cual sea el orden
  en que amoCRM lista los eventos.

### Cambiado — puede romper llamadas

- **La entrada del MCP Registry pregunta qué perfiles servir.** Antes iniciaba `mcp serve --profiles all`, así que un
  cliente que instalaba el servidor desde el registro llegaba a todas las cuentas del ordenador sin que el propietario
  eligiera. Ahora `--profiles` es un argumento obligatorio con el ejemplo `personal`: el cliente pide un perfil, una
  lista separada por comas o `all`. Por qué: una CLI nunca elige una cuenta por el propietario
  ([WC-MCP-9](https://github.com/WireCatLabs/cli-base/blob/main/docs/standards/mcp.md#wc-mcp-9--a-server-serves-the-profiles-it-is-told-with-one-connection-for-each)). Atención: un cliente configurado desde la entrada antigua mantiene `--profiles all` hasta que se configure de nuevo. Un
  servidor añadido a mano o con `mcp config` no cambia.

### Corregido

- Un inicio de sesión con `AMO_TOKEN` y `AMO_HOST` ahora encuentra a su usuario: cada comando pregunta a la cuenta de
  quién es el token, como hace `session start`, así que `deals list` y las demás lecturas de la copia muestran las
  negociaciones de ese usuario en lugar de ninguna. El token no se guarda en ningún sitio. Con `--offline` no se
  pregunta a nadie, y las lecturas no muestran ninguna.
