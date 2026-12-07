---
title: "Úsalo"
---

Encuentra la incidencia detrás de una pregunta, mira qué sigue abierto en un repositorio y lee un README, desde una
terminal o pidiéndoselo a tu agente con tus propias palabras. El agente ejecuta los mismos comandos, así que cada
ejemplo de aquí también es una petición que puedes hacerle.

Las incidencias, los comentarios, los README, los pull requests, los commits y las releases salen de una copia en tu
ordenador, así que las listas y la búsqueda responden al momento, incluso sin conexión. El resto de GitHub se lee
cuando lo pides. Necesitas un perfil con la sesión iniciada, como muestra la [instalación](./installation.md).

**En esta página:**

1. [Primero el perfil](#the-profile-comes-first)
2. [Elige repositorios y cópialos](#choose-repositories-and-copy-them)
3. [Encuentra incidencias](#find-issues)
4. [Lee una incidencia](#read-one-issue)
5. [README](#readmes)
6. [Pull requests, commits y releases](#pull-requests-commits-and-releases)
7. [Salida para scripts](#output-for-scripts)
8. [Agentes](#agents)

## Primero el perfil

Un perfil es un nombre que eliges para un propietario de GitHub, como `work`. Es la primera palabra de cada comando que
usa una cuenta:

```sh
gthb work issues list
```

`GTHB_PROFILE=work` hace lo mismo para una sesión de la terminal. Nunca se da un perfil por supuesto, ni siquiera el
único. Un comando sin perfil se detiene con el código de salida 2 y muestra los perfiles de este ordenador.

Un perfil lee un solo propietario, un usuario o una organización: aquel en el que está instalada WireCat App, o aquel
para el que se creó un token fine-grained. Para tus repositorios personales y los de tu empresa, inicia sesión en dos
perfiles, con `session start --owner <name>` cuando la app está instalada en los dos.

## Elige repositorios y cópialos

`gthb` copia solo los repositorios que eliges:

```sh
gthb work repos add octo-org/app
gthb work repos add octo-org/docs
gthb work repos list
gthb work sync
```

`repos add` comprueba con GitHub que el perfil puede leer el repositorio antes de guardarlo. `repos remove` deja de
copiar uno: sus incidencias salen de las listas y de la búsqueda, y vuelven cuando lo añades otra vez.

`sync` copia las incidencias con sus comentarios, etiquetas, hitos y responsables, y el README de cada repositorio.
Después copia los pull requests con sus revisiones y comentarios, los commits, las ramas, los tags y las releases. Los
pull requests se leen completos en la primera sincronización. Los commits empiezan por los últimos 30 días, y cada
sincronización posterior llega 30 días más atrás, hasta 90. Cada `sync` posterior trae solo lo que cambió, y un README
sin cambios no gasta nada de tu límite de peticiones.

`gthb` envía como mucho 60 peticiones por minuto, así que tu propio `gh` y otras herramientas conservan una parte del
límite de GitHub. Para cambiarlo, pon `requests_per_minute` en el perfil
(`gthb work config set requests_per_minute 120`) o `GTHB_REQUESTS_PER_MINUTE` para una ejecución. Con `0` envía sin
ritmo.

Un primer sync grande se detiene antes de su límite de tiempo y lo dice con `complete: false`. Ejecuta `sync` otra
vez y sigue desde donde se detuvo. Un repositorio que GitHub rechaza aparece en `gaps`, y los demás se sincronizan.

`gthb work status` muestra la última sincronización y lo que está pendiente.

## Encuentra incidencias

```sh
gthb work issues search login token                    # every word, in any order
gthb work issues search "why does the session expire?"
gthb work issues list is:open                          # open issues
gthb work issues list is:closed label:bug 'closed>=7d'  # bugs closed in the last 7 days
gthb work issues list assignee:none 'repo:"octo-org/app"'  # nobody assigned, one repository
```

`issues search` busca en las incidencias y los comentarios de la copia. Todas las palabras deben coincidir, en
cualquier forma, y las palabras entre comillas van juntas como una frase. Una vez que `sync` se ha ejecutado, también
encuentra incidencias por significado, con un modelo de embeddings que ya está en tu ordenador.

`issues list` filtra por campos, con las palabras de GitHub. También funcionan `team:` y `sprint:`, los de los demás
gestores de incidencias de WireCat:

| Campo | En GitHub | Ejemplo |
| --- | --- | --- |
| `repo:` | el repositorio, entre comillas dobles dentro de comillas simples | `'repo:"octo-org/app"'` |
| `milestone:` | el nombre o el número del hito | `milestone:v2.4` |
| `is:` | abierta o cerrada | `is:open` o `is:closed` |
| `type:` | cómo se cerró | `type:completed`, `type:canceled` (cerrada como no planificada) o `type:duplicate` |
| `created:`, `updated:`, `closed:` | un día, un intervalo o los últimos días. Pon entre comillas un `>=` o un intervalo | `'updated>=7d'` |
| `label:` | una etiqueta | `label:bug` |
| `assignee:` | el login del primer responsable | `assignee:octocat` o `assignee:none` |

Las listas muestran primero el cambio más reciente, 50 filas por página. `--limit` y `--page` te llevan más allá.
`labels list`, `milestones list` y `users list` muestran los nombres que aceptan los campos. `states list` muestra los
cuatro estados que tiene cada repositorio, y `projects list` está vacío para GitHub.

Las incidencias abiertas asignadas a ti se convierten en tus tareas de WireCat en cada `sync`, y se cierran cuando la
incidencia se cierra o pasa a otra persona. `issues assign octo-org/app#15` convierte cualquier incidencia en tu tarea.
Esto no cambia nada en GitHub.

## Lee una incidencia

```sh
gthb work issues show octo-org/app#12
gthb work issues context octo-org/app#12
```

Una incidencia también se encuentra por su número (`12` o `'#12'`), como `app#12` o por su dirección web. Un número
que comparten dos repositorios de la copia se rechaza con el nombre completo de cada incidencia.

`issues show` es la incidencia con su estado, su responsable y sus comentarios. `issues context` es lo que necesita un
agente para responder sobre ella: la incidencia, sus comentarios más recientes, su hito y sus etiquetas, y una lista
`missing` de lo que la copia no guarda, como los pull requests que cierran la incidencia y su historial.

## README

```sh
gthb work repos show octo-org/app                      # description, topics, default branch and README
gthb work documents list
gthb work search "release checklist"                   # the READMEs, by words
```

El README de cada repositorio elegido es un documento de la copia, con el id que muestra `documents list`, como
`readme-101`. `documents show readme-101` lo imprime, y `documents export readme-101 --output app-readme.md` lo escribe
en un archivo Markdown. Puedes etiquetar un README, escribir notas sobre él y guardar lo que aprendiste de él, como
`gthb commands` muestra en `tags`, `notes` y `memories`.

## Pull requests, commits y releases

`sync` guarda los pull requests, las revisiones, los commits y las releases en el almacén de WireCat de tu ordenador.
`pulls search` encuentra ahí pull requests, sus revisiones y comentarios, y releases por sus palabras, sin ninguna
petición a GitHub, y `pulls show` abre un resultado con sus revisiones y comentarios (sin diff):

```sh
gthb work pulls search cache limit
gthb work pulls show octo-org/app#431                  # or the ref a search hit printed
```

`pulls list`, `commits list` y `releases list` muestran la copia empezando por lo más reciente, filtrada con términos
`field:value`, también sin ninguna petición a GitHub:

```sh
gthb work pulls list state:open author:octocat         # repo:, state:, author:, created:, updated:, merged:
gthb work pulls list 'merged>=7d'
gthb work commits list repo:app 'date>=2026-11-01'       # repo:, author:, date:, path:
gthb work releases list 'repo:"octo-org/app"'          # repo:, date:
```

El `owner/name` de un repositorio y una ruta van entre comillas, y su nombre solo no. Todo lo demás pasa por el grupo
`api`: pregunta a GitHub en directo, con un comando por cada operación de lectura de GitHub, y necesita la red.

```sh
gthb work api list                                     # every operation, without calling GitHub
gthb skill show api                                    # the operations by group, with their commands
gthb work api pulls list --owner octo-org --repo app --state open
gthb work api repos list-releases --owner octo-org --repo app
```

`gthb work api list` y `gthb skill show api` nombran el comando para pull requests, revisiones, commits y releases, y
`--help` después de un comando muestra sus opciones, como `--owner octo-org` y `--repo app`. El grupo `api` solo lee,
y deja fuera todo lo que devuelve código o un secreto, como recoge la página de
[seguridad](./security.md#what-the-api-group-leaves-out).

## Salida para scripts

Todos los comandos salvo `mcp serve` en stdin y stdout aceptan `--json` e imprimen un único valor JSON en stdout. Los
errores salen en JSON por stderr, con un código para decidir qué hacer. La
[referencia de comandos](./commands.md#exit-codes) recoge los códigos.

## Agentes

`gthb skill install` deja la skill de la herramienta donde la buscan Claude Code, Codex, Gemini CLI y OpenClaw. Un
agente con terminal ejecuta entonces `gthb` por sí mismo. `gthb skill install --for hermes` además añade esa carpeta a
los ajustes de Hermes Agent, así que un `skill install` sin más deja fuera a Hermes.

Una aplicación sin terminal, como Claude Desktop o Cursor, se conecta por MCP. `mcp config` imprime la entrada que
pegas en sus ajustes, y `mcp add` configura Claude Code o Codex de la misma forma:

```sh
gthb work mcp config                                   # the entry for Claude Desktop, Cursor and others
gthb work mcp add claude-code --allow-writes           # or codex
gthb work mcp check                                    # the tools the agent gets
```

De entrada `gthb` solo lee GitHub, así que un agente por MCP no puede cambiar nada allí. Aun así puede escribir en la
copia de tu ordenador, como notas y etiquetas, y por eso `mcp add` pide `--allow-writes`. Una escritura en GitHub que
activas ([ajustes](./configuration.md)) en `ask` se ejecuta por MCP sin pregunta. Deja en `deny` lo que un agente no
debe hacer. Para mantener a un agente lejos de la API
en directo, deniega el grupo: `gthb work config set permissions.api deny`.

Para ChatGPT y Claude en el navegador, necesitas tu propio túnel a este ordenador, como Tailscale Funnel, y su
dirección pública. `gthb work mcp server start --public-url` con esa dirección sirve el perfil en `127.0.0.1` detrás
del túnel. Una app del navegador inicia sesión con un código de un solo uso que imprime el comando.
`mcp server status` muestra la dirección, el código de acceso y las apps conectadas, `mcp server stop` detiene el
servidor y `gthb work mcp revoke` termina todas las sesiones.
