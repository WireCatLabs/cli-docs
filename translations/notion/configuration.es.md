---
title: "Ajustes"
---

Decide una vez qué puede cambiar tu agente en Notion y cuánto muestra un comando. Los ajustes están en un archivo,
`config.json`, en la carpeta que muestra `notion doctor`. Cada perfil tiene su parte, y `defaults` se aplica a todos
los perfiles.

```sh
notion personal config show
notion personal config set limit 50
notion personal config unset limit
```

`config show` lista cada ajuste y de dónde viene: el archivo, una variable o el valor por defecto.

## Permisos

`permissions` decide qué puede hacer un comando en este perfil: `allow`, `ask`, `readonly` o `deny`, por clave de
permiso. Por MCP no hay nadie a quien preguntar, así que `ask` deja que el comando se ejecute. `WCNOTION_READ_ONLY=1`
rechaza cualquier escritura, digan lo que digan los permisos.

Crear, cambiar y restaurar una página es `allow` por defecto. `documents.delete` es `ask`, y una actualización con
`--allow-deleting-content` pregunta con la misma clave, ya que borra páginas hijas. Para que un agente no borre
páginas por MCP, pon `documents.delete` en `deny`. Eso vale también para los comandos `api`: una operación que borra,
como `delete-a-block`, y una llamada cuyo cuerpo manda a la papelera, borra, archiva o quita contenido también
comprueban `documents.delete`. Cada escritura de una página comprueba además la clave de la operación de la API que
envía, como `api.patch-page` para `documents delete`, así que denegar esa operación detiene ambas cosas.

## Registros de ejecución

Cada comando que falla se guarda como ejecución, así que `notion runs list` y `runs show` te dicen qué pasó.
`documents`, `databases`, `comments` y `session status --check` se guardan también cuando salen bien. Pon `record` en
`false` para guardar solo los fallos. Añade `--no-record` para no guardar nada de un comando, o `--record` para guardar
un éxito que no se guardaría. Una ejecución guarda la línea de comandos tal como la escribiste. Con `record_input` en
`false`, oculta cada valor que puede ser tu texto. Los secretos se ocultan siempre. Consulta
[Seguridad](./security.md).
