---
title: "Настройки"
---

Решите, что агенту можно менять в вашем календаре и через какое приложение Google вы входите. Настройки хранятся в
одном файле, `config.json`, в папке, которую показывает `gcal doctor`. У каждого профиля своя часть, а `defaults`
действуют для всех профилей.

```sh
gcal personal config show
gcal personal config set limit 50
gcal personal config unset limit
```

`config show` выводит каждую настройку и откуда она взялась: из файла, из переменной окружения или по умолчанию.

## Свой клиент Google

`session start` входит через приложение Google от WireCat, если вы не назвали свое. Побеждает первое из этого списка:

1. `--client-file <file>`, файл вашего клиента Desktop app, или `--client-id <id>`, его ID клиента;
2. `GCAL_GOOGLE_CLIENT_ID`;
3. настройка `google_client_id` профиля, затем общих настроек:
   `gcal config set --defaults google_client_id 1234-abc.apps.googleusercontent.com`;
4. приложение WireCat.

В случаях 1–3 секрет берется из `GCAL_GOOGLE_CLIENT_SECRET`, никогда из файла настроек. Google не пускает приложение
Desktop app без секрета, поэтому `session start` предупреждает еще до открытия браузера, если секрета нет. Менять
`google_client_id` можете только вы: агенту `config set` его не дает. `gcal doctor` показывает в `oauth_client`
приложение, которое использовал бы профиль без своей настройки, с `source` `flag`, `env`, `config` или `constants`.

`gcal` отказывается работать с файлом клиента, который могут читать другие пользователи компьютера. Клиент нужен
только при входе: `gcal` хранит его вместе со входом, поэтому следующие команды и обновления входа используют то же
приложение, даже после того как вы изменили настройку.

[Создайте свое приложение Google](./installation.md#make-your-own-google-app) — пошаговое описание работы в Google Cloud
Console.

## Разрешения

`permissions` определяет, что команда может делать в этом профиле: `allow`, `ask`, `readonly` или `deny` для каждого
ключа разрешения. У каждого метода Google Календаря свой ключ, `api.<method>`, например `api.calendar.events.insert`;
`api` и `api.calendar.events` охватывают все методы под ними. Один и тот же ключ действует для `api call <method>` и
для собственной команды метода, `api calendar-events-insert`.

```sh
gcal personal config set permissions.api readonly                        # reads only, every method
gcal personal config set permissions.api.calendar.events.insert ask      # be asked before each new event
```

Если вы ничего не задали:

- Метод, который меняет Календарь и который легко отменить, например `calendar.events.insert` или
  `calendar.events.patch`, — `allow`, как `events create` и `events update`.
- Метод, который удаляет, например `calendar.events.delete` или `calendar.calendarList.delete`, — `ask`. В терминале
  `gcal` спрашивает перед обращением к Google; в скрипте добавьте `--yes`. Через MCP спросить некого, поэтому `ask`
  разрешает команде выполниться.
- Предоставление доступа к календарю (`calendar.acl.insert`, `patch`, `update`, `delete`) — `ask`. Поэтому через MCP, после `--grant
  sharing`, агент открывает ваш календарь кому угодно, не спрашивая вас. Чтобы решать о каждом доступе самому, задайте
  `permissions.api.calendar.acl deny`.
- Удаление целого календаря (`calendar.calendars.delete`) и передача его другому аккаунту
  (`calendar.calendars.transferOwnership`) — `deny`: ни то, ни другое нельзя отменить. Чтобы разрешить их, задайте
  ключу `ask` или `allow`.
- `sharing.notify`, разрешение Google отправить письмо человеку, которому открыт календарь, — `deny`. Google
  отправляет это письмо, если `sendNotifications` не равно `false`, поэтому пока ключ в `deny`, при открытии доступа
  нужно указать `--send-notifications false`.
- Очистка календаря (`calendar.calendars.clear`, все события основного календаря) — `deny` и никогда не предлагается
  через MCP.
- Записи событий, которые легко отменить, выполняются без вопроса: `events create`, `update`, `move` и `respond` —
  `allow`, у каждой команды свой ключ, например `events.create`. `events delete`, включая `--following`, — `ask`.
- `events.notify`, разрешение Google отправить письмо остальным участникам (`--notify`), — `deny`. Через MCP `ask`
  разрешает команде выполниться, так что иначе агент мог бы рассылать людям письма.
- `events.delete.series`, удаление всех повторений повторяющегося события (`events delete --series`), — `deny`. Он
  нужен и изменению серии, чье новое правило `--repeat` заканчивает ее раньше (новый `COUNT` или более ранний `UNTIL`).

Чтобы остановить любые изменения в Google Календаре, задайте `permissions.api readonly`. Это останавливает и
`events create`, `update`, `move`, `respond` и `delete`, потому что каждая из них вызывает метод Google. У каждой
команды `events` есть и свой ключ, например `events.create`, а запись спрашивает вас один раз, даже если `ask` стоит
у нескольких ее ключей.

```sh
gcal personal config set permissions.events.notify allow     # let --notify mail attendees
gcal personal config set permissions.sharing.notify allow    # let a share mail the person it is shared with
gcal personal config set permissions.events.create ask       # be asked before each new event
```

`--dry-run` выводит все ключи, которые проверяет вызов, с их уровнями, и ничего не вызывает.
`gcal api show calendar.events.insert` перечисляет в `also_checks` ключи `events`, которые метод проверяет
дополнительно.

Команда `events` проверяет ключ каждого метода Google, который она вызывает, но только после того, как вы этот ключ
зададите. Встроенное значение `ask` у `api.calendar.events.delete` действует только для команд `api`: `events delete`
спрашивает по своему ключу, `events.delete`.

| Команда `events` | Какие ключи методов Google она проверяет дополнительно |
| --- | --- |
| `create` | `api.calendar.events.insert` (`quickAdd` для `--text`) |
| `update` | `api.calendar.events.patch`, а также `api.calendar.events.update`, когда переключение между событием со временем и событием на весь день отправляет событие целиком |
| `respond` | `api.calendar.events.patch` |
| `import` | `api.calendar.events.import` |
| `delete` | `api.calendar.events.delete` |
| `move` | `api.calendar.events.move` |

Команда `api` проверяет ключ команды `events`, которая делает ту же работу, в том числе для чтения:

| Метод Google | Какой ключ `events` он проверяет дополнительно |
| --- | --- |
| `calendar.events.list`, `instances` | `events.list` |
| `calendar.events.get` | `events.show` |
| `calendar.events.insert`, `quickAdd` | `events.create` |
| `calendar.events.import` | `events.import`, поэтому он спрашивает, как `events import` |
| `calendar.events.patch`, `update` | `events.update` |
| `calendar.events.delete` и изменение на `cancelled` | `events.delete` |
| `calendar.events.move` | `events.move` |

Некоторым вызовам нужен еще один ключ:

- Методу, после которого Google рассылает письма участникам (`--send-updates` со значением кроме `none` или
  `--send-notifications true`), нужен еще и `events.notify`.
- Удалению события или его изменению на `cancelled` нужен еще и `events.delete.series`, если событие повторяется:
  чтобы это узнать, `gcal` сначала читает событие из Google.
- Предоставлению доступа к календарю (`calendar.acl.insert`, `patch`, `update`) нужен еще и `sharing.notify`, если
  вызов не передает `--send-notifications false` (`"sendNotifications": false` в `api call --params`); `gcal` никогда
  не добавляет его за вас. Отзыв доступа (`calendar.acl.delete`) писем не отправляет, поэтому дополнительный ключ ему
  не нужен.

Более общий ключ может сделать эти значения по умолчанию только строже: при `permissions.api allow` и вопрос, и
`deny` остаются. Чтобы изменить одно из них, задайте собственный ключ метода, например
`permissions.api.calendar.calendars.clear ask`. Ключ, который не называет ни одного метода, отклоняется, а
`gcal doctor` показывает такие ключи в файле. `GCAL_READ_ONLY=1` или `--read-only` для одного запуска запрещает любую запись, что бы ни говорили
разрешения. `gcal <profile> mcp serve --permission api=readonly` делает ключ строже только для этого сервера.

## Записи запусков

Команда, которая завершилась ошибкой, сохраняется как запуск для `gcal runs list` и `runs show`. `record_input`
определяет, хранит ли запуск введенные вами слова; это `true`, пока вы не зададите `false`. Секреты скрываются в любом
случае; см. [Безопасность](./security.md).
