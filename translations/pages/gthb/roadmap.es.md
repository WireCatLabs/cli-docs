---
title: "Hoja de ruta"
---

Con `gthb` tu agente ya lee sin conexión tus incidencias y README de GitHub, y el resto de GitHub en directo. Aquí
ves lo que funciona hoy y lo que todavía falta, antes de montar un apaño. No hay fechas. Para pedir algo, abre
una [incidencia en GitHub](https://github.com/WireCatLabs/github-cli/issues).

## Lo que funciona hoy

`gthb` inicia sesión con un token fine-grained que solo puede leer, y copia las incidencias de los repositorios que
eliges, con sus comentarios, etiquetas, hitos y responsables, y el README de cada repositorio, en el almacén local de
tu ordenador. Tú y tu agente listáis incidencias por repositorio, estado, etiqueta o responsable, abrís una con sus
comentarios más recientes y encontráis incidencias por sus palabras, o por su significado después de `sync --embed`,
sin red. Las incidencias abiertas asignadas a ti se convierten en tus tareas. La misma sincronización guarda los pull
requests, los commits y las releases sin su código, y cada operación de lectura de la API REST de GitHub que no
devuelve código es un comando del grupo `api`, por la línea de comandos o por MCP. Nunca se escribe nada en GitHub.
Consulta [empieza aquí](./index.md).

## Lo que todavía no hay

- Comandos que lean desde el almacén local los pull requests, los commits y las releases. Hoy tu agente los lee en directo con
  el grupo `api`.
- Los tableros de GitHub Projects.
- El inicio de sesión desde el navegador. Hoy inicias sesión con un token fine-grained.
- Un sitio en WireCat Desktop. Hoy `gthb` se instala desde npm.

Lo que cambió en cada versión publicada está en el [historial de cambios](./changelog.md).
