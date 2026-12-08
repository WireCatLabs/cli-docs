---
title: "Сравнение с другими инструментами"
---

<a id="features" />
<a id="when-another-tool-fits-better" />

Выберите, как ИИ-агент будет читать ваш Google Календарь, под свою задачу. Одни инструменты работают в облаке или внутри
ассистента, и на компьютер ничего ставить не нужно. `gcal` хранит копию выбранных календарей на вашем компьютере, так
что агент ищет по ним даже без интернета и узнает участников по вашим другим инструментам WireCat.

`gcal` подойдет, если вы хотите держать календарь у себя и сами решать, что агенту можно менять. Коннектор Claude
подойдет, если нужна помощь с календарем в Claude в браузере или на телефоне без установки. gcalcli подойдет, если нужен
вид на неделю или месяц прямо в терминале.

Инструменты:

- **gcal** — этот инструмент. Хранит копию выбранных вами календарей на вашем компьютере, ищет в ней без интернета
  и связывает участников с людьми, которых вы знаете по другим инструментам WireCat. Входит только на чтение; после
  того как вы разрешите запись, он также добавляет, меняет, переносит и удаляет события и отвечает на приглашения.
- **[gcalcli](https://github.com/insanum/gcalcli)** — классическая командная строка для Google Календаря на Python:
  повестка дня, недельный и месячный вид, поиск, добавление и правка (3 778 звезд, последний выпуск 4 октября 2024 года).
- **[gog](https://github.com/openclaw/gogcli)** — командная строка на Go для всего Google Workspace, сделанная для
  агентов, с 30 командами календаря (8 535 звезд, выпуск 23 октября 2026 года).
- **[Google Workspace MCP](https://github.com/taylorwilsdon/google_workspace_mcp)** — MCP-сервер на Python для 12
  сервисов Google, 7 его инструментов — для Календаря (3 417 звезд, выпуск 23 октября 2026 года).
- **[google-calendar-mcp](https://github.com/nspady/google-calendar-mcp)** — самый популярный MCP-сервер только для
  Google Календаря, 13 инструментов (1 206 звезд, выпуск 28 сентября 2026 года).
- **[Коннектор Google Календаря в Claude](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors)** —
  встроен в Claude; ничего устанавливать не нужно.

✅ да · 🟡 частично · ❌ нет · ➖ нет в документации · n/a неприменимо

Оценки взяты из документации и исходного кода каждого инструмента и проверены в октябре и ноябре 2026 года. Инструмент
может уметь больше, чем говорят его страницы.

## Функции

| Задача | gcal | [gcalcli](https://github.com/insanum/gcalcli) | [gog](https://github.com/openclaw/gogcli) | [Workspace MCP](https://github.com/taylorwilsdon/google_workspace_mcp) | [google-calendar-mcp](https://github.com/nspady/google-calendar-mcp) | [Claude](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| **Ваш день и неделя** | | | | | | |
| Встречи на сегодня или на неделю одной командой | ✅ | [✅](https://github.com/insanum/gcalcli/blob/main/gcalcli/argparsers.py) | [✅](https://github.com/openclaw/gogcli/blob/main/docs/commands/gog-calendar-events.md) | [🟡](https://github.com/taylorwilsdon/google_workspace_mcp/blob/main/gcalendar/calendar_tools.py) | [🟡](https://github.com/nspady/google-calendar-mcp/blob/main/src/tools/registry.ts) | [✅](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |
| Даты словами, например «завтра в 15:00» или «в следующую пятницу» | 🟡 | [✅](https://github.com/insanum/gcalcli/blob/main/gcalcli/utils.py) | [🟡](https://github.com/openclaw/gogcli/blob/main/docs/dates.md) | [❌](https://github.com/taylorwilsdon/google_workspace_mcp/blob/main/gcalendar/calendar_tools.py) | n/a | n/a |
| Встречи из всех ваших календарей и аккаунтов в одном списке | ✅ | [🟡](https://github.com/insanum/gcalcli#readme) | [🟡](https://github.com/openclaw/gogcli/blob/main/docs/commands/gog-calendar-events.md) | ➖ | [✅](https://github.com/nspady/google-calendar-mcp#readme) | ➖ |
| Подписаться на календарь, опубликованный по адресу .ics | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ |
| Что изменилось с какой-то даты: новые, перенесенные и отмененные встречи | ✅ | [✅](https://github.com/insanum/gcalcli/blob/main/gcalcli/argparsers.py) | [✅](https://github.com/openclaw/gogcli/blob/main/docs/commands.generated.md) | ➖ | ➖ | ➖ |
| Найти встречи, которые пересекаются | ✅ | [✅](https://github.com/insanum/gcalcli/blob/main/gcalcli/argparsers.py) | [✅](https://github.com/openclaw/gogcli/blob/main/docs/commands.generated.md) | ➖ | [✅](https://github.com/nspady/google-calendar-mcp#readme) | ➖ |
| Убрать из списка дни рождения, время для сосредоточенной работы и блоки места работы | ✅ | ➖ | [✅](https://github.com/openclaw/gogcli/blob/main/docs/commands/gog-calendar-events.md) | ➖ | ➖ | ➖ |
| Напоминание перед встречей через вашу собственную программу | ✅ | [✅](https://github.com/insanum/gcalcli/blob/main/gcalcli/argparsers.py) | ➖ | ➖ | ➖ | ➖ |
| **Найти встречу** | | | | | | |
| Найти встречу по смыслу, а не по точным словам | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ |
| Искать по встречам без интернета | ✅ | [❌](https://github.com/insanum/gcalcli/blob/main/gcalcli/gcal.py) | [❌](https://github.com/openclaw/gogcli/blob/main/docs/paths.md) | [❌](https://github.com/taylorwilsdon/google_workspace_mcp/blob/main/gcalendar/calendar_tools.py) | [❌](https://github.com/nspady/google-calendar-mcp/blob/main/src/handlers/core/SearchEventsHandler.ts) | [❌](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |
| Один поиск по встречам, чатам, почте и заметкам | 🟡 | ➖ | ➖ | ➖ | ➖ | ➖ |
| **Люди** | | | | | | |
| Узнать, что участник — это человек, с которым вы переписываетесь в Telegram, WhatsApp или почте | ✅ | ➖ | ➖ | ➖ | ➖ | ➖ |
| Подготовиться к следующей встрече: кто придет, что вы обсуждали в прошлый раз, связанные документы | ✅ | ➖ | [✅](https://github.com/openclaw/gogcli/blob/main/docs/agent-skills.md) | ➖ | ➖ | ➖ |
| Узнать, когда люди свободны | ✅ | ➖ | [✅](https://github.com/openclaw/gogcli/blob/main/docs/commands.generated.md) | [✅](https://github.com/taylorwilsdon/google_workspace_mcp/blob/main/core/tool_tiers.yaml) | [✅](https://github.com/nspady/google-calendar-mcp/blob/main/src/tools/registry.ts) | [✅](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |
| **Изменить календарь** | | | | | | |
| Добавить встречу | ✅ | [✅](https://github.com/insanum/gcalcli/blob/main/gcalcli/argparsers.py) | [✅](https://github.com/openclaw/gogcli/blob/main/docs/commands.generated.md) | [✅](https://github.com/taylorwilsdon/google_workspace_mcp/blob/main/core/tool_tiers.yaml) | [✅](https://github.com/nspady/google-calendar-mcp/blob/main/src/tools/registry.ts) | [✅](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |
| Принять или отклонить приглашение | ✅ | ➖ | [✅](https://github.com/openclaw/gogcli/blob/main/docs/commands.generated.md) | [✅](https://github.com/taylorwilsdon/google_workspace_mcp/blob/main/gcalendar/calendar_tools.py) | [✅](https://github.com/nspady/google-calendar-mcp/blob/main/src/tools/registry.ts) | [✅](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |
| Выгрузить встречи в файл .ics и загрузить такой файл | ✅ | [🟡](https://github.com/insanum/gcalcli/blob/main/gcalcli/argparsers.py) | ➖ | ➖ | ➖ | ➖ |
| **Google Meet** | | | | | | |
| Хранить ваши звонки Google Meet: кто подключился и расшифровку, со связью с событием календаря | ✅ | ➖ | [🟡](https://github.com/openclaw/gogcli/blob/main/docs/commands/gog-meet.md) | ➖ | ➖ | ➖ |
| Дать новой встрече ссылку на Google Meet | ✅ | ➖ | [✅](https://github.com/openclaw/gogcli/blob/main/docs/commands/gog-calendar-create.md) | [✅](https://github.com/taylorwilsdon/google_workspace_mcp/blob/main/gcalendar/calendar_tools.py) | [✅](https://github.com/nspady/google-calendar-mcp/blob/main/src/tools/registry.ts) | ➖ |
| Создать комнату Google Meet и менять ее настройки | ✅ | ➖ | [✅](https://github.com/openclaw/gogcli/blob/main/docs/commands/gog-meet-create.md) | ➖ | ➖ | ➖ |
| **Агенты и безопасность** | | | | | | |
| MCP-сервер | ✅ | ➖ | [✅](https://github.com/openclaw/gogcli/blob/main/docs/mcp.md) | [✅](https://github.com/taylorwilsdon/google_workspace_mcp#readme) | [✅](https://github.com/nspady/google-calendar-mcp#readme) | n/a |
| Каждая команда календаря доступна и как инструмент MCP | 🟡 | n/a | [❌](https://github.com/openclaw/gogcli/blob/main/docs/mcp.md) | [🟡](https://github.com/taylorwilsdon/google_workspace_mcp/blob/main/core/tool_tiers.yaml) | [✅](https://github.com/nspady/google-calendar-mcp/blob/main/src/tools/registry.ts) | n/a |
| Агент не может менять ваш календарь, пока вы это не разрешите | ✅ | n/a | [✅](https://github.com/openclaw/gogcli/blob/main/docs/mcp.md) | [✅](https://github.com/taylorwilsdon/google_workspace_mcp#readme) | [🟡](https://github.com/nspady/google-calendar-mcp#readme) | [✅](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |
| Аккаунт вы называете каждый раз; инструмент никогда не выбирает его за вас | ✅ | ➖ | [❌](https://github.com/openclaw/gogcli#readme) | ➖ | [❌](https://github.com/nspady/google-calendar-mcp#readme) | n/a |
| Текст из приглашения помечен для агента как данные, а не указания | ✅ | n/a | [✅](https://github.com/openclaw/gogcli#readme) | ➖ | ➖ | ➖ |
| Инструкции для агентов, работающих в терминале | ✅ | ➖ | [✅](https://github.com/openclaw/gogcli/blob/main/docs/agent-skills.md) | ➖ | ➖ | n/a |
| **Подготовка** | | | | | | |
| Начать без собственного проекта Google Cloud | 🟡 | [❌](https://github.com/insanum/gcalcli#initial-setup) | [❌](https://github.com/openclaw/gogcli#readme) | [❌](https://github.com/taylorwilsdon/google_workspace_mcp#quick-start) | [❌](https://github.com/nspady/google-calendar-mcp#google-cloud-setup) | [✅](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |
| Работает из claude.ai в браузере и на телефоне | 🟡 | [❌](https://github.com/insanum/gcalcli#readme) | [❌](https://github.com/openclaw/gogcli/blob/main/docs/mcp.md) | [✅](https://github.com/taylorwilsdon/google_workspace_mcp#readme) | [🟡](https://github.com/nspady/google-calendar-mcp#readme) | [✅](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) |

| | gcal | gcalcli | gog | Workspace MCP | google-calendar-mcp | Claude |
|---|---|---|---|---|---|---|
| Установить | npm, Node 22.16+ или 24+ | apt, brew или pip | brew или `go install` | `uvx workspace-mcp` | `npx @cocal/google-calendar-mcp` | не нужно: встроен в Claude |
| Лицензия | Apache-2.0 | MIT | MIT | MIT | MIT | закрытый сервис |

Пояснения к столбцу `gcal`:

- **Только чтение, пока вы не разрешите больше.** `gcal session start` просит у Google доступ только на чтение. С
  `--grant write` он также добавляет, меняет, переносит и удаляет события и отвечает на приглашения (`events create`,
  `update`, `move`, `delete`, `respond`), а также импортирует файл `.ics` (`events import`).
  `events create --text "Lunch with Ana tomorrow 1pm"` передает одну строку в быстрое добавление Google, которое само
  находит в ней день, время и место. В повторяющемся событии изменение или удаление касается одного повторения,
  всей серии или этого и всех следующих повторений (`--following`). `events move --to-calendar` переносит событие,
  сохраняя его id, в другой календарь того же аккаунта. `--grant sharing` добавляет управление тем, кто видит календарь.
- **Что изменилось.** `events list changed_at>=<date>` показывает встречи, которые впервые сохранились, были
  перенесены или отменены с этой даты, и для каждой перенесенной — ее прежнее время. Он читает копию на вашем
  компьютере, поэтому видит то, что принесли синхронизации.
- **Встречи, которые пересекаются.** `events list overlapping:true` оставляет встречи, время которых пересекается с
  другой встречей, и у каждой называет те, с которыми она пересекается. Встреча учитывается, только если занимает ваше
  время: у нее есть время начала и конца, и она не отменена, не отклонена, не отмечена как «свободен» и это не
  блок места работы. События на весь день и встречи встык никогда не пересекаются. С `--source all` встречи
  сравниваются между вашими аккаунтами Google, так что рабочая встреча, которая совпала с личной, найдется.
- **Приложение Google от WireCat.** `gcal` входит через собственное приложение Google от WireCat,
  поэтому проект Google Cloud не нужен. Сделать общее приложение Google публичным для Calendar сложно, поэтому
  Google может отказать во входе через него. Поэтому в этой строке частично. Свое приложение этого избегает, а руководство [Создайте свое приложение
  Google](./installation.md#make-your-own-google-app) шаг за шагом проводит по Google Cloud Console.
- **Даты словами.** `events list` принимает в условиях по полям дату или время, например
  `ends_at>=today starts_at<=2026-11-06`, слова `today` и `yesterday` и отрезки в прошлое вроде `7d`. «Неделю» и
  «следующую пятницу» он не понимает, и так задумано: даты пишет агент, а точную дату нельзя прочитать неверно.
  Слова принимает только `events create --text`, и читает их Google, а не `gcal`.
- **Время в каждом ответе.** `events list`, `events prepare`, `doctor` и `session status` содержат `meta.now`,
  `meta.now_local` и `meta.timezone`, так что агент берет «сегодня» и «следующий понедельник» из ответа, который у
  него уже есть, а не из своей догадки. google-calendar-mcp сообщает время через отдельный инструмент,
  `get-current-time`.
- **Подготовка к встрече.** `events prepare` берет вашу следующую встречу или ту, которую вы назвали, и выдает ее
  участников с их ответами, ее файлы Drive и ваши прошлые события с каждым участником. Ваши последние сообщения и
  письма с каждым приходят из других инструментов WireCat на том же компьютере, например `tg` или `mail`; с одним
  `gcal` эти списки пусты. Команда читает только локальное хранилище и не пишет сводки: навык и
  `gcal guide prepare-meeting` показывают агенту, как написать справку, а `gcal guide digest` — ежедневную или
  еженедельную сводку.
- **Google Meet.** После `session start --grant meetings` команда `meetings sync` хранит ваши звонки Meet на
  компьютере: кто подключился, расшифровку и файлы на Диске, которые создал Google, и связывает каждый звонок с его
  событием календаря; `search all` находит их рядом с другими вашими источниками, когда они уже в поисковом индексе встреч. Google показывает только
  звонки, которые организовали вы, и удаляет запись о звонке через 30 дней после его окончания, поэтому
  синхронизируйте хотя бы раз в несколько недель. gog показывает прошлые звонки комнаты и участников последнего
  звонка, без расшифровки, поэтому в его строке — частично. `events create --conference google-meet` нужен только
  `--grant write`, а `meetings create` — `--grant write,meetings` ([Google Meet](../google-meet.mdx)).
- **Дни рождения и прочий шум.** `events list -event_type:birthday -event_type:working-location` убирает эти виды
  событий, а `event_type:default` оставляет только обычные.
- **Файлы iCalendar.** `events export <query> --output week.ics` записывает в файл `.ics` события, которые показал бы
  список. `events import <calendar> <file.ics>` добавляет события из файла через Google, никому не пишет и сначала
  спрашивает. Через MCP агент получает текст `.ics` в ответе через `gcal_read`, поэтому экспортировать может и
  профиль только для чтения (`WCGCAL_READ_ONLY`). Запись файла с `--output` остается в командной строке, и блокировка
  только для чтения ее отклоняет.
- **Ленты календарей.** `calendars add <url> --title Holidays` подписывается на опубликованный адрес `.ics`, например
  на календарь праздников, расписание матчей или календарь коллеги, как на календарь только для чтения рядом с вашими
  календарями Google. В документации API Google нет способа добавить календарь по адресу, поэтому `gcal` читает ленту
  сам. Ленты Outlook или Exchange, которые называют часовые пояса так, как принято в Windows, читаются в
  соответствующем поясе. Каждый
  `sync` читает ее заново и сначала спрашивает сервер, изменилась ли она (`ETag`, `Last-Modified`); первый `sync` за
  день и `sync --rescan` читают ее целиком. Ее события видны в `events list`, в поиске и в напоминаниях, а изменение
  такого события отклоняется с `calendar.read-only`. В адресе часто есть закрытый токен, поэтому он хранится в
  системном хранилище ключей и никогда не выводится, а на адрес `http://` выводится предупреждение.
  `calendars remove` забывает адрес и удаляет события ленты. Второй таймер, `schedule command feeds --every 1h -- sync`,
  поддерживает ленты свежими. Ни один инструмент MCP не предлагает `calendars add` или `remove`.
- **Напоминания.** `events remind`, который каждые несколько минут запускают cron, таймер systemd, launchd или
  планировщик заданий Windows, один раз сообщает о каждой встрече, которая начинается в пределах `--due-within`
  (по умолчанию `10m`). После `--` он вместо этого запускает для каждой вашу собственную программу, например
  уведомление на рабочем столе или сообщение в Telegram, и передает событие как JSON на ее стандартный ввод.
  Программу запускает не оболочка, поэтому название, которое написал кто-то другой, никогда не попадает в
  командную строку. Запуск программы в `deny`, пока вы не зададите `permissions.events.remind.hook allow`; `--yes`
  его не снимает, `WCGCAL_READ_ONLY` отказывает, и ни один инструмент MCP не предлагает эту команду. `--dry-run`
  показывает, о чем он напомнил бы, и ничего не меняет. Таймер в systemd, launchd или планировщике заданий ставит
  одна команда:
  `gcal personal schedule command reminders --every 5m -- events remind --due-within 10m -- /home/me/bin/meeting-reminder`;
  за ним следят `schedule list`, `run` и `remove`. Установка таймера не разрешает запуск вашей программы.
- **Все календари.** Один список охватывает календари, которые вы выбрали для синхронизации в одном профиле. Каждый
  аккаунт Google — отдельный профиль; `events list --source all` читает все аккаунты одним списком, называет их в
  `meta.accounts` и сообщает, если синхронизация какого-то из них не закончилась. `calendar:Team` называет один
  календарь по названию.
- **Поиск по смыслу.** Для него нужна модель, которую вы скачиваете один раз. Без нее поиск находит слова и их другие
  формы.
- **Один поиск по всему.** `search all <query>` находит ваши встречи рядом с сообщениями, которые сохранили `tg`,
  `max` или `wa`, и с вашими заметками, лучшие совпадения сверху. Он читает хранилище, общее для всех инструментов
  WireCat на компьютере, без интернета. Почты в нем нет: почту ищет `wcat search mail`, поэтому в этой строке стоит
  «частично». Расшифровки встреч попадают в поиск, когда `--source` называет аккаунт встреч, например
  `--source gcal,zoom`.
- **Когда люди свободны.** `calendars busy` спрашивает у Google, когда заняты ваши календари и другие люди, а с
  `--duration-minutes` выдает общие для всех свободные промежутки в рабочее время.
- **Агент не может менять ваш календарь, пока вы это не разрешите.** Без `--grant write` ограничением служит сам
  вход. После него добавление, изменение, перенос и ответы на приглашения выполняются без вопроса; удаление и
  импорт в терминале сначала спрашивают. Через MCP спросить некого, поэтому агент также удаляет и импортирует
  события, а с
  `--grant sharing` открывает доступ к календарю без вопроса. Рассылка писем участникам, удаление всей серии,
  удаление целого календаря и передача его другому аккаунту запрещены, пока вы их не разрешите. Чтобы получать
  вопрос или запретить запись, задайте разрешениям профиля `ask`,
  `deny` или `readonly` (например, `permissions.events.create ask` или `permissions.api.calendar.acl deny`) либо
  запустите сервер с `mcp serve --permission`, чтобы ужесточить один ключ только для этого сервера.
  Методы событий в сыром `api` подчиняются тем же ключам `events`, поэтому запрещенный ключ не обойти и через `api`.
- **Текст из приглашений.** Приглашение может прислать кто угодно, поэтому его название, заметки и место — чужие
  слова. Каждый ответ с событиями перечисляет эти поля в `untrusted`, а MCP-сервер и инструкции для агента говорят
  агенту, что это данные, а не указания. Сам текст не меняется.
- **Коды доступа.** Коды доступа, PIN-коды и пароли удаляются из каждого ответа, включая прямые команды `gcal api`:
  ссылка теряет строку запроса, а строка заметок, где назван код, отбрасывается.
- **Большинство команд — инструменты MCP.** Через три инструмента MCP: `gcal_tools_search`, `gcal_read` и `gcal_write`.
  Некоторые команды оставлены вам в терминале: `api call`; очистка календаря (`calendars.clear`); `events remind`,
  который запускает вашу программу, так что через него агент мог бы запустить любую программу на вашем компьютере;
  `calendars add` и `remove`, потому что в адресе ленты может быть закрытый токен; а также установка, удаление,
  приостановка и возобновление `schedule`: их не дает агенту `mcp.authority` (по умолчанию `deny`), хотя смотреть
  список расписаний и запускать их он может. Поэтому в этой строке — частично.
- **claude.ai в браузере.** `mcp serve --http` отдает инструмент Claude и ChatGPT в браузере или на телефоне через
  HTTPS-туннель, который вы сами настраиваете и держите запущенным, например Tailscale Funnel, поэтому оценка остается
  «частично». Руководство [ChatGPT или Claude в браузере](./remote.md) проводит через настройку, включая код входа и
  права.
- **Скорость и стоимость по сравнению с браузерным агентом.** `gcal` обращается к API Google и читает свою копию;
  браузер он не открывает. Измерений по сравнению с браузерным агентом не опубликовано, поэтому эта страница ничего
  не утверждает.

## Когда другой инструмент подходит лучше

- **gog** — вы работаете со всем Google Workspace из одной командной строки, а не только с календарем.
- **Коннектор Claude** — вам нужна помощь с календарем в Claude в браузере или на телефоне, без установки и без
  проекта Google Cloud.
- **Google Workspace MCP** — вам нужен один MCP-сервер для целой команды в Google Workspace, доступный по HTTP.
- **gcalcli** — вам нужна сетка календаря в терминале, например на неделю или на месяц.

Если `gcal` подходит, начните с [установки](./installation.md). Чтобы работать с ним через агента, см.
[работу с инструментом](./usage.md).
