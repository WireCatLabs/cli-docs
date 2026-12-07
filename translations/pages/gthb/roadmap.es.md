---
title: "Hoja de ruta"
---

Con `gthb` tu agente ya lee sin conexión tus incidencias, pull requests, commits y README de GitHub, y el resto de
GitHub en directo. Aquí ves lo que funciona hoy y lo que todavía falta, antes de montar un apaño. No hay fechas. Para
pedir algo, abre una [incidencia en GitHub](https://github.com/WireCatLabs/github-cli/issues).

## Lo que funciona hoy

`gthb` inicia sesión con un código en la página de GitHub a través de WireCat App, o con un token fine-grained de solo
lectura, desde la línea de comandos o desde WireCat Desktop. Copia las incidencias de los repositorios que eliges, con
sus comentarios, etiquetas, hitos y responsables, y el README de cada repositorio, en el almacén local de tu
ordenador. Tú y tu agente listáis incidencias por repositorio, estado, etiqueta o responsable, abrís una con sus
comentarios más recientes y encontráis incidencias por sus palabras, o por su significado después de `sync --embed`,
sin red. Las incidencias abiertas asignadas a ti se convierten en tus tareas. La misma sincronización guarda los pull
requests con sus revisiones, los commits y las releases sin su código. `pulls`, `commits` y `releases` los listan sin
conexión, y `pulls search` encuentra pull requests y releases por sus palabras. Cada otra operación de lectura de la
API REST de GitHub que no devuelve código es un comando del grupo `api`, por la línea de comandos o por MCP. Los
comentarios, las etiquetas y el cierre de incidencias y pull requests llegan a GitHub solo después de que actives cada
escritura. Consulta [empieza aquí](./index.md).

## Lo que todavía no hay

- Los tableros de GitHub Projects.
- Fusionar o aprobar un pull request. Ningún comando lo hace, a propósito.

Lo que cambió en cada versión publicada está en el [historial de cambios](./changelog.md).
