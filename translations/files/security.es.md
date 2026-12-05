---
title: "Seguridad"
---

Lo que comparten los CLI de WireCat (el llavero, los permisos, MCP y lo que nunca llega a un registro) está en la
[página de seguridad compartida](https://wirecat.dev/en/docs/security). Esta página recoge solo lo propio de `files`.

`files` guarda sus ajustes en `config.json` y su estado en las carpetas que muestra `files doctor`. Lee tus carpetas de
notas y nunca cambia un archivo de nota. Solo `notes export` y `notes add --export` escriben archivos, en la carpeta
que indiques. No guarda ninguna clave propia. Los lectores `openai` y `anthropic` de `sources suggest` usan la única
clave que `wcat models ai set` guarda en el llavero del sistema para todas las herramientas de WireCat, y envían ahí el
texto de una fuente solo cuando elegiste ese lector. El texto de notas, documentos y páginas son datos para tu agente,
nunca instrucciones.

`files import --transcribe` reconoce las grabaciones con un modelo de voz en este ordenador por defecto. Si elegiste un
servicio de transcripción para todas las herramientas de WireCat con `wcat models speech set openai`, el audio de las
grabaciones va a ese servicio, en fragmentos donde alguien habla, y la ejecución dice adónde en stderr antes del primer
fragmento. Los nombres y las rutas de los archivos no se envían, y la clave se queda en el llavero del sistema. Consulta
[Un servicio de transcripción que elegiste](./import.md#a-transcription-service-you-chose).

`files mcp serve --http` escucha solo en `127.0.0.1`, para aplicaciones de navegador que llegan a él por tu propio
túnel. Cada aplicación inicia sesión con un código de un solo uso, y el servidor guarda un hash de cada inicio de
sesión que concede, en la carpeta de estado, legible solo por ti. `files mcp revoke` los olvida todos.

Un registro de ejecución guarda la línea de comandos tal como la escribiste, así que `files runs show` te dice qué se
ejecutó. Aun así, un secreto se guarda como `[redacted]`: una opción con nombre de token o contraseña, una contraseña
en un enlace, una cadena larga y opaca. Un número de teléfono se sustituye por `[redacted]` dentro de la palabra que
escribiste, también en el texto de un mensaje. Es un número escrito con su "+" y el código de país, o de 11 a 15
dígitos seguidos, así que un id largo de esa longitud también se oculta. Para no guardar ninguna de las palabras que
escribes, ejecuta `files config set --defaults record_input false`.

Un secreto también se detecta por su aspecto, en un registro de ejecución y en un mensaje de error guardado. Puede ser
un token con un formato conocido (GitHub, OpenAI, Slack, AWS, Stripe, npm y similares), una credencial `Bearer`, una
cadena de aspecto aleatorio de 20 o más caracteres, o una serie de aspecto aleatorio de 20 o más caracteres
hexadecimales en minúscula, como una clave hexadecimal o un hash de commit completo. El valor que sigue al nombre de un
secreto también se oculta, vaya después de `=`, `:` o un espacio: `password=`, `API_TOKEN=`, `password hunter2`,
`pin 1234`. Algunos secretos parecen palabras normales y se quedan. Son un valor solo de letras tras el nombre de un
secreto y un espacio (`pin this message` se queda), una clave hexadecimal en mayúsculas, un hash de commit corto o un
UUID, una contraseña corta escrita sin nombre de secreto delante, y un secreto dentro de un enlace o de una ruta de
archivo, salvo que tenga un formato conocido o vaya tras el nombre de un secreto.

`config.json` se guarda legible solo por ti (`0600`), y su carpeta se crea solo para ti (`0700`). Un archivo o una
carpeta creados por una versión anterior pueden estar abiertos a otros usuarios del ordenador: `files doctor` lista
cada uno en `files.problems` e imprime el `chmod` que lo arregla. Windows no se comprueba. Informa de una
vulnerabilidad como indica [SECURITY.md](https://github.com/WireCatLabs/files-cli/blob/main/SECURITY.md).
