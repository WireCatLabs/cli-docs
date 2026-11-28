---
title: "Permisos"
---

Deja que un agente de IA trabaje con tus llamadas y conserva la última palabra sobre lo que puede hacer. `pbx` nunca
cambia la centralita, pero un agente aún podría enviar grabaciones a un servicio de voz en la nube o cambiar las
etiquetas de tus llamadas.

Para cada perfil, el nombre que diste a una centralita, decides qué puede ejecutar un agente, qué te pregunta antes y
qué no puede tocar. Puedes mantener todas las grabaciones en tu ordenador pida lo que pida el agente, o dejar que solo
lea llamadas.

Cada comando tiene una clave de permiso, su ruta como `meetings.transcribe`, o un grupo como `tags`, donde gana la
clave más larga. Cada clave tiene un nivel: `deny`, `readonly`, `ask` o `allow`. `pbx office config set` los pone, y
`--dry-run` muestra qué claves comprueba un comando.

**En esta página:**

1. [Los niveles](#the-levels)
2. [Lo que viene puesto antes de que cambies nada](#what-is-set-before-you-change-anything)
3. [Agentes y MCP](#agents-and-mcp)
4. [Controles que valen digan lo que digan los permisos](#checks-that-hold-whatever-the-permissions-say)

## Los niveles

| Nivel | Qué pasa |
|---|---|
| `deny` | El comando se rechaza, también una lectura. |
| `readonly` | Las lecturas funcionan. Un comando que cambia algo se rechaza. |
| `ask` | El comando pregunta antes en una terminal. Sin terminal se rechaza salvo que se pase `--yes`. **Por MCP se ejecuta.** |
| `allow` | El comando se ejecuta sin preguntar. |

```sh
pbx office config set permissions.meetings.transcribe deny   # no recording is transcribed through this profile
pbx office config set permissions.tags readonly              # marks can be read, never added or removed
pbx office config show                                       # each setting with where it came from
```

Un rechazo es `permission_error` (código de salida 5) y nombra la clave. No significa que la conexión con la centralita
esté rota.

## Lo que viene puesto antes de que cambies nada

| Clave | Nivel integrado | Por qué |
|---|---|---|
| `models.download`, `models.add` | `ask` | Un modelo es una descarga grande desde internet. |
| `doctor.reports.create` | `ask` | Un informe de problema es un archivo que puedes enviar a alguien. |
| `mcp.authority` | `deny` | Un agente que cambia ajustes podría levantar sus propios límites. |
| Cualquier otro comando | `allow` | `pbx` solo lee la centralita. |

## Agentes y MCP

Por MCP no hay nadie en una terminal para responder a `ask`, así que un comando en `ask` sigue adelante. Antes de
conectar el agente, pon `readonly` o `deny` en cada comando que no debe ejecutar, como muestra
[MCP](./mcp.md#keep-the-agent-to-what-you-want).

Los comandos que cambian lo que podrá hacer una ejecución posterior, como `config set`, `config unset` y
`skill install`, no se ofrecen por MCP mientras `mcp.authority` esté en `deny`. Así un agente no puede cambiar un
permiso ni un ajuste por ti.

## Controles que valen digan lo que digan los permisos

- **La centralita solo se lee.** Master.csv y las grabaciones se abren para lectura, y una sesión de base de datos se
  abre en solo lectura y solo envía un `SELECT`. Mira [seguridad](./security.md).
- **La transcripción en la nube se elige para un perfil.** `transcribe_engine` se lee solo de los ajustes propios del
  perfil, así que un valor en `defaults` no envía fuera las grabaciones de ningún perfil.
- **`PBX_READ_ONLY=1`** rechaza cada comando que cambia tu inicio de sesión o tus ajustes.
- **Ninguna contraseña llega al agente.** `session start` y `session end` nunca se ofrecen por MCP.
