---
title: "Configuración"
---

Los ajustes están en un solo archivo, `config.json`, en la carpeta que muestra `files doctor`. Cada perfil tiene su
propia parte, y `defaults` se aplica a todos los perfiles. Esta página explica cómo verlos y cambiarlos.

```sh
files config show
files config set --defaults limit 50
files config unset --defaults limit
```

`config show` lista cada ajuste y de dónde viene: el archivo, una variable o el valor por defecto.

## Permisos

`permissions` decide qué puede hacer un comando para este perfil: `allow`, `ask`, `readonly` o `deny`, por cada clave
de permiso. Por MCP no hay nadie a quien preguntar, así que `ask` deja que el comando se ejecute. `FILES_READ_ONLY=1`
rechaza toda escritura, digan lo que digan los permisos.

## Registros de ejecución

Un comando que falla se guarda como ejecución, para `files runs list` y `runs show`. Un comando que añades tú y que
hace su trabajo en `context.run` también se guarda cuando sale bien, salvo que `record` sea `false` (entonces solo los
fallos) o que se ejecutara con `--no-record`. `record_input` decide si una ejecución guarda las palabras que
escribiste. Es `true` salvo que lo pongas en `false`. Los secretos se ocultan en cualquier caso. Consulta
[Seguridad](./security.md).

## Carpetas de notas

`defaults.notes` guarda las carpetas a las que `files folders add` da un id, y cómo se leen:

```json
{
  "defaults": {
    "notes": {
      "folders": [{ "id": "f-1", "path": "/home/me/notes", "format": "obsidian" }],
      "ignore": ["Archive", "**/Private*"],
      "embed": true,
      "export": { "dir": "/home/me/notes/from-wirecat", "format": "markdown" }
    }
  }
}
```

`ignore` deja archivos y carpetas fuera de cada sincronización. `embed: false` deja las notas fuera de la búsqueda por
significado. `export` es donde `files notes export` escribe las notas que escribiste con `notes add`.

`read_scans` elige quién lee el texto de los escaneos y las imágenes de las carpetas de notas: `local` (el valor por
defecto, el programa `tesseract` de este ordenador), `anthropic`, `openai` u `off`. Consulta
[Escaneos e imágenes](./notes.md#scans-and-pictures).

`defaults.sources` guarda el lector al que `files sources suggest` envía el texto de una fuente, su `model` y, para
Ollama, la `base_url` de este ordenador. Solo tú los eliges, con `files sources readers set`.

## Pasar desde memo

En su primer arranque, `files` copia los ajustes `notes` y `sources` de la configuración de memo, el estado de cada
carpeta de notas y el antiguo `people-notes.json`. Busca primero en las carpetas de `wcat` y después en las de
`cli-memo`. También copia la clave de OpenAI o Anthropic con la que la sincronización de memo enriquecía tus notas,
de la entrada de memo en el llavero a la que lee `files`. Un ajuste o una clave que `files` ya tiene se conserva. Los
archivos de memo, sus entradas del llavero y tus notas no cambian. Una marca en la carpeta de estado registra el
traslado, así que se hace una sola vez. Solo un `files` instalado (npm, pnpm o bun) traslada algo. Una compilación
ejecutada desde el código fuente nunca lo hace. Si el llavero no responde, un arranque posterior copia las claves.
