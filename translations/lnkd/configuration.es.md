---
title: "Ajustes"
---

Pon un límite, cambia lo que puede hacer un agente o elige qué ejecuciones se guardan, para un perfil o para todos.
Cada cambio es un comando, y `config show` te dice de dónde viene cada valor.

Los ajustes están en un archivo, `config.json`, en la carpeta que muestra `lnkd doctor`. Cada perfil tiene su parte,
y `defaults` se aplica a todos los perfiles.

```sh
lnkd personal config show
lnkd personal config set limit 50
lnkd personal config unset limit
```

`config show` muestra cada ajuste y de dónde viene: el archivo, una variable o el valor predeterminado.

## Permisos

`permissions` decide qué puede hacer un comando en este perfil: `allow`, `ask`, `readonly` o `deny`, por clave de
permiso. Por MCP no hay nadie a quien preguntar, así que con `ask` el comando se ejecuta. `LNKD_READ_ONLY=1` rechaza
toda escritura, digan lo que digan los permisos.

## Registros de ejecución

Un comando que falla se guarda como ejecución, para `lnkd runs list` y `runs show`. `sync`, los comandos de `api` y
`session status --check` se guardan también cuando funcionan, salvo que `record` sea `false` (entonces solo los
fallos) o que el comando se ejecutara con `--no-record`. `--record` también los guarda. `record_input` decide si una
ejecución guarda las palabras que escribiste, y es `true` salvo que lo pongas en `false`. Los secretos se ocultan en
cualquier caso, como dice la página de [seguridad](./security.md).
