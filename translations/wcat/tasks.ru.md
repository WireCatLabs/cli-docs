---
title: "Задачи и напоминания"
---

Следите за тем, что вам нужно сделать: за просьбой в сообщении, обещанием в заметке или работой в одном из ваших
проектов. Задача, созданная из сообщения или заметки, указывает на них. Поэтому вы всегда видите, откуда взялась задача.

Напоминания остаются на вашем компьютере: wcat никогда не отправляет их в мессенджер или почтовый ящик.

**На этой странице:**

1. Задача из сообщения или заметки
2. Задачи, предложенные из чатов, почты и встреч
3. Что требует внимания сегодня
4. Задачи в проекте
5. Приоритет и порядок
6. Состояния
7. Поиск задач
8. Изменено в другом месте
9. Кто работает над задачей
10. Закройте задачу
11. Что делать в первую очередь
12. Напоминания

## Задача из сообщения или заметки

**Проще всего — попросить агента.**

```text prompt
Use wcat CLI to find the messages from this week where someone asked me for something.
Show them to me first. Make a task only for the ones I choose.
```

**Или выполните команду сами.** Скопируйте ссылку на источник из результата поиска:

```sh
wcat tasks add 'msg:telegram/1/77/42' --type request
wcat tasks add note:12 --account telegram:1 --type promise
wcat tasks list --source telegram:1
```

У задачи из источника есть тип: `request` (по умолчанию), `question`, `mention` или `promise`. Она
относится к одному аккаунту. Ссылка на сообщение уже содержит аккаунт, а файл из папки заметок
(`document:<id>`) относится к этой папке. Для заметки, которую вы написали через `files notes add`, добавьте
`--account`, например `--account telegram:1` или папку заметок, `--account notes:1`. Если добавить ту же задачу
дважды, вы получите уже существующую.

Папка заметок — тоже аккаунт: укажите ее как `notes:1`, с номером из `files folders list` (в результатах поиска он
называется `folder_id`).
`--source notes` указывает вашу папку,
если она одна. `wcat tasks list` и `wcat reminders list` без `--source` читают все аккаунты и называют их в
`meta.accounts`.

## Задачи, предложенные из чатов, почты и встреч

Два агента по расписанию читают ваши источники и предлагают задачи: что вы пообещали, о чем вас попросили или что
пообещали вам, с датой, если ее назвали. Ничто не становится задачей, пока вы это не подтвердите.

- **Почта:** агент `mail-triage`, см. [Почта](./mail.md).
- **Чаты и встречи:** агент `task-triage`. Он читает ваши чаты в Telegram, MAX и WhatsApp с момента своего прошлого
  запуска (диалог целиком, а в группе только ваши сообщения и ответы вам, если вы не дали группе тег `watch-tasks`) и
  закончившиеся встречи. Каждую задачу он предлагает в проекте чата или во входящих аккаунта.

```sh
wcat schedule agent task-triage claude 'Run wcat skill show task-triage and follow it.' --at 08:00 --at 13:00 --at 18:00 --max-cost 1
wcat review list kind:mail_findings,meeting_findings,findings
```

Задача, которая уже открыта или уже ждет вас с тем же названием из любого источника, повторно не предлагается.
`wcat review agenda` показывает сначала предложения с задачами, а ее раздел `tasks` сообщает, когда ни один агент не
предлагает задачи или когда агент перестал запускаться, и называет команду, которая это исправит.

## Что требует внимания сегодня

Повестка, план и карточка — те же команды, что в tg и max. Каждая читает один аккаунт; укажите его:

```sh
wcat tasks agenda --source telegram:1           # overdue, due, owed and waiting chats
wcat tasks update 1a2b3c4d --due 2d --remind-time 1d --title 'Send the revised budget' --account telegram:1
wcat tasks show 1a2b3c4d --source telegram:1
wcat stats tasks show                           # open tasks per chat, every account
wcat tasks agenda --source notes                # tasks from your notes folder
```

Чтобы изменить поля задачи, используйте `tasks update`.

Без `--source` или `--account` команда перечисляет аккаунты в хранилище, а `stats tasks show` без них считает все
сохраненные аккаунты и называет их в `accounts`. tg и max открывают эти задачи при синхронизации; wcat читает то же хранилище.

## Задачи в проекте

Задаче в проекте не нужен источник. Она получает ключ из ключа проекта и номера, например `HRB-1`:

```sh
wcat tasks add --project HRB --title 'Book the venue' --priority high
wcat tasks add --project HRB --title 'Export drops the last row' --type bug
wcat tasks list project:HRB
wcat tasks update HRB-1 --priority critical --description 'Call before Friday'
```

Простой `wcat tasks list` показывает только задачи ваших аккаунтов; задачи проекта выводятся через
`project:` и ключ проекта, его название или псевдоним, а задачи всех проектов — через `project:*`. Любое другое поле
(`assignee:`, `priority:`, слова…), `--sort` или `--cursor` выводит все задачи: задачи проектов и задачи, найденные в
сообщениях, каждую найденную с ее `account`.

| Параметр | Значение |
|---|---|
| `--type` | `chore` (по умолчанию), `bug` или `feature` |
| `--priority` | `low`, `medium`, `high` или `critical`; `none` снимает приоритет |
| `--parent` | более крупная задача в том же проекте, частью которой является эта |
| `--description` | подробности в формате Markdown |
| `--assignee` | кто выполняет задачу, по ID человека |

Как сначала создать проект, см. [организации и проекты](./people.md#organizations-and-projects).

### Перенос задачи в другой проект

Задача, найденная в сообщении, переносится в проект так же, со своим аккаунтом:
`wcat tasks update Q-9 --project HRB --account telegram:1`. Она получает следующий ключ проекта (`HRB-12`). `Q-9`
и ее id по-прежнему находят ее, и она сохраняет сообщение, из которого пришла. С этого момента это задача проекта: она
уходит из списка своего аккаунта, а `--type` в той же команде может сделать ее `bug`, `feature` или `chore`.

```sh
wcat tasks update HRB-1 --project OPS
```

Задача получает следующий ключ в этом проекте. Так же переносится каждая ее подзадача, на всю глубину, и
подзадачи сохраняют своих родителей. Ответ называет перенесенные подзадачи со старым и новым ключом в
`moved_subtasks` (`[{ "from": "HRB-2", "to": "OPS-4" }]`). Старые ключи по-прежнему находят их. Подзадача
переносится одна, только если в той же команде вы отделяете ее от родителя:
`wcat tasks update HRB-2 --project OPS --parent none`. Без `--parent none` wcat отказывает с причиной
`task.is-subtask`.

## Приоритет и порядок

Приоритет — число от 0 до 1, чем больше, тем выше; вы видите его как одну из четырех меток по четвертям: `low`
(ниже 0,25), `medium`, `high` и `critical` (от 0,75). `--json` отдает оба значения: `priority` и
`priority_label`. Число задает и порядок задач проекта, поэтому колонка доски сохраняет заданный вами порядок:

```sh
wcat tasks move HRB-3 --before HRB-1                      # HRB-3 goes just above HRB-1
wcat tasks move HRB-3 --after HRB-2                       # into HRB-2's column, below it
wcat tasks move HRB-3 --status in_progress                # into an empty column
```

`tasks move` задает задаче приоритет между новыми соседями. Если при этом она попадает в другую четверть, ее метка
меняется, и ответ сообщает об этом (`label.changed`). Если между двумя соседями нет места, wcat равномерно
распределяет эту четверть колонки и называет задачи, которым дал новые номера.

Рядом с задачей из другой колонки задача переходит в эту колонку. `--status` вместе с `--before` или `--after` должен
называть колонку соседа; иначе команда откажет с причиной `task.column` (`HRB-2 is in in_progress, not todo: pick a task
in the todo column`). Один `--status` переносит задачу в пустую колонку.

## Состояния

Задача проекта бывает `open` (новая), `todo` (решено делать), `in_progress`, `done` или `dismissed`. Меняйте
состояние через `tasks update --status`, в том числе возвращайте из `done` или `dismissed`; каждое изменение
сохраняется в истории. `todo` и `in_progress` везде считаются открытой работой: задача, которая ждет такую, не
готова, а агент может такую взять. Задача, найденная в сообщении, принимает те же состояния, а также приоритет, агента и исполнителей. Она сохраняет вид
сообщения (`question`, `request`, `mention`, `promise`), пока не перейдет в проект. Список аккаунта читает `state:open`
как все задачи, которые еще не закрыты.

```sh
wcat tasks update HRB-1 --status in_progress
wcat tasks history HRB-1 --json      # who changed what, and when
```

## Поиск задач

`wcat tasks list` принимает запрос: поля, соединенные через AND, OR внутри поля, NOT и обычные слова, которые ищут по
названию и описанию. Без `project:` он охватывает и задачи, найденные в сообщениях:

```sh
wcat tasks list 'assignee:"person:3"' priority:[high TO critical] invoice
wcat tasks list project:(HRB OR OPS) state:(done OR dismissed) closed:>=14d
wcat tasks list project:* overdue:true --sort due
wcat tasks list project:* NOT due:* NOT priority:*
wcat tasks counts --json             # how many per project, assignee, priority and state, found tasks too
```

| Поле | Значение |
|---|---|
| `state:` | `open`, `todo`, `in_progress`, `done`, `dismissed`; без него — три открытых состояния |
| `project:` | ключ, название, `project:<id>` или `*` для всех проектов, без найденных задач |
| `assignee:` | `any`, `none` или человек: `"person:3"` в кавычках либо `3` |
| `priority:` | метка, `none` или диапазон меток или чисел |
| `agent:` | агент, который над ней работает, `none` или `any` |
| `due:`, `closed:` | дата или диапазон: `due:[today TO 2026-12-31]`, `closed:>=14d` |
| `overdue:`, `ready:` | `true` или `false` |

`--sort` принимает `priority` (по умолчанию), `due`, `created`, `updated`, `key` или `state`; `--desc` меняет
порядок на обратный. В списке не больше 500 задач; `page.next_cursor` и `--cursor` читают следующие, а `page.total`
показывает, сколько всего подходит. У каждой задачи есть `assignments`, `ready` и `blocked_by`, а также `revision`.

## Изменено в другом месте

Агент может изменить задачу, пока вы на нее смотрите. Передайте прочитанную вами `revision`, и wcat откажет в записи,
если задача с тех пор изменилась, с кодом `conflict`, причиной `task.stale` и кодом выхода 15. Поле ошибки
`details.revision` содержит текущую ревизию задачи. Прочитайте задачу снова и решите по новой копии:

```sh
wcat tasks update HRB-1 --title 'Book the hall' --revision 4
```

`tasks update`, `close`, `assign` и `move` принимают `--revision`.

Ревизия растет, когда человек мог бы что-то перезаписать: название, описание, состояние, приоритет, исполнители,
агент, срок, проект, родитель или теги. Когда агент берет задачу, продлевает или возвращает ее либо задает, когда
снова посмотрит на нее (`--remind-time`), ревизия не меняется, поэтому работа над задачей не делает вашу копию
устаревшей.

## Кто работает над задачей

```sh
wcat tasks assign HRB-1 PERSON_UID
wcat tasks assign HRB-1 PERSON_UID --role reviewer
wcat tasks assign HRB-1 PERSON_UID --clear     # take them off it
wcat people list                               # you, and the people who write to you most
wcat tasks update HRB-1 --agent hermes         # the agent working on it; --agent none clears it
```

Агент — не исполнитель: `agent` называет агента, который работает над задачей, пока его не сменят. Бронь
(`tasks claim`) отмечает, кто занят задачей сейчас, и снимается сама через заданное время. Роль — `assignee` (по умолчанию), `reviewer` или `watcher`. ID человека берется из его контекста
(`wcat context … --json`). Задачи, назначенные человеку, видны в
[его контексте](./people.md#everything-about-a-person).

## Закройте задачу

```sh
wcat tasks close HRB-1 --reason booked
wcat tasks close 7 --account telegram:1 --as dismissed
```

Закройте задачу через `--as done` (по умолчанию) или `--as dismissed`. `wcat tasks list state:done` показывает закрытые задачи; с `project:` поле `kind:bug` сужает вид. `source:"note:12"` оставляет задачи аккаунта из одного сообщения, заметки или документа — этот шаг `wcat search all` предлагает для результата, на который ссылаются задачи. Каждое изменение статуса, приоритета или исполнителя сохраняется с задачей.

## Что делать в первую очередь

Одна задача может ждать другую. Свяжите их, затем спросите wcat, какие задачи можно начинать:

```sh
wcat tasks link HRB-2 HRB-1 --kind blocked-by     # HRB-2 waits for HRB-1
wcat tasks list project:HRB ready:true          # tasks with nothing left to wait for
wcat tasks status HRB-2                           # why HRB-2 can or cannot start
wcat tasks links HRB-2
wcat tasks unlink HRB-2 HRB-1 --kind blocked-by
```

`tasks link` также принимает другую задачу как `task:HRB-1`. Иная цель — сообщение, чат, человек или URL — связывает задачу аккаунта с ее предметом и требует `--account`:

```sh
wcat tasks link 12 msg:telegram/500/7/101 --account telegram:500
```

Задача становится готовой, только когда выполнены все задачи, которые она ждет. Если одна из
них закрыта как ненужная, wcat попросит вас проверить эту связь. Связи `follow-up-of` и `related-to` служат для информации и ничего
не блокируют.

## Напоминания

Напоминание — это время, когда нужно обратить ваше внимание на задачу. wcat хранит его на вашем
компьютере. Другая программа на ваш выбор, например агент или скрипт, запрашивает у wcat напоминания,
срок которых наступил, и показывает их вам.

```sh
wcat reminders add 7 --at-time 2026-10-20T09:00:00+02:00 --timezone Europe/Madrid --account telegram:1
wcat reminders list --source telegram:1
wcat reminders update 3 --revision 1 --at-time 2026-10-21T09:00:00+02:00 --account telegram:1
wcat reminders cancel 3 --account telegram:1
```

Указывайте время со смещением от UTC, например `+02:00` для Мадрида летом. Напоминание относится к
аккаунту, поэтому, чтобы добавить или изменить его, нужен `--account`; для задачи из папки заметок это сама
папка, например `--account notes:1`. Когда задача закрывается, ее напоминания отменяются.

Задача в проекте, например `HRB-1`, не относится ни к одному аккаунту, поэтому напоминание для нее пока
невозможно. Так же для задачи из заметки, написанной через `files notes add`, если в хранилище нет ни одного
аккаунта.

Для программы, которая показывает напоминания:

```sh
wcat reminders claim --account telegram:1 --json
wcat reminders acknowledge REMINDER_ID RECEIPT --account telegram:1
```

`claim` выдает напоминания, срок которых наступил, каждое с квитанцией. `acknowledge` с этой квитанцией
подтверждает, что напоминание показано. Напоминание, которое не подтвердили вовремя, выдается снова с
новой квитанцией, поэтому сбой не приведет к его потере. Используйте `deliveryId` из ответа, чтобы не
показывать одно и то же напоминание дважды. Таймер импорта не доставляет напоминания.

Дальше: [пометьте задачи тегами](./tags.md) или [посмотрите, что предложил агент](./memories.md#proposed-actions).
