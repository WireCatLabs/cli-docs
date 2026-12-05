---
title: "El servidor MCP"
---

Pregunta a Claude Desktop, Cursor u otra aplicación en la que chateas con tu agente de IA sin terminal qué sabes de
una persona, o dónde se acordó un presupuesto, y recibe la respuesta de tus propios mensajes, correo, notas y
reuniones guardadas, con cada fuente citada. El agente también puede guardar recuerdos, registrar hechos y proponer
acciones para que las revises. Nunca envía un mensaje ni un correo.

Estas aplicaciones llegan a los programas de tu ordenador a través de MCP (Model Context Protocol), así que wcat se
ejecuta junto a la aplicación como un pequeño servidor MCP, en el mismo ordenador. Para una aplicación en el navegador
o en el teléfono, usa [la conexión remota](./remote.md): ofrece las mismas tres herramientas a través de tu túnel HTTPS.

**En esta página:**

1. Comandos y permisos
2. Limita un agente a un grupo
3. Abrir una fuente citada
4. Conectar una aplicación
5. El registro de agentes

## Comandos y permisos

wcat usa la interfaz MCP compartida de cli-core. Presenta tres herramientas:

| Herramienta | Función |
|---|---|
| `wcat_tools_search` | Buscar comandos por palabras y consultar sus argumentos y respuesta; sin consulta muestra el catálogo completo con su disponibilidad actual |
| `wcat_read` | Ejecutar un comando de lectura por su ruta CLI |
| `wcat_write` | Ejecutar un comando de escritura por su ruta CLI; comprueba los permisos antes de ejecutarlo |

Por ejemplo, busca cómo leer un mensaje con `wcat_tools_search {"query":"messages show"}` y llama después a
`wcat_read {"command":"messages show","arguments":{"message":"msg:telegram/1/77/42"}}`.
Los argumentos usan los nombres posicionales del CLI y sus opciones en snake_case. Se rechazan los argumentos desconocidos.
Los comandos ejecutan el propio CLI en el mismo proceso, con los mismos servicios, respuestas y errores.

Configura `permissions` en la [configuración](./configuration.md#permissions) para limitar lo que hace la aplicación.
La clave es una ruta con puntos, como `memories.add`; una clave superior como `memories` cubre sus comandos.
`deny` marca el comando como no disponible, `readonly` permite lecturas y `ask` o `allow` permite escrituras.
Por MCP, `ask` se ejecuta sin una pregunta en el terminal; las preguntas de aprobación dependen de la aplicación cliente. Las escrituras sin nivel guardado usan `ask`.
Los cambios en carpetas de origen necesitan `mcp.authority`, cuyo valor inicial es `deny`.
Las decisiones sobre hallazgos de reuniones (`meetings.actions.confirm` y `meetings.actions.reject`), `messages.reset` y
`projects.annotations.restore` también tienen `deny`: el propietario debe permitir expresamente cada operación.
Guarda los permisos en la configuración; la búsqueda y la siguiente llamada leen los niveles actuales.
Los permisos y el límite compartido de WireCat de solo lectura se comprueban en cada llamada.

`search all` devuelve fragmentos de reuniones de todas las cuentas de reuniones, personales y de trabajo, junto a
mensajes, correo, notas, eventos, CRM, datos de negocio e incidencias de un gestor de incidencias. El paso `next` de un resultado de una transcripción lo abre con
`meetings passage`. Cuando `search.meetings` o `meetings.passage` está en `deny` o `ask`, search all deja fuera las
reuniones y lo dice en `missing`: un resultado que el agente no puede abrir sin preguntar no se le entrega.

`wcat mcp serve --permission memories.add=deny` restringe un permiso para ese servidor; repite la opción para más claves.
No puede ampliar los permisos guardados, incluidas las claves más específicas.
`WCAT_READ_ONLY=1` marca todos los comandos de escritura como no disponibles y los rechaza en una conexión abierta.
La búsqueda conserva los comandos bloqueados con su `availability` actual y el motivo, como hace cli-core.

## Limita un agente a un grupo

`WCAT_GROUP_LOCK=work wcat mcp serve` sirve solo el grupo `work` (consulta [grupos](./usage.md#groups-of-accounts)),
y ante cualquier fallo el bloqueo cierra el acceso en lugar de abrirlo. Con él funcionan estos comandos:

| Grupo | Comandos |
|---|---|
| lecturas | `context`, `show`, `messages show`, `messages list`, `search all`, `messages`, `mail`, `notes` y `people` |
| grupos | `groups list`. `groups add`, `remove` y `move` se rechazan |
| CRM | todos los comandos `deals` y `leads`, todos los comandos `organizations`, `pipelines list` y `pipelines show` |
| personas | `people list`, `people add` |
| lo tuyo | todos los comandos `memories`, `facts`, `actions`, `review` y `tasks`. `projects list`, `add`, `context`, `status` y `key-documents` |
| etiquetas y vínculos | `tags add`, `tags remove`, `relationships list`, `relationships add`, `relationships roles list` |
| servidor | `mcp serve` |

Cualquier otro comando se rechaza con `permission_error`. Entre ellos están `projects gather`, `evidence`,
`annotations` y `actions`, que todavía leen los chats vinculados sin tener en cuenta el grupo. También se rechazan
`relationships update`, `end`, `remove` y `confirm`, porque reciben solo el número de una relación, que el bloqueo
no puede atar a una cuenta. `relationships roles add` y `remove` son solo del propietario.

En los comandos que funcionan, las lecturas toman solo las cuentas del grupo, y una lista deja fuera lo que pertenece
a una cuenta de fuera. Lo que creaste tú (notas, proyectos, tareas, facturas, recuerdos, hechos) no pertenece a
ninguna cuenta y se ve en todos los grupos. Una referencia de fuera del grupo se rechaza con `permission_error`, en un
argumento o en una opción, y también el número solo de una de ellas (`organizations show 3`). Eso cubre un mensaje,
un chat, un evento de calendario, un trato o una organización que trajo un CRM de fuera del grupo, y una persona
que no tiene ninguna cuenta en él. Otro grupo, `--source all`, y un `--source` o un `--account` de fuera del grupo
también se rechazan. `projects status` cuenta en `missing` un chat vinculado de fuera del grupo, y no lo nombra. La
evidencia y las fuentes de fuera se dejan fuera y se cuentan en `out_of_scope` (una lista lo dice en `missing`). El
`coverage` de un contexto cuenta las cuentas que dejó fuera en lugar de nombrarlas. Una propuesta o un seguimiento de
fuera del grupo no se lista, no se muestra y no se decide.

Pon el bloqueo en el entorno del proceso que inicia la aplicación. El agente no puede quitarlo.

Las exclusiones reservadas a CLI son los comandos `mcp`, `upgrade`, `skill install`, `jobs start` y `jobs stop`: inician otro
servidor, sustituyen el programa, instalan instrucciones en otras aplicaciones o gestionan un temporizador.

`schedule list`, `agents list`, `run` y `exec` están disponibles, como en todo CLI de WireCat: un agente puede iniciar
una programación que creaste tú. `schedule command`, `agent`, `remove`, `pause` y `resume` necesitan `mcp.authority`,
que por defecto es `deny`, así que solo tú creas, quitas o detienes una.

`notes add` y `notes edit` reciben la nota como `text`. `--text-file` y `--export` no se ofrecen, y una ejecución por MCP
los rechaza antes de guardar nada. Así un agente no puede hacer que wcat lea un archivo de este equipo o la propia entrada
del servidor, ni que escriba un archivo en una carpeta que elija.

`sources add` recibe la fuente solo como `text`. Un agente no puede nombrar un archivo de este ordenador ni una
dirección para que wcat la abra, así que no tiene forma de leer archivos locales ni de llegar a una red privada a
través de wcat. Una ruta o un enlace se añaden desde la línea de comandos ([Fuentes que añades a mano](https://wirecat.dev/en/docs/files)).
Los temas que indica un agente esperan a que los confirmes. `sources remove` no se ofrece, porque solo tú quitas
una fuente que añadiste. Tampoco se ofrece `sources suggest`, así que un agente no puede enviar el texto de una
fuente fuera de este ordenador. Ni `sources readers set`, ni `models keys set` y `remove`, porque solo tú eliges
el lector y le das su clave. `sources readers list` sí se ofrece. De `models ai`
solo se ofrece `show`: `set`, `unset`, `remove`, `revoke` y `check` eligen el modelo de IA, su dirección y su clave,
o gastan tu crédito, así que solo los ejecutas tú.

Se ofrecen `system-events list` y `types`, y `notifications list`, `show`, `rules list`, `rules show` y `rules test`,
para que un agente vea qué salió mal en las herramientas. `system-events watch` no: se ejecuta hasta que lo paras.
`notifications mark-read`, `retry` y `rules create`, `update` y `delete` no se ofrecen: solo tú marcas como leído lo
que se te avisó, y solo tú eliges de qué se te avisa y dónde.

`memories add`, `facts add`, `actions add`, `meetings actions add` y `projects actions add` guardan propuestas.
Por defecto solo el propietario decide las propuestas de proyecto. `projects actions confirm` y `projects actions reject` rechazan
a un agente. Configura [`agent_decisions: true`](./configuration.md#agent_decisions) para que puedan decidir con un motivo registrado
por CLI y por MCP. wcat nunca envía mensajes ni correo. `--as-owner` y `--from-app` no se ofrecen por
MCP: una llamada por MCP siempre es del agente.

## Abrir una fuente citada

Pasa las referencias de los resultados a `show` como `ref`, una lista: un mensaje, un correo, una nota, un documento o
una incidencia de un gestor de incidencias llega con su texto, y los textos de una llamada comparten 10000 caracteres; un texto más largo llega por
páginas: cada elemento dice su `page` de `pages` y da `next_page`, y `page` lee otra. Pasa una referencia de mensaje o
correo a `messages show` como `message`, con `before_n` y `after_n` para los mensajes guardados de alrededor, la de un
chat a `messages list` como `chat`, y la de un resultado de reunión a `meetings passage` como `reference`. Cada uno lee
el almacén de wcat, así que no importa si falta el CLI de mensajería o si su sesión está cerrada. `documents show`, `messages show`, `people show`,
`organizations show`, `review show`, `records show` y los comandos `show` de negocio (productos, contratos, suscripciones,
carteras, transacciones, embudos) también reciben su referencia como `ref`; `tasks show` y `meetings show` todavía no.
`messages show` devuelve el mensaje o correo guardado, y con `full: true` todo el texto de los adjuntos. `tags list`
lista etiquetas. Los mensajes usan la cuenta y el chat de la referencia; no se consulta al proveedor.

## Conectar una aplicación

Añade wcat a la configuración MCP de la aplicación. La mayoría de las aplicaciones usan un archivo
como este:

```json
{ "mcpServers": { "wcat": { "command": "wcat", "args": ["mcp", "serve"] } } }
```

Añade la entrada `wcat` junto a los servidores que ya haya en el archivo:

| Aplicación | Archivo de configuración |
|---|---|
| Cursor | `~/.cursor/mcp.json` |
| Claude Desktop, macOS | `~/Library/Application Support/Claude/claude_desktop_config.json` |
| Claude Desktop, Windows | `%APPDATA%\Claude\claude_desktop_config.json` |

Reinicia la aplicación después de guardar el archivo. wcat debe estar instalado en el mismo ordenador
que la aplicación. Si la aplicación no encuentra `wcat`, sustituye `"wcat"` por su ruta completa, que
muestra `which wcat` (macOS y Linux) o `where.exe wcat` (Windows).

Después, pruébalo:

```text prompt
Usa las herramientas de wcat para mostrar los recuerdos que esperan mi revisión.
```

Las sugerencias se guardan con el nombre de agente `wcat-mcp`. Revisa los recuerdos y hechos propuestos
con `wcat memories list status:proposed` y los comandos de [Recuerdos y hechos](./memories.md).

## El registro de agentes

Cada comando que llega al ejecutor de wcat queda en el registro de agentes, incluidos los rechazos por permisos o validación:

```sh
wcat agents list agent:wcat-mcp --limit 20
```

El registro muestra el comando con guiones bajos, el resultado y la hora, nunca sus argumentos.
La búsqueda y los rechazos del protocolo compartido ocurren antes del ejecutor de comandos.

Para la evidencia de reuniones, consulta la [búsqueda de reuniones](./search.md#search-stored-meetings). Pide a tu agente que lea
pasajes con `meetings passage` y que después prepare un lote con `meetings actions add`. Indica una `account` como
`example:work` y un objeto `input` con `schema_version: 1`, `key`, `extractor` y `findings`, con los mismos campos
que `wcat meetings actions add --help`. Cada hallazgo necesita referencias exactas a fragmentos de la transcripción
y sus huellas, y un vínculo confirmado con el proyecto. Las fechas y responsables desconocidos se dejan vacíos; los
seguimientos deducidos se marcan como tales. Un reintento idéntico reutiliza la clave; una entrada distinta necesita una clave nueva.

Algunas propuestas solo las decide el propietario, digan lo que digan los permisos y `agent_decisions`. Son los
lotes de hallazgos de correo y de reuniones, el cierre de tareas y las revisiones de fuentes
(`memory_source_review`). `review confirm` y `review reject` rechazan a un agente en ellas (`proposal.owner-only`).
Para un recuerdo o un hecho cuyas fuentes cambiaron, un agente puede ejecutar `memories check`, `memories challenge`
y `facts challenge`, que solo abren tu revisión o añaden a ella. También puede citar lo que dice una fuente con
`quote` en `memories add` y `facts add`. Nunca decide la revisión ([Cuando cambia una fuente](./memories.md#when-a-source-changes)).

`meetings actions show` y `meetings actions list` reciben un `source` explícito. El propietario revisa los
lotes con `wcat meetings actions confirm` o `reject`, o permite explícitamente las herramientas MCP correspondientes. Preparar un lote no crea hechos ni tareas numeradas.

`projects actions add` prepara hechos y seguimientos citados sobre un proyecto: cada referencia es una referencia
`msg:` o `document:` con el `fingerprint` que dio `projects evidence`, y un texto que cambió desde entonces se rechaza
por obsoleto. `projects actions list` recorre por páginas las propuestas de un proyecto —documentos clave sugeridos
(`key:<n>`) y lotes de hallazgos—, cada una con su evidencia: si el texto cambió (`state`), el texto y los mensajes
de alrededor salvo con `brief`; los documentos citados incluyen párrafos cercanos. Si un texto cambió desde que se preparó el lote, solo impide confirmar los hallazgos que lo citan. Decide los que tengas claros con `projects actions confirm` (los ID de hallazgos que
crear) o `projects actions reject`, siempre con un `reason`, que se guarda con la decisión; pregunta al propietario por
el resto. Un lote necesita su `fingerprint`. Salvo que el propietario fije `agent_decisions: true`, las decisiones se
rechazan y solo decide el propietario, con `wcat projects actions confirm` o `reject`.

Las sugerencias de documentos clave no tienen una huella de texto guardada y devuelven `state: "untracked"`;
vuelve a leerlas antes de decidir. Los hallazgos conservan sus propias huellas para detectar cambios en las fuentes.

`projects evidence` acepta las opciones de `wcat projects evidence` en snake_case y necesita `source`: entradas de
cuenta, un tipo, `group:<name>` o `all`. Busca por separado el nombre del proyecto, su clave, cada alias guardado y
cada `alias`, cada `context_query` y cada `contact`, y une los resultados; `since_time` vale `60d` por defecto.
El `before_time` opcional fija el final exclusivo en una marca de tiempo ISO 8601 con `Z` o un desfase UTC. Los días
hacia atrás se cuentan desde ese instante; una fecha de inicio explícita también lo usa como final. Mantén el mismo
valor al continuar. Fija la ventana, no los datos de origen ni los alias o cuentas registrados.
Admite cuentas de reuniones: un perfil registrado como `zm:work` selecciona los fragmentos guardados e
indexados de sus transcripciones. Los resultados conservan referencias exactas a fragmentos `meeting:`
y usan la fecha de inicio de la reunión (`time_kind: "meeting-start"`). Se excluyen transcripciones
sustituidas o eliminadas. Las transcripciones ausentes y los archivos incompletos siguen siendo
desconocidos; wcat no descarga grabaciones. La indexación de transcripciones usa el flujo existente
de la herramienta de reuniones; la actualización de correo y documentos descrita abajo no las indexa.
El correo y los documentos nuevos se indexan antes de buscar; `no_catch_up: true` lee el índice como está.
Cada resultado de mensaje contiene `around`: `before_n` y `after_n` mensajes vecinos del chat (2 por defecto),
como contexto, nunca como resultados adicionales. `mentions` enumera otros proyectos, etiquetas y temas
que los textos mencionan, con referencias; un nombre no establece pertenencia. También se lee cada mensaje de un chat
confirmado como del proyecto (`wcat relationships add
chat:<provider>/<account>/<chat> project:<id>`) cuando `source`
incluye su cuenta: esos elementos tienen `context: "linked-chat"` y no nombran nada, su línea tiene `query: null` y
`chat`. Cada entrada de `linked_chats` tiene `items` (elementos nuevos en esta ejecución) y `capped`: una ejecución
toma como máximo una parte del límite de elementos de cada chat, y `cursor` lee el resto de uno recortado. Un chat
vinculado fuera de `source` aparece en `unread_sources` y nunca se lee. Cada persona confirmada como miembro del proyecto
(`person:<id>` `member-of` `project:<id>`) se lee como un contacto `person:<id>` (ver abajo), sin sus alias y
sin pasarla: una línea de remitente y elementos con `context: "sender"`. Una persona pasada también como contacto se lee una vez.
Core toma como máximo 16 líneas, así que los miembros que no caben, en un orden fijo, aparecen en `unread_sources` con
`kind: "member"` y `reason: "member-limit"`; un miembro sin identidad guardada tiene `reason: "no-identity"`. Un elemento encontrado solo
por el nombre de un contacto lleva `context: "person-only"`. Un contacto `person:<id>` lee lo que escribieron las
identidades guardadas de esa persona en `source` (línea `kinds: ["sender"]`, `query: null`, `senders`; elementos con
`context: "sender"`, que pueden no nombrar nada) y busca solo los alias que el propietario les dio, no su nombre
visible en el mensajero. `people` enumera quién escribió los mensajes y correos de esta ejecución, a partir de los
contactos guardados, nunca de los nombres en el texto: una entrada por persona guardada (`person: "person:<id>"`,
`name`, cada entrada de `identities` `{provider, account, id}` vista, de modo que Telegram y WhatsApp de una misma persona
cuentan juntos) o por identidad no vinculada a nadie (`person: null`), con `items` y `contexts` (elementos por `context`).
Los mensajes propios del propietario quedan fuera. Primero quien tiene más elementos, como máximo 20; `people_omitted`
cuenta el resto. Los recuentos cubren solo esta llamada: súmalos entre llamadas con `cursor`. Las fuentes que fallaron o no se leyeron se listan, y `completeness`
sigue en `unknown`. Si devuelve un `checkpoint`, vuelve a llamar con los mismos argumentos y `cursor` igual a ese valor.
No crea hechos, tareas ni vínculos con proyectos; la actualización del índice descrita arriba puede modificar los índices de búsqueda locales.

Usa `projects context` con la clave, el nombre exacto o un alias de un proyecto para revisar juntos los hallazgos pendientes.
Las vistas previas de reuniones leen como máximo cinco lotes de cada una de ocho cuentas de reuniones enlazadas; los
comandos de cobertura y continuación identifican registros adicionales o ausentes. Una vista previa incluye solo los
hallazgos sin decidir de este proyecto. Lee el lote completo antes de revisarlo: también puede contener hallazgos de otro proyecto.

`projects annotations show` devuelve un `snapshot` de versión 2, su `fingerprint`, cobertura y contadores de lectura acotados
para un proyecto existente. Omite los cuerpos originales y conserva el estado propuesto. Guarda el snapshot en un archivo JSON local privado,
y llama a `projects annotations check` con ese `file`, un `target_store` explícito, el destino `project:<id>` y un archivo JSON `bindings`
que asocie cada referencia externa y el proyecto. `max_read_bytes` puede reducir el presupuesto de lectura de 4 MiB.
El destino debe existir y tener fuentes y clave/nombre de proyecto coincidentes. El comando informa de conflictos y una huella sin restaurar anotaciones.
Ambos comandos rechazan argumentos desconocidos. La validación del esquema va seguida de las comprobaciones compartidas del grafo y el contenido.

Se omiten notas, vínculos específicos entre reuniones y proyectos, tareas, recuerdos, etiquetas y hallazgos: es
un formato de anotaciones seleccionadas, no una copia completa. El propietario usa el [recorrido de anotaciones seleccionadas](./recipes.md#keep-selected-project-annotations)
o permite explícitamente `projects.annotations.restore` para la herramienta generada.
Las lecturas siguen disponibles con `WCAT_READ_ONLY=1`; las llamadas conservan su entrada normal de auditoría.

Siguiente: [revisar lo que guardó la aplicación](./memories.md).
