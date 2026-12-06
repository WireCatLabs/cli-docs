---
title: "Búsqueda"
---

Encuentra lo que se dijo sobre cualquier cosa, dondequiera que se dijera: en una nota, un correo, un chat o una
reunión. Tu agente busca a la vez en todo lo que hay en tu ordenador, cita el texto que coincide y muestra de dónde
viene cada resultado, para que puedas abrir el original y comprobarlo.

Una búsqueda solo lee lo que está guardado. Un chat que nunca se descargó, o una reunión que nunca se guardó, no está
ahí, así que una respuesta vacía no demuestra que algo no pasara. La respuesta dice dónde no pudo buscar.

**En esta página:**

1. Pregunta a tu agente
2. Elegir dónde buscar
3. Palabras de búsqueda
4. Acotar tus notas
5. Buscar en el correo
6. Buscar en reuniones guardadas
7. Reunir contexto de reuniones de un proyecto
8. Búsqueda por significado
9. Buscar a fondo
10. Qué muestra un resultado
11. Dar las fuentes a tu agente
12. Ámbito de lectura de reuniones

## Pregunta a tu agente

```text prompt
Usa wcat CLI para encontrar lo acordado sobre el presupuesto de Harbour en mis notas, correo y mensajes.
Cita el texto coincidente, muestra la fuente de cada resultado e indica dónde no pudiste buscar.
```

Tu agente elige la búsqueda, lee el texto que coincide y te muestra las fuentes. Puedes comprobar
cada una con `wcat show <ref>`, que da el texto guardado de un mensaje, un correo, una nota o un documento, o en la
aplicación original. `wcat messages show <ref> --before-n 5 --after-n 5` añade los mensajes de alrededor, y
`wcat messages list <chat>` lee un chat entero.

## Elegir dónde buscar

| Dónde está | Comando |
|---|---|
| No lo sabes | `wcat search all 'budget'` |
| Tus notas y archivos | `wcat search notes 'budget'` |
| Tu correo | `wcat search mail 'budget'` |
| Mensajes de Telegram o MAX | `wcat search messages 'budget'` |
| Transcripciones y resúmenes de reuniones guardados | `wcat search meetings 'budget' --source zoom:work` |
| Una persona, por nombre, usuario o alias | `wcat search people kai` |
| Facturas, contratos, productos y otros datos de negocio | `wcat search all 'budget' --only business` |

`search all` busca en mensajes, correo, notas, eventos de calendario, negociaciones y leads del CRM,
[datos de negocio](./business.md#find-it-again) y reuniones a la vez. Las negociaciones y los leads se encuentran por las palabras
de su título, su empresa y sus contactos, por las notas, llamadas, correos y tareas que un CLI de CRM copió en ellos
(con su ajuste `activities` activado) y por el texto de los archivos del CRM que descargó. Cuando el `sync` del
CLI de CRM o `wcat sync` creó sus vectores, también por el significado de esas actividades. Los campos personalizados
del CRM no se buscan. `--only crm` busca solo en ellos. Tus tareas se encuentran por las palabras de su título, su
clave y su descripción, y los pagos, los movimientos bancarios, las tareas, las personas y las transcripciones de
reuniones también por significado una vez que `wcat sync` los indexó. Un solo `wcat sync` indexa todos los tipos que
guardó cualquier CLI de WireCat, incluidos los mensajes de tg, max, slk y wa, hasta su límite de tiempo; el campo
`remaining` de su respuesta cuenta los fragmentos que aún no tienen vector, y 0 significa que todos los registros se
encuentran por significado. `--only tasks` busca solo en las tareas. Cuando hay tareas abiertas con esas palabras,
`next` también nombra `wcat tasks list <words>`, que las lista. Cuando los [`permissions`](./configuration.md#permissions) de wcat
niegan `deals` o `leads`, `search all` los deja fuera y lo dice. Una pregunta sobre quién es alguien o cómo se
relacionan las cosas se responde mejor primero con `wcat context person:<id>`, `wcat organizations context` o
`wcat relationships list`, y después buscas las pruebas. Los eventos vienen de cada calendario
que gcal guardó; la respuesta nombra cada calendario que leyó, y `--only events` busca solo en ellos. El título, la descripción y el lugar de un evento
los escribe quien envió la invitación, y `--json` nombra esos campos en `untrusted` del resultado. `wcat events show <ref>` abre una referencia `event:`,
y `wcat events list` muestra los eventos de cada cuenta de calendario, también las llamadas de teléfono.

Las reuniones vienen de cada cuenta de reuniones guardada, a través del índice de búsqueda de cada cuenta, y en un
grupo, solo de las cuentas de reuniones del grupo. Una reunión da como máximo 3 resultados. Un resultado de una
transcripción tiene `cue_ref`, y el `next` de la respuesta nombra el comando `wcat meetings passage` que lo abre.
Search all nunca construye el índice: cuando `missing` nombra una cuenta, `next` da
`wcat search meetings <query> --source <provider>:<account>`, que lo construye. `--source zoom:work,notes` lee solo las
cuentas que nombra, y un tipo del que no nombra ninguna queda fuera. `--only meetings,crm` lee solo esos tipos. Cuando
tus permisos ponen `search.meetings` o `meetings.passage` en `deny` o `ask`, search all deja fuera las reuniones y lo
dice en `missing`.

No busca personas, recuerdos, proyectos ni tareas; para eso usa `wcat search people`, `wcat context`, `wcat search
memories` y `wcat tasks list`. Cuando sabes dónde
está algo, su propia búsqueda es mejor, porque entiende más palabras de búsqueda.

## Palabras de búsqueda

Una búsqueda encuentra resultados que contienen **todas** las palabras que escribes, incluidas otras
formas de cada palabra (`meeting` también encuentra `meetings`).

| Qué buscar | Consulta |
|---|---|
| Todas las palabras | `budget venue` |
| Una frase exacta | `"budget review"` |
| Una palabra u otra | `budget OR invoice` |
| Sin una palabra | `budget NOT cancelled` |
| Con una etiqueta | `tag:follow-up` |
| En un día o desde una fecha | `date:2026-10-08`, `date:[2026-09-01 TO *]` |
| De alguien o para alguien (correo y mensajes) | `from:kai`, `to:kai@example.com` |
| En el asunto o carpeta de correo | `subject:invoice`, `mailbox:important` |
| Dentro de un adjunto (mensajes y correo) | `content:invoice`, `filename:*.pdf` |

`content:` limita la búsqueda al texto de archivos y `filename:` a sus nombres: `wcat search messages 'content:invoice'`. El texto está disponible cuando tg o max lo ha leído (`tg personal attachments extract`) o un agente lo ha escrito.

Pon la búsqueda entre comillas simples para que el terminal se la pase a wcat tal cual:
`wcat search notes '"budget review" NOT cancelled'`. `--exact` solo encuentra las palabras tal como
están escritas.

## Acotar tus notas

```sh
wcat search notes 'budget' --filter 'tag:work'          # only notes with a tag
wcat search notes 'budget' --source notes:2              # only one folder, by the id a hit shows
wcat search notes 'budget source:internal'               # only notes you wrote in wcat
wcat search notes 'budget' --filter 'date:2026-10-08'    # and a second condition
```

`source:file` muestra solo notas de archivos. El campo de consulta `source:` indica el origen de la nota; la opción `--source` elige las carpetas donde buscar. Los resultados llegan de 20 en 20; `--page 2` abre la siguiente página y `page.next_page` indica su número.

Un campo en la consulta funciona como `--filter`: `wcat search notes 'budget tag:work'` busca por significado solo en las notas
etiquetadas `work`. Solo las palabras se buscan por significado, así que `wcat search notes 'date:today'` lista solo las notas de hoy, las más recientes primero.
Para un documento de Google Drive, `date:` y la fecha que muestra un resultado son su última edición en Drive. Para un archivo de nota,
son el `date` de su front matter (un día sin hora es la medianoche donde estás) o, si no, la hora de modificación del archivo. El siguiente
`wcat sync` pone fecha a una nota importada antes de este cambio.

## Buscar en el correo

```sh
wcat search mail 'from:kai subject:invoice'
wcat search mail 'mailbox:important budget'
wcat search mail 'budget' --source email:you@example.com
```

`mailbox:` encuentra una carpeta de correo o una etiqueta de Gmail, como `inbox`, `important` o
`starred`. Sin `--source`, wcat busca en todos los buzones. `--source email:a@example.com,email:b@example.com`
busca en esos dos. El correo sincronizado por `mail` conserva solo texto y cabeceras, así que no tiene texto de adjuntos.

## Buscar en reuniones guardadas

Cuando `zm` ha guardado tus reuniones de Zoom en el almacén local, wcat puede encontrar ahí pasajes de
transcripciones, títulos de reuniones, resúmenes y texto del chat, sin conexión. No contacta con Zoom ni envía texto a un modelo.
Usa el nombre de tu cuenta guardada en lugar de `zoom:work`. `--source zoom` también funciona si el almacén tiene
exactamente una cuenta de Zoom; una selección ambigua muestra las cuentas entre las que elegir:

```sh
wcat search meetings 'budget' --source zoom:work --project HRB --since-time 2026-10-01 --limit 10 --json
wcat meetings passage 'meeting:1/42/3/0' --source zoom:work --before-n 2 --after-n 2 --json
```

Copia el `ref` de un resultado en el comando del pasaje. Un resultado de transcripción tiene una referencia de
intervención como `meeting:1/42/3/0`, la referencia de su reunión y `offset_ms`. Un resultado de título, resumen o
chat apunta a la reunión; para leer un pasaje hace falta una intervención de la transcripción. El pasaje incluye
las intervenciones cercanas, las etiquetas de hablante, la revisión y las huellas para que un agente pueda citar
exactamente lo que leyó. Conserva un hablante nulo como desconocido; una etiqueta por sí sola no establece la
identidad de una persona.

`--project` acepta la clave, el nombre o un alias registrado de un proyecto y selecciona los vínculos de reuniones
confirmados. La herramienta MCP `search_meetings` también acepta `tag` y `topic` con etiquetas existentes y sus
alias. Una palabra de proyecto en una transcripción no vincula la reunión con ese proyecto. Para descubrir reuniones
sin vincular, busca por separado los distintos nombres del proyecto sin `--project` y revisa las coincidencias.
`identity_id` y `person_id` de MCP seleccionan reuniones con participantes observados; no limitan los resultados a
lo que dijo esa persona.

La búsqueda de reuniones usa su propia consulta de palabras y sus propias opciones; los campos de consulta de
correo y mensajes de arriba no se aplican. Usa `wcat search meetings --help` para las opciones de fecha y proyecto;
MCP también tiene selectores de evento y serie. Las respuestas JSON tienen los estándar `items`, `page`, `next` y
`meta.accounts`; usa el cursor devuelto con la misma cuenta y los mismos filtros. El campo `missing` indica que no
se sabe si el archivo está completo. Aunque la indexación esté lista, una búsqueda vacía no puede demostrar que
ninguna reunión trató el tema. Si los pasajes cambiaron durante la indexación, repite la búsqueda como indica el
siguiente paso. Una transcripción que aún no está guardada debe guardarse antes con `zm`.

Siguiente: [convierte pasajes citados de reuniones en hallazgos para revisar](./recipes.md#review-a-meetings-decisions-and-follow-ups).

## Reunir contexto de reuniones de un proyecto

Al preparar una conversación sobre un proyecto, busca sus distintos nombres en las cuentas elegidas.
Así encuentras fragmentos de transcripciones incluso antes de vincular la reunión al proyecto.
Pide a tu agente:

```text prompt
Usa wcat CLI para reunir evidencia de Harbour desde mi cuenta de reuniones del trabajo y Telegram.
Busca los últimos 60 días con los alias guardados del proyecto. Muestra fragmentos con referencias,
separa los hechos comunicados de los seguimientos propuestos e indica qué fuentes o transcripciones
faltan. No confirmes hallazgos ni crees tareas.
```

Para usar el comando directamente, sustituye la clave del proyecto y las cuentas por las tuyas:

```sh
wcat projects evidence HRB --source zoom:work,telegram:1 --since-time 60d --json
```

Para comparar ejecuciones sobre la misma ventana de tiempo, fija un final exclusivo exacto con `--before-time`:

```sh
wcat projects evidence HRB --source zoom:work,telegram:1 --since-time 60d --before-time 2026-10-01T12:00:00Z --json
```

Los días hacia atrás se cuentan desde esa marca de tiempo. Una fecha de inicio explícita en `--since-time` también
conserva ese final; el inicio se incluye y el final se excluye. Usa una marca de tiempo real con `Z` o un desfase UTC,
no solo una fecha. La salida de texto imprime el límite exacto. Mantén `--before-time` y las demás opciones sin
cambios al usar `--cursor`. Una ventana fija no congela el contenido de las fuentes, los alias registrados ni la
selección de cuentas: importaciones, ediciones o eliminaciones posteriores aún pueden cambiar la evidencia.

Cada nombre o alias es una búsqueda separada: todas sus palabras deben aparecer en un mismo texto, en cualquier orden,
como palabras completas; los resultados se unen. También se lee cada mensaje de un chat confirmado como del proyecto
cuando `--source` incluye su cuenta. Esos elementos llevan la etiqueta `linked-chat`: no nombran nada, pertenecen al
chat. Una ejecución toma como máximo una parte del límite de elementos de cada chat vinculado (50 para un solo chat
con el límite por defecto de 100, 20 de cada uno a partir de cuatro chats); un chat con más aparece como recortado
y `--cursor` lee el resto. Un chat vinculado fuera de `--source` aparece como no leído. Las personas confirmadas como miembros del proyecto (`wcat relationships add
person:<id> project:<id>`) se leen igual que `--contact person:<id>` (ver abajo), sin nombrarlas, pero sin
sus alias; una persona que también pasas con `--contact` se lee una vez. Como máximo corren 16 líneas en total, así que si los
miembros no caben, el resto aparece como no leído (`member-limit`), en un orden fijo. `--contact person:<id>` lee cada mensaje y correo
que escribieron las identidades guardadas de esa persona en `--source`, con la etiqueta `sender` (se encuentra por
quién lo escribió, no por palabras), y busca los alias que les diste; su nombre visible en el mensajero no se busca,
porque los textos rara vez lo escriben. Un `--contact "<name>"` literal se busca como palabras.
Un resultado de reunión conserva la referencia exacta del fragmento y usa la fecha de inicio:
una reunión antigua importada hoy sigue siendo antigua. Lee el fragmento y sus vecinos con
`wcat meetings passage` antes de sacar conclusiones. La recopilación no crea vínculos al proyecto,
no establece asistentes ni guarda hechos o tareas extraídos.

Para ver quién participa, lee `people` en el resultado `--json` (la salida de texto imprime una línea «people who wrote these»):
quién escribió los mensajes y correos de esta ejecución, contado a partir de los contactos guardados, nunca comparando nombres
del texto. Las identidades de una persona en varios servicios de mensajería y en el correo cuentan como una entrada cuando están vinculadas ([enlaza las cuentas de una persona](./people.md#link-a-persons-accounts));
una identidad no vinculada a nadie es su propia entrada. Tus propios mensajes quedan fuera. Cada ejecución cuenta solo sus elementos nuevos,
así que suma los recuentos entre ejecuciones con `--cursor`.

Un resultado de documento incluye párrafos breves alrededor del primer párrafo con una palabra buscada.
Ayudan a localizar el pasaje, pero no prueban una conclusión. Si `oversized` enumera un documento,
la recopilación no leyó su texto: abre su referencia con `wcat show` cuando lo necesites.
Mantén la fuente sin leer en el resultado en vez de afirmar que no hay evidencia.

Si `units` indica un índice de reuniones pendiente, ejecuta `wcat search meetings` para esa misma
cuenta siguiendo [la búsqueda de reuniones](#search-stored-meetings) y vuelve a recopilar. La
actualización de correo y documentos no indexa fragmentos de transcripciones. Las transcripciones
ausentes deben archivarse primero con su herramienta de reuniones; incluso al terminar las páginas
la cobertura del archivo sigue siendo desconocida.

Continúa una ejecución limitada con el punto devuelto, las mismas opciones y `--cursor`. Comprueba
si las fuentes realmente avanzan: repetir páginas vacías con el mismo estado de error no demuestra
cobertura completa. Indica las fuentes pendientes en la respuesta en vez de reintentar indefinidamente.

Para hechos y seguimientos respaldados por mensajes guardados, correo importado o archivos,
[revisa las propuestas del proyecto con su evidencia](./recipes.md#review-project-facts-and-follow-ups).
Las referencias a fragmentos de transcripciones usan la
[revisión separada de hallazgos de reuniones](./recipes.md#review-a-meetings-decisions-and-follow-ups),
que exige vínculos confirmados entre reunión y proyecto. La recopilación por sí misma no crea ninguno
de los dos tipos de propuesta.

## Búsqueda por significado

Con el modelo de búsqueda en tu ordenador, wcat también busca por significado, así que `holiday`
puede encontrar una nota sobre unas vacaciones. Descarga el modelo una vez. tg, max y las demás herramientas de WireCat lo comparten:

```sh
wcat models download embeddinggemma
```

El modelo se ejecuta en tu ordenador. Después de la descarga, ejecuta `wcat sync` para que tus notas
queden preparadas para él. Cada resultado indica si se encontró por palabras, por significado o de
las dos formas. Sin el modelo, wcat dice "Searched by words only" y busca por palabras en las notas guardadas.

### Elegir otro modelo

Hay tres modelos de búsqueda. `wcat models list` los muestra, con su tamaño en disco y cuál está en uso:

| Modelo | Tamaño | En disco | Licencia | Velocidad |
| --- | --- | --- | --- | --- |
| `embeddinggemma` | mediano, el predeterminado | 218 MB | [Gemma Terms of Use](https://ai.google.dev/gemma/terms) | el que más encuentra dicho con otras palabras |
| `e5-small` | pequeño | 135 MB | MIT | unas 6 veces más rápido |
| `e5-large` | grande | 579 MB | MIT | unas 8 veces más lento |

Para usar otro, descárgalo y después elígelo:

```sh
wcat models download e5-small
wcat models set e5-small
```

La elección es compartida: tg, max y las demás herramientas de WireCat usan el mismo modelo. wcat dice entonces cuántos
fragmentos de texto le quedan por leer al nuevo modelo y cuánto tardará más o menos. Las siguientes ejecuciones de `wcat sync`
hacen ese trabajo por partes. Hasta que terminan, la búsqueda por significado encuentra solo lo que el nuevo
modelo ha leído, y la búsqueda por palabras encuentra el resto. El trabajo del modelo anterior se conserva, así que volver a
él con `wcat models set embeddinggemma` es instantáneo. Un ordenador que tenía e5-small antes de que EmbeddingGemma
fuera el predeterminado lo sigue usando hasta que se descarga EmbeddingGemma. Después la búsqueda por significado lee el
trabajo de e5-small hasta que EmbeddingGemma haya leído más.

`wcat models add` añade un modelo tuyo de Hugging Face. `wcat models add --help` muestra lo que
necesita.

## Buscar a fondo

`wcat search all --harder` pide a un modelo alojado que lea tu pregunta con los primeros 30 resultados y ponga primero
los que la responden. Con datos sintéticos, sobre la búsqueda propia de wcat, subió la proporción de registros
correctos entre los diez primeros de 0.79 a 0.88 en preguntas redactadas de otra forma que sus registros, y de 0.32 a
0.39 en una muestra de 59 preguntas de LifeBench (Claude Haiku). Cuesta unos $0.0003 y un segundo o dos por búsqueda.

Está desactivado hasta que lo permitas, porque envía tus palabras fuera de tu ordenador. Tú eliges el proveedor:

```sh
wcat models search-consents set anthropic          # says what it sends; changes nothing
wcat models search-consents set anthropic --yes    # allow it: Claude Haiku
wcat models search-consents set openai --yes       # or OpenAI: gpt-4o-mini
wcat models keys set anthropic                     # the provider's API key, typed at a hidden prompt
wcat search all 'what did we agree about the server price?' --harder
wcat models search-consents revoke                 # stop it
```

Otro servicio compatible con OpenAI, como OpenRouter, toma su dirección y el nombre del modelo:
`wcat models search-consents set openai --base-url https://openrouter.ai/api/v1 --model deepseek/deepseek-chat --yes`.
Si ya permitiste el enriquecimiento (`wcat models consents`), `show` propone el mismo proveedor, pero este permiso lo
das tú igualmente.

**Qué se envía:** tu pregunta y los primeros 30 resultados: de cada uno su fecha, su título y el extracto corto que
muestra el resultado (como máximo 400 caracteres). Van al proveedor que elegiste, solo en una búsqueda con `--harder`.
Una búsqueda sin él no envía nada. El modelo responde solo con los números de los resultados que elige.

Si el modelo no responde en 5 segundos, o algo más falla, wcat muestra los resultados en el orden habitual y dice por
qué. Nunca hace fallar la búsqueda. Solo se reordena la primera página. Cuando un permiso oculta algunos tipos de
resultados (un servidor MCP iniciado con `--permission`), `--harder` no envía nada. Un agente no puede permitirlo por
ti.

Con `--json`, `meta.ranking` dice qué pasó, para un programa como WireCat Desktop: `applied` (si se usó el orden del
modelo), `reason_id` cuando no (`harder.no-consent`, `harder.timeout`, …), `provider`, `model`, `endpoint`, `sent`
(resultados enviados), `cost_usd` (`null` para un modelo sin precio conocido), `usage` (tokens de entrada y salida,
cuando el modelo respondió) y `ms`. Una búsqueda que los permisos apartaron del modelo no tiene `meta.ranking`, y su
`missing` dice por qué.

## Qué muestra un resultado

Para una nota, un resultado muestra el archivo y la primera línea que coincide. Debajo de los
resultados, wcat muestra las notas y las personas a las que enlazan los resultados:

```text
Projects/Budget.md
  # Budget review

Linked from these notes
  Kai Sample  (nobody by that name yet)  (1)
```

`nobody by that name yet` significa que la nota enlaza a un nombre que todavía no es una persona
conocida en el almacén local. Añade `--json` para obtener la referencia de cada resultado, sus
enlaces y cómo se encontró.

## Cuando una búsqueda tarda demasiado

Una búsqueda se detiene a los 60 segundos y falla con un error `timeout`. En un ordenador lento, dale más tiempo:

```bash
wcat search all "budget review" --timeout 2m   # this search only
export WCAT_SEARCH_TIMEOUT=2m                  # every search from this shell
```

El valor es una duración con unidad (`90s`, `2m`, `1h`). `0` quita el límite. `--timeout` tiene prioridad sobre
`WCAT_SEARCH_TIMEOUT`.

## Dar las fuentes a tu agente

`wcat answers create` reúne las fuentes para una pregunta, para que tu agente pueda responder y citarlas:

```sh
wcat answers create 'What is the Harbour budget?' 'Harbour budget' --all
```

Las palabras después de la pregunta indican qué buscar; sin ellas, wcat busca toda la pregunta y cada palabra debe coincidir. `--all` busca en todas las cuentas; `--source telegram:1` elige una. La respuesta enumera fuentes con referencia y texto, el ámbito buscado y lo omitido. wcat no responde a la pregunta ni guarda la respuesta por sí solo.

wcat también puede enviar las fuentes a un proveedor de IA que hayas configurado y devolver su
respuesta: añade `--analyze`, y `--allow-remote` para un proveedor fuera de tu ordenador. Consulta la
[configuración](./configuration.md#environment-variables). La respuesta del proveedor es texto
generado: compárala con las fuentes.

Siguiente: [ver todo sobre una persona](./people.md) o [convertir lo que encontraste en una tarea](./tasks.md).

## Ámbito de lectura de reuniones

wcat y zm comparten los selectores y analizadores de cli-core: identificadores de reunión, identidad, persona,
evento y serie; proyecto, etiqueta y tema; límites de tiempo, cursor y presupuesto de lectura. Por ejemplo:

Para las etiquetas y temas de reuniones, wcat usa los términos nativos `tag:` y `topic:` en la consulta; los temas guardados también se pueden seleccionar con la opción compartida `--topic-name`.

```sh
wcat search meetings "draft topic:finance" --source zoom:work --meeting-id 12
```

La selección de cuenta difiere: wcat necesita un `--source provider:account` guardado, mientras zm selecciona
la cuenta con su argumento de perfil. `meetings passage` reutiliza la gramática compartida de pasajes y
`meetings prepare`, el generador de contexto y esquema de respuesta. La evidencia y cobertura JSON mantienen
la forma común; los resúmenes de texto describen lo que realmente lee cada herramienta.

wcat lee archivos guardados. Su preparación deja sin verificar la próxima reunión porque no consulta un
calendario del proveedor. zm puede comprobarlo mediante la conexión del proveedor seleccionado. zm también
añade búsqueda opcional por significado y ajustes de embeddings remotos a la gramática compartida;
wcat busca reuniones guardadas por palabras. Esas opciones necesitan otro proceso de embeddings y no forman
parte de su lector actual de reuniones. `search notes` y `search all` siguen usando el modelo local compartido
para buscar notas y correo por significado.
