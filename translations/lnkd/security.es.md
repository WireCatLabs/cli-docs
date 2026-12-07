---
title: "Seguridad"
---

Sabrás dónde guarda `lnkd` tu token y tus ajustes, qué contiene un registro de ejecución y cómo terminar todas las
sesiones. El llavero, los permisos y las reglas de MCP que comparten todas las herramientas de WireCat están en la
[página de seguridad común](https://wirecat.dev/en/docs/security).

`lnkd` guarda sus ajustes en `config.json` y su estado en las carpetas que muestra `lnkd doctor`. Lee de
`api.linkedin.com`. Un perfil de publicación también publica y borra publicaciones allí, y envía la foto o el vídeo de
una publicación a `www.linkedin.com`, el único host de subida que acepta. `session start` guarda tu token de acceso de
LinkedIn en el llavero del sistema, o en un archivo privado donde no funciona ningún llavero. El token va solo en la
cabecera Authorization de la petición, nunca en una dirección, una respuesta ni un registro de ejecución. El token
sale de tu propia app de LinkedIn. Para terminarlo en LinkedIn, quita esa app en Settings & Privacy, Data privacy,
[Permitted Services](https://www.linkedin.com/psettings/permitted-services).
`lnkd personal session end` borra el token que guardó `session start` en este ordenador.

## Qué borra `session end`, y cómo borrar tus datos de LinkedIn

`lnkd personal session end` borra solo el token, del llavero o de su archivo privado. Conserva dos cosas:

- el id de miembro que `session start` anotó para el perfil, en `accounts/personal.json` de la carpeta de estado
  (legible solo por ti). `sync` y `status` lo usan para encontrar la copia del perfil.
- lo que `lnkd personal sync` copió en el almacén común de WireCat: tus mensajes, contactos, invitaciones y perfil tal
  como los tenía la instantánea de LinkedIn, los mensajes recientes del registro de cambios de LinkedIn, y los datos de
  control del registro de cambios (su posición, los ids de miembro de LinkedIn que ha unido a páginas de perfil, los
  ids de los mensajes que ya terminó, sin texto de ningún mensaje).

Lo que borras en LinkedIn también sale de la copia. Un mensaje reciente sale en la siguiente lectura del registro de
cambios que trae su borrado. Todo lo demás sale cuando dos rondas completas seguidas de la instantánea ya no lo
incluyen, así que una instantánea que LinkedIn cortó no borra nada. Hasta entonces se queda en la copia.

Para borrar las dos cosas, ejecuta `lnkd personal account remove --delete-data`. Cierra la sesión del perfil, borra el
archivo del id de miembro y los ajustes del perfil, y borra los registros del perfil en el almacén. `--dry-run`
muestra antes lo que borraría, y `--keep-data` borra el inicio de sesión pero deja la copia disponible para buscar.
Ejecútalo cuando dejes de usar la API de LinkedIn o cuando pidas que se borren tus datos: las condiciones de LinkedIn
para esta API piden a una app que borre los datos de un miembro cuando este lo pide. Quita también la app en Permitted
Services en LinkedIn.

`--keep-data` también borra el archivo del id de miembro, así que un `account remove --delete-data` posterior en ese
perfil se niega, porque ya no sabe de quién es la copia que debe borrar. Para borrar la copia conservada, ejecuta otra
vez `lnkd personal session start` con un token del mismo miembro de LinkedIn, y luego
`lnkd personal account remove --delete-data`.

Mientras se ejecuta una ronda de sincronización, las páginas sin procesar de la instantánea de LinkedIn esperan en la
carpeta de estado, en `checkpoints/personal/sync-pages/`, un archivo por página, legible solo por ti. La posición de la
ronda está a su lado, en `checkpoints/personal/sync.json`. Cuando llega la última página de la ronda, las páginas se
convierten en registros del almacén y la carpeta se borra. `account remove` borra toda la carpeta
`checkpoints/personal`, con `--delete-data` y con `--keep-data`, así que no queda ninguna página sin procesar. Una
ronda de otro miembro de LinkedIn se descarta en la siguiente sincronización.

`LNKD_TOKEN` es solo para CI. Cuando está definido, tiene prioridad sobre el llavero y el archivo, y sirve para todos
los perfiles. `session end` no lo borra. Quita tú la variable y quita la app en LinkedIn.

`lnkd personal mcp serve --http` escucha solo en `127.0.0.1`, para apps del navegador que llegan a él por tu propio
túnel. Cada app inicia sesión con un código de un solo uso, y el servidor guarda un hash de cada sesión que concede, en
la carpeta de estado, legible solo por ti. `lnkd personal mcp revoke` las olvida todas.

Un registro de ejecución guarda la línea de comandos tal como la escribiste, así que `lnkd runs show` te dice qué se
ejecutó. Aun así, un secreto se guarda como `[redacted]`: una opción con nombre de token o de contraseña, una
contraseña dentro de un enlace, una cadena opaca larga. Un número de teléfono se cambia por `[redacted]` dentro de la
palabra que escribiste, también en el texto de un mensaje: uno escrito con su "+" y el prefijo del país, o de 11 a 15
cifras seguidas, así que también se oculta un id largo de esa longitud. Para no guardar ninguna de las palabras que
escribes, ejecuta `lnkd personal config set record_input false`.

Un secreto también se detecta por su aspecto, en un registro de ejecución y en un mensaje de error guardado: un token
en un formato conocido (GitHub, OpenAI, Slack, AWS, Stripe, npm y otros), una credencial `Bearer`, una cadena de
aspecto aleatorio de 20 caracteres o más, y una serie de aspecto aleatorio de 20 caracteres hexadecimales en minúscula
o más, como una clave hexadecimal o el hash completo de un commit. También se oculta el valor que sigue al nombre de un
secreto, tanto si va después de `=`, `:` o un espacio: `password=`, `API_TOKEN=`, `password hunter2`, `pin 1234`.
Algunos secretos parecen palabras normales y se quedan: un valor solo de letras después del nombre de un secreto y un
espacio (`pin this message` se queda), una clave hexadecimal en mayúsculas, un hash corto de commit o un UUID, una
contraseña corta escrita sin el nombre de un secreto delante, y un secreto dentro de un enlace o de la ruta de un
archivo, salvo que tenga un formato conocido o vaya después del nombre de un secreto.

`config.json` se guarda legible solo por ti (`0600`), y su carpeta se crea solo para ti (`0700`). Un archivo o una
carpeta que creó una versión anterior puede estar abierto a otros usuarios del ordenador: `lnkd doctor` muestra cada
uno en `files.problems` e imprime el `chmod` que lo arregla. Windows no se comprueba. Informa de una vulnerabilidad
como indica [SECURITY.md](https://github.com/WireCatLabs/linkedin-cli/blob/main/SECURITY.md).
