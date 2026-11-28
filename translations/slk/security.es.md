---
title: "Seguridad"
---

Tu token de Slack se queda en tu ordenador, y `slk` solo lo envía a Slack. Lo que comparten todas las herramientas de
WireCat, como el llavero, los permisos, MCP y lo que nunca llega a un registro, está en la
[página de seguridad común](https://wirecat.dev/en/docs/security).

`slk` guarda sus ajustes en `config.json` y su estado en las carpetas que muestra `slk doctor`. Solo se conecta a
`slack.com` y `files.slack.com`. `session start` guarda el token de usuario de Slack en el llavero del sistema, o en
un archivo privado donde no hay llavero. El token va solo en la cabecera Authorization de la petición, nunca en una
dirección, una respuesta, un registro de ejecución ni el diario de envíos, el archivo de la carpeta de estado que
lista cada mensaje enviado en tu nombre, para que no salgan más de `sends_per_hour` (30 por defecto) en una hora.

`slk personal mcp serve --http` escucha solo en `127.0.0.1`, para las aplicaciones del navegador que llegan a él a
través de tu propio túnel. Cada aplicación inicia sesión con un código de un solo uso, y el servidor guarda un hash de
cada sesión que concede, en la carpeta de estado, legible solo por ti. `slk personal mcp revoke` las olvida todas.

Un registro de ejecución guarda la línea de comandos tal como la escribiste, así que `slk runs show` te dice qué se
ejecutó. Los secretos y los números de teléfono se guardan en él como `[redacted]`, reconocidos por su nombre
(`password=`, `API_TOKEN=`) o por su aspecto (un formato de token conocido, una credencial `Bearer`, una cadena
aleatoria larga). Un secreto que parece una palabra normal se queda, como una contraseña corta escrita sin nombre
delante. Para no guardar ninguna de las palabras que escribes, ejecuta
`slk personal config set record_input false`.

`config.json` se guarda legible solo por ti (`0600`), y su carpeta se crea solo para ti (`0700`). Un archivo o una
carpeta creados por una versión anterior pueden estar abiertos a otros usuarios del ordenador: `slk doctor` enumera
cada uno en `files.problems` e imprime el `chmod` que lo arregla. En Windows no se comprueba. Informa de una
vulnerabilidad como indica [SECURITY.md](https://github.com/WireCatLabs/slack-cli/blob/main/SECURITY.md).
