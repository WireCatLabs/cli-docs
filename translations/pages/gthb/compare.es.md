---
title: "Comparado con otras herramientas"
---

Elige la herramienta de GitHub que encaja con lo que debe hacer tu agente: leer tus incidencias sin conexión y sin
forma de cambiar GitHub, o también abrir incidencias y revisar pull requests. La tabla muestra, para `gthb` y otras
tres herramientas, qué encuentra cada una, qué puede cambiar y cómo protege tu token y tu código.

Las marcas de `gthb` salen de sus comandos, su código y su
documentación, comprobados con gthb 0.1.0 el 5 de diciembre de 2026, no con una cuenta
real. Se comprueban de nuevo en cada versión. Las marcas de las demás herramientas salen de su propia documentación y
su código, enlazados en la tabla, comprobados el 3 de diciembre de 2026. No se inició sesión ni se probó nada en
directo, y una herramienta puede hacer más de lo que dicen sus páginas.

Las herramientas:

- **gthb**: esta herramienta. Guarda los repositorios que eliges en el almacén local de tu ordenador, llega a las operaciones
  de lectura de la API REST de GitHub y nunca escribe en GitHub. Inicia sesión con un token fine-grained.
- **[GitHub MCP Server](https://github.com/github/github-mcp-server)**: el servidor MCP oficial de GitHub (34 926
  estrellas, cambiado el 2 de diciembre de 2026). GitHub lo ejecuta en `api.githubcopilot.com`, o lo ejecutas tú con
  Docker o como programa. Lee y cambia repositorios, incidencias, pull requests y mucho más.
- **[GitHub CLI](https://github.com/cli/cli)**: la línea de comandos oficial de GitHub, `gh` (47 442 estrellas,
  cambiada el 2 de diciembre de 2026). Funciona junto a git: incidencias, pull requests, releases y cualquier llamada
  a la API desde la terminal.
- **[github-to-sqlite](https://github.com/dogsheep/github-to-sqlite)**: una herramienta de código abierto que copia
  incidencias, pull requests, commits y releases en un archivo SQLite que consultas tú mismo (477 estrellas, cambiada
  el 11 de septiembre de 2026).

GitHub deja entrar a un programa con un
[personal access token](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens),
o con un inicio de sesión de OAuth o de una GitHub App en el navegador. Un token fine-grained se puede limitar a un
propietario, a algunos repositorios y a permisos de solo lectura. Un token clásico que lee repositorios privados
también puede escribir en ellos. Copilot y los demás productos de IA de GitHub no están en la tabla, porque no son
herramientas que conectas a tu propio agente.

✅ sí · 🟡 en parte · ❌ no · ➖ no está en su documentación · n/a no aplica

## Funciones

| Tarea | gthb | [GitHub MCP Server](https://github.com/github/github-mcp-server) | [GitHub CLI](https://github.com/cli/cli) | [github-to-sqlite](https://github.com/dogsheep/github-to-sqlite) |
|---|:-:|:-:|:-:|:-:|
| **Encontrar y leer** | | | | |
| Leer incidencias sin conexión | ✅ | [❌](https://github.com/github/github-mcp-server/blob/9b7b2007fe2062f6ecc4e39b25404eac60f5f5da/README.md?plain=1#L3-L5) | [❌](https://cli.github.com/manual/gh_issue_list) | [✅](https://github.com/dogsheep/github-to-sqlite/blob/39b22de7a966da9cff5f90e0982fff34948ac412/README.md?plain=1#L53-L57) |
| Encontrar una incidencia por sus palabras | ✅ | [✅](https://github.com/github/github-mcp-server/blob/9b7b2007fe2062f6ecc4e39b25404eac60f5f5da/README.md?plain=1#L1129-L1138) | [✅](https://cli.github.com/manual/gh_search_issues) | [🟡](https://github.com/dogsheep/github-to-sqlite/blob/39b22de7a966da9cff5f90e0982fff34948ac412/github_to_sqlite/utils.py#L8-L20) |
| Listar incidencias por estado, etiqueta o responsable | ✅ | [✅](https://github.com/github/github-mcp-server/blob/9b7b2007fe2062f6ecc4e39b25404eac60f5f5da/README.md?plain=1#L1115-L1127) | [✅](https://cli.github.com/manual/gh_issue_list) | [🟡](https://github.com/dogsheep/github-to-sqlite/blob/39b22de7a966da9cff5f90e0982fff34948ac412/README.md?plain=1#L53-L69) |
| Leer pull requests, commits y releases | 🟡 | [✅](https://github.com/github/github-mcp-server/blob/9b7b2007fe2062f6ecc4e39b25404eac60f5f5da/README.md?plain=1#L1532-L1548) | [✅](https://cli.github.com/manual/gh_pr_list) | [✅](https://github.com/dogsheep/github-to-sqlite/blob/39b22de7a966da9cff5f90e0982fff34948ac412/README.md?plain=1#L71-L130) |
| Convertir una incidencia en tu tarea | ✅ | [🟡](https://github.com/github/github-mcp-server/blob/9b7b2007fe2062f6ecc4e39b25404eac60f5f5da/README.md?plain=1#L1080-L1083) | [🟡](https://cli.github.com/manual/gh_issue_edit) | ➖ |
| **Cambiar** | | | | |
| Crear y actualizar incidencias y pull requests | ❌ | [✅](https://github.com/github/github-mcp-server/blob/9b7b2007fe2062f6ecc4e39b25404eac60f5f5da/README.md?plain=1#L1080) | [✅](https://cli.github.com/manual/gh_issue_create) | [❌](https://github.com/dogsheep/github-to-sqlite/blob/39b22de7a966da9cff5f90e0982fff34948ac412/README.md?plain=1#L10-L31) |
| **Agentes y seguridad** | | | | |
| Solo lee, permita lo que permita el token | ✅ | [🟡](https://github.com/github/github-mcp-server/blob/9b7b2007fe2062f6ecc4e39b25404eac60f5f5da/README.md?plain=1#L1758-L1764) | [❌](https://cli.github.com/manual/gh_issue_create) | [✅](https://github.com/dogsheep/github-to-sqlite/blob/39b22de7a966da9cff5f90e0982fff34948ac412/README.md?plain=1#L242-L246) |
| Mantiene el código lejos del agente | ✅ | [❌](https://github.com/github/github-mcp-server/blob/9b7b2007fe2062f6ecc4e39b25404eac60f5f5da/README.md?plain=1#L1499) | [❌](https://cli.github.com/manual/gh_api) | ➖ |
| El token se guarda en el llavero del sistema | ✅ | [❌](https://github.com/github/github-mcp-server/blob/9b7b2007fe2062f6ecc4e39b25404eac60f5f5da/README.md?plain=1#L197-L199) | [✅](https://github.com/cli/cli/blob/88e8d7abc3e5b1429f05d6902e7da61b91f23f1b/pkg/cmd/auth/login/login.go#L81-L84) | [❌](https://github.com/dogsheep/github-to-sqlite/blob/39b22de7a966da9cff5f90e0982fff34948ac412/README.md?plain=1#L41-L51) |
| Un agente en la terminal trabaja con comandos, sin MCP | ✅ | n/a | [✅](https://github.com/cli/cli/blob/88e8d7abc3e5b1429f05d6902e7da61b91f23f1b/README.md?plain=1#L16-L26) | [🟡](https://github.com/dogsheep/github-to-sqlite/blob/39b22de7a966da9cff5f90e0982fff34948ac412/README.md?plain=1#L10-L31) |
| **Preparación** | | | | |
| Un servidor MCP | ✅ | [✅](https://github.com/github/github-mcp-server/blob/9b7b2007fe2062f6ecc4e39b25404eac60f5f5da/README.md?plain=1#L3-L5) | ➖ | ➖ |
| Funciona desde ChatGPT o Claude en el navegador | 🟡 | [✅](https://github.com/github/github-mcp-server/blob/9b7b2007fe2062f6ecc4e39b25404eac60f5f5da/README.md?plain=1#L31-L35) | n/a | n/a |
| Varias cuentas, cada una nombrada en el comando | ✅ | ➖ | [🟡](https://cli.github.com/manual/gh_auth_switch) | [🟡](https://github.com/dogsheep/github-to-sqlite/blob/39b22de7a966da9cff5f90e0982fff34948ac412/README.md?plain=1#L61-L63) |

| | gthb | GitHub MCP Server | GitHub CLI | github-to-sqlite |
|---|---|---|---|---|
| Instalar | npm, Node 22.16+ o 24+ | nada para el servidor de GitHub, añades su dirección a tu app de IA. O Docker, o un programa que compilas | Homebrew, paquetes o un binario | pip |
| Inicio de sesión | token fine-grained de solo lectura, un propietario | OAuth en el navegador o un personal access token | OAuth en el navegador o un token | personal access token en un archivo o una variable de entorno |
| Licencia | Apache-2.0 | MIT | MIT | Apache-2.0 |
| Precio | gratis | no se indica en su página | gratis | gratis |

Notas sobre la columna de `gthb`:

- **Inicio de sesión.** `session start --owner octo-org` acepta un token fine-grained por stdin o una pregunta oculta,
  nunca como argumento, y lo comprueba con GitHub antes de guardarlo. Rechaza un token clásico o de OAuth, que podría
  escribir. El token se guarda en el llavero del sistema, o en un archivo privado en un ordenador sin llavero.
  Consulta [empieza aquí](./index.md#crea-un-token-de-solo-lectura).
- **Sin conexión.** `sync` copia las incidencias de los repositorios elegidos, con sus comentarios, etiquetas, hitos y
  responsables, y cada README, en el almacén local de WireCat. Después de la primera vez lee solo lo que cambió, y una
  vez al día detecta lo que GitHub borró. `issues list`, `issues show`, `issues context` e `issues search` leen el
  almacén local.
- **Pull requests, commits y releases.** `sync` también los guarda, sin código ni diffs, pero `gthb` todavía no tiene
  comandos propios para leerlos. Un agente los lee en directo con el grupo `api`, así que esta fila es en parte.
- **Tu tarea.** Después de cada `sync`, cada incidencia abierta asignada a ti es una tarea de WireCat, y se cierra
  cuando la incidencia se cierra, se borra o pasa a otra persona. `issues assign octo-org/app#12` convierte cualquier
  otra incidencia en tu tarea. Ninguna de las dos cosas cambia nada en GitHub.
- **Solo lectura.** Ningún comando escribe en GitHub. El grupo `api` tiene solo las operaciones de lectura de GitHub.
- **Sin código.** El grupo `api` deja fuera las operaciones que devuelven contenido de archivos, archivos comprimidos,
  gists, registros o búsqueda de código, y quita de cada respuesta los diffs, el texto del informe de un check run y
  los secretos. El único archivo cuyo texto guarda `sync` es el README de cada repositorio.
- **El grupo api.** `gthb <profile> api` tiene un comando por cada operación de lectura que conserva, cada uno con sus
  opciones y su ayuda. `gthb skill show api` los muestra por grupo.
- **ChatGPT o Claude en el navegador.** `mcp serve --http` sirve la herramienta detrás de un túnel que configuras y
  mantienes en marcha tú, así que esta fila es en parte.
- **Varias cuentas.** Cada comando empieza por un perfil, un nombre que eliges para una cuenta y un propietario. Nunca
  se da un perfil por supuesto, ni siquiera el único. Consulta [úsalo](./usage.md).

Notas sobre las demás columnas:

- **github-to-sqlite en la terminal.** Un agente puede ejecutar sus comandos, pero responde consultando él mismo el
  archivo SQLite, sin comandos propios de búsqueda ni de listas, así que esta fila es en parte. Por lo mismo su
  búsqueda y sus listas de incidencias son en parte: crea una tabla de incidencias con un índice de texto completo que
  consultas con SQL o Datasette.
- **GitHub CLI, GitHub MCP Server y tu tarea.** Los dos pueden asignarte una incidencia en el propio GitHub, con
  `gh issue edit --add-assignee @me` o con `issue_write` del servidor. Eso cambia la incidencia para todos los que la
  ven, y no aparece ninguna tarea junto al resto de tu trabajo, así que esta fila es en parte.
- **GitHub CLI y la solo lectura.** `gh` no tiene modo de solo lectura y escribe hasta donde lo permite su token. Solo
  un token con permisos de solo lectura lo deja en lectura.
- **GitHub MCP Server y el llavero.** Su servidor local guarda el inicio de sesión de OAuth solo en memoria, y un
  personal access token va en una variable de entorno de los ajustes de tu cliente MCP.

## Cuándo encaja mejor otra herramienta

- **GitHub MCP Server**: tu agente también debe cambiar GitHub, como abrir incidencias, revisar pull requests o lanzar
  workflows, o quieres ChatGPT o Claude en el navegador sin ejecutar nada en tu ordenador.
- **GitHub CLI**: trabajas junto a git y quieres pasar a un pull request, crear una release o llamar a cualquier parte
  de la API, con escrituras, desde la terminal.
- **github-to-sqlite**: quieres el historial de muchos repositorios en un archivo SQLite, para consultarlo con SQL o
  verlo en Datasette, sin conectar ningún agente.

Si `gthb` encaja, empieza por [instalar](./installation.md). Para usarlo con un agente, consulta [úsalo](./usage.md).
