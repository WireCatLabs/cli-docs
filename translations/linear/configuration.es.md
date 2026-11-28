---
title: "Ajustes"
---

Decide una vez qué puede cambiar tu agente en Linear, cuánto muestra un comando y qué guarda una ejecución. Cada ajuste
es una línea, y `config show` te dice de dónde vino cada valor: el archivo, una variable o el valor predeterminado.

Los ajustes están en un archivo, `config.json`, en la carpeta que muestra `linear doctor`. Cada perfil tiene su parte,
y `defaults` se aplica a todos los perfiles.

```sh
linear work config show
linear work config set limit 50
linear work config unset limit
linear work config set limit 20 --defaults           # for every profile
```

## Permisos

`permissions` decide qué puede hacer un comando para este perfil: `allow`, `ask`, `readonly` o `deny`, por clave de
permiso. Una clave es el nombre de un comando, como `issues.update`, o un grupo, como `api`:

```sh
linear work config set permissions.api readonly              # the Linear API reads, never writes
linear work config set permissions.issues.assign-others allow   # let issues go to colleagues
```

Por MCP no hay nadie a quien preguntar, así que `ask` deja que el comando se ejecute. `WCLINEAR_READ_ONLY=1` rechaza
cualquier escritura, digan lo que digan los permisos. Los niveles integrados y todas las claves están en
[permisos](./permissions.md).

## Registros de ejecución

Cada comando se guarda como ejecución, para `linear runs list` y `runs show`. Con `record` en `false` solo se guardan
los fallos, y `--no-record` no guarda nada. `session status --check` trabaja dentro de una ejecución, así que
`--record` lo guarda. `record_input` decide si una ejecución guarda las palabras que escribiste. Es `true` mientras no
lo pongas en `false`. Los secretos se ocultan en cualquier caso. Mira [Seguridad](./security.md).
