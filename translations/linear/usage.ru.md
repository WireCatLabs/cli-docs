---
title: "Как пользоваться"
---

Смотрите, над чем работает команда, находите тикет за вопросом и двигайте его дальше, из терминала или попросив
агента своими словами. Агент запускает те же команды, поэтому каждый пример здесь можно дать ему и как просьбу.

Тикеты берутся из копии вашего рабочего пространства на вашем компьютере, поэтому списки и поиск отвечают сразу, даже
без сети. Изменение сначала уходит в Linear, в пределах вашего ключа и [разрешений](./permissions.md) профиля.
Нужен профиль, в который вы вошли с ключом Linear, как показывает [установка](./installation.md).

**На этой странице:**

1. [Сначала профиль](#the-profile-comes-first)
2. [Скопируйте рабочее пространство](#copy-your-workspace)
3. [Найдите тикеты](#find-issues)
4. [Спринты, проекты и команды](#sprints-projects-and-teams)
5. [Измените тикет](#change-an-issue)
6. [Ваши тикеты как задачи](#your-issues-as-tasks)
7. [Документы Linear](#linear-documents)
8. [Вывод для скриптов](#output-for-scripts)
9. [Агенты](#agents)

## Сначала профиль

Профиль это имя, которое вы выбираете для одного аккаунта Linear, например `work`. Это первое слово каждой команды,
которой нужен аккаунт:

```sh
lnr work issues list
```

`WCLINEAR_PROFILE=work` делает то же для одного сеанса оболочки. Профиль никогда не подставляется сам, даже
единственный: команда без него останавливается с кодом выхода 2 и показывает профили на этом компьютере.

## Скопируйте рабочее пространство

```sh
lnr work sync
```

Первый `sync` копирует команды, пользователей, статусы, метки, проекты, вехи, спринты, тикеты и комментарии, которые видит
ваш ключ. Каждый следующий `sync` берет только изменения. Раз в день он еще находит, что удалили в Linear, и его ответ
говорит, когда будет следующая проверка. `sync --rescan` копирует все заново.

Долгий первый `sync` останавливается до своего лимита времени и говорит об этом. Запустите `sync` снова, и он
продолжит с того места, где остановился.

## Найдите тикеты

```sh
lnr work issues list type:started                  # in progress
lnr work issues list label:Bug assignee:none       # bugs nobody has
lnr work issues list type:open due:2026-12-04      # open and due that day
lnr work issues list assignee:anna project:billing # a first name or part of a name is enough
lnr work issues show ENG-12                        # one issue with its state, assignee and comments
lnr work issues search invoice currency            # every word, in any order
lnr work issues search "why do refunds round wrong?"
```

`issues search` ищет в тикетах, проектах и комментариях копии. Должно совпасть каждое слово, в любой форме, а слова в
кавычках остаются вместе, как фраза. После `sync --embed` он находит тикеты еще и по смыслу, с помощью модели
эмбеддингов, которая уже есть на вашем компьютере.

Списки показывают сначала самые свежие изменения, по 50 строк на страницу. `--limit` и `--page` ведут дальше.

## Спринты, проекты и команды

Спринты в Linear называются циклами.

```sh
lnr work sprints list                              # each team's sprints: number, start and end
lnr work issues list sprint:none                   # issues in no sprint
lnr work projects list                             # status, lead, teams and target date
lnr work milestones list project:billing           # a project's milestones
lnr work teams list
lnr work users list
```

`states list` и `labels list` показывают названия, которые принимают `issues create` и `issues update`.

## Измените тикет

```sh
lnr work issues create --title "Export invoices as CSV" --team ENG --label Bug
lnr work issues update ENG-12 --status Done
lnr work issues update ENG-12 --assignee anna@example.com --priority high
lnr work issues update ENG-12 --add-label Bug --due 2026-12-10 --milestone Beta
lnr work issues comments create ENG-12 --text "Fixed in the next release"
lnr work milestones create --title Beta --project billing --due 2026-12-20
```

Каждое изменение уходит в Linear, а копия потом сохраняет ответ Linear. То, что вы не указали, сохраняет свое
значение. Статус, метку, проект или команду называйте так, как их показывает Linear.

Изменение тикета выполняется без вопроса, если вы не поставили его разрешение на `ask`. `--dry-run` показывает каждое
поле до и после изменения и какие разрешения оно проверяет, и ничего не отправляет. Имя или id, которых нет в Linear,
дают ошибку уже на этом шаге. Назначить тикет кому-то кроме вас
нельзя, пока вы не разрешите `issues.assign-others`, как показывают [разрешения](./permissions.md).

## Ваши тикеты как задачи

Открытые тикеты, назначенные на вас, при каждом `sync` становятся вашими задачами WireCat. Задача закрывается, когда
ее тикет выполнен, отменен, оказался дубликатом, удален или перешел к кому-то другому.

Чтобы следить за чужим тикетом, сделайте его своей задачей вручную:

```sh
lnr work issues assign ENG-15 --due 2026-12-01
```

В Linear это ничего не меняет. Каждый `sync` держит ключ и заголовок задачи актуальными.

## Документы Linear

`sync` копирует документы Linear только из проектов, которые вы выбрали:

```sh
lnr work folders add linear:all                    # the documents of every project
lnr work folders add linear:elsewhere              # documents outside any project
lnr work sync
lnr work documents list
lnr work search "release checklist"
lnr work changes --since 7d                        # documents added, changed or removed
```

`folders add` принимает и id одного проекта, а `folders remove` перестает копировать проект. `search` находит
документы по словам, а после индексации и по смыслу. `documents show` печатает один документ, а
`documents export --output release.md` записывает его в файл Markdown.

`documents create` создает документ в Linear и отвечает ссылкой на него. `documents update` заменяет его текст или
заголовок:

```sh
lnr work documents create --title "Release notes" --project billing --text - < notes.md
```

## Вывод для скриптов

Каждая команда, кроме `mcp serve` на stdin и stdout, принимает `--json` и печатает одно значение JSON в stdout.
Ошибки идут в stderr тоже в JSON, с кодом, по которому можно ветвиться. Коды перечислены в
[справочнике команд](./commands.md#exit-codes).

## Агенты

`lnr skill install` кладет навык инструмента туда, где его ищут Claude Code, Codex, Gemini CLI и OpenClaw. Агент с
терминалом потом сам запускает `lnr`. `lnr skill install --for hermes` еще и добавляет эту папку в настройки
Hermes Agent, поэтому простой `skill install` Hermes не трогает.

Приложение без терминала, например Claude Desktop или Cursor, подключается через MCP. `mcp config` печатает запись,
которую нужно вставить в его настройки, а `mcp add` так же настраивает Claude Code или Codex:

```sh
lnr work mcp config                                # the entry for Claude Desktop, Cursor and others
lnr work mcp add claude-code --allow-writes        # or codex
```

Через MCP у терминала никого нет, чтобы ответить, поэтому запись на уровне `ask` выполняется. Прочитайте
[MCP](./mcp.md) и [разрешения](./permissions.md), прежде чем подключать приложение.
