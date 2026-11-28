---
title: "Úsalo"
---

Mira en qué trabaja tu equipo, encuentra la incidencia detrás de una pregunta y hazla avanzar, desde una terminal o
pidiéndoselo a tu agente con tus propias palabras. El agente ejecuta los mismos comandos, así que cada ejemplo de aquí
también es una petición que puedes hacerle.

Las incidencias salen de una copia de tu espacio de trabajo en tu ordenador, así que las listas y la búsqueda responden
al momento, incluso sin conexión. Un cambio va primero a Linear, hasta donde lo permiten tu clave y los
[permisos](./permissions.md) del perfil. Necesitas un perfil con la sesión iniciada con tu clave de Linear, como
muestra la [instalación](./installation.md).

**En esta página:**

1. [Primero el perfil](#the-profile-comes-first)
2. [Copia tu espacio de trabajo](#copy-your-workspace)
3. [Encuentra incidencias](#find-issues)
4. [Sprints, proyectos y equipos](#sprints-projects-and-teams)
5. [Cambia una incidencia](#change-an-issue)
6. [Tus incidencias como tareas](#your-issues-as-tasks)
7. [Documentos de Linear](#linear-documents)
8. [Salida para scripts](#output-for-scripts)
9. [Agentes](#agents)

## Primero el perfil

Un perfil es un nombre que eliges para una cuenta de Linear, como `work`. Es la primera palabra de cada comando que usa
una cuenta:

```sh
linear work issues list
```

`WCLINEAR_PROFILE=work` hace lo mismo para una sesión de la terminal. Nunca se da un perfil por supuesto, ni siquiera
el único: un comando sin perfil se detiene con el código de salida 2 y muestra los perfiles de este ordenador.

## Copia tu espacio de trabajo

```sh
linear work sync
```

El primer `sync` copia los equipos, usuarios, estados, etiquetas, proyectos, sprints, incidencias y comentarios que tu
clave puede ver. Cada `sync` posterior trae solo lo que cambió. Una vez al día también encuentra lo que se borró en
Linear, y su respuesta dice cuándo volverá a comprobarlo. `sync --rescan` lo copia todo de nuevo.

Un primer `sync` largo se detiene antes de su límite de tiempo y lo dice. Ejecuta `sync` otra vez y sigue desde donde
se detuvo.

## Encuentra incidencias

```sh
linear work issues list type:started                  # in progress
linear work issues list label:Bug assignee:none       # bugs nobody has
linear work issues show ENG-12                        # one issue with its state, assignee and comments
linear work issues search invoice currency            # every word, in any order
linear work issues search "why do refunds round wrong?"
```

`issues search` busca en las incidencias, los proyectos y los comentarios de la copia. Cada palabra debe coincidir, en
cualquier forma, y las palabras entre comillas se mantienen juntas como una frase. Después de `sync --embed` también
encuentra incidencias por significado, con un modelo de embeddings que ya está en tu ordenador.

Las listas muestran primero el cambio más reciente, 50 filas por página. `--limit` y `--page` te llevan más allá.

## Sprints, proyectos y equipos

Linear llama ciclos a sus sprints.

```sh
linear work sprints list                              # each team's sprints: number, start and end
linear work issues list sprint:none                   # issues in no sprint
linear work projects list                             # status, lead, teams and target date
linear work teams list
linear work users list
```

`states list` y `labels list` muestran los nombres que aceptan `issues create` e `issues update`.

## Cambia una incidencia

```sh
linear work issues create --title "Export invoices as CSV" --team ENG --label Bug
linear work issues update ENG-12 --status Done
linear work issues update ENG-12 --assignee anna@example.com --priority high
linear work issues comments create ENG-12 --text "Fixed in the next release"
```

Cada cambio va a Linear, y luego la copia guarda la respuesta de Linear. Lo que no indiques conserva su valor. Un
estado, una etiqueta, un proyecto o un equipo se nombran como los muestra Linear.

Un cambio de incidencia se ejecuta sin preguntar salvo que pongas su permiso en `ask`. `--dry-run` muestra qué
enviaría el cambio y qué permisos comprueba, y no envía nada. Asignar una incidencia a alguien que no seas tú se
rechaza hasta que permitas `issues.assign-others`, como muestran los [permisos](./permissions.md).

## Tus incidencias como tareas

Las incidencias abiertas asignadas a ti se convierten en tus tareas de WireCat en cada `sync`. Una tarea se cierra
cuando su incidencia está hecha, cancelada, es un duplicado, se borra o pasa a otra persona.

Para seguir una incidencia que no es tuya, conviértela en tu tarea a mano:

```sh
linear work issues assign ENG-15 --due 2026-12-01
```

Esto no cambia nada en Linear. Cada `sync` mantiene al día la clave y el título de la tarea.

## Documentos de Linear

`sync` copia documentos de Linear solo de los proyectos que elijas:

```sh
linear work folders add linear:all                    # the documents of every project
linear work folders add linear:elsewhere              # documents outside any project
linear work sync
linear work documents list
linear work search "release checklist"
linear work changes --since 7d                        # documents added, changed or removed
```

`folders add` también acepta el id de un proyecto, y `folders remove` deja de copiar un proyecto. `search` encuentra
documentos por sus palabras, y por significado una vez indexados. `documents show` imprime un documento, y
`documents export --output release.md` lo escribe en un archivo Markdown.

## Salida para scripts

Todos los comandos, salvo `mcp serve` sobre stdin y stdout, aceptan `--json` e imprimen un solo valor JSON en stdout.
Los errores salen en JSON por stderr, con un código para decidir qué hacer. La
[referencia de comandos](./commands.md#exit-codes) enumera los códigos.

## Agentes

`linear skill install` pone la skill de la herramienta donde la buscan Claude Code, Codex, Gemini CLI y OpenClaw. Un
agente con terminal ejecuta entonces `linear` por sí mismo. `linear skill install --for hermes` además añade esa
carpeta a los ajustes de Hermes Agent, así que un simple `skill install` deja fuera a Hermes.

Una app sin terminal, como Claude Desktop o Cursor, se conecta por MCP. `mcp config` imprime la entrada que hay que
pegar en sus ajustes, y `mcp add` configura Claude Code o Codex de la misma manera:

```sh
linear work mcp config                                # the entry for Claude Desktop, Cursor and others
linear work mcp add claude-code --allow-writes        # or codex
```

Por MCP no hay nadie en una terminal para responder, así que una escritura en `ask` se ejecuta. Lee [MCP](./mcp.md) y
los [permisos](./permissions.md) antes de conectar una app.
