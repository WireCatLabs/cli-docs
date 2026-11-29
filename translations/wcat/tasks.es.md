---
title: "Tareas y recordatorios"
---

Lleva el control de lo que tienes que hacer: una petición en un mensaje, una promesa en una nota o trabajo en uno de
tus proyectos. Una tarea creada a partir de un mensaje o una nota apunta a esa fuente, así que siempre ves por qué
existe la tarea.

Los recordatorios se quedan en tu ordenador: wcat nunca los envía a un servicio de mensajería ni a un buzón de correo.

**En esta página:**

1. Una tarea a partir de un mensaje o una nota
2. Tareas propuestas a partir de chats, correo y reuniones
3. Qué revisar hoy
4. Tareas en un proyecto
5. Prioridad y orden
6. Estados
7. Buscar tareas
8. Cambiada en otro sitio
9. Quién trabaja en ella
10. Cerrar una tarea
11. Qué hacer primero
12. Recordatorios

## Una tarea a partir de un mensaje o una nota

**La forma más fácil: pídeselo a tu agente.**

```text prompt
Use wcat CLI to find the messages from this week where someone asked me for something.
Show them to me first. Make a task only for the ones I choose.
```

**O hazlo tú.** Copia la referencia del mensaje de un resultado de búsqueda:

```sh
wcat tasks add 'msg:telegram/1/77/42' --type request
wcat tasks add note:12 --account telegram:1 --type promise
wcat tasks list --source telegram:1
```

Una tarea creada a partir de una fuente tiene un tipo: `request` (el predeterminado), `question`,
`mention` o `promise`. Pertenece a una cuenta. Una referencia de mensaje
ya indica su cuenta, y un archivo de una carpeta de notas (`document:<id>`) pertenece a esa carpeta. Para una nota
que escribiste con `files notes add`, añade `--account`, como `--account telegram:1` o una carpeta de notas,
`--account notes:1`. Si añades la misma tarea dos veces, obtienes la que ya existe.

Una carpeta de notas también es una cuenta: nómbrala `notes:1`, con el número de `files folders list` (los resultados
de búsqueda lo dan como `folder_id`).
`--source notes` indica tu carpeta cuando
tienes una. `wcat tasks list` y `wcat reminders list` sin `--source` leen todas las cuentas y las nombran en
`meta.accounts`.

## Tareas propuestas a partir de chats, correo y reuniones

Dos agentes programados leen tus fuentes y proponen tareas: lo que prometiste, lo que alguien te pidió o te prometió,
con la fecha cuando se dijo una. Nada se convierte en tarea hasta que lo confirmas.

- **Correo:** el agente `mail-triage`, consulta [Correo](./mail.md).
- **Chats y reuniones:** el agente `task-triage`. Lee tus chats de Telegram, MAX y WhatsApp desde su última ejecución
  (un diálogo entero, en un grupo solo tus mensajes y las respuestas a ti, salvo que etiquetes el grupo con
  `watch-tasks`) y las reuniones que terminaron, y propone cada tarea en el proyecto del chat o en la bandeja de
  entrada de la cuenta.

```sh
wcat schedule agent task-triage claude 'Run wcat skill show task-triage and follow it.' --at 08:00 --at 13:00 --at 18:00 --max-cost 1
wcat review list kind:mail_findings,meeting_findings,findings
```

Una tarea ya abierta, o que ya te espera con el mismo título desde cualquier fuente, no se vuelve a proponer.
`wcat review agenda` lista primero las propuestas que contienen tareas, y su sección `tasks` dice cuándo ningún agente
propone tareas, o cuándo uno dejó de ejecutarse, con el comando que lo arregla.

## Qué revisar hoy

La agenda, el plan y la ficha son los mismos comandos de tg y max. Cada uno lee una cuenta; indícala:

```sh
wcat tasks agenda --source telegram:1           # overdue, due, owed and waiting chats
wcat tasks update 1a2b3c4d --due 2d --remind-time 1d --title 'Send the revised budget' --account telegram:1
wcat tasks show 1a2b3c4d --source telegram:1
wcat stats tasks show                           # open tasks per chat, every account
wcat tasks agenda --source notes                # tasks from your notes folder
```

Usa `tasks update` para cambiar los campos de una tarea.

Sin `--source` ni `--account`, el comando enumera las cuentas guardadas, y `stats tasks show` sin ellos cuenta todas
las cuentas guardadas y las nombra en `accounts`. tg y max abren estas tareas al sincronizar; wcat lee el mismo almacén.

## Tareas en un proyecto

Una tarea en un proyecto no necesita fuente. Recibe una clave formada por la clave del proyecto y un
número, como `HRB-1`:

```sh
wcat tasks add --project HRB --title 'Book the venue' --priority high
wcat tasks add --project HRB --title 'Export drops the last row' --type bug
wcat tasks list project:HRB
wcat tasks update HRB-1 --priority critical --description 'Call before Friday'
```

Un `wcat tasks list` sin más muestra solo las tareas de tus cuentas; las tareas de un proyecto se listan con
`project:` y la clave del proyecto, su nombre o un alias, y las de todos los proyectos con `project:*`. Cualquier otro campo
(`assignee:`, `priority:`, palabras…), `--sort` o `--cursor` lista todas las tareas: las de proyecto y las encontradas en
mensajes, cada encontrada con su `account`.

| Opción | Significado |
|---|---|
| `--type` | `chore` (el predeterminado), `bug` o `feature` |
| `--priority` | `low`, `medium`, `high` o `critical`; `none` la quita |
| `--parent` | una tarea más grande de la que esta forma parte, en el mismo proyecto |
| `--description` | más detalles, en Markdown |
| `--assignee` | quién la hace, por el ID de la persona |

Para crear antes el proyecto, consulta [organizaciones y proyectos](./people.md#organizations-and-projects).

### Mover una tarea a otro proyecto

Una tarea encontrada en un mensaje pasa a un proyecto igual, con su cuenta:
`wcat tasks update Q-9 --project HRB --account telegram:1`. Toma la siguiente clave del proyecto (`HRB-12`). `Q-9`
y su id la siguen encontrando, y conserva el mensaje del que vino. Desde entonces es una tarea de proyecto: sale de la
lista de su cuenta, y `--type` en el mismo comando puede hacerla `bug`, `feature` o `chore`.

```sh
wcat tasks update HRB-1 --project OPS
```

La tarea toma la siguiente clave de ese proyecto, y también cada una de sus subtareas, hasta el último nivel. Conservan
sus tareas padre. La respuesta nombra las subtareas que se movieron, con la clave antigua y la nueva, en `moved_subtasks`
(`[{ "from": "HRB-2", "to": "OPS-4" }]`). Las claves antiguas todavía las encuentran. Una subtarea se mueve sola solo si la separas
en el mismo comando: `wcat tasks update HRB-2 --project OPS --parent none`. Sin `--parent none` se rechaza
con el motivo `task.is-subtask`.

## Prioridad y orden

Una prioridad es un número de 0 a 1, de mayor a menor, y la ves como una de cuatro etiquetas por cuartos: `low`
(menos de 0,25), `medium`, `high` y `critical` (0,75 o más). `--json` da ambos, `priority` y
`priority_label`. El número también ordena las tareas de un proyecto, así que una columna del tablero conserva el orden que le des:

```sh
wcat tasks move HRB-3 --before HRB-1                      # HRB-3 goes just above HRB-1
wcat tasks move HRB-3 --after HRB-2                       # into HRB-2's column, below it
wcat tasks move HRB-3 --status in_progress                # into an empty column
```

Junto a una tarea de otra columna, la tarea pasa a esa columna. `--status` con `--before` o `--after` debe nombrar la
columna del vecino; otra se rechaza con el motivo `task.column` (`HRB-2 is in in_progress, not todo: pick a task
in the todo column`). `--status` solo mueve la tarea a una columna vacía.

`tasks move` da a la tarea una prioridad entre sus nuevos vecinos. Cuando eso cruza un cuarto, su etiqueta cambia
y la respuesta lo indica (`label.changed`). Cuando dos vecinos no dejan espacio, wcat reparte ese cuarto de la
columna de forma uniforme y nombra las tareas que renumeró.

## Estados

Una tarea de proyecto es `open` (nueva), `todo` (decidida), `in_progress`, `done` o `dismissed`. Cámbiala con
`tasks update --status`, también de vuelta desde `done` o `dismissed`; cada cambio queda en su historial. `todo` y
`in_progress` cuentan como trabajo abierto en todas partes: una tarea que espera a una de ellas no está lista, y un agente puede reclamar una.
Una tarea encontrada en un mensaje toma los mismos estados, y también una prioridad, un agente y personas asignadas.
Conserva un tipo de mensaje (`question`, `request`, `mention`, `promise`) hasta que pasa a un proyecto. La lista de una
cuenta lee `state:open` como toda tarea aún no cerrada.

```sh
wcat tasks update HRB-1 --status in_progress
wcat tasks history HRB-1 --json      # who changed what, and when
```

## Buscar tareas

`wcat tasks list` acepta una consulta: campos unidos con AND, OR dentro de un campo, NOT y palabras sueltas, que buscan
en el título y la descripción. Sin `project:` también cubre las tareas encontradas en mensajes:

```sh
wcat tasks list 'assignee:"person:3"' priority:[high TO critical] invoice
wcat tasks list project:(HRB OR OPS) state:(done OR dismissed) closed:>=14d
wcat tasks list project:* overdue:true --sort due
wcat tasks list project:* NOT due:* NOT priority:*
wcat tasks counts --json             # how many per project, assignee, priority and state, found tasks too
```

| Campo | Significado |
|---|---|
| `state:` | `open`, `todo`, `in_progress`, `done`, `dismissed`; sin él, los tres estados abiertos |
| `project:` | una clave, un nombre, `project:<id>` o `*` para todos los proyectos, sin las tareas encontradas |
| `assignee:` | `any`, `none` o una persona: `"person:3"` entre comillas, o `3` |
| `priority:` | una etiqueta, `none` o un rango de etiquetas o números |
| `agent:` | el agente que trabaja en ella, `none` o `any` |
| `due:`, `closed:` | una fecha o un rango: `due:[today TO 2026-12-31]`, `closed:>=14d` |
| `overdue:`, `ready:` | `true` o `false` |

`--sort` acepta `priority` (el predeterminado), `due`, `created`, `updated`, `key` o `state`; `--desc` invierte el orden.
Una lista contiene como máximo 500 tareas; `page.next_cursor` y `--cursor` leen las siguientes, y `page.total` dice
cuántas coinciden. Cada tarea lleva sus `assignments`, `ready` y `blocked_by`, y su `revision`.

## Cambiada en otro sitio

Un agente puede editar una tarea mientras la miras. Pasa la `revision` que leíste y wcat rechaza la escritura si la
tarea cambió desde entonces, con el código `conflict`, el motivo `task.stale` y el código de salida 15. El campo
`details.revision` del error es la revisión actual de la tarea. Vuelve a leer la tarea y decide sobre la copia nueva:

```sh
wcat tasks update HRB-1 --title 'Book the hall' --revision 4
```

`tasks update`, `close`, `assign` y `move` aceptan `--revision`.

La revisión sube cuando una persona podría sobrescribir algo: el título, la descripción, el estado, la prioridad, los
asignados, el agente, la fecha límite, el proyecto, el padre o las etiquetas. Un agente que toma, renueva o devuelve su
reclamación, o que fija cuándo vuelve a mirar (`--remind-time`), la deja como está, así que trabajar en una tarea no
vuelve obsoleta tu copia.

## Quién trabaja en ella

```sh
wcat tasks assign HRB-1 PERSON_UID
wcat tasks assign HRB-1 PERSON_UID --role reviewer
wcat tasks assign HRB-1 PERSON_UID --clear     # take them off it
wcat people list                               # you, and the people who write to you most
wcat tasks update HRB-1 --agent hermes         # the agent working on it; --agent none clears it
```

Un agente no es un asignado: `agent` nombra al agente que trabaja en ella hasta que alguien lo cambie, mientras que un claim
(`tasks claim`) es una cesión que caduca sola. El rol es `assignee` (el predeterminado), `reviewer` o `watcher`. El ID de una persona sale de su
contexto (`wcat context … --json`). Las tareas asignadas a alguien aparecen en
[su contexto](./people.md#everything-about-a-person).

## Cerrar una tarea

```sh
wcat tasks close HRB-1 --reason booked
wcat tasks close 7 --account telegram:1 --as dismissed
```

Cierra una tarea con `--as done` (predeterminado) o `--as dismissed`. `wcat tasks list state:done` muestra las cerradas; con `project:`, `kind:bug` filtra la clase. `source:"note:12"` conserva tareas de una cuenta procedentes de un mensaje, nota o documento: es el paso que propone `wcat search all` para un resultado con tareas vinculadas. Cada cambio de estado, prioridad o responsable queda registrado.

## Qué hacer primero

Una tarea puede esperar a otra. Vincúlalas y luego pregunta a wcat qué tareas pueden empezar:

```sh
wcat tasks link HRB-2 HRB-1 --kind blocked-by     # HRB-2 waits for HRB-1
wcat tasks list project:HRB ready:true          # tasks with nothing left to wait for
wcat tasks status HRB-2                           # why HRB-2 can or cannot start
wcat tasks links HRB-2
wcat tasks unlink HRB-2 HRB-1 --kind blocked-by
```

`tasks link` también acepta otra tarea como `task:HRB-1`. Un destino distinto —mensaje, chat, persona o URL— vincula la tarea de una cuenta con su tema y requiere `--account`:

```sh
wcat tasks link 12 msg:telegram/500/7/101 --account telegram:500
```

Una tarea solo está lista cuando todas las tareas a las que espera están hechas. Si una de las tareas
a las que espera se descartó, wcat te pide que revises el vínculo. Los vínculos `follow-up-of` y `related-to` son
informativos y no bloquean nada.

## Recordatorios

Un recordatorio es un momento en el que una tarea debe llamar tu atención. wcat lo guarda en tu
ordenador; otro programa que tú eliges, como tu agente o un script, pide a wcat los recordatorios
pendientes y te los muestra.

```sh
wcat reminders add 7 --at-time 2026-10-20T09:00:00+02:00 --timezone Europe/Madrid --account telegram:1
wcat reminders list --source telegram:1
wcat reminders update 3 --revision 1 --at-time 2026-10-21T09:00:00+02:00 --account telegram:1
wcat reminders cancel 3 --account telegram:1
```

Escribe la hora con su diferencia respecto a UTC, como `+02:00` para Madrid en verano. Un recordatorio
pertenece a una cuenta, así que para añadir o cambiar uno necesitas `--account`; para una tarea de una carpeta de
notas, esa carpeta, como `--account notes:1`. Al cerrar una tarea se cancelan sus recordatorios.

Una tarea de un proyecto, como `HRB-1`, no pertenece a ninguna cuenta, así que todavía no puede tener un
recordatorio. Tampoco una tarea de una nota que escribiste con `files notes add` cuando el almacén no tiene ninguna cuenta.

Para el programa que muestra los recordatorios:

```sh
wcat reminders claim --account telegram:1 --json
wcat reminders acknowledge REMINDER_ID RECEIPT --account telegram:1
```

`claim` entrega los recordatorios pendientes, cada uno con un recibo. `acknowledge` con ese recibo confirma que
el recordatorio se mostró. Un recordatorio que no se confirma a tiempo se entrega de nuevo con un
recibo nuevo, así que un fallo no lo pierde. Usa el `deliveryId` de la respuesta para no mostrar el
mismo recordatorio dos veces. El temporizador de importación no entrega recordatorios.

Siguiente: [etiquetar tareas](./tags.md) o [ver lo que propuso tu agente](./memories.md#proposed-actions).
