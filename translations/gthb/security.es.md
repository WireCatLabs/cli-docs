---
title: "Seguridad"
---

Conoce dónde guarda `gthb` tu token y tus ajustes, qué contiene un registro de ejecución y cómo terminar todas las
sesiones del navegador. El llavero, los permisos y las reglas de MCP que comparten todas las herramientas de WireCat
están en la [página de seguridad común](https://wirecat.dev/en/docs/security).

`gthb` guarda sus ajustes en `config.json` y su estado en las carpetas que muestra `gthb doctor`.
Solo se conecta a api.github.com, y solo lee. El grupo `api` conserva las operaciones de lectura de GitHub, menos las
que devuelven código o secretos. `session start` guarda el token del servicio en el llavero del sistema, o en un
archivo privado donde no funciona ningún llavero. El token va solo en la cabecera Authorization de la petición, nunca
en una dirección, una respuesta, un registro de ejecución ni en el diario de envíos (la lista de escrituras que hizo un
comando, guardada para que un reintento no repita ninguna).

`gthb` acepta solo un fine-grained personal access token, uno que empieza por `github_pat_`, tanto en `session start`
como en `GTHB_TOKEN`. Un token clásico o de OAuth puede escribir en todos los repositorios a los que tienes acceso, así
que `gthb` lo rechaza antes de preguntar nada a GitHub.

`sync` guarda datos de personas de los repositorios que eliges: quién escribió cada incidencia, comentario, pull request
y revisión, y el nombre y la dirección de correo de las líneas de autor y de committer de cada commit, tal como los
muestra GitHub. Nunca guarda el contenido de un archivo ni un diff.

`gthb personal mcp serve --http` escucha solo en `127.0.0.1`, para apps del navegador que llegan a él por tu propio
túnel. Cada app inicia sesión con un código de un solo uso, y el servidor guarda un hash de cada sesión que concede, en
la carpeta de estado, legible solo por ti. `gthb personal mcp revoke` las olvida todas.

Un registro de ejecución guarda la línea de comandos tal como la escribiste, así que `gthb runs show` te dice qué se
ejecutó. Aun así, un secreto se guarda como `[redacted]`: una opción con nombre de token o contraseña, una contraseña en
un enlace, una cadena larga y opaca. Un número de teléfono se cambia por `[redacted]` dentro de la palabra que
escribiste, también en el texto de un mensaje: uno escrito con su "+" y el código de país, o de 11 a 15 dígitos
seguidos, así que un id largo de esa longitud también se oculta. Para no guardar ninguna de las palabras que escribes,
ejecuta `gthb personal config set record_input false`.

Un secreto también se reconoce por su aspecto, en un registro de ejecución y en un mensaje de error guardado: un token
de formato conocido (GitHub, OpenAI, Slack, AWS, Stripe, npm y similares), una credencial `Bearer`, una cadena de
aspecto aleatorio de 20 caracteres o más, y una secuencia de aspecto aleatorio de 20 o más caracteres hexadecimales en
minúscula, como una clave hex o el hash completo de un commit. El valor que sigue al nombre de un secreto también se
oculta, vaya después de `=`, `:` o un espacio: `password=`, `API_TOKEN=`, `password hunter2`, `pin 1234`. Algunos
secretos parecen palabras normales y se quedan: un valor solo de letras tras el nombre de un secreto y un espacio
(`pin this message` se queda), una clave hex en mayúsculas, un hash corto de commit o un UUID, una contraseña corta
escrita sin el nombre de un secreto delante, y un secreto dentro de un enlace o de una ruta de archivo salvo que tenga
un formato conocido o vaya tras el nombre de un secreto.

`config.json` se guarda legible solo por ti (`0600`), y su carpeta se crea solo para ti (`0700`). Un archivo o una
carpeta creados por una versión anterior pueden estar abiertos a otros usuarios del ordenador: `gthb doctor` los
muestra en `files.problems` e imprime el `chmod` que lo arregla. Windows no se comprueba. Informa de una vulnerabilidad
como indica [SECURITY.md](https://github.com/WireCatLabs/github-cli/blob/main/SECURITY.md).
