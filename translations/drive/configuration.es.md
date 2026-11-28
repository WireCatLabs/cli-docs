---
title: "Ajustes"
---

Guarda una elección una vez y cada ejecución posterior de `drive` la conserva: dónde vive la copia local, qué puede
hacer tu agente con cada cuenta y quién lee tus PDF escaneados. También puedes dar a una cuenta de Google, un perfil,
su propia configuración.

Cada valor guardado, un ajuste, vive en `config.json`. Una variable de entorno del terminal o del agente lo cambia
para un proceso, y una opción de comando lo cambia para un comando.

**En esta página:**

1. [Dónde están los archivos](#where-the-files-live)
2. [Ajustes guardados](#saved-settings)
3. [Cambiar y comprobar un valor](#change-and-check-a-value)
4. [Corregir un problema del archivo](#fix-a-problem-in-the-file)
5. [Mantener el archivo privado](#keep-the-file-private)
6. [Variables de entorno](#environment-variables)
7. [Opciones de una ejecución](#options-for-one-command)
8. [Extracción opcional con IA](#optional-ai-extraction)
9. [Documentos y mensajes compartidos](#shared-documents-and-messages)

## Dónde están los archivos

| Sistema | Archivo de configuración | Datos y copias locales |
| --- | --- | --- |
| Linux | `~/.config/drive-cli/config.json` | `~/.local/share/drive-cli/` |
| macOS | `~/.config/drive-cli/config.json` | `~/Library/Application Support/drive-cli/` |
| Windows | `%APPDATA%\drive-cli\Config\config.json` | `%LOCALAPPDATA%\drive-cli\Data\` |

Son los valores del sistema; las variables de abajo pueden moverlos. La configuración contiene
ID de carpetas seleccionadas, identidad de la cuenta y ajustes, no tokens OAuth. Los tokens se
guardan en el llavero del sistema. Si el llavero falla (bloqueado, sin ejecutarse, sin D-Bus), drive los guarda sin
preguntar en `credentials.json` (modo 600) en el directorio de configuración y avisa una vez.
`--credential-storage file` al conectar elige ese archivo directamente.
En Linux, la base predeterminada es `~/.local/share/WireCat/wirecat.db`; las copias y puntos de control
están en `profiles/PROFILE_NAME/`. Lee sobre [almacenamiento local](./usage.md#disk-use-index-without-an-export-directory)
antes de moverlos o borrarlos.

## Ajustes guardados

| Clave | Qué controla | Alcance |
| --- | --- | --- |
| `permissions` | Acceso por comando: `deny`, `readonly`, `ask` o `allow` | Perfil o `defaults` |
| `max_text_chars` | Máximo de caracteres por archivo; valor predeterminado y máximo `2000000`, límite de los lectores | Perfil o `defaults` |
| `keep_versions_for_days` | Cuántos días se conservan las versiones anteriores de los documentos sincronizados y el registro de cambios, `365` por defecto. Una sincronización que termina su pasada borra las más antiguas | Perfil o `defaults` |
| `read_scans` | Quién lee escaneos e imágenes por OCR: `local` (predeterminado) usa el programa `tesseract` en este equipo, que debe estar instalado, por ejemplo `sudo apt install tesseract-ocr tesseract-ocr-rus`. `anthropic` u `openai` envían cada página como imagen a ese proveedor, con el modelo elegido con `wcat models ai set` (con `--allow-remote`), y cuestan por página. `off` los guarda solo por nombre. Consulta [escaneos e imágenes](./usage.md#scans-and-pictures) | Perfil o `defaults` |
| `record` | `false` guarda en `drive runs list` solo las ejecuciones fallidas; predeterminado `true`, todas | Solo `defaults` |
| `record_input` | Una ejecución guardada conserva el comando tal como se escribió, con los secretos o números de teléfono escritos como `[redacted]`. `"failed"` conserva las palabras escritas solo en una ejecución fallida; `false` escribe también como `[redacted]` cada valor que pueda ser contenido | Solo `defaults` |
| `max_add_profiles` | Cuántos perfiles como máximo puede probar `documents add` para un documento, predeterminado `5`, como máximo `50` | Solo `defaults` |
| `keep_runs_for_days` | Cuántos días se conserva una ejecución fallida; predeterminado `30` | Solo `defaults` |
| `keep_successful_runs_for_days` | Cuántos días se conserva una ejecución correcta; predeterminado `7` | Solo `defaults` |
| `runs_size_limit_mb` | El tamaño máximo del registro de ejecuciones; primero se borran las ejecuciones correctas más antiguas; predeterminado `200` | Solo `defaults` |
| `google_client_id` | El client ID de tu propia aplicación Desktop de Google; `session start` lo usa en lugar de la de WireCat. Su secret viene de `DRIVE_GOOGLE_CLIENT_SECRET`, nunca de este archivo. Solo tú lo cambias en una terminal: a un agente por MCP se le rechaza | Perfil o `defaults` |
| `picture_search` | `true` busca imágenes por su contenido: sync descarga imágenes de hasta 250 MB y la búsqueda devuelve `pictures`; predeterminado `false` | Solo perfil |
| `transcripts` | Transcripciones de Google Meet y notas de Gemini: `include` las importa estén donde estén, `exclude` las deja fuera incluso dentro de una carpeta elegida, `skip` o sin valor no las toca. Consulta [uso](./usage.md#meet-transcripts-and-gemini-notes) | Solo perfil |
| `transcript_words` | Las palabras del nombre de un documento que lo marcan como transcripción. Sustituyen la lista incluida (`Transcript`, `Notes by Gemini` y sus formas en ruso y español) | Solo perfil |
| `models.memories.provider` | Proveedor de IA para la extracción solicitada explícitamente | Perfil o `defaults` |
| `models.memories.model` | Identificador del modelo del proveedor | Perfil o `defaults` |
| `models.memories.base_url` | Dirección opcional del proveedor configurado | Perfil o `defaults` |

Los datos de la cuenta se gestionan aparte: `session start` guarda identidad y almacenamiento
de credenciales; `folders add`/`folders remove` cambian las raíces elegidas. No guardes tokens
de acceso ni claves de proveedores en el archivo de configuración.

## Cambiar y comprobar un valor

```text prompt
Use drive CLI with profile personal. Show the saved settings and explain which actions they allow.
Set remote file operations to read-only, keeping local indexing and notes available.
Show the saved change; do not change Google files.
```

Para uso manual:

```sh
drive config show --json
drive personal config set permissions.files '"readonly"'
drive personal config set permissions.documents '"readonly"'
drive config show --json
```

Estos permisos limitan las familias de comandos de archivos y Docs en Google. La sincronización
local y las notas tienen claves separadas. Un cambio en `ask` pregunta antes en una terminal. Por MCP nadie puede
responder, así que se ejecuta sin preguntar: pon una clave en `readonly` o `deny` para detener a un agente. `--read-only` es más amplio: también bloquea cambios
locales, así que no lo uses si quieres importar o etiquetar. Revisa la [referencia de comandos](./commands.md)
y los [permisos de datos](./security.md) antes de elegir reglas más amplias.

`config set` cambia el perfil elegido salvo que añadas `--defaults`. Por ejemplo:

```sh
drive personal config set permissions.files '"readonly"' --defaults
drive work config set permissions.files '"deny"'
drive config show --json
```

La primera línea cambia el valor compartido; la segunda lo sustituye para `work`. La última
imprime ambas secciones, no una lista combinada de valores efectivos, y en `settings` cada ajuste de
`defaults` con su valor, su valor predeterminado y si el archivo lo define.

`drive config migrate` escribe cada ajuste que falta en `defaults` con su valor predeterminado, para que los veas y
edites todos en el archivo. Tus valores, su orden y las claves que drive no conoce se quedan como están; no se crea
ningún perfil. Cada escritura de drive en el archivo, incluidos `config set` y `folders add`, también los añade;
`config unset` no devuelve el ajuste que quitó.

`drive personal config set picture_search true` activa imágenes solo para `personal`.
Descarga primero el modelo local compartido `clip-b32` (unos 160 MB) y escribe consultas en inglés. La descarga no
necesita perfil ni inicio de sesión:

```sh
drive images models download clip-b32
```

`drive personal config set max_text_chars 500000` omite textos más largos con su razón; se leen
en el siguiente sync después de aumentar el límite.

El perfil es la primera palabra del comando o `DRIVE_PROFILE`; nada más lo elige. Omitirlo es un error que lista los perfiles existentes.

`config unset` elimina un ajuste: `drive personal config unset max_text_chars`, o
`drive config unset --defaults permissions.files` para `defaults`.

## Corregir un problema del archivo

Todos los comandos salvo `config` y `doctor` rechazan un archivo de configuración con un problema: una clave que
drive no conoce, un valor de tipo incorrecto, un permiso que no nombra ningún comando o un texto que no es JSON. El
rechazo nombra el primer problema y el comando que lo elimina. `drive doctor --json` lista todos los problemas en
`config.issues`; cada uno tiene un `kind`, el archivo `file`, el perfil `profile` y la clave `key` donde está, un
`what` que dice cómo tiene que ser el valor (nunca cuál era) y un `fix` que puedes ejecutar tal como está escrito:

```sh
drive doctor --json
drive personal config unset colour
```

Un problema sin `fix` (un texto que no es JSON, o que falte `principal` o `storage`) se corrige editando el
archivo. `config show`, `config set` y `config unset` siguen funcionando con un archivo que es JSON válido pero
tiene problemas: `show` nombra cada uno con su corrección, y `set` solo rechaza un cambio que añada un problema.

## Mantener el archivo privado

drive guarda `config.json` de modo que solo tú puedas leerlo (`0600`), en una carpeta en la que solo tú puedes
entrar (`0700`). Un archivo guardado por una versión anterior de drive, o una carpeta creada a mano, puede estar abierto a
otros usuarios del ordenador. `drive doctor` lista ese archivo o carpeta en `files.problems` (`path`, `mode`,
`want`) e imprime el `chmod` que lo corrige:

```sh
drive doctor
chmod 600 '/home/me/.config/drive-cli/config.json'
```

Windows no se comprueba: no tiene esos modos.

## Variables de entorno

Afectan al proceso que ejecuta `drive`; `config set` no las guarda.

| Variable | Para qué sirve |
| --- | --- |
| `DRIVE_TIMEOUT` | Plazo para todo el comando, como `--timeout` (`500ms`, `30s`, `2m`); por defecto 30 segundos |
| `DRIVE_READ_ONLY` | Cualquier valor salvo `0` o vacío: todos los comandos rechazan cambios, locales o en Google, con salida 5, igual que `--read-only` |
| `DRIVE_PROFILE` | Nombra el perfil cuando la línea de comandos no empieza por uno |
| `DRIVE_PROFILE_LOCK` | Fija el proceso a un perfil: una primera palabra o `DRIVE_PROFILE` que nombre cualquier otro perfil se rechaza con salida 5; si no se nombra ninguno, se usa el fijado |
| `DRIVE_CONFIG_DIR` | Mover `config.json` y el espacio asociado de credenciales |
| `DRIVE_STATE_DIR` | Mover copias y puntos de control |
| `DRIVE_CACHE_DIR` | Mover la caché de la herramienta; no mueve las copias de documentos |
| `MESSAGING_STORE` | Elegir el archivo de la base compartida en lugar de la base WireCat predeterminada |
| `WIRECAT_STATE_DIR` | Mueve la carpeta WireCat con la base y los modelos compartidos; por defecto `~/.local/share/WireCat/` |
| `DRIVE_GOOGLE_CLIENT_ID`, `DRIVE_GOOGLE_CLIENT_SECRET` | Usar tu aplicación Desktop OAuth en lugar de la incluida de WireCat; configura el ID antes de su secret. El ID tiene prioridad sobre `google_client_id`; el secret sirve también con `--client-id` y `google_client_id` |
| `DRIVE_MODELS_MEMORIES_PROVIDER`, `DRIVE_MODELS_MEMORIES_MODEL`, `DRIVE_MODELS_MEMORIES_BASE_URL` | Sustituir los ajustes de extracción de recuerdos para el proceso |
| `DRIVE_OPENAI_API_KEY`, `DRIVE_ANTHROPIC_API_KEY` | Proporcionar la clave del proveedor; también se acepta la variable correspondiente sin prefijo |

Mantén las mismas rutas al conectar y en comandos posteriores: cambiarlas puede cambiar la
entrada de credenciales que ve el CLI. Si defines `WIRECAT_STATE_DIR`, la preparación del
modelo y la creación de embeddings deben usar ese mismo directorio.

## Opciones de una ejecución

| Opción | Efecto en esta ejecución |
| --- | --- |
| la primera palabra `NAME` | Elegir el perfil de Google; no existe la opción `--profile` |
| `--offline` | Rechazar Google, sincronización y extracción con IA; responder con la copia local |
| `--read-only` | Rechazar cambios locales y remotos |
| `--permission KEY=LEVEL` | Endurecer el permiso de un comando en esta ejecución; un nivel más laxo que el del perfil o el predeterminado integrado se rechaza |
| `--dry-run` | Validar y mostrar una operación compatible sin ejecutarla |
| `--json`, `--jsonl` | Salida estructurada; `--json=id,name` conserva solo esos campos; MCP muestra los caracteres de control de forma visible |
| `--timeout DURATION`, `--max-output-bytes N` | Limitar el tiempo del comando y la salida almacenada en búfer |
| `--record`, `--no-record` | Guardar esta ejecución en `drive runs list`, con el comando tal como se escribió y los secretos ocultos, o no guardar nada aunque falle |

Estas opciones no son ajustes del archivo. Las de cada comando, como `search --limit` y
`sync --limit`, se explican en su referencia. Los permisos temporales tienen prioridad sobre los
del perfil y después los compartidos. La variable del proceso `DRIVE_READ_ONLY=1` sigue limitando incluso con
permiso `allow`. Las variables de IA tienen prioridad sobre el modelo y proveedor del perfil
o de los valores compartidos.

## Extracción opcional con IA

Configura la extracción una vez y revisa el resultado antes de guardar recuerdos:

```sh
drive personal config set models.memories.provider '"openai"'
drive personal config set models.memories.model '"YOUR_MODEL_ID"'
drive config show --json
```

Sustituye `YOUR_MODEL_ID` por el identificador del proveedor. Proporciona la clave por el entorno,
no en el chat del agente. La extracción envía el texto local seleccionado a ese proveedor.
La búsqueda por palabras y los embeddings locales son operaciones separadas sin clave de IA.
Consulta [extraer recuerdos](./recipes.md#remember-a-source-backed-decision) para revisar y guardar.

<a id="share-a-store-deliberately"></a>

## Documentos y mensajes compartidos

`drive` usa la misma base WireCat que `wcat`, Telegram y MAX. Los documentos importados aparecen en
sus búsquedas locales con su enlace de Google y la última fecha de edición en Google. Una
sincronización correcta registra el perfil de `drive` seleccionado junto a su colección importada.
La búsqueda de `drive` lee la cuenta Google elegida; las búsquedas combinadas de otras herramientas
pueden cubrir varias fuentes guardadas. Las copias y los puntos de control siguen en
`DRIVE_STATE_DIR`; `MESSAGING_STORE` selecciona la base. Compartir almacenamiento no comparte
conexiones ni permisos de Google.

Al pasar de una base separada antigua, `drive` reconstruye las referencias desde las copias locales
y conserva el archivo original. Puedes repetir una reconstrucción interrumpida. Si faltan copias,
ejecuta `drive personal sync --rescan` para volver a descargar las fuentes seleccionadas.

`drive` se detiene si la base anterior contiene anotaciones que quedarían fuera de la nueva base.
Para seguir usándolas, apunta `MESSAGING_STORE` al archivo anterior; no lo borres. No hay
transferencia automática de anotaciones del usuario entre bases.

Continúa con [vincular documentos con personas y proyectos](./recipes.md#link-a-document-to-a-person-or-project).
