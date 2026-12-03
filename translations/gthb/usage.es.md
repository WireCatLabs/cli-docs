---
title: "Úsalo"
---

Ejecuta tu primer comando, lee la respuesta desde un script y dale a tu agente los mismos comandos. Cada comando nombra
la cuenta con la que trabaja, y tu agente solo puede hacer lo que permiten los permisos del perfil.

## Primero el perfil

Un perfil es un nombre que eliges para una cuenta. Es la primera palabra de cada comando que usa una cuenta:

```sh
gthb personal config show
```

`GTHB_PROFILE=personal` hace lo mismo para una sesión de la terminal. Nunca se da un perfil por supuesto, ni siquiera
el único. Un comando sin perfil se detiene con el código de salida 2 y muestra los perfiles de este ordenador.

## Salida para scripts

Todos los comandos salvo `mcp serve` en stdin y stdout aceptan `--json` e imprimen un único valor JSON en stdout. Los
errores salen en JSON por stderr, con un código para decidir qué hacer. La
[referencia de comandos](./commands.md) recoge los códigos.

## Agentes

`gthb skill install` deja la skill de la herramienta donde la buscan Claude Code, Codex, Gemini CLI y OpenClaw.
`gthb skill install --for hermes` además añade esa carpeta a los ajustes de Hermes Agent, así que un `skill install`
sin más deja fuera a Hermes. `gthb personal mcp serve` sirve los comandos del perfil por MCP, en stdin y stdout:

```sh
claude mcp add gthb -- gthb personal mcp serve
```

El servidor ofrece todos los comandos, también los que escriben. Los permisos del perfil deciden cuáles se ejecutan,
como explican los [ajustes](./configuration.md#permissions).

Para ChatGPT y Claude en el navegador,
`gthb personal mcp serve --http --public-url https://laptop.example.ts.net` escucha en `127.0.0.1` (puerto 8765, o
`--port`) detrás de tu propio túnel. Una app del navegador inicia sesión con un código de un solo uso que imprime el
comando. `gthb personal mcp revoke` termina todas las sesiones. `gthb personal mcp server start` ejecuta el mismo
servidor en segundo plano, `mcp server status` muestra su puerto, el código de acceso y las apps conectadas, y
`mcp server stop` lo detiene.
