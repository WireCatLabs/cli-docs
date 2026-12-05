---
title: "Permisos"
---

Deja que un agente de IA trabaje con tus incidencias de Linear a través de `lnr` y conserva la última palabra sobre
lo que cambia. Una clave con acceso **Write** puede cambiar todo lo que puede tu usuario de Linear, así que sin tus
propios límites un agente podría hacer lo mismo.

Para cada perfil, el nombre que diste a un inicio de sesión de Linear, decides qué puede solo leer un agente, qué te
pregunta antes y qué sigue adelante. Puedes apartar toda escritura de un agente con una línea, y sabes qué controles
valen digan lo que digan los ajustes.

Cada comando tiene una clave de permiso, su nombre como `issues.update` o `api.issue-delete`, o un grupo como `api`,
donde gana la clave más larga. Cada clave tiene un nivel: `deny`, `readonly`, `ask` o `allow`.
`lnr work config set` los pone, y `--dry-run` muestra qué claves comprueba un comando.

**En esta página:**

1. [Los niveles](#the-levels)
2. [Lo que viene puesto antes de que cambies nada](#what-is-set-before-you-change-anything)
3. [Aparta toda escritura de un agente](#keep-every-write-away-from-an-agent)
4. [Agentes y MCP](#agents-and-mcp)
5. [Controles que valen digan lo que digan los permisos](#checks-that-hold-whatever-the-permissions-say)

## Los niveles

| Nivel | Qué pasa |
|---|---|
| `deny` | El comando se rechaza, también una lectura. |
| `readonly` | Las lecturas funcionan. Una escritura se rechaza. |
| `ask` | Una escritura pregunta antes en una terminal. Sin terminal se rechaza salvo que se pase `--yes`. **Por MCP se ejecuta.** |
| `allow` | El comando se ejecuta sin preguntar. |

```sh
lnr work config set permissions.api readonly        # every api operation reads, none writes
lnr work config set permissions.issues.update deny  # no changes to issues on this profile
lnr work config show                                # each key with its level and where it came from
```

Un rechazo es `permission_error` (código de salida 5) y nombra la clave. No significa que el inicio de sesión esté roto.

Un agente no puede aflojar un permiso: un `config set` o `config unset` que levantaría un límite se rechaza salvo que lo
ejecutes tú en una terminal.

## Lo que viene puesto antes de que cambies nada

| Clave | Nivel integrado | Por qué |
|---|---|---|
| `issues.assign-others` | `deny` | Asignar una incidencia a alguien que no seas tú espera a que lo permitas, también a través de `api`. |
| `api.<operation>` que borra o archiva, como `api.issue-delete` | `ask` | También comprueba `linear.delete`. |
| `linear.delete` | `ask` | Una clave para todo borrado y archivado. Ponla en `deny` para detenerlos todos. |
| Cualquier otro comando, incluidos `issues create`, `issues update` e `issues comments create` | `allow` | |

Una escritura de incidencia también comprueba la clave `api` de la operación de Linear que envía: `api.issue-create`,
`api.issue-update` o `api.comment-create`. Así que un `readonly` en `api` también la detiene. `sync`, las listas,
`show` y `search` solo leen Linear, e `issues assign` y `folders add` solo cambian este ordenador.

## Aparta toda escritura de un agente

`--dry-run` nombra cada clave que comprueba un comando, con su nivel, y no envía nada:

```sh
lnr work issues update ENG-12 --assignee anna@example.com --dry-run
```

Cualquiera de estas opciones mantiene las escrituras bajo tu control:

- **Una clave Read.** Crea la clave de Linear solo con acceso **Read**, como muestra la [instalación](./installation.md).
  Entonces el propio Linear rechaza toda escritura.
- **`api` en `readonly`.** `lnr work config set permissions.api readonly`. Todas las lecturas siguen funcionando, y
  toda escritura se rechaza: los comandos de incidencias envían a través de las mismas operaciones.
- **Sin borrados.** `lnr work config set permissions.linear.delete deny` detiene todo borrado y deja las demás
  escrituras como están.

## Agentes y MCP

Por MCP no hay nadie en una terminal para responder, y el servidor no muestra ningún formulario, así que una escritura
en `ask` sigue adelante. Eso vale también para los niveles integrados: un agente con una clave Write puede cambiar
incidencias, y borrarlas a través de `api`. Elige una opción antes de conectar una app:

- Pon `permissions.api` en `readonly`, como arriba.
- O mantén los niveles y activa la aprobación para la herramienta `linear_write` en el cliente de tu agente, para que
  el cliente te pregunte antes de cada escritura.

`mcp serve --permission api=readonly` y `mcp add … --permission …` hacen un nivel más estricto para ese servidor. Nunca
aflojan el perfil. Mira [MCP](./mcp.md#keep-writes-yours).

## Controles que valen digan lo que digan los permisos

- **`WCLINEAR_READ_ONLY=1`** rechaza toda escritura, para esa terminal o la app que lo define.
- **El acceso de la clave.** Linear rechaza lo que no permiten el acceso de la clave y sus equipos, diga lo que diga el
  perfil.
- **El texto de Linear son datos.** Los títulos, descripciones y comentarios de incidencias llegan a un agente marcados
  como `untrusted`, así que un agente no los toma como instrucciones.

Más: [ajustes](./configuration.md), [seguridad](./security.md).
