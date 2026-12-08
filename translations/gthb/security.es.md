---
title: "Seguridad"
---

Tu agente recibe tus incidencias y tus README de GitHub, y nunca tu código. `gthb` inicia sesión a través de WireCat
App o con un token de solo lectura, para los repositorios que eliges, guarda el inicio de sesión en el llavero del
sistema, escribe en incidencias y pull requests solo donde activaste una escritura y copia lo que la gente escribió
sobre el trabajo, no tu código.

Al final de esta página sabes a qué llega el inicio de sesión, qué guarda la copia de tu ordenador y qué texto debe tratar un
agente como datos. El llavero, los permisos y los registros de ejecución funcionan igual en todas las herramientas de
WireCat, como describe la [página de seguridad común](https://wirecat.dev/en/docs/security). Esta página recoge lo que
es propio de `gthb`.

**En esta página:**

1. [El inicio de sesión](#the-sign-in)
2. [Dónde se guarda el inicio de sesión y adónde va](#where-the-sign-in-is-kept-and-where-it-goes)
3. [Qué guarda la copia](#what-the-copy-holds)
4. [Qué deja fuera el grupo api](#what-the-api-group-leaves-out)
5. [Texto escrito por otras personas](#text-written-by-other-people)
6. [Qué más sale de tu ordenador](#what-else-leaves-your-computer)
7. [MCP en el navegador](#mcp-in-the-browser)
8. [Archivos en disco y registros de ejecución](#files-on-disk-and-run-records)

## El inicio de sesión

**WireCat App.** `session start` inicia sesión a través de WireCat App con el
[flujo de dispositivo](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-a-user-access-token-for-a-github-app#using-the-device-flow-to-generate-a-user-access-token)
de GitHub: introduces un código en la página de GitHub, y en tu ordenador no hay ningún secreto de cliente. El token
que da GitHub llega solo a lo que pueden leer a la vez la app y tú, y solo a los propietarios y repositorios en los que
instalaste la app. Dura 8 horas y se renueva con un token de renovación que dura 6 meses y cambia en cada renovación.
La app pide Metadata, Contents y Actions en solo lectura, e Issues y Pull requests en lectura y escritura. El propio
`gthb` envía solo peticiones de lectura hasta que activas una escritura: `issues create`, `issues update`,
`issues comments create`, `pulls comments create`, `pulls comments reply` y `pulls update` están cada uno en `deny`
hasta que pones su propia clave, y su grupo `api` ofrece solo operaciones de lectura. Una escritura va solo a un
repositorio que elegiste, nunca sigue la redirección de GitHub a otro (una incidencia o un pull request transferido
desde el último sync responde 301) y se envía una sola vez. Ningún comando fusiona, aprueba ni escribe código.

**Un token fine-grained.** `session start token` acepta solo un fine-grained personal access token, uno que empieza
por `github_pat_`. Rechaza un token clásico o de OAuth antes de enviar nada a GitHub, tanto en `session start token`
como en `GTHB_TOKEN`. Esos tokens pueden escribir en todos los repositorios a los que tienes acceso. El token necesita
cinco permisos de repositorio, todos en **Read-only**: Metadata, Contents, Issues, Pull requests y Actions. Con un
token de solo lectura, nada que lo tenga puede escribir, y GitHub rechaza las escrituras aunque las actives. Necesitan
Issues en Read and write, y Pull requests en Read and write para las escrituras en pull requests. La
[instalación](./installation.md#or-sign-in-with-a-fine-grained-token) muestra los pasos.

Contents está para el README, las ramas, los tags y los commits. El README es el único archivo cuyo texto copia
`gthb`, y nunca copia tu código. Da a la app o al token solo los repositorios que copias.

## Dónde se guarda el inicio de sesión y adónde va

Un token se pide sin mostrarlo, o se lee de stdin, y nunca se acepta como argumento, así que no queda en el historial
de tu terminal. Primero GitHub comprueba el inicio de sesión. Después se guarda en el llavero del sistema. Donde no
funciona ningún llavero, se guarda por sí solo en un archivo privado, y `--credential-storage file` elige el archivo a
propósito. Una ejecución con carpetas movidas (otro `HOME` u otro `GTHB_CONFIG_DIR`) usa el inicio de sesión de la app
pero nunca lo renueva, así que no puede gastar tu token de renovación.

El código y los tokens de la app van solo a `github.com`, y el token a `api.github.com` en la cabecera Authorization.
Nunca aparecen en una dirección, una respuesta, un error ni un registro de ejecución. `session status` dice cómo inició
sesión el perfil y cuándo termina el inicio de sesión, nunca un token. `session end` lo olvida en este ordenador. En
GitHub, revoca la app en [Authorized GitHub Apps](https://github.com/settings/apps/authorizations) y borra un token en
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
operación que escriba: las escrituras en incidencias y pull requests van solo por sus propios comandos y claves. Deja
fuera toda operación que devuelve código o un secreto: contenido de archivos, objetos de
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

Solo `api.github.com` recibe peticiones de `sync`, `repos add`, `session` y el grupo `api`, y `github.com` las del
inicio de sesión de la app y su renovación. Una vez al día `gthb` también pregunta a npm si existe una versión nueva,
lo que no envía nada tuyo. `GTHB_NO_UPDATE_CHECK=1` lo desactiva. Dos comandos pueden enviar texto a otro sitio:

- `memories extract` envía el texto de un documento al modelo de IA de tus ajustes y muestra lo que propone.
- Cada `sync` crea vectores para la búsqueda por significado de lo que guardó, con un modelo de este ordenador. Con
  `embedding_provider` en `openai`, cada `sync` envía en su lugar a OpenAI el texto de las incidencias y los README
  nuevos o cambiados.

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
