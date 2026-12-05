---
title: "Notas y carpetas"
---

Esta página te ayuda a traer tus notas a Files y a guardar ahí tus propias notas. Puedes añadir una
carpeta de archivos Markdown o una bóveda de Obsidian, buscar en sus documentos y escribir notas sobre
personas, mensajes y proyectos. Files importa las carpetas sin modificarlas. `notes edit` puede cambiar una nota original; `notes export` escribe archivos.

Hay dos tipos de notas:

- **Notas de tus archivos.** Files las lee de una carpeta que tú eliges. Para cambiar una, edita el
  archivo e impórtalo de nuevo. Sus referencias tienen esta forma: `document:3`.
- **Notas que escribes en Files.** Viven en el almacén local y pueden tratar sobre una persona, un
  mensaje, un proyecto u otra nota. Sus referencias tienen esta forma: `note:12`.

## Añadir una carpeta

Una carpeta puede ser cualquier carpeta de notas de tu ordenador: notas de proyecto, una carpeta de
documentos o una bóveda de Obsidian. Files lee la carpeta y todas las carpetas que contiene.

**Lo más fácil: pídeselo a tu agente.**

```text prompt
Use the WireCat files CLI to add my notes folder at /path/to/notes and import it.
Tell me how many notes it found and which files it could not read.
```

**O ejecuta tú los comandos.** Sustituye `/path/to/notes` por la ruta completa de tu carpeta.

```sh
files folders add /path/to/notes
files sync --no-embed
```

Files elige el formato por ti. Una carpeta es una bóveda de Obsidian cuando ella, o una carpeta superior, tiene la
carpeta propia de Obsidian, `.obsidian`: Files la lee como `obsidian`. Cualquier otra carpeta es `markdown`. Con
`--json`, la respuesta trae `format` y `format_from`: `detected`, `option` si indicaste `--format`, o `saved` para una
carpeta que Files ya conocía. Para elegirlo tú, añade `--format`:

```sh
files folders add /path/to/notes --format markdown
```

`files folders add` muestra el ID de la carpeta, por ejemplo `1`. `files sync` lee las notas y
dice cuántas ha encontrado:

```text
/path/to/notes: 24 notes, 24 changed, 0 moved, 0 gone
```

`--no-embed` se salta la preparación para la búsqueda por significado, así que no necesitas el modelo
de búsqueda para empezar. Vuelve a ejecutar `files sync` después de añadir o editar archivos;
solo se leen los cambios.

Con `--json`, `files sync` también escribe en stderr una línea de progreso cada vez mientras lee cada carpeta, como mucho dos por
segundo. Solo contiene recuentos, nunca un nombre de archivo:

```json
{"event":"progress","step":"notes","done":120,"total":480,"unit":"files","label":"1"}
```

`label` es el ID de la carpeta.

Puedes añadir más de una carpeta. `files folders list` las muestra todas. Files rechaza una carpeta que está dentro
de otra que ya lee, o que la contiene (motivo `folder.overlap`), porque cada archivo compartido serían dos notas.
`files doctor` señala ese par en una configuración antigua.

### Quitar una carpeta

```sh
files folders remove /path/to/notes               # files stops reading it; its notes stay searchable
files folders remove 1 --allow-delete --yes       # also deletes its notes from the store
```

Sin `--allow-delete`, las notas se quedan en el almacén y `files folders list` muestra que la carpeta no está en este
ordenador. Con esa opción, Files borra del almacén las notas de la carpeta y su texto. Tus archivos nunca se tocan, así que
`files folders add` los vuelve a leer. Sin `--yes`, Files dice cuántas notas borraría y no cambia nada.
El almacén conserva el ID de la carpeta, así que `files folders update` puede volver a conectarla.

### Markdown u Obsidian

El formato le dice a Files cómo se escriben los enlaces y las etiquetas en tus notas. No necesitas
Obsidian para usar Files, y Obsidian no tiene que estar abierto.

| | `markdown` | `obsidian` |
|---|---|---|
| Enlaces a otras notas | Enlaces Markdown al archivo (abajo) | `[[Other note]]`, `[[Other note\|label]]`, también con `#heading` |
| Etiquetas | el campo `tags:` al principio del archivo | el campo `tags:` y `#tags` en el texto |
| Otros nombres para una nota | | el campo `aliases:` |

Un enlace en una carpeta `markdown` tiene este aspecto:

```md
[label](other-note.md)
```

Las etiquetas no distinguen mayúsculas: `#Budget` y `#budget` son una sola etiqueta. Una etiqueta nueva demasiado
parecida a una que ya tienes, como `#budgets` junto a `#budget`, no se crea: la nota se guarda con sus otras
etiquetas, y `files sync` nombra la etiqueta (`tags_held` con `--json`) hasta que el archivo use la etiqueta existente
o una claramente distinta.

En una carpeta `markdown`, una `#word` en el texto no es una etiqueta. Los dos formatos entienden los
enlaces escritos como referencias, como `[Kai](person:7)` o un simple `msg:telegram/1/77/42`.

Una **bóveda de Obsidian** es una carpeta de notas Markdown que Obsidian abre como un solo espacio de
trabajo. Files omite las carpetas ocultas, como `.obsidian`.

Para cambiar el formato de una carpeta, añádela de nuevo con `--format` o usa `files folders update` con `--format`. El
siguiente `files sync` vuelve a leer todas las notas de esa carpeta, así que una `#word` que antes era
etiqueta deja de serlo.

### Archivos que puede leer

| Archivos | Extensiones | Qué guarda Files |
|---|---|---|
| Texto y Markdown | `.txt`, `.md`, `.markdown` | El texto, los enlaces y las etiquetas |
| Tablas | `.csv`, `.tsv`, `.xlsx`, `.ods` | Una línea por fila, `Row 2: Item: Rent; Amount: 1200`, bajo un encabezado `# <sheet>` |
| Documentos, presentaciones y libros electrónicos | `.odt`, `.odp`, `.pptx`, `.epub`, `.rtf` | El texto, sin el diseño |
| PDF y Word | `.pdf`, `.docx`, `.doc` | El texto |
| Páginas web guardadas como archivos | `.html`, `.htm` | El texto principal y el título de la página |
| Escaneos e imágenes | un PDF sin texto, `.jpg`, `.jpeg`, `.png`, `.webp` | El texto que encuentra el OCR, consulta [Escaneos e imágenes](#scans-and-pictures) |

Un resultado de búsqueda nombra el archivo por su ruta dentro de la carpeta. Su extracto es la línea que contiene las
palabras, así que un resultado en una hoja muestra su fila y los nombres de sus columnas. La página del PDF y el nombre
de la hoja aún no se muestran.

Algunos archivos no se pueden leer: los archivos antiguos `.xls` (guárdalos como `.xlsx`) y los archivos de más de
10 GiB (`MESSAGING_ATTACHMENT_MAX_MIB` fija otro límite). Files guarda hasta 200 000 caracteres de cada
archivo. El informe de la importación muestra cada archivo que no pudo leer y el motivo, en cada
ejecución, hasta que el archivo cambie:

```text
notes /home/you/Notes: 41 notes, 2 changed, 0 moved, 0 gone, 1 not read
  not read: Archive/2009 budget.xls — this file type cannot be read
```

El informe de texto nombra los 10 primeros; con `--json`, la lista completa está en `not_read` dentro del informe de cada carpeta, con el motivo en `status`:
`too-large`, `unsupported`, `needs-agent` (sin texto, como un escaneo), `unreadable` (dañado o bloqueado) o
`engine-missing`. Un escaneo o una imagen que el OCR no leyó también tiene `reason`, con el motivo en palabras. El
recuento de notas excluye los archivos que no se leyeron.

### Escaneos e imágenes

Un PDF sin texto (imágenes de páginas) y una imagen JPEG, PNG o WebP se leen con OCR, que encuentra el texto de una
imagen. El ajuste `read_scans` elige quién los lee:

| `read_scans` | Quién lee los escaneos y las imágenes |
|---|---|
| `local` (el valor por defecto) | El programa `tesseract` de este ordenador, en ruso y en inglés. Nada sale del ordenador |
| `anthropic`, `openai` | El modelo de IA que elegiste con `wcat models ai set`, en la dirección propia de ese proveedor, cuando le permites imágenes (`--images`) |
| `off` | Nadie: los escaneos quedan sin leer y las imágenes nuevas no se miran. Las notas leídas antes de imágenes se quedan |

```sh
files config set --defaults read_scans off
```

Una imagen se convierte en nota solo cuando el OCR encuentra texto en ella. Una imagen sin texto, como una foto pegada
en una bóveda, se queda en `not_read` con su motivo, así que `files notes list` no se llena de notas vacías. No se
vuelve a leer hasta que el archivo cambie o se elija otro motor.

Hasta que tesseract esté instalado, los escaneos quedan sin leer y las imágenes nuevas solo se cuentan. El informe lo
dice una vez:

```text
notes /home/you/Notes: 41 notes, 0 changed, 0 moved, 0 gone, 1 not read
  not read: Scans/lease.pdf — waits for OCR, below
  OCR: 0 read, 1 not read, 12 pictures waiting — scans are not read: reading scans on this computer needs the tesseract program …
```

Instálalo (`apt install tesseract-ocr tesseract-ocr-rus tesseract-ocr-osd` o `brew install tesseract tesseract-lang`)
y el siguiente `files sync` los lee. Sin los datos `osd`, tesseract no puede girar una página que está de lado, y la
sincronización lo dice. Un PDF escaneado también necesita el paquete opcional `@napi-rs/canvas`, instalado donde está
Files (`npm install -g @napi-rs/canvas` junto a una instalación global). Sin él, el motivo del escaneo lo nombra.

El OCR lee hasta 20 páginas de un archivo y 100 páginas por sincronización. El resto espera a la siguiente. Con
`--json`, el informe de cada carpeta trae `ocr` (`read` en esta ejecución, `not_read`, `pictures_waiting` y
`unavailable` cuando ningún motor puede leer), y `scans` de la sincronización nombra `read_scans` y el motor, como
`ocr:v2:tesseract@5.3.0:rus+eng`. Un cambio de motor o de versión vuelve a leer los escaneos que no pudo leer.

### Omitir algunos archivos

Para dejar algunos archivos fuera de Files, ponlos en `notes.ignore` en el
[archivo de configuración](./configuration.md#notes-folders). Una regla es una ruta dentro de la carpeta, una
carpeta (se omite todo lo que contiene) o un patrón:

```json
{ "notes": { "ignore": ["Journal/Private.md", "Archive", "**/Private*"] } }
```

`files sync --ignore Drafts` deja una carpeta de lado durante una ejecución: sus notas no se vuelven
a leer y las que ya se importaron siguen en Files. `notes.ignore` es distinto: elimina las notas ya importadas
de ese lugar.

## Encontrar tus notas

```sh
files search notes 'budget'
files search notes 'budget' --filter 'tag:work'
files notes show document:3
```

Cada resultado muestra el archivo y la primera línea que coincide. `files notes show` muestra una nota
con sus etiquetas, las notas a las que enlaza y las notas que enlazan a ella. Consulta
[Búsqueda](https://wirecat.dev/en/docs/wcat) para ver más palabras de búsqueda.

Para guardar un archivo, una página web o un texto pegado que no está en una carpeta, añádelo como fuente:
[Fuentes que añades a mano](./sources.md).

## Escribir tus propias notas

Una nota que escribes en Files puede tratar sobre una persona, un mensaje, un proyecto u otra nota.
Escribirla no envía nada a nadie y no cambia el mensaje del que trata.

```text prompt
Use the WireCat files CLI to save a note that Kai Sample prefers morning meetings, linked to Kai on Telegram.
Show me the saved note.
```

O hazlo tú:

```sh
files notes add 'Prefers morning meetings' --subject telegram:'Kai Sample'
files notes list 'about:"telegram:Kai Sample"'
```

`notes list about:` muestra notas sobre un tema y las que lo enlazan: directamente, mediante una nota sobre él o por un nombre compartido entre dos personas. `via` en `--json` indica el camino: `about`, `link`, `through` o `name`. Se usa como condición independiente; `source:internal` y `text:budget` acotan toda la lista.

`--subject` en `notes add` indica de qué trata la nota. Repítelo para varios temas:

| Sobre | Escribe |
|---|---|
| Una persona en un servicio de mensajería | `telegram:'Kai Sample'`, `max:'Kai Sample'` o `email:kai@example.com` (un nombre o un ID) |
| Un mensaje | su referencia, como `msg:telegram/1/77/42` |
| Una nota o un archivo | `note:12` o `document:3` |
| Una persona, organización, proyecto o tarea | `person:…`, `organization:…`, `project:…`, `task:…` |

Copia las referencias de los resultados de búsqueda; no las escribas de memoria. La persona, el
mensaje o la nota ya tienen que estar en el almacén local.

### Leer, editar y quitar una nota

```sh
files notes show note:12
files notes edit note:12 --revision 1 --text 'Prefers early morning meetings'
files notes remove note:12
```

Cada nota tiene un número de **revisión** que sube con cada edición. `files notes edit` pide la
revisión actual, que te da `files notes show note:12 --json`. Si alguien o algo editó la nota mientras
tanto, los números no coinciden y Files rechaza la edición, así que no se pierde ningún cambio. Vuelve
a leer la nota e inténtalo otra vez.

Una nota que viene de un archivo se edita en el archivo, no con `files notes edit`.

### Guardar tus notas como archivos

```sh
files notes export --output-dir /path/to/vault/files --format obsidian
```

La exportación escribe las notas que escribiste en Files como archivos Markdown en la carpeta que
elijas. Usa `--format markdown` para Markdown sencillo. Cada archivo lleva un `memo-id` y un
`memo-hash` al principio, así que importar esa carpeta no crea la misma nota dos veces. Si editaste
tú un archivo exportado, Files no lo sobrescribe y te avisa. Para exportar una nota en el momento de
escribirla, añade `--export` a `files notes add` o `files notes edit`.

## La nota sobre una persona

Puedes decirle a Files qué archivo es la nota principal sobre una persona, por ejemplo `People/Kai.md`
en tu bóveda:

```sh
files notes links add telegram:'Kai Sample' /path/to/vault/People/Kai.md
files notes links show telegram:'Kai Sample'           # shows which note it is
files notes links clear telegram:'Kai Sample'   # forgets it
```

Antes tienes que importar el archivo. Después, la nota y las notas que enlazan a ella aparecen en
[el contexto de la persona](https://wirecat.dev/en/docs/wcat). Si dos personas comparten el
nombre, Files se niega y muestra sus IDs para que elijas.

## Usar las mismas notas en otro ordenador

Si tus notas se sincronizan con otro ordenador, conecta allí el mismo ID de carpeta en lugar de añadir
una carpeta nueva:

```sh
files folders list                                  # shows the folder IDs the local store has
files folders update 1 /other/path/to/notes
```

Con el mismo ID, las notas conservan sus enlaces y sus etiquetas en los dos ordenadores.

Los documentos de Google Drive que guardó drive-cli pertenecen a su cuenta `google-drive:…`. `files folders list` marca esa cuenta «kept by drive» y `files folders update` la rechaza: la búsqueda de wcat ya la lee.

Siguiente: [etiqueta tus notas](https://wirecat.dev/en/docs/wcat) o [busca en ellas](https://wirecat.dev/en/docs/wcat).
