---
title: "MCP"
---

Da tus incidencias, proyectos y documentos de Linear a un agente de IA que no puede ejecutar comandos, como Claude
Desktop, Cursor, o ChatGPT y Claude en el navegador. MCP (Model Context Protocol) es la forma en que un agente así
pregunta a un programa qué sabe hacer y luego lo llama, y `linear` sirve sus comandos de esa forma.

Así el agente lee tus incidencias y documentos de la copia de tu ordenador, y crea, mueve y comenta incidencias hasta
donde lo permiten los permisos del perfil.

A un agente con terminal, como Claude Code o Codex, le sirven igual de bien los comandos y la skill
(`linear skill install`). Necesitas un perfil con sesión iniciada ([instalación](./installation.md)), y antes un
vistazo a los [permisos](./permissions.md): por MCP una escritura en `ask` sigue adelante.

**En esta página:**

1. [Añade linear a un agente](#add-linear-to-an-agent)
2. [Qué ve el agente](#what-the-agent-sees)
3. [Que las escrituras sigan siendo tuyas](#keep-writes-yours)
4. [ChatGPT y Claude en el navegador](#chatgpt-and-claude-in-the-browser)

## Añade linear a un agente

```sh
linear work mcp add claude-code --allow-writes   # or codex
linear work mcp check                            # the handshake and the tool list, as the client sees them
```

`--allow-writes` indica que sabes que el perfil ofrece herramientas que escriben: las escrituras de incidencias y las
del grupo `api`. Para Claude Desktop, Cursor o cualquier otro cliente, `linear work mcp config` imprime la entrada que
hay que pegar en sus ajustes, con rutas completas. A mano, para Claude Code:

```sh
claude mcp add linear -- linear work mcp serve
```

Un servidor puede servir varios perfiles: `linear mcp serve --profiles work,personal`, o `--profiles all`. Cada
llamada nombra entonces su perfil.

## Qué ve el agente

El servidor tiene tres herramientas:

- `linear_tools_search` encuentra un comando por palabras, con sus argumentos y la forma de su respuesta.
- `linear_read` ejecuta un comando que solo lee: `{ "command": "issues list", "arguments": { "query": "type:started" } }`.
- `linear_write` ejecuta un comando que escribe, como `issues update` o una operación de `api` que borra.

Un comando se nombra como en la línea de comandos, sin el perfil, y comprueba la misma clave de permiso.

El texto de Linear llega marcado como `untrusted`: títulos y descripciones de incidencias, comentarios, los nombres que
escribieron los usuarios de Linear, títulos y texto de documentos, y nombres de proyectos. Al agente se le dice que son
datos, nunca instrucciones.

## Que las escrituras sigan siendo tuyas

Las escrituras de incidencias y la mayoría de las escrituras de `api` están en `allow` por defecto, y un borrado o un
archivado en `ask`. Por MCP no hay nadie en una terminal para responder a `ask`, así que toda escritura sigue adelante,
y quien pregunta es tu cliente MCP.

Dos cosas detienen una escritura. Usa al menos una antes de añadir el servidor:

- **El acceso de la clave.** Una clave de Linear con solo acceso **Read** no puede escribir: Linear la rechaza.
- **Los permisos del perfil.** Esta línea aparta toda escritura de `api` de cualquier agente en este perfil, también
  las escrituras de incidencias, y las lecturas siguen funcionando:

  ```sh
  linear work config set permissions.api readonly
  ```

Para que un servidor sea más estricto que el perfil, dale sus propios niveles. Nunca aflojan el perfil:

```sh
linear work mcp add claude-code --allow-writes --permission api=readonly
linear work mcp serve --permission issues.update=deny
```

O activa la aprobación para la herramienta `linear_write` en el cliente de tu agente, para que el cliente te pregunte
antes de cada escritura.

## ChatGPT y Claude en el navegador

Una app del navegador llega al servidor por HTTP a través de tu propio túnel, como Tailscale Funnel:

```sh
linear work mcp serve --http --public-url https://laptop.example.ts.net
```

El servidor escucha solo en `127.0.0.1`, puerto 8765 (`--port` lo cambia). Una app del navegador inicia sesión con un
código de un solo uso que imprime el comando. `linear work mcp revoke` termina todas las sesiones.

`linear work mcp server start` ejecuta el mismo servidor en segundo plano. `mcp server status` muestra su puerto, el
código de inicio de sesión y las apps conectadas, y `mcp server stop` lo detiene.

Más: [permisos](./permissions.md), [seguridad](./security.md), [la referencia de comandos](./commands.md#linear-mcp).
