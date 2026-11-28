---
title: "MCP"
---

Da las llamadas de tu centralita a un agente de IA que no puede ejecutar comandos, como Claude Desktop, Cursor, o
ChatGPT y Claude en el navegador. MCP (Model Context Protocol) es la forma en que un agente así pregunta a un programa
qué sabe hacer y luego lo llama, y `pbx` sirve sus comandos de esa forma.

Así el agente encuentra llamadas, lee sus transcripciones y hace el recuento de la semana por empleado, citando la
llamada en la que se basa cada respuesta. También puede importar llamadas nuevas, transcribirlas y etiquetarlas, hasta
donde lo permiten los permisos del perfil.

`pbx office mcp add` añade el servidor a Claude Code o Codex, y `pbx office mcp config` imprime la entrada para
cualquier otro cliente. A un agente con terminal, como Claude Code o Codex, le van mejor los comandos y la skill
(`pbx skill install`). Necesitas un [perfil conectado](./installation.md), y antes un vistazo a los
[permisos](./permissions.md): por MCP un comando en `ask` sigue adelante.

**En esta página:**

1. [Añade pbx a un agente](#add-pbx-to-an-agent)
2. [Qué ve el agente](#what-the-agent-sees)
3. [Que el agente haga solo lo que quieres](#keep-the-agent-to-what-you-want)
4. [ChatGPT y Claude en el navegador](#chatgpt-and-claude-in-the-browser)

## Añade pbx a un agente

```sh
pbx office mcp add claude-code --allow-writes   # or codex
pbx office mcp check                            # the handshake and the tool list, as the client sees them
```

`--allow-writes` indica que sabes que el perfil ofrece comandos que cambian algo, como `tags add`. Para Claude Desktop,
Cursor y otros clientes, `pbx office mcp config` imprime la entrada `mcpServers` que hay que pegar en sus ajustes, con
rutas completas, y no escribe nada. A mano, para Claude Code:

```sh
claude mcp add pbx -- pbx office mcp serve
```

Un servidor puede servir varias centralitas: `pbx mcp serve --profiles office,warehouse`, o `--profiles all`. Cada
llamada nombra entonces su perfil.

## Qué ve el agente

El servidor tiene tres herramientas:

- `pbx_tools_search` encuentra un comando por palabras, con sus argumentos y si este perfil le deja ejecutarse.
- `pbx_read` ejecuta un comando que solo lee: `{ "command": "meetings list", "arguments": { "query": "title:*79161234567*" } }`.
- `pbx_write` ejecuta un comando que cambia algo en este ordenador, como `tags add`.

Un comando se nombra como en la línea de comandos, sin el perfil, y comprueba la misma clave de permiso.
`session start` y `session end` nunca se ofrecen: el agente te pide que los ejecutes en una terminal. Los comandos que
cambian lo que podrá hacer una ejecución posterior, como `config set` y `skill install`, se rechazan salvo que
`permissions.mcp.authority` esté en `ask` o `allow`. Está en `deny` hasta que lo cambies.

El texto de una llamada llega al agente marcado como datos no fiables: una transcripción, el nombre de quien llama, un
número. Las palabras dichas en una llamada no pueden dar instrucciones al agente.

## Que el agente haga solo lo que quieres

`pbx` nunca cambia la centralita, así que un agente solo puede cambiar cosas en tu ordenador. Dos de ellas importan:

- `meetings transcribe` envía la voz de cada grabación a OpenAI cuando el perfil tiene `transcribe_engine openai`.
- `tags add` y `tags remove` cambian las etiquetas que ven Memo y las demás herramientas de WireCat.

Por MCP no hay nadie en una terminal para responder a `ask`, así que pon `readonly` o `deny` en cada comando que el
agente no debe ejecutar:

```sh
pbx office config set permissions.meetings.transcribe deny
```

Para que un servidor sea más estricto que el perfil, dale sus propios niveles. Nunca aflojan el perfil:

```sh
pbx office mcp add claude-code --allow-writes --permission tags=readonly
pbx office mcp serve --permission meetings.transcribe=deny
```

## ChatGPT y Claude en el navegador

Una app del navegador llega al servidor por HTTP a través de tu propio túnel, como Tailscale Funnel:

```sh
pbx office mcp serve --http --public-url https://laptop.example.ts.net
```

El servidor escucha solo en `127.0.0.1`, puerto 8765 (`--port` lo cambia). WireCat Desktop lo ejecuta en el puerto
8763. Una app del navegador inicia sesión con un código de un solo uso que imprime el comando.
`pbx office mcp revoke` termina todas las sesiones.

`pbx office mcp server start` ejecuta el mismo servidor en segundo plano. `mcp server status` muestra su puerto, el
código de inicio de sesión y las apps conectadas, y `mcp server stop` lo detiene.

Más: [permisos](./permissions.md), [seguridad](./security.md#the-mcp-server), [la referencia de comandos](./commands.md#pbx-mcp).
