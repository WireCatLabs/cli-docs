---
title: "Úsalo"
---

Ejecuta tu primer comando, lee la respuesta desde un script y da a tu agente los mismos comandos. Cada comando nombra
la cuenta con la que trabaja, y tu agente solo puede hacer lo que permiten los permisos del perfil.

## Primero el perfil

Un perfil es un nombre que eliges para una cuenta. Es la primera palabra de cada comando que usa una cuenta:

```sh
lnkd personal config show
```

`LNKD_PROFILE=personal` hace lo mismo para una sesión de la terminal. Nunca se da un perfil por supuesto, ni siquiera
el único. Un comando sin perfil se detiene con el código de salida 2 y muestra los perfiles de este ordenador.

## Salida para scripts

Todos los comandos salvo `mcp serve` en stdin y stdout aceptan `--json` e imprimen un único valor JSON en stdout. Los
errores salen en JSON por stderr, con un código para decidir qué hacer. La [referencia de comandos](./commands.md)
recoge los códigos.

## Agentes

`lnkd skill install` deja la skill de la herramienta donde la buscan Claude Code, Codex, Gemini CLI y OpenClaw.
`lnkd skill install --for hermes` además añade esa carpeta a los ajustes de Hermes Agent, así que un `skill install`
sin más deja fuera a Hermes. `lnkd personal mcp serve` sirve los comandos del perfil por MCP, en stdin y stdout, y
`mcp add` lo registra en un agente:

```sh
lnkd personal mcp add claude-code --allow-writes   # or: codex
lnkd personal mcp config                           # the entry for any other MCP client
```

`mcp add` pide `--allow-writes` porque dos herramientas escriben, `store recover run` y `store migrate`. Las dos
reparan o migran el almacén de este ordenador, y ninguna escribe en LinkedIn.

El servidor ofrece todos los comandos, también los que escriben, salvo `posts create` y `posts delete`. Solo una
persona en una terminal publica o borra una publicación de LinkedIn. Los permisos del perfil deciden qué se ejecuta,
como explican los [ajustes](./configuration.md#permissions).

Para ChatGPT y Claude en el navegador,
`lnkd personal mcp serve --http --public-url https://laptop.example.ts.net` sirve en `127.0.0.1` (puerto 8765, o
`--port`) detrás de tu propio túnel. Una app del navegador inicia sesión con un código de un solo uso que imprime el
comando, y `lnkd personal mcp revoke` termina todas las sesiones. `lnkd personal mcp server start` ejecuta el mismo
servidor en segundo plano, `mcp server status` muestra su puerto, el código de acceso y las apps conectadas, y
`mcp server stop` lo detiene.
