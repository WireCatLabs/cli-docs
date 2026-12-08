---
title: "Ajustes"
---

Tu agente llega solo a lo que permites a través de `gthb`, las listas muestran tantas filas como quieras y las
ejecuciones guardan solo lo que quieres guardar. Cada ajuste es un comando, y `config show` te dice de dónde viene cada
valor: el archivo, una variable o el valor predeterminado.

Los ajustes están en un archivo, `config.json`, en la carpeta que muestra `gthb doctor`. Cada perfil tiene su parte,
y `defaults` se aplica a todos los perfiles.

**En esta página:**

1. [Permisos](#permissions)
2. [Variables](#variables)
3. [Registros de ejecución](#run-records)
4. [Búsqueda por significado](#search-by-meaning)

```sh
gthb work config show
gthb work config set limit 50
gthb work config unset limit
gthb work config set limit 20 --defaults               # for every profile
```

## Permisos

`permissions` decide qué puede hacer un comando en este perfil: `allow`, `ask`, `readonly` o `deny`, por clave de
permiso. Una clave es el nombre de un comando, como `issues.list`, o un grupo, como `api`:

```sh
gthb work config set permissions.api deny               # no live GitHub API for this profile
gthb work config set permissions.memories deny          # no memories on the READMEs
```

Los permisos deciden qué lecturas puede hacer un agente, qué puede escribir en la copia de tu ordenador, como notas y
etiquetas, y qué escrituras en GitHub se ejecutan. Cada escritura en GitHub está en `deny` hasta que pones su propia
clave: `issues.create`, `issues.update`, `issues.comments.create`, e `issues.assign-others` para asignar a alguien que
no seas tú. Una clave más amplia, como `issues: allow`, no levanta ese `deny`. Por MCP no hay nadie a quien preguntar,
así que con `ask` el comando se ejecuta. `GTHB_READ_ONLY=1` rechaza toda escritura en la copia y en GitHub, digan lo
que digan los permisos.
Con `mcp serve --permission
api.list=deny`, una clave es más estricta solo para ese servidor.

## Variables

| Variable | Qué hace |
| --- | --- |
| `GTHB_PROFILE` | el perfil, para toda una sesión de la terminal |
| `GTHB_TOKEN`, `GTHB_TOKEN_OWNER` | un token fine-grained y su propietario para un script o un trabajo de CI, en lugar de `session start` |
| `GTHB_GITHUB_CLIENT_ID` | el client ID de tu propia GitHub App para `session start`, en lugar del de WireCat App |
| `GTHB_READ_ONLY` | `1` rechaza toda escritura |
| `GTHB_NO_UPDATE_CHECK` | `1` desactiva la comprobación diaria de una versión nueva |

## Registros de ejecución

Cada comando se guarda como ejecución, para `gthb runs list` y `runs show`. Con `record` en `false` solo se guardan
las ejecuciones que fallan, y `--no-record` no guarda nada de un comando. `record_input` decide si una ejecución guarda
las palabras que escribiste: `true`, `false`, o `failed` solo para las ejecuciones que fallan. `keep_runs_for_days` y
`keep_successful_runs_for_days` deciden cuánto tiempo se quedan las ejecuciones. Los secretos se ocultan en cualquier
caso, como dice la página de [seguridad](./security.md#files-on-disk-and-run-records).

## Búsqueda por significado

Cada `sync` crea vectores para la búsqueda por significado de lo que guardó. `embedding_provider` es `local` por
defecto, un modelo de este ordenador. Ponlo en `openai` solo si aceptas que el texto de tus incidencias y tus README vaya a OpenAI.
