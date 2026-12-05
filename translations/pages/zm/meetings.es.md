---
title: "Reuniones"
description: "Encuentra lo hablado, relaciónalo con tus proyectos y prepara la próxima llamada."
---

Cuando necesitas recuperar una decisión o preparar una llamada, combina las transcripciones
con mensajes, archivos y notas relacionados. Tu agente puede preparar un resumen con referencias
que indiquen qué se dijo, cuándo y en qué reunión.

Una transcripción es el texto de la conversación; una grabación contiene el audio o vídeo. Los datos
de una reunión también incluyen fecha, título y participantes registrados. [Zoom](./index.md)
obtiene estas fuentes mediante su API o archivos que importas. Participas en las llamadas desde
Zoom; la herramienta de línea de comandos da al agente acceso a la información guardada. Las reuniones
de Yandex Telemost llegan de las notas que envía por correo tras una llamada: ver [Yandex Telemost](../telemost.mdx). Las llamadas de Google Meet llegan con la herramienta
de Google Calendar, `gcal`: ver [Google Meet](../google-meet.mdx).

## Encontrar una discusión o decisión

Pide al agente que identifique la reunión antes de resumirla:

```text prompt
Busca reuniones sobre Research Example del último mes. Muestra fechas y pasajes sobre la decisión de lanzamiento con referencias. Distingue asistentes registrados de personas solo mencionadas. Indica las transcripciones ausentes.
```

El agente comprueba los datos, busca en las transcripciones disponibles y abre los pasajes relevantes.
Una respuesta útil identifica la reunión, fecha, cita o paráfrasis fiel y referencia. Una transcripción
ausente o una búsqueda vacía no demuestra que la discusión no ocurriera.
[Buscar con fuentes](./search.md) explica palabras, referencias y cobertura del índice;
[buscar por significado](./topic-search.md) necesita un componente de búsqueda configurado.

## Relacionar reuniones con otras fuentes

Usa un proyecto para el mismo trabajo en reuniones, mensajes y documentos. Conserva su clave corta
y sus nombres alternativos explícitos, en lugar de crear un proyecto por cada escritura. Las etiquetas
ayudan a encontrar material relacionado; las notas guardan tu contexto. Un vínculo de persona
conecta al participante observado con la persona elegida; un nombre coincidente no prueba identidad.

```text prompt
Reúne las reuniones de Research Example usando sus alias existentes. Comprueba el proyecto canónico y etiquetas actuales antes de proponer otras. Muestra posibles sinónimos para revisión. Combina pasajes con personas vinculadas, mis notas, mensajes y documentos Google Drive importados. Cita cada conclusión y propone vínculos inciertos antes de guardar.
```

El agente elige el proyecto principal y busca su nombre, clave y alias explícitos guardados para
encontrar pasajes con fuentes, incluso en reuniones aún sin vincular. También lee pertenencias
confirmadas y etiquetas junto con otras fuentes. Revisa los pasajes antes de aceptar una asociación.
La búsqueda de alias lee el índice existente. `meetings sync` y `meetings import` indexan las
transcripciones nuevas antes de terminar; si una búsqueda marca una reunión con `indexing: "pending"`, ejecuta primero
`zm personal store migrate`. Revisas los vínculos dudosos y las nuevas etiquetas.
Si partes de una reunión y no conoces su proyecto, [sugiere proyectos existentes](./search.md#suggest-projects-for-one-meeting)
a partir del título y pasajes citados. Usa `meeting` del resultado como referencia principal;
la `ref` de transcripción señala un pasaje. Las sugerencias siguen sin confirmar hasta revisarlas.

Usa [wcat](../wcat/index.md) para notas, etiquetas, hechos y proyectos, [organizar fuentes](../organize.md)
para el enfoque común y [Google Drive](../drive/index.md) para importar los documentos elegidos.
Puedes vincular un evento de calendario existente; una próxima reunión de Zoom no implica
sincronización con un calendario de Google u Outlook.

## Preparar la próxima reunión

```text prompt
Busca mi próxima reunión Zoom con Alice Example. Prepara un informe con reuniones anteriores de la serie, fuentes del proyecto y contexto de participantes. Lista decisiones confirmadas, preguntas abiertas y posibles seguimientos con evidencia. Si proyecto o persona es incierto, muestra candidatos y motivos. No cambies reunión ni vínculos guardados.
```

El agente primero [descubre una página acotada de posibles series](./usage.md#find-a-scheduled-meeting-series)
en Zoom, verifica la serie elegida y busca contexto guardado. Fechas antiguas o ausentes son pistas,
no pruebas de una llamada futura. La lista no incluye todas las invitaciones del calendario. Comprueba que el resumen se refiere
a la reunión correcta y separa decisiones confirmadas de sugerencias. Pide que indique períodos,
transcripciones o documentos ausentes. [Gestionar reuniones de Zoom](./meeting-management.md) describe
las invitaciones y los cambios; el agente prepara el resumen con las fuentes que eliges.
En una serie recurrente, confirma la siguiente ocurrencia concreta: la fecha inicial de la serie
no verifica la próxima llamada. Si faltan permisos para comprobarla, marca la fecha como no verificada.

Para una serie elegida, [reúne contexto con fuentes](./usage.md#prepare-for-an-upcoming-meeting)
con `zm personal meetings prepare <series-id> --json`. Lee la próxima fecha en Zoom y une historial guardado
acotado, participantes observados, proyectos confirmados, hechos aceptados y tareas con fuentes
directas. Incluye también llamadas guardadas relacionadas mediante vínculos existentes a personas
o proyectos confirmados, dentro de la cuenta y el periodo elegidos. Usa el ID numérico de la serie
del proveedor, no el ID interno de la reunión guardada. `knowledge.items` añade hechos aceptados sobre
esas personas vinculadas y proyectos confirmados, incluidas decisiones registradas fuera de las
reuniones. Conserva las referencias `fact:` para que el agente pueda recuperar y comprobar la evidencia.
`notes.items` añade por separado notas y anotaciones del dueño sobre las llamadas anteriores incluidas
y esas personas/proyectos vinculados, con referencias `note:`, asociaciones a reuniones, revisiones
y cobertura. Una nota cuyo sujeto principal es una reunión debe enlazar una llamada incluida de
esta cuenta; compartir proyecto no basta para incluir notas de otra reunión. Distingue esos comentarios de los hechos aceptados y
comprueba `notes.coverage` para ver notas omitidas y fuentes que no se han vuelto a comprobar.

Para un proyecto existente que elijas, añade `--project RES` con su nombre, clave o alias guardado.
`project_evidence.pages` añade coincidencias citadas de palabras de esta cuenta y periodo, incluidas
reuniones sin vínculo, separadas de la pertenencia confirmada. Repetir una referencia entre alias
no aporta otra prueba. Revisa indexación pendiente, límites de salida y
`project_evidence.continuation`; continúa con la búsqueda existente del proyecto incluso tras una
página vacía si quedan resultados. Esto no deduce ni confirma el proyecto de la próxima llamada.

También puedes [elegir cuentas de mensajes/correo y carpetas de documentos guardadas](./configuration.md#select-communications-for-preparation)
para este perfil. Pide al agente que incluya esas fuentes con palabras literales; ninguna se elige
automáticamente. El permiso cubre toda la cuenta o carpeta, así que elige el alcance adecuado.
Los pasajes aparecen separados en `communications.items`; `communications.coverage` conserva
identidades, fechas, lagunas del índice, límites y continuación. Las afirmaciones contradictorias
con fecha mantienen sus propias citas, sin convertirse silenciosamente en una nueva decisión aceptada.

Los documentos, el correo y los mensajes no se consultan sin pedir las fuentes configuradas
explícitamente. Los vocabularios de proyectos no elegidos siguen sin consultar; el agente puede
investigarlos aparte. La preparación no completa índices ni descarga transcripciones ausentes,
y coincidir nombres no vincula personas. Si hay lagunas, comprueba los
[límites y continuación](./usage.md#include-selected-messages-mail-and-documents).

## Guardar los resultados útiles

Pide una lista revisable de decisiones, promesas, declaraciones importantes y tareas posteriores,
cada una con un pasaje. Comprueba quién asistió y qué persona representa el hablante antes de guardar
un vínculo de identidad. Reutiliza el proyecto y las etiquetas existentes cuando encajen.

Si el agente puede ejecutar órdenes en una terminal, pídele que prepare las decisiones y tareas siguientes de la reunión como un lote para revisar en wcat. La reunión ya debe tener un vínculo confirmado con el proyecto. Preparar el lote no crea hechos ni tareas: lee los pasajes citados y la vista previa, y confirma personalmente las propuestas que quieras conservar. Las demás propuestas nuevas se rechazan juntas.

Una repetición exacta reutiliza el resultado de la revisión y los registros aceptados. Si cambian la transcripción o los vínculos del proyecto antes de revisar, pide otra vista previa. Un seguimiento inferido se distingue de un compromiso explícito, y las fechas o personas asignadas desconocidas quedan sin completar. Consulta [Revisar conclusiones de reuniones en wcat](../wcat/memories.md#meeting-findings) para las órdenes del propietario y los límites.

## Más control

Lee reuniones y la agenda de Zoom. Sustituye `personal` por el nombre de tu perfil y `1` por un ID de tu propia lista,
y la referencia ficticia del pasaje por el `ref` de una coincidencia de transcripción.
`meetings list` también muestra reuniones de Zoom que aún no están guardadas: llevan `found_in: server` y no tienen `id`.
Guarda una con `zm personal meetings sync --meeting <Zoom ID>` antes de leer su transcripción.
La clave de proyecto `RES` y el ID de identidad `12` también son ficticios; elige registros existentes de wcat y los resultados de participantes.

```sh
zm personal meetings list --json
zm personal meetings show 1 --json
zm personal meetings transcript 1 --json
zm personal search meetings "launch decision" --json
zm personal meetings projects evidence RES 'identity_id:12 started_at:[2026-09-14 TO 2026-10-14]' --limit 20 --json
zm personal meetings projects scan meeting:1/2 --cues 20 --json
zm personal meetings passage meeting:3/15/20/4 --before-n 3 --after-n 4 --format markdown
zm personal meetings scheduled --limit 20 --json
```

La búsqueda usa los datos disponibles en el perfil elegido. Si faltan, [descarga o importa las
transcripciones necesarias](./archive.md) antes de confiar en la respuesta.
`zm personal meetings passage` muestra las líneas guardadas cercanas con referencias; no descarga datos
ausentes de Zoom.

## Guías relacionadas

Empieza por [configurar Zoom](./installation.md) o continúa con [relacionar y organizar
fuentes](../organize.md) cuando los pasajes estén disponibles.
