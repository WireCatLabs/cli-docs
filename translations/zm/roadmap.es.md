---
title: "Planes"
---

Consulta qué flujos de reuniones puedes usar hoy y cuáles necesitan más desarrollo.

<a id="what-works-today" />

## Qué funciona hoy

La herramienta obtiene las reuniones, participantes, transcripciones y resúmenes de Zoom AI que tu cuenta
ha alojado, importa transcripciones que hayas descargado, copia grabaciones en la nube con sumas de
comprobación y busca reuniones guardadas por palabras o significado, con una referencia a cada pasaje.
`meetings prepare` reúne contexto citado para una próxima serie elegida. `stats meetings` muestra quién
habló y cuánto. Un agente puede usar todo esto mediante la skill o MCP, junto con los proyectos y
personas de `wcat` y las notas de `files`.

Todos los comandos aparecen en [la referencia de comandos](./commands.md). Empieza con
[preparación de reuniones](./usage.md#prepare-for-an-upcoming-meeting) o [búsqueda y fuentes](./search.md).

`wcat` puede preparar decisiones, afirmaciones y tareas de proyecto citadas de una reunión guardada para
que el dueño las revise; consulta [revisar resultados de una reunión](https://wirecat.dev/en/docs/wcat/memories#meeting-findings).
La preparación de reuniones lee contexto guardado; no acepta estos resultados ni genera un resumen.

Para usar tu cuenta de Zoom, primero conectas tu propia app de Zoom;
[la guía de la app](./zoom-app.md) explica cómo.

<a id="also-available" />

## También disponible

- `review` prepara un resumen de reuniones recientes y `mentions list` encuentra enlaces compartidos en el chat.
- Las búsquedas guardadas se pueden ejecutar de nuevo por nombre; los campos de consulta de reuniones incluyen
  fecha, proyecto, etiqueta y tema.
- `doctor` comprueba si este equipo puede guardar el acceso a Zoom.
- MCP mantiene los comandos compatibles visibles; los permisos del perfil deciden qué lecturas y escrituras
  se pueden ejecutar.

<a id="later" />

<a id="planned-work" />
<a id="later" />

## Más adelante

- Llamadas a las que solo asistes: grabar audio en este equipo, sin un bot, y transcribirlo localmente.
- Notas por reunión: decisiones, preguntas pendientes y acciones que citen líneas de transcripción.
- Nombres de hablantes en transcripciones hechas en este equipo.
- Reuniones alojadas por otra persona, sin pedirle al anfitrión un archivo.
- Un informe de preparación revisado que combine próximas series, sugerencias de proyectos y contexto guardado,
  con sus fuentes y lagunas.
- Copias diarias de grabaciones en macOS y Windows.
- Microsoft Teams, como herramienta separada que usa el mismo almacén de reuniones. Las llamadas de Google Meet
  ya llegan a través de [la herramienta de Google Calendar](https://wirecat.dev/en/docs/google-meet).
