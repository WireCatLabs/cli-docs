---
title: "Historial de cambios"
---

Cambios destacados en `@wirecat/attio-cli`. Una sección por versión, la más nueva primero.

## 0.11.4 — 04.12.2026

### Añadido

- `activities create --text-file <path>` lee el texto de un comentario de un archivo o de stdin (`-`), así que las
  reglas de grabación de WireCat se lo pasan sin la línea de comandos (cli-core 3.12.10).

## 0.11.3 — 04.12.2026

### Corregido

- **attio pasa a cli-core 3.12.0 y cli-base 3.2.5.** Un sync iniciado desde WireCat Desktop imprime su progreso, y el
  almacén local pasa a la versión 89, que añade notificaciones. Todas las herramientas de WireCat pasan a esta versión
  a la vez: una herramienta con un cli-core anterior no puede leer un almacén que uno más nuevo ya migró.

## 0.11.2 — 03.12.2026

### Añadido

- **`search all --quick`** busca solo palabras e inicios de palabra, para buscar mientras escribes: sin significado,
  sin corrección de erratas, y no escribe nada. Construido sobre @wirecat/cli-core 3.6.0 y @wirecat/cli-base 3.1.4
  (antes 3.4.1 y 2.1.0).

### Corregido

- **Las horas se muestran en tu propia zona horaria, con el desfase**, como `2026-01-15 00:30 +01:00`, en vez de en
  UTC sin ninguna marca. Una respuesta `--json` conserva todos los campos en UTC y añade `<field>_local` al lado, con la
  zona en `meta.timezone`. Una fila de `--compact` imprime la fecha completa con su año y su desfase. Construido sobre
  @wirecat/cli-core 3.9.0 y @wirecat/cli-base 3.2.1 (antes 3.6.0 y 3.1.4).
- **La primera pantalla de `--help` remite a los agentes primero a `attio skill show`** y cambia la lista de las otras
  herramientas de WireCat por una línea `wcat search all` y `wcat --help`.
- **La referencia de la skill para un grupo grande de la API empieza con la lista de sus comandos**, así que un agente
  encuentra el que necesita antes de leer toda la página.
- **Una búsqueda nunca escribe en el almacén local**, así que también se busca en un almacén en el que este CLI no puede
  escribir. Un comando que escribe indexa lo que guardó al cerrar el almacén.
- **`session end` después de `session start --credential-storage file` borra `credentials.json`** cuando tenía el
  último inicio de sesión. Antes se quedaba como `{}`. Un archivo que aún tiene el inicio de sesión de otro perfil se
  conserva.
- **Las comprobaciones de publicación siguen pasando después del 2026-12-11.** La auditoría de cli-base 2.x señalaba
  diferencias compartidas con fecha límite del 2026-11-27, que cli-base 3.1.4 ya ha revisado.
- **La skill envía «encuentra una negociación por lo que dicen sus notas» a `wcat search all`.** Decía que wcat
  encuentra los registros del CRM solo por el título. En realidad wcat encuentra una negociación también por las
  palabras de sus actividades, y por su significado cuando `attio <profile> sync --embed` ha construido sus vectores.
  El propio `search all` de `attio` sigue como alternativa sin wcat, y en los campos personalizados del CRM solo busca
  `attio`.
- **La skill envía primero a `wcat` cada lectura del CRM sincronizado.** Un agente elige una skill por su descripción,
  y la antigua reclamaba para `attio` cada pregunta sobre Attio. Ahora la descripción deja a `attio` la sincronización,
  los cambios en registros, la API y la configuración, y envía «cómo va una negociación, qué está abierto, quién es este
  cliente, qué se dijo» a `wcat search all`, `wcat deals list` y `wcat deals context`. La búsqueda y las lecturas
  propias de `attio` siguen como alternativa sin wcat.
- **La skill del agente es un núcleo corto que envía las búsquedas primero a `wcat`.** `SKILL.md` conserva qué hace
  attio, la regla del perfil, la lectura habitual en seis pasos, los límites de escritura y los errores que cometieron
  los agentes en las pruebas. El detalle pasó a los nuevos `references/reading.md`, `writing.md` y `setup.md`. Dice que
  `wcat search all` busca en el CRM junto con el correo, los chats y las notas, y que el propio `search all` de `attio`
  es el que encuentra negociaciones por el significado de sus notas y tareas.
- **`attio --help` muestra lo que puedes hacer y por dónde empezar**, como las otras herramientas de CRM: siete tareas y
  `attio work session start`.
- **`attio api` dice por qué Attio rechazó una llamada.** Attio responde con el mismo estado cuando falta un permiso,
  por el plan y por una cuota agotada. Ahora el error dice cuál de ellos es.

## 0.11.1 — 30.11.2026

### Seguridad

- **La búsqueda por significado ya no deja que ONNX Runtime informe a Microsoft** (cli-core 3.4.1, antes 3.2.0). ONNX
  Runtime de Microsoft ejecuta los modelos de significado una vez que `models download` de una herramienta de WireCat
  los ha colocado. Su telemetría de uso está activada por defecto: en Linux y macOS guardaba un id de dispositivo y una
  cola de eventos en
  `~/.cache/Microsoft/DeveloperTools/.onnxruntime/` (macOS:
  `~/Library/Application Support/Microsoft/DeveloperTools/.onnxruntime/`) y enviaba eventos de uso a Microsoft. attio
  ahora la desactiva antes de que se cargue el runtime. Una carpeta escrita antes de esta versión se queda hasta que la
  borres. Medido antes y después en
  [cli-testing](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/onnx-telemetry/README.md).

## 0.11.0 — 29.11.2026

### Corregido

- **Los agentes de IA reciben respuestas más cortas de attio por MCP.** `attio_tools_search` devuelve como mucho 5
  coincidencias, con los argumentos completos solo de las 2 primeras. Un nombre exacto con `schema: true` da el esquema
  completo de un comando. Los registros que lee un agente omiten los campos vacíos. Las respuestas de la terminal,
  `--json` y `--full` no cambian. Basado en @wirecat/cli-core 3.2.0.
- **Un agente al que se le pide añadir una nota a una negociación o a una persona encuentra `activities create`.**
  Attio guarda un comentario como nota, y la ayuda del comando ahora lo dice en un ejemplo.

## 0.10.0 — 28.11.2026

### Añadido

- **WireCat Desktop lee el puerto MCP de attio del propio attio.** El manifiesto (`attio --wcat-describe`) ahora
  nombra el puerto del servidor MCP, 8759.

### Corregido

- **El paquete de attio es más pequeño: ya no lleva su propia copia de cli-core.** Basado en `@wirecat/cli-core` 3.0.0
  y `@wirecat/cli-base` 2.1.0. Necesario para la versión 79 del almacén de WireCat (`memo` pasó a ser `wcat`).

## 0.9.0 — 27.11.2026

### Cambiado — puede romper a quien llama

- **attio se basa en cli-core 2.0.0.** Tras su primera ejecución el almacén compartido está en la versión 78, y solo lo
  abren las herramientas con cli-core 2.0: actualiza a la vez todos los CLI de WireCat de este ordenador. En el
  almacén, los agentes de IA son ahora `agent:<id>` con el tipo `agent` (antes `bot:<id>` y `bot`), y los bots
  remitentes son `bot:<id>` (antes `sender-bot:<id>`). La migración guarda antes una copia para revertir.
- **`session status` y `session list` son ahora comandos propios de cli-core.** Funcionan como antes. La instantánea
  de MCP `contracts/mcp-catalogue.json` ya no los lista como propios de este CLI, y `attio --help` ahora lista
  `session list`.

## 0.8.0 (25.11.2026)

### Añadido

- **Reuniones y lo que se dijo en sus llamadas.** Con el ajuste `activities` activado, `sync` copia también tus
  reuniones de Attio, con las transcripciones de las grabaciones terminadas de sus llamadas, así que `search all`
  encuentra una negociación por una palabra dicha en una llamada y `deals show` lista sus reuniones. Una reunión que
  Attio vinculó a personas y empresas va también a sus negociaciones. El token necesita `meeting:read` y
  `call_recording:read`. Sin `meeting:read` no se copia ninguna reunión, y las notas y tareas borradas en Attio siguen
  saliendo de la copia. Una llamada se guarda hasta sus primeros 20.000 caracteres
  ([uso](./usage.md#notes-and-tasks-on-a-deal), [instalación](./installation.md)).

## 0.7.0 (25.11.2026)

### Cambios que pueden romper scripts

- **attio se basa en cli-core 1.0.0 y cli-base 1.0.0.** Tras su primera ejecución el almacén está en la versión 73, y
  solo lo abren las herramientas con cli-core 1.0, así que actualiza todos los CLI de WireCat de este ordenador a la
  vez. La migración guarda una copia para revertir y no se ejecuta si no puede escribirla (`store migrate --no-backup`
  migra de todos modos).
- **`sync --rescan` ya no deja que una sincronización marque como borrada la mayor parte de un tipo.** Solo vuelve a
  listarlo todo. Cuando la protección retiene una pasada, `sync --allow-deletions <count>` deja marcar como borrados
  como mucho ese número de registros. La opción es para el propietario en una terminal, y el servidor MCP no la
  ofrece.
- **Una sincronización ya no marca registros como borrados cuando Attio no pudo listar un tipo entero.** La pasada de
  ids espera hasta que llega una lista completa.
- **Una llamada MCP que nombra una carpeta denegada responde `permission_error`**, no `validation_error`.

### Corregido

- **El índice de la referencia de comandos nombra las notas y tareas.** Los comandos `activities` estaban en la
  página, pero faltaban en la lista de arriba ([comandos](./commands.md#attio-activities)).

## 0.6.0 — 25.11.2026

### Añadido

- **Añade una nota o una tarea a una negociación, una persona o una empresa.** `activities create comment` añade una
  nota, `activities create task` una tarea con un título, un texto y una fecha límite, y `activities close` marca una
  tarea como hecha. Cada uno pregunta antes, como todo cambio en Attio. `activities list` lista las notas y tareas que
  guarda la copia, primero las tareas abiertas. Para añadirlas, el token necesita los ámbitos `note:read-write` y
  `task:read-write` ([uso](./usage.md#notes-and-tasks-on-a-deal)).

## 0.5.3 — 25.11.2026

### Corregido

- **La habilidad le dice a un agente que pregunte a `search all` por significado antes de leer cada nota.** Encuentra
  negociaciones por lo que significan sus notas y tareas una vez que `sync --embed` ha creado sus vectores, y después
  de los nombres exactos lista los nombres casi iguales y los nombres escritos en el otro alfabeto
  (`match: corrected`). En la prueba de agentes con HubSpot, un agente leyó cada nota y tomó un nombre casi igual.

## 0.5.2 — 25.11.2026

### Corregido

- **Una nota o tarea borrada en Attio sale de la copia local en la siguiente sincronización.** Se quedaba para siempre
  en `deals show` y en `search all`. Cada sincronización lee todas las notas y tareas de Attio, así que la que ya no
  aparece se marca como borrada. Cuando un token no puede leer una de las dos listas, no se quita nada. Si una
  sincronización fuera a quitar la mayoría de una vez, las retiene y lo dice hasta `attio work sync --rescan`.

## 0.5.1 — 24.11.2026

### Corregido

- **`search all` y `deals list` encuentran un nombre cirílico escrito con letras latinas**, marcado como corrección.
  Un agente que buscó el nombre de una empresa rusa en letras latinas no encontró nada y respondió mal.

## 0.5.0 — 24.11.2026

### Añadido

- **`search all` encuentra una negociación por el significado de sus notas y tareas**, con otras palabras o en otro
  idioma, después de que `sync --embed` cree los vectores. Hasta entonces busca por palabras y lo dice.
- **`search all` y `deals list` encuentran un nombre latino escrito en cirílico** (`феррара` encuentra Ferrara), y un
  nombre que difiere en una letra de una palabra de la búsqueda.

### Corregido

- **`people create` y `people update` ya no ofrecen `--owner`.** Una persona en Attio no tiene responsable, y la
  opción se rechazaba dos veces antes de la escritura. La ayuda lista solo las opciones que Attio acepta.

## 0.4.1 — 24.11.2026

### Corregido

- El `closed_date` de una negociación ganada o perdida es el día en que entró en esa etapa en Attio. Era el día de la
  primera sincronización que la vio cerrada, así que un filtro como `closed:>=90d` contaba cada negociación ganada
  antes de que instalaras `attio`.

## 0.4.0 — 24.11.2026

### Añadido

- **Notas y tareas en la copia.** Con el ajuste `activities` activado, `sync` también copia las notas y tareas de las
  negociaciones, personas y empresas que guarda. `deals show` las muestra, y `search all` encuentra una negociación
  por las palabras de sus notas. Está desactivado hasta que lo activas, y el token necesita `note:read` y `task:read`.
  Ejemplo: `attio work config set crm.attio:<workspace id>.activities on`. Ver
  [notas y tareas](./usage.md#notes-and-tasks-on-a-deal).

## 0.3.1 — 23.11.2026

### Corregido

- `organizations show` y `people show` dan la descripción del registro en Attio entre sus campos, así que un agente
  al que le preguntan a qué se dedica un cliente la encuentra.
- `people show` y `organizations show` aceptan el `person:<id>` y el `organization:<id>` que da una negociación,
  desde cli-core 0.736.0. Antes respondían `not_found`.

## 0.3.0 — 23.11.2026

### Añadido

- **Las negociaciones y las personas se escriben en Attio, y cada cambio te pregunta antes.** `deals create`,
  `update`, `move`, `close` y `delete`, y `people create` y `update`, envían el cambio a Attio y guardan su respuesta,
  como hacen los demás CLI de WireCat para CRM. Cada clave pregunta en una terminal, y también cada escritura de `api`.
  Sin terminal, una escritura espera a `--yes`. Por MCP sigue adelante, así que es tu cliente MCP el que pregunta. Una
  escritura también comprueba la clave `api` de la operación que envía, así que `permissions.api readonly` la detiene.
  `--email` y `--phone` sustituyen toda la lista. La moneda de una negociación es la del espacio de trabajo, y otra se
  rechaza. Una negociación nueva sin `--owner` es tuya, porque Attio necesita un responsable en cada negociación. Las
  empresas no se escriben aquí: una empresa de Attio no tiene atributo de correo ni de teléfono. Ejemplo:
  `attio work deals move deal:1 --stage "In Progress"`.
- **`account remove`.** Cierra la sesión de un perfil y, con `--delete-data`, borra su copia local, cosa que rechaza
  mientras otro perfil de aquí siga leyendo ese espacio de trabajo. El `session start` de un segundo perfil a un
  espacio de trabajo que tiene otro perfil se rechaza (`session.duplicate`).
- **`schedule`, como en las demás herramientas de WireCat para CRM.**
  `attio work schedule command crm --every 1h -- sync` sincroniza cada hora, y `schedule command crm-digest --at 08:00 -- changes list --format report` envía el
  resumen matutino del CRM.

### Cambiado — puede romper a quien llama

- **Un comando del CRM en un perfil sin sesión iniciada responde `session.missing`**, como todas las demás
  herramientas de WireCat. Respondía `auth.missing`, que no usa ninguna otra herramienta. Un perfil que este
  ordenador no conoce en absoluto responde ahora `profile.unknown` (`not_found`), en lo que cli-core convierte un
  `session.missing` para un perfil desconocido, y nombra los perfiles que hay. El mensaje sigue diciendo cómo iniciar
  sesión.

### Corregido

- `deals close <deal> won` encuentra la etapa ganada también por su nombre, en un espacio de trabajo donde la
  celebración de la etapa está desactivada.
- **El servidor MCP avisa al agente de cada tipo de texto externo que puede ver**: nombres de negociaciones, embudos y
  etapas y de los miembros del espacio de trabajo, direcciones de correo, teléfonos y enlaces, las notas, correos,
  comentarios y transcripciones que leen los comandos `api`, y lo que encuentra `search all`. Solo nombraba los
  nombres de registros, los valores de atributos y los nombres de miembros.
- **La skill dice cómo funciona el inicio de sesión**: solo el propietario inicia sesión, nunca con el token como
  argumento, y qué ámbitos necesita el token.
- **La descripción del paquete nombra las negociaciones** junto a personas y empresas.

## 0.2.2 — 19.11.2026

### Corregido

- **La página de inicio, la instalación, el uso y la página de fallos dicen qué lee `sync`**: cada negociación y
  luego las personas y empresas que nombra. Una persona sin negociación se encuentra en directo con `people list`.
- **`people list` y `organizations list` dicen que buscan por palabras**, porque la búsqueda propia de Attio
  encuentra registros por palabras. Su ayuda ya no ofrece condiciones `field:value`, y una condición sobre un campo
  que no sea `name` se rechaza con ese motivo.
- **`people show Anna` encuentra a Anna por su nombre.** Attio rechazaba un nombre en lugar de un id de registro, y
  `show` se detenía ahí.

## 0.2.1 — 19.11.2026

### Corregido

- **La página de uso, las próximas mejoras y la referencia de comandos dicen qué copia `sync`**: tus negociaciones y
  las personas y empresas que aparecen en ellas. La referencia de comandos empieza con lo que encuentras en ella y una
  lista de sus secciones principales.

## 0.2.0 — 19.11.2026

### Cambiado — puede romper a quien llama

- **`attio <profile> sync` copia solo las personas y empresas que aparecen en tus negociaciones**, como hace
  bitrix24-cli. Attio añade una persona y una empresa por cada dirección de tu correo, y una copia completa guardaba
  miles a las que nunca vendes. Cualquier otra se sigue encontrando con `people list` y `organizations list`, que leen
  Attio en directo.

### Corregido

- **Un espacio de trabajo con el objeto Deals de Attio desactivado se sincroniza**, y `sync` lo indica como una
  carencia. Antes fallaba con `not_found`.

## 0.1.0 — 18.11.2026

### Añadido

- Partió de `@wirecat/cli-template` 0.28.0.
- Creado a partir de un solo archivo, `wirecat.config.ts`.
- **`attio <profile> sync` copia tus negociaciones de Attio en el almacén local de WireCat**, con su etapa, su
  responsable, su importe, su empresa, sus personas y los atributos propios del espacio de trabajo, y tus personas y
  empresas. Attio no puede listar lo que cambió desde un momento dado, así que cada sincronización lista todos los
  registros.
- **`attio <profile> deals`, `pipelines`, `changes`, `fields` y `search all` leen la copia**, también sin conexión. El
  único embudo de negociaciones de Attio es `Deals`: una etapa que Attio celebra es ganada, y una con el título "Lost"
  es perdida.
- **`attio <profile> people list|show` y `organizations list|show` leen Attio en directo**, con palabras que buscan en
  nombres y correos.
- **`attio <profile> session start` inicia sesión con un token de acceso de Attio** por stdin, comprobado con
  `GET /v2/self`.
- **`attio <profile> api` ejecuta cada operación de la API de Attio**, cada una con sus propias opciones, su ayuda y
  `--json`.
- **`attio <profile> users list|show` lee en directo los miembros de tu espacio de trabajo.**
