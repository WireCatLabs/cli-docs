---
title: "Ajustes"
---

Fija un límite, cambia lo que puede hacer un agente o elige qué ejecuciones se guardan, para un perfil o para todos.
Cada cambio es un comando, y `config show` te dice de dónde viene cada valor.

Los ajustes están en un archivo, `config.json`, en la carpeta que muestra `gthb doctor`. Cada perfil tiene su parte,
y `defaults` se aplica a todos los perfiles.

```sh
gthb personal config show
gthb personal config set limit 50
gthb personal config unset limit
```

`config show` muestra cada ajuste y de dónde viene: el archivo, una variable o el valor predeterminado.

## Permisos

`permissions` decide qué puede hacer un comando en este perfil: `allow`, `ask`, `readonly` o `deny`, por clave de
permiso. Por MCP no hay nadie a quien preguntar, así que con `ask` el comando se ejecuta. `GTHB_READ_ONLY=1` rechaza
toda escritura, digan lo que digan los permisos.

## Registros de ejecución

Un comando que falla se guarda como ejecución, para `gthb runs list` y `runs show`. Un comando que añades tú y que
trabaja en `context.run` se guarda también cuando sale bien, salvo que `record` sea `false` (entonces solo los fallos)
o se ejecutara con `--no-record`. `sync`, `repos add` y `session status --check` trabajan en una ejecución, así que
`--record` los guarda. `record_input` decide si una ejecución guarda las palabras que escribiste. Es `true` salvo que
lo pongas en `false`. Los secretos se ocultan en cualquier caso, consulta [Seguridad](./security.md).
