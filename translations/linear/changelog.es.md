---
title: "Registro de cambios"
---

Cambios destacados de `@wirecat/linear-cli`. Una sección por versión, la más reciente primero.

## 0.11.0 — 05.12.2026

### Eliminado

- **El comando `linear`.** Desde la 0.10.0 ejecutaba `lnr` con un aviso. Usa `lnr` en su lugar; el antiguo servidor
  MCP `linear` de un agente necesita `lnr <profile> mcp add claude-code` (o `codex`). `wcat linear` sigue funcionando.

## 0.10.0 — 04.12.2026

### Cambios — pueden romper scripts

- **El comando ahora es `lnr`**, así que ya no ocupa el nombre de otras herramientas de Linear. Los perfiles, los
  inicios de sesión, las incidencias copiadas y los temporizadores de sincronización siguen donde estaban. Las
  herramientas MCP son `lnr_read`, `lnr_write` y `lnr_tools_search`, y la entrada del servidor es `lnr-<profile>`: un
  agente que permitió las herramientas `linear_*` vuelve a preguntar. `lnr <profile> mcp add claude-code` (o `codex`)
  añade la entrada nueva.
- **`linear` funciona hasta la 0.11.0**: imprime un aviso y ejecuta `lnr`. Un agente que ejecuta `linear mcp serve`
  también sigue funcionando. Quita su antiguo servidor `linear` cuando hayas añadido `lnr`.

## 0.9.0 — 03.12.2026

### Añadido

- **Los documentos se pueden escribir**: `documents create` y `documents update`, que responden con la `url` del
  documento.
- **Hitos**: `milestones list` y `create`, `milestone:` en `issues list` y `--milestone` en una incidencia.
- **Vencimientos**: `due:2026-12-04`, un intervalo o `due:none` en `issues list`, y `--due` en una incidencia.
- **Nombres donde hacía falta un id**: un nombre de usuario, un nombre de pila, parte del nombre de un proyecto o
  `P-ENG-12`, en los filtros, las escrituras y las escrituras directas de `api`.

### Cambios — pueden romper scripts

- **Una escritura directa de `api` que asigna una incidencia a alguien que no seas tú necesita
  `issues.assign-others`**, igual que `issues update`. Por defecto se rechaza:
  `linear <profile> config set permissions.issues.assign-others allow` lo permite.
- **`--dry-run` rechaza un id o un nombre que la copia de Linear no tiene**, en vez de informar de un éxito.

### Corregido

- **Una escritura directa de `api` responde con la `url`** y el `slugId` de lo que creó, y la copia tiene el cambio al
  momento.
- **La skill también se encuentra para proyectos, hitos y documentos**, no solo para incidencias.

## 0.8.4 — 03.12.2026

### Corregido

- **Basado en @wirecat/cli-core 3.9.0** (antes 3.8.10) y **@wirecat/cli-base 3.2.1** (antes 3.1.7). Las horas en la
  salida de texto se muestran ahora en la zona horaria del ordenador con su desfase, como `2026-01-15 00:30 +01:00`, en
  vez de en UTC sin ninguna marca. Una respuesta `--json` conserva todos los campos en UTC y añade `<field>_local` al
  lado, con la zona en `meta.timezone`. Las filas de `--compact` imprimen la fecha completa con su año y su desfase.
  `linear --help` remite a los agentes primero a la skill, y `linear api --help` enumera los grupos de la API en vez de
  todos los comandos. La referencia de API de la skill para un grupo grande se divide en partes numeradas, como
  `api-issue-1.md`.
- **La descripción de la skill manda toda lectura y búsqueda a `wcat search all`**, incluso cuando la pregunta nombra
  Linear. La búsqueda y las lecturas propias de `linear` son la alternativa cuando wcat no está instalado. En una
  prueba, un agente eligió una skill por su descripción y nunca probó wcat.
- **Una skill para agentes más corta que coincide con los comandos.** `skill show` imprime lo esencial, el flujo
  habitual y los errores comunes en 3,4 KB. Dice que se busque primero con `wcat search all` y que se use la búsqueda
  propia de `linear` cuando wcat no está instalado. Ya no dice que los campos de `issues list` solo aceptan ids: también
  aceptan un nombre, como dice `issues list --help`.
- **`linear --help` enumera lo que puedes hacer** con linear, en siete líneas.

## 0.8.3 — 01.12.2026

### Añadido

- **Una incidencia conserva los enlaces de GitHub del propio Linear.** Una sincronización guarda el nombre de la rama
  de cada incidencia, sus adjuntos (las pull requests, issues y commits que enlazó la integración de GitHub de Linear,
  con su URL y su origen) y sus relaciones con otras incidencias (bloquea, duplicada, relacionada, similar), e
  `issues show` las devuelve, así que un CLI de GitHub puede unir incidencias de Linear con pull requests. Las
  incidencias se leen de 25 en 25 por página en vez de 50, para no pasar el límite de complejidad de Linear
  ([DESIGN.md](https://github.com/WireCatLabs/linear-cli/blob/v0.11.0/docs/dev/DESIGN.md#further-answers)).

### Corregido

- **Basado en @wirecat/cli-core 3.8.10** (antes 3.6.3) y **@wirecat/cli-base 3.1.7** (antes 3.1.4). La referencia
  `tracker:` que imprimen `search all` e `issues search` ahora abre la incidencia en `issues show`, `issues assign`,
  `issues update` e `issues comments create`. Antes respondían que la copia no tenía esa incidencia. `search all`
  también pone debajo de un resultado un registro más reciente que puede corregirlo, y pone arriba el chat privado de
  una persona nombrada. `issues show` e `issues
  list` marcan como no fiable el texto de los enlaces de una incidencia, porque el título de una pull request es texto
  de cualquiera. La clave de una incidencia, como `ENG-214`, en un mensaje, una nota o un documento enlaza ahora con la
  incidencia sincronizada que tiene esa clave. El primer comando tras la actualización pasa el almacén local a la
  versión 85 una sola vez. Las versiones anteriores aún lo abren.
- **Un perfil mal escrito se nombra como tal.** Un comando del gestor de incidencias con un perfil que este ordenador
  nunca ha visto respondía "not signed in" con un motivo no registrado. Ahora responde `not_found` con
  `profile.unknown` y los perfiles de este ordenador, y mantiene la pista para iniciar sesión en un perfil nuevo a
  propósito, como hacen todos los demás CLI de WireCat.

### Seguridad

- **cross-spawn 7.1.0** a través de cli-base 3.1.7 (GHSA-ghv9-86vm-4v8m, crítico en Windows), así que el paquete
  publicado vuelve a pasar `npm audit`.

## 0.8.2 — 30.11.2026

### Añadido

- **`linear store migrate`, `linear store info` y `linear store recover`.** Una búsqueda que encuentra el almacén local
  por detrás de esta versión pide ejecutar `linear store migrate`, y este CLI no tenía ese comando. Un almacén dañado
  ahora nombra `linear store recover`.

### Corregido

- **Basado en @wirecat/cli-core 3.6.3 y @wirecat/cli-base 3.1.4** (antes 3.4.1 y 2.1.0).
- **Una búsqueda nunca escribe en el almacén local**, así que también se busca en un almacén en el que este CLI no puede
  escribir. Un comando que escribe indexa lo que guardó al cerrar el almacén.
- **`session end` después de `session start --credential-storage file` borra `credentials.json`** cuando tenía el
  último inicio de sesión. Antes se quedaba como `{}`. Un archivo que aún tiene el inicio de sesión de otro perfil se
  conserva.
- **Las comprobaciones de publicación siguen pasando después del 2026-12-11.** La auditoría de cli-base 2.x señalaba
  diferencias compartidas con fecha límite del 2026-11-27, que cli-base 3.1.4 ya ha revisado.
- **Basado en @wirecat/cli-core 3.6.3** (antes 3.6.0). Una apertura de solo lectura ya no construye índices, así que la
  primera búsqueda tras una actualización lee el almacén tal como está.

## 0.8.1 — 30.11.2026

### Seguridad

- **La búsqueda por significado ya no deja que ONNX Runtime informe a Microsoft** (cli-core 3.4.1, antes 3.2.0). ONNX
  Runtime de Microsoft ejecuta los modelos de significado una vez que `models download` de una herramienta de WireCat
  los ha colocado. Su telemetría de uso está activada por defecto: en Linux y macOS guardaba un id de dispositivo y una
  cola de eventos en
  `~/.cache/Microsoft/DeveloperTools/.onnxruntime/` (macOS:
  `~/Library/Application Support/Microsoft/DeveloperTools/.onnxruntime/`) y enviaba eventos de uso a Microsoft. linear
  ahora la desactiva antes de que se cargue el runtime. Una carpeta escrita antes de esta versión se queda hasta que la
  borres. Medido antes y después en
  [cli-testing](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/onnx-telemetry/README.md).

## 0.8.0 — 29.11.2026

### Corregido

- **Los agentes de IA reciben respuestas más cortas de linear por MCP.** `linear_tools_search` devuelve como mucho 5
  coincidencias, con los argumentos completos solo de las 2 primeras. Un nombre exacto con `schema: true` da el esquema
  completo de un comando. Los registros que lee un agente omiten los campos vacíos. Las respuestas de la terminal,
  `--json` y `--full` no cambian. Basado en @wirecat/cli-core 3.2.0.

## 0.7.0 — 28.11.2026

### Añadido

- **WireCat Desktop lee de linear su inicio de sesión y su puerto MCP.** El manifiesto (`linear --wcat-describe`)
  ahora indica el puerto del servidor MCP, 8757, y el inicio de sesión que ejecuta Desktop: una clave de API personal,
  escrita en stdin.
- **La skill para agentes tiene una página de API por entidad** (cli-base 1.2.0). Un agente que quiere archivar una
  incidencia lee `linear skill show api-issue`, no la página `api-mutation` de 4.000 líneas. `api show` imprime las dos
  etiquetas, y `api list tag:issue` funciona. Los comandos, sus nombres y sus claves de permiso no cambian.

### Corregido

- **El paquete de linear es más pequeño: ya no lleva su propia copia de cli-core.** Basado en `@wirecat/cli-core`
  3.0.0 y `@wirecat/cli-base` 2.1.0. Necesario para la versión 79 del almacén de WireCat (`memo` pasó a ser `wcat`).

## 0.6.0 — 27.11.2026

### Cambios — pueden romper scripts

- **linear se basa en cli-core 2.0.0.** Tras su primera ejecución el almacén compartido está en la versión 78, y solo
  lo abren las herramientas con cli-core 2.0: actualiza todos los CLI de WireCat de este ordenador a la vez. En el
  almacén, los agentes de IA ahora son `agent:<id>` con el tipo `agent` (antes `bot:<id>` y `bot`), y los bots
  remitentes son `bot:<id>` (antes `sender-bot:<id>`). La migración guarda primero una copia para revertir.
- **`session status` y `session list` ahora son comandos propios de cli-core.** Funcionan como antes. La instantánea
  MCP `contracts/mcp-catalogue.json` ya no los lista como propios de este CLI, y `linear --help` ahora lista
  `session list`.

### Corregido

- El README buscaba incidencias con palabras entre comillas, que esta versión busca como una sola frase, y prometía una búsqueda por significado que `issues search` aún no tiene: los ejemplos pasan las palabras sin comillas, y la búsqueda por significado se presenta como de `memo`.

## 0.5.0 — 25.11.2026

### Cambios — pueden romper scripts

- **linear se basa en cli-core 1.0.0 y cli-base 1.0.0.** Tras su primera ejecución el almacén está en la versión 73,
  y solo lo abren las herramientas con cli-core 1.0, así que actualiza todos los CLI de WireCat de este ordenador a la
  vez. La migración guarda una copia para revertir y no se ejecuta si no puede escribirla.
- **`sync --rescan` ya no deja que una sincronización marque como borradas la mayor parte de las incidencias o los
  documentos.** Solo vuelve a listarlo todo. Cuando la protección retiene una pasada, `sync --allow-deletions <count>`
  deja marcar como borrados como mucho ese número. La opción es para el propietario en una terminal, y el servidor MCP
  no la ofrece.
- **Una llamada MCP que nombra una carpeta denegada responde `permission_error`**, no `validation_error`.

## 0.4.1 — 25.11.2026

### Corregido

- Un agente que lee `linear skill show` aprende ahora los usos principales: sincronizar, buscar incidencias por palabras clave, filtrar por id, escribir incidencias y dónde están en el grupo `api` el archivado, las relaciones, los adjuntos y los hitos. Antes era el texto de ejemplo de la plantilla.

## 0.4.0 — 25.11.2026

### Añadido

- **Los ciclos de Linear, como sprints.** `sync` copia los ciclos de cada equipo, `sprints list` los muestra con su
  número, inicio y fin, y `issues list sprint:<id>` (o `sprint:none`) acota las incidencias. Un ciclo sin nombre se
  muestra como `Sprint <number>`.
- **Una incidencia movida a la papelera de Linear sale de la copia local.** Moverla a la papelera no cambia su hora de
  edición, así que una sincronización que solo lee cambios no la veía. La comprobación diaria de incidencias borradas
  ya no cuenta las de la papelera, así que ellas y sus comentarios salen de la copia. Una incidencia restaurada de la
  papelera vuelve en la siguiente comprobación diaria. La respuesta de `sync` dice cuándo se hizo esa comprobación por
  última vez y cuándo toca la próxima (`deletions`).
- **Un documento restaurado de la papelera de Linear vuelve sin `--rescan`.** Una vez por semana `sync` recorre
  enteras las carpetas elegidas y lo trae de vuelta.

### Corregido

- **Las incidencias en un estado Duplicate se conservan.** Su estado se perdía, así que apuntaban a un estado que la
  copia no tenía. Ahora `issues list type:duplicate` las muestra, y una tarea de una de ellas se cierra.
- **Un `sync` sin nada nuevo lo dice.** Sus recuentos nombran solo las filas que cambiaron, así que Desktop lo muestra
  al día. Un tipo de dato que la clave no puede leer aparece en `meta.issues`.

## 0.3.1 — 24.11.2026

### Corregido

- **Un documento movido a la papelera de Linear sale de la copia local en la siguiente sincronización.** Moverlo a la
  papelera no cambia su hora de edición, así que un `sync` normal no lo veía hasta `sync --rescan`. Ahora la
  sincronización también lee el registro de auditoría de documentos borrados del espacio de trabajo. Si Linear niega
  ese registro a tu clave (necesita acceso al registro de auditoría), la sincronización sale bien igualmente y avisa
  `source.deletions-unchecked`. Entonces `sync --rescan` encuentra los documentos de la papelera. Un documento que
  restauras de la papelera vuelve solo con `sync --rescan`.

## 0.3.0 — 23.11.2026

### Añadido

- **Los documentos de Linear, sincronizados junto a las incidencias.** El mismo `sync` los copia en el almacén local,
  y los comandos de documentos comunes de cli-core los leen sin conexión: `folders` elige los proyectos (`linear:all`
  para todos los proyectos y los documentos fuera de ellos), `documents list|show|export|history|context`, `search`,
  `status`, `changes`, `catalog`, y los grupos `tags`, `notes`, `memories`, `facts`, `relationships` e `identities`.
  `linear <profile> search` los encuentra por palabras y por significado, y `search all` de memo los encuentra en el
  apartado de notas como tipo `document`. Solo se quita un documento que Linear puso en la papelera. Uno archivado,
  oculto o que ya no se ve conserva su texto.
- **Incidencias, proyectos y comentarios encontrados por significado.** `sync --embed` los indexa con un modelo ya
  descargado, y entonces `search all` de memo los encuentra por significado además de por palabras (cli-core
  0.730.0).
- **Incidencias encontradas por otras formas de una palabra y por su comienzo.** `search all` e `issues search`
  encuentran "invoices" con "invoice" y "export" con "exp…" (cuatro letras o más). Los comentarios se encuentran por
  significado junto con la clave y el título de su incidencia, y dos inicios de sesión en un mismo espacio de trabajo
  muestran cada incidencia una vez (cli-core 0.736.0).
- **Crear, cambiar y comentar incidencias de Linear.** `linear <profile> issues create --title …`,
  `issues update <issue>` e `issues comments create <issue> --text …`, a partir de las escrituras de gestor de incidencias de
  cli-core. Un equipo, estado, etiqueta, proyecto o usuario se nombra por su id o por un nombre que solo tiene una fila
  de la copia local. Cada escritura comprueba su propia clave (`issues.create`, `issues.update`,
  `issues.comments.create`) y la clave de la operación de la API. `--dry-run` muestra la escritura y no envía nada.
  Asignar una incidencia a otra persona comprueba también `issues.assign-others`, denegado salvo que tu perfil lo
  permita.

## 0.2.0 — 21.11.2026

### Añadido

- **Las incidencias de Linear asignadas a ti se vuelven tus tareas de WireCat.** Después de cada `sync`, cada
  incidencia abierta asignada al usuario con la sesión iniciada es una tarea en el almacén común, con la clave y el
  título de la incidencia (`ENG-12 Fix login`), así que la página Tasks de WireCat Desktop y tu agente la ven. La
  tarea se cierra cuando la incidencia se completa, se cancela, se archiva, se borra, se queda sin asignar o pasa a
  otra persona, y se abre de nuevo cuando la incidencia vuelve a ti. Una tarea que cerraste tú sigue cerrada, y una
  que reabriste no se vuelve a cerrar. La respuesta de la sincronización dice lo que hizo en `tasks`. No se escribe
  nada en Linear.

### Cambios — pueden romper scripts

- **`issues assign` da a su tarea la clave y el título de la incidencia**, que cada sincronización mantiene al día.
  Antes la tarea no copiaba nada del texto de la incidencia. Asignar una incidencia de la que la sincronización ya hizo
  una tarea convierte esa tarea en tuya y la abre de nuevo si estaba cerrada, y que la incidencia pase a otra persona
  ya no la cierra.
- **Una llamada `api` cuya clave de permiso es `deny` (o `readonly`, para una escritura) se rechaza antes de leer su
  cuerpo**, con `permission_error` (código 5). Antes, un cuerpo ausente o no válido respondía primero
  `validation_error` (código 2).

### Corregido

- **La ayuda del grupo `api` nombra el esquema GraphQL de Linear**, no un documento OpenAPI.
- **`api show` acepta una operación por su nombre entre comillas, su nombre antiguo o su id de operación.**
- **Los pasos de inicio de sesión nombran la página correcta.** Una clave de API personal de Linear se crea en
  Settings → Account → Security & access, y a los pasos les faltaba Account.
- **Las páginas de seguridad y de ajustes ya no nombran el ejemplo de la plantilla.** Hablaban de una dirección
  inventada y de un comando `comments` que linear no tiene.

## 0.1.0 — 18.11.2026

### Añadido

- Creado a partir de `@wirecat/cli-template` 0.31.0.
- Construido a partir de un solo archivo, `wirecat.config.ts`, sin hooks.
- **`linear <profile> sync` copia tu espacio de trabajo de Linear en el almacén local de WireCat**: equipos, usuarios,
  estados del flujo de trabajo, etiquetas, proyectos, incidencias y comentarios, con los archivados marcados. Después
  de la primera vez solo lee lo que cambió, y una vez al día encuentra lo que Linear borró. La copia pertenece al
  usuario cuya clave de API personal inició sesión, porque Linear muestra a cada miembro equipos distintos.
- **`linear <profile> issues`, `projects`, `teams`, `users`, `states` y `labels` leen la copia**, también sin
  conexión. `issues assign ENG-12` convierte una incidencia en tu tarea: la tarea apunta a la incidencia y no copia
  nada de su texto.
- **`linear <profile> api` llega a cada consulta y mutación del esquema GraphQL de Linear**, un comando para cada una.
  Una escritura pide su clave de permiso, y un borrado o un archivado pide `linear.delete`.
- Inicio de sesión con una clave de API personal de Linear por stdin: `linear <profile> session start`. Se guarda en el
  llavero del sistema, nunca como argumento.
