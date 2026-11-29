---
title: "Hoja de ruta"
---

Antes de buscar una solución alternativa, comprueba si lo que te falta ya está previsto. Aquí puedes ver qué
hace wcat hoy, qué viene a continuación y qué llegará más adelante. El orden es aproximado y puede cambiar. Puedes proponer ideas en [las incidencias de GitHub](https://github.com/WireCatLabs/wirecat/issues).

## Qué funciona hoy

wcat lee carpetas de notas y sus documentos, busca en el correo que sincroniza la CLI `mail` y lee los
mensajes que tg, max y wa guardan en el almacén local. Puedes buscar en todas esas fuentes, consultar lo que
sabes de una persona o proyecto, etiquetar contenido, mantener tareas y recordatorios locales y dejar que
un agente registre recuerdos, hechos y propuestas para que los revises, desde el terminal o mediante MCP.
MCP ofrece comandos, incluidas escrituras, limitados por permisos guardados, y abre las fuentes completas.
Los clientes locales usan stdio. Las apps del navegador y del teléfono pueden conectarse por HTTP autenticado
a través de tu túnel HTTPS ([conexión remota](./remote.md)). Descarga el modelo de búsqueda con
`models download`. Todos los comandos y opciones están en [la referencia de comandos](./commands.md). Las guías
empiezan en [la introducción](./index.md).

## A continuación

Los primeros elementos llegarán antes que los demás.

- **Fuentes de un proyecto: próximos pasos.** Antes de recopilar, indicar qué fuentes están lo bastante
  actualizadas para buscar; leer el hilo completo alrededor de una coincidencia; añadir búsqueda por significado si se desea.
- **Reuniones en el contexto de una persona.** `search all` lee todas las cuentas de reuniones. `wcat context` todavía no.
- **Búsqueda más rápida.** Una búsqueda en un almacén pequeño no debería tardar varios segundos.

## Más adelante

- Exportación y restauración completas de un proyecto, más allá de los alias, hechos y enlaces que wcat ya traslada.
- Análisis opcional con IA de las fuentes de un proyecto, indicando qué ha cambiado desde la ejecución anterior.
- Fusión de etiquetas duplicadas. Hoy wcat muestra qué afectaría una fusión sin cambiar nada.
- Recordatorios de las propias tareas de un proyecto.
- Compatibilidad con macOS y Windows. Hoy wcat solo está probado en Linux.
- Búsqueda de imágenes por la conversación que las rodea y por los datos de la foto.

Los cambios de cada versión están en el [historial de cambios](./changelog.md).
