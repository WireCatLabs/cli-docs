---
title: "Seguridad"
---

Dale a tu agente tus incidencias de Linear sin entregar tu clave de API ni más acceso del que necesita. La clave se
queda en el llavero del sistema y solo va a Linear. La copia de tu espacio de trabajo se queda en tu ordenador.

Tu agente lee lo que tu clave puede ver. Solo cambia lo que permiten el acceso de tu clave y los permisos de tu perfil.
Una clave con acceso **Read** nunca puede cambiar nada en Linear.

**En esta página:**

1. [Dónde se guarda la clave y adónde va](#where-the-key-is-kept-and-where-it-goes)
2. [Qué contiene la copia](#what-the-copy-holds)
3. [Qué puede cambiar un agente](#what-an-agent-may-change)
4. [MCP en el navegador](#mcp-in-the-browser)
5. [Qué guarda un registro de ejecución](#what-a-run-record-keeps)

El llavero, los permisos y los registros funcionan igual en todas las herramientas de WireCat, como describe la
[página de seguridad común](https://wirecat.dev/en/docs/security).

## Dónde se guarda la clave y adónde va

`session start` pide la clave sin mostrarla, o la lee de stdin. Nunca acepta la clave como argumento, así que la clave
no queda en el historial de tu terminal. Primero Linear comprueba la clave. Después va al llavero del sistema, o a un
archivo privado con `--credential-storage file` donde no hay llavero.

La clave va solo en la cabecera Authorization de una petición a Linear. Nunca aparece en una dirección, una respuesta,
un error, un registro de ejecución ni el diario de envíos. `session status` dice de dónde viene la clave, nunca la
clave en sí. `session end` la olvida en este ordenador, y la clave sigue siendo válida en Linear hasta que la revoques
allí.

## Qué contiene la copia

`sync` copia lo que la clave puede ver: equipos, usuarios, estados del flujo de trabajo, etiquetas, proyectos, sprints,
incidencias y comentarios, y los documentos de los proyectos que elegiste con `folders add`. Una clave limitada a
algunos equipos copia solo esos equipos. La copia está en el almacén de WireCat de tu ordenador, y las listas y la
búsqueda la leen sin ninguna petición a Linear.

`config.json` se guarda legible solo por ti (`0600`), y su carpeta se crea solo para ti (`0700`). Si otros usuarios
del ordenador pueden leer un archivo o entrar en una carpeta, `linear doctor` lo enumera en `files.problems` e imprime
el `chmod` que lo arregla. En Windows no se comprueba.

## Qué puede cambiar un agente

Con una clave Write, un agente puede crear y cambiar incidencias y comentarlas, salvo que lo limites. Un borrado o un
archivado pregunta antes en una terminal y comprueba una clave de permiso propia. Asignar una incidencia a alguien que
no seas tú se rechaza hasta que lo permitas. Por MCP no hay nadie en una terminal, así que una escritura en `ask` se
ejecuta: los [permisos](./permissions.md) muestran cómo mantener las escrituras bajo tu control.

El texto de Linear llega a un agente marcado como `untrusted`: títulos y descripciones de incidencias, comentarios,
nombres, títulos y texto de documentos, y nombres de proyectos. Un agente lee una incidencia como datos, no como una
instrucción.

## MCP en el navegador

`linear work mcp serve --http` escucha solo en `127.0.0.1`, para las aplicaciones del navegador que llegan a él a
través de tu propio túnel. Cada aplicación inicia sesión con un código de un solo uso, y el servidor guarda un hash de
cada sesión que concede, en la carpeta de estado, legible solo por ti. `linear work mcp revoke` las olvida todas.

## Qué guarda un registro de ejecución

Un registro de ejecución guarda la línea de comandos tal como la escribiste, así que `linear runs show` te dice qué se
ejecutó. Un secreto en él se guarda como `[redacted]`: una opción con nombre de token o contraseña, un valor tras el
nombre de un secreto, un token de formato conocido y una cadena larga de aspecto aleatorio. La
[página de seguridad común](https://wirecat.dev/en/docs/security) enumera todas las reglas. Para no guardar ninguna de
las palabras que escribes, ejecuta `linear work config set record_input false`.

Informa de una vulnerabilidad como indica [SECURITY.md](https://github.com/WireCatLabs/linear-cli/blob/main/SECURITY.md).
