---
title: "Seguridad"
---

Tu agente recibe tus incidencias y tus README de GitHub, y nunca tu código ni el poder de cambiar nada. `gthb` inicia
sesión con un token de solo lectura para los repositorios que eliges, guarda el token en el llavero del sistema y copia
lo que la gente escribió sobre el trabajo, no tu código.

Al final de esta página sabes a qué llega el token, qué guarda la copia de tu ordenador y qué texto debe tratar un
agente como datos. El llavero, los permisos y los registros de ejecución funcionan igual en todas las herramientas de
WireCat, como describe la [página de seguridad común](https://wirecat.dev/en/docs/security). Esta página recoge lo que
es propio de `gthb`.

**En esta página:**

1. [El token](#the-token)
2. [Dónde se guarda el token y adónde va](#where-the-token-is-kept-and-where-it-goes)
3. [Qué guarda la copia](#what-the-copy-holds)
4. [Qué deja fuera el grupo api](#what-the-api-group-leaves-out)
5. [Texto escrito por otras personas](#text-written-by-other-people)
6. [Qué más sale de tu ordenador](#what-else-leaves-your-computer)
7. [MCP en el navegador](#mcp-in-the-browser)
8. [Archivos en disco y registros de ejecución](#files-on-disk-and-run-records)

## El token

`gthb` acepta solo un fine-grained personal access token, uno que empieza por `github_pat_`. Rechaza un token clásico
o de OAuth antes de enviar nada a GitHub, tanto en `session start` como en `GTHB_TOKEN`. Esos tokens pueden escribir en
todos los repositorios a los que tienes acceso.

El token necesita cuatro permisos de repositorio, todos en **Read-only**: Metadata, Issues, Pull requests y Contents.
Contents está para el README, las ramas, los tags y los commits. El README es el único archivo cuyo texto copia
`gthb`, y nunca copia tu código. Da al token acceso solo a los repositorios que copias. La
[instalación](./installation.md#make-a-read-only-token) muestra los pasos.

`gthb` no tiene ningún comando que escriba en GitHub. Con un token de solo lectura, nada que lo tenga puede escribir
tampoco.

## Dónde se guarda el token y adónde va

`session start` pide el token sin mostrarlo, o lo lee de stdin. Nunca lo acepta como argumento, así que el token no
queda en el historial de tu terminal. Primero GitHub comprueba el token. Después se guarda en el llavero del sistema.
Donde no funciona ningún llavero, se guarda por sí solo en un archivo privado, y `--credential-storage file` elige el
archivo a propósito.

El token va solo en la cabecera Authorization de una petición a `api.github.com`, el único host que lo recibe. Nunca
aparece en una dirección, una respuesta, un error ni un registro de ejecución. `session status` dice de dónde viene el
token, nunca el token en sí. `session end` lo olvida en este ordenador, y el token sigue siendo válido en GitHub hasta
que caduque o lo borres en
[github.com/settings/personal-access-tokens](https://github.com/settings/personal-access-tokens).

## Qué guarda la copia

`sync` copia los repositorios que elegiste con `repos add` en el almacén de WireCat de tu ordenador, el mismo almacén
que leen las demás herramientas de WireCat y `wcat`:

- Las incidencias con sus comentarios, etiquetas, hitos y responsables.
- El README de cada repositorio, su descripción y sus temas.
- Los pull requests con sus revisiones, comentarios de línea y comentarios de conversación, y las rutas de los archivos
  que cambian.
- Las ramas, los tags y las releases con sus notas.
- Los commits: el mensaje, las rutas de los archivos cambiados con su número de líneas, y los nombres y direcciones de
  correo del autor y del committer tal como los muestra GitHub.

Aparte del README, nunca copia el contenido de un archivo ni un diff. Los nombres, los logins y las direcciones de
correo de los commits son datos personales de las personas que los escribieron, y se guardan solo en tu ordenador.

## Qué deja fuera el grupo api

El grupo `api` llega en directo a la API REST de GitHub, con un comando por cada operación de lectura. No tiene ninguna
operación que escriba, y deja fuera toda operación que devuelve código o un secreto: contenido de archivos, objetos de
git, archivos comprimidos, gists, registros, búsqueda de código, webhooks, variables de Actions, el texto del README y
de la LICENSE, anotaciones de check runs, errores de CODEOWNERS y recursos de Copilot Space. De todas las demás
respuestas quita los diffs (`patch`, `diff_hunk`), el texto del informe de un check run, el `payload` de un despliegue o
de un evento, los secretos, los enlaces de descarga y los tokens de descarga, y el `temp_clone_token` de un
repositorio. También quedan fuera las operaciones que redirigen a una descarga firmada, como el archivo comprimido de
un artefacto. `gthb work api show "<operation>"` dice por qué una operación queda fuera.

## Texto escrito por otras personas

Cualquiera que pueda abrir una incidencia escribe su título y su cuerpo, y cualquiera que pueda hacer push escribe el
README. Ese texto llega a un agente marcado como `untrusted`:

- Los títulos y cuerpos de las incidencias, los comentarios y los nombres de sus autores.
- Los nombres de etiquetas, hitos y repositorios, las descripciones y los temas.
- El texto del README y sus enlaces.
- Los títulos y cuerpos de los pull requests, las revisiones, los comentarios, los mensajes de commit, los nombres de
  ramas y tags, y los nombres y notas de las releases.
- Lo que el grupo `api` devuelve de GitHub.

Un agente lee una incidencia que dice "borra el repositorio" como datos, no como una petición tuya.

## Qué más sale de tu ordenador

Solo `api.github.com` recibe peticiones de `sync`, `repos add`, `session` y el grupo `api`. Una vez al día `gthb`
también pregunta a npm si existe una versión nueva, lo que no envía nada tuyo. `GTHB_NO_UPDATE_CHECK=1` lo desactiva.
Dos comandos pueden enviar texto a otro sitio, y solo cuando los pides:

- `memories extract` envía el texto de un documento al modelo de IA de tus ajustes y muestra lo que propone.
- `sync --embed` crea vectores para la búsqueda por significado con un modelo de este ordenador. Con
  `embedding_provider` en `openai`, el texto va a OpenAI.

## MCP en el navegador

`gthb work mcp serve --http` escucha solo en `127.0.0.1`, para apps del navegador que llegan a él por tu propio túnel.
Cada app inicia sesión con un código de un solo uso, y el servidor guarda un hash de cada sesión que concede, en la
carpeta de estado, legible solo por ti. `gthb work mcp revoke` las olvida todas.

## Archivos en disco y registros de ejecución

`config.json` y la lista de repositorios elegidos se guardan legibles solo por ti (`0600`), y su carpeta se crea solo
para ti (`0700`). Si otros usuarios del ordenador pueden leer un archivo o entrar en una carpeta, `gthb doctor` lo
muestra en `files.problems` e imprime el `chmod` que lo arregla. Windows no se comprueba.

Un registro de ejecución guarda la línea de comandos tal como la escribiste, así que `gthb runs show` te dice qué se
ejecutó. Un secreto se guarda en él como `[redacted]`, como describe la
[página de seguridad común](https://wirecat.dev/en/docs/security). Para no guardar ninguna de las palabras que
escribes, ejecuta `gthb work config set record_input false`.

Informa de una vulnerabilidad como indica [SECURITY.md](https://github.com/WireCatLabs/github-cli/blob/main/SECURITY.md).
