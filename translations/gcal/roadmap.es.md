---
title: "Próximas mejoras"
---

Antes de montar una solución alternativa para algo que le falta a `gcal`, comprueba si ya funciona o si está en
camino. Para pedir algo, abre una [issue en GitHub](https://github.com/WireCatLabs/gcal-cli/issues).

## Qué funciona hoy

- **Sincronización.** `gcal` inicia sesión en tu cuenta de Google y copia los calendarios que son tuyos, y los demás que
  añadas, en el almacén local de WireCat, desde un año atrás hasta tres meses por delante; después, solo lo que ha
  cambiado. Una sincronización grande continúa a lo largo de varias ejecuciones. `calendars add` sigue un calendario
  publicado como dirección `.ics`, en solo lectura.
- **Leer y buscar sin red.** Lista, muestra y busca eventos por palabras y por significado, con las personas que
  participan y sus archivos de Drive. `events list --source all` lista todas las cuentas con sesión iniciada en una
  sola lista, `overlapping:true` encuentra reuniones que se solapan, y `changed_at>=2026-11-01` muestra qué cambió
  desde una fecha. `search events --backend server` busca en el propio Google Calendar, y `search all` busca a la vez
  en reuniones, chats y notas.
- **Encontrar un hueco.** `calendars busy` muestra cuándo están ocupadas las personas y los tramos libres para todas.
- **Cambiar eventos.** Tras `session start --grant write`, crea, cambia, mueve y borra eventos, también los
  periódicos: una repetición, la serie entera, o esta y todas las siguientes. Pasa un evento de con hora a todo el día
  o al revés, responde invitaciones, añade un enlace de Meet y añade un evento a partir de una línea de texto. En una
  terminal, borrar pregunta antes.
- **Prepararse y recibir avisos.** `events prepare` reúne lo que necesitas para la próxima reunión. `events remind`,
  con un temporizador que instala `schedule`, te avisa una vez de cada reunión que empieza pronto, o ejecuta tu propio
  programa para ella.
- **Google Meet.** Tras `session start --grant meetings`, guarda y lee tus llamadas de Meet con quién se unió, la
  transcripción y sus archivos de Drive, enlazadas al evento del calendario. `meetings create` crea una sala de Meet.
- **Archivos.** `events export` y `events import` escriben y leen archivos `.ics`.
- **Toda la API.** `gcal api` llega a cualquier método de la API de Google Calendar por su nombre.

Todos los comandos están en la [referencia de comandos](./commands.md).

## Siguiente

Todavía no hay nada nuevo previsto. Pide lo que eches en falta en un
[issue en GitHub](https://github.com/WireCatLabs/gcal-cli/issues).

Lo que cambió en cada versión publicada está en el [historial de cambios](./changelog.md).
