---
title: "Mantén tus notas al día"
---

Mantén tus notas listas para buscar sin pensar en ello. Un solo comando lee lo que cambió en tus carpetas
de notas, y en Linux un temporizador lo ejecuta cada pocos minutos. Solo se lee lo que cambió, así que cada
ejecución después de la primera es rápida.

El correo y los mensajes se mantienen al día con sus propias herramientas: `mail`, `tg`, `max` y `wa`.

## Importar lo que cambió

```sh
wcat sync
```

Esto importa todas las carpetas de notas que añadiste y prepara el correo, los recuerdos, los eventos de
calendario y las publicaciones guardados para la búsqueda por significado. Los eventos y mensajes que importaste con
`wcat records import` (un archivo `.ics`, un registro de llamadas, un chat de WhatsApp, SMS) reciben aquí sus
vectores, y también los pagos, las transacciones bancarias, las tareas, las personas, las transcripciones de cada
cuenta de reuniones (como las reuniones que importó `zm`) y las publicaciones y páginas que guarda un CLI de contenido
(WordPress, LinkedIn), que `posts search` y `search all` encuentran luego por significado. Informa de lo que encontró
en cada carpeta:

```text
notes /path/to/notes: 24 notes, 2 changed, 0 moved, 0 gone
```

| Opción | Qué hace |
|---|---|
| `--only notes` | Solo carpetas de notas |
| `--only mail` | Solo la preparación del correo guardado para la búsqueda por significado. `mail <profile> sync` trae el correo |
| `--no-embed` | Omite la preparación para la búsqueda por significado |

Los mensajes de Telegram, MAX y WhatsApp los mantienen al día tg, max y wa, no `wcat sync`.

## Importar con un temporizador (Linux)

```sh
wcat jobs start --every 5m   # sync every 5 minutes, starting a minute from now
wcat jobs status             # whether the timer is on, when it runs next and how the last run ended
wcat jobs stop               # stop and remove the timer
```

Mientras fallen las ejecuciones del temporizador, cada comando wcat escribe una línea en stderr con el inicio del fallo, el número de ejecuciones y la causa. `wcat jobs status` muestra lo mismo en `failing`. La línea desaparece tras una ejecución correcta. La causa contiene el código de error, su identificador de motivo y el tipo de fuente (`notes: configuration_error (folder.unbound)`), nunca el texto del error, que puede revelar una carpeta o un asunto. El mensaje completo queda en el registro del temporizador, `journalctl --user -u wcat-import.service`, indicado por `wcat jobs status`.

`--every` acepta `90s`, `5m`, `1h`, etc.; el intervalo más corto es un minuto. El temporizador usa
systemd, el gestor de servicios de la mayoría de los sistemas Linux. En macOS y Windows, ejecuta
`wcat sync` tú mismo o desde tu propio programador de tareas.

El temporizador ejecuta `wcat sync` con los ajustes de la terminal desde la que lo activaste.
`wcat jobs start` y `stop` escriben `auto` en el
archivo de configuración; si lo editas allí, el temporizador lo sigue en su siguiente ejecución.

## Qué lee una importación

- Un archivo de nota con el mismo tamaño y la misma hora de cambio que la vez anterior no se lee.
- El texto que ya está en el almacén local no se guarda de nuevo, así que un segundo ordenador que
  importa la misma carpeta no añade nada nuevo.
- Dos importaciones nunca se ejecutan a la vez, y si una fuente falla, no detiene a las demás.

[Cómo funciona wcat](./how-it-works.md#what-an-import-does) explica qué pasa con los archivos editados,
movidos y borrados.

Siguiente: [buscar lo que importaste](./search.md).
