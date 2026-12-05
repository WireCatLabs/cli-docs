---
title: "Как пользоваться"
---

Находите тикет за вопросом, смотрите, что еще открыто в репозитории, и читайте README, из терминала или попросив
агента своими словами. Агент запускает те же команды, поэтому каждый пример здесь можно дать ему и как просьбу.

Тикеты, комментарии и README берутся из копии на вашем компьютере, поэтому списки и поиск отвечают сразу, даже без
сети. Pull request, коммиты и релизы читаются с GitHub, когда вы о них спрашиваете. Нужен профиль, в который вы вошли
с токеном, как показывает [установка](./installation.md).

**На этой странице:**

1. [Сначала профиль](#the-profile-comes-first)
2. [Выберите репозитории и скопируйте их](#choose-repositories-and-copy-them)
3. [Найдите тикеты](#find-issues)
4. [Прочитайте один тикет](#read-one-issue)
5. [README](#readmes)
6. [Pull request, коммиты и релизы](#pull-requests-commits-and-releases)
7. [Вывод для скриптов](#output-for-scripts)
8. [Агенты](#agents)

## Сначала профиль

Профиль это имя, которое вы выбираете для одного владельца на GitHub, например `work`. Это первое слово каждой
команды, которой нужен аккаунт:

```sh
gthb work issues list
```

`GTHB_PROFILE=work` делает то же для одного сеанса оболочки. Профиль никогда не подставляется сам, даже
единственный: команда без него останавливается с кодом выхода 2 и показывает профили на этом компьютере.

Один профиль читает одного владельца, пользователя или организацию, потому что fine-grained токен читает репозитории
одного владельца. Для личных репозиториев и репозиториев компании войдите в два профиля.

## Выберите репозитории и скопируйте их

`gthb` копирует только те репозитории, которые вы выбрали:

```sh
gthb work repos add octo-org/app
gthb work repos add octo-org/docs
gthb work repos list
gthb work sync
```

`repos add` проверяет у GitHub, что токен может читать репозиторий, прежде чем его запомнить. `repos remove`
перестает копировать репозиторий: его тикеты уходят из списков и поиска и возвращаются, когда вы снова его добавите.

`sync` копирует тикеты с их комментариями, метками, вехами и исполнителями, а также README каждого репозитория. Затем
он копирует pull request с их ревью и комментариями, коммиты, ветки, теги и релизы. Pull request читаются целиком при
первой синхронизации. Коммиты начинаются с последних 30 дней, и каждая следующая синхронизация уходит еще на 30 дней
назад, до 90. Каждый следующий `sync` берет только изменения, а неизмененный README не тратит ваш лимит запросов.

`gthb` отправляет не больше 60 запросов в минуту, поэтому вашему собственному `gh` и другим инструментам остается
часть лимита GitHub. Большой первый `sync` останавливается до своего лимита времени и говорит об этом через
`complete: false`. Запустите `sync` снова, и он продолжит с того места, где остановился. Репозиторий, в котором GitHub
отказал, называется в `gaps`, а остальные синхронизируются.

`gthb work status` показывает последнюю синхронизацию и то, что ждет своей очереди.

## Найдите тикеты

```sh
gthb work issues search login token                    # every word, in any order
gthb work issues search "why does the session expire?"
gthb work issues list type:unstarted                   # open issues
gthb work issues list type:completed label:bug
gthb work issues list assignee:none team:"octo-org/app"  # nobody assigned, one repository
```

`issues search` ищет в тикетах и комментариях копии. Должно совпасть каждое слово, в любой форме, а слова в кавычках
остаются вместе, как фраза. После `sync --embed` он находит тикеты еще и по смыслу, с помощью модели эмбеддингов,
которая уже есть на вашем компьютере.

`issues list` сужает список по полям. `gthb` использует те же поля, что и другие трекеры WireCat, поэтому у некоторых
на GitHub другие имена:

| Поле | На GitHub | Пример |
| --- | --- | --- |
| `team:` | репозиторий, в кавычках | `team:"octo-org/app"` |
| `sprint:` | веха | `sprint:"v2.4"` |
| `type:` | открыт или закрыт | `type:unstarted` для открытых, `type:completed`, `type:canceled` (закрыт как не запланированный) или `type:duplicate` |
| `label:` | метка | `label:bug` |
| `assignee:` | логин первого исполнителя | `assignee:octocat` или `assignee:none` |

Списки показывают сначала самые свежие изменения, по 50 строк на страницу. `--limit` и `--page` ведут дальше.
`labels list`, `milestones list` и `users list` показывают значения, которые принимают поля. `states list` показывает
четыре статуса каждого репозитория, а `projects list` для GitHub пуст.

Открытые тикеты, назначенные на вас, при каждом `sync` становятся вашими задачами WireCat и закрываются, когда тикет
закрыт или перешел к кому-то другому. `issues assign octo-org/app#15` делает любой тикет вашей задачей. На GitHub это
ничего не меняет.

## Прочитайте один тикет

```sh
gthb work issues show octo-org/app#12
gthb work issues context octo-org/app#12
```

`issues show` показывает тикет с его статусом, исполнителем и комментариями. `issues context` дает то, что нужно
агенту, чтобы ответить о тикете: сам тикет, последние комментарии, веху и метки, а также список `missing` того, чего в
копии нет, например pull request, которые закрывают тикет, и его история событий.

## README

```sh
gthb work repos show octo-org/app                      # description, topics, default branch and README
gthb work documents list
gthb work search "release checklist"                   # the READMEs, by words
```

README каждого выбранного репозитория становится в копии документом с id, который показывает `documents list`,
например `readme-101`. `documents show readme-101` печатает его, а
`documents export readme-101 --output app-readme.md` записывает его в файл Markdown. README можно пометить тегом,
написать о нем заметки и сохранить то, что вы из него узнали, как перечисляет `gthb commands` в разделах `tags`,
`notes` и `memories`.

## Pull request, коммиты и релизы

`sync` хранит pull request, ревью, коммиты и релизы в хранилище WireCat на вашем компьютере, но команды, которая
показывает их оттуда, у `gthb` нет. Чтобы прочитать их, используйте группу `api`: она спрашивает GitHub напрямую, по
одной команде на каждую операцию чтения GitHub, и ей нужна сеть.

```sh
gthb work api list                                     # every operation, without calling GitHub
gthb skill show api                                    # the operations by group, with their commands
gthb work api pulls list --owner octo-org --repo app --state open
gthb work api repos list-releases --owner octo-org --repo app
```

`gthb work api list` и `gthb skill show api` называют команды для pull request, ревью, коммитов и релизов, а `--help`
после команды показывает ее параметры, например `--owner octo-org` и `--repo app`. Группа `api` только читает и не
включает все, что возвращает код или секрет, как перечислено в разделе
[безопасность](./security.md#what-the-api-group-leaves-out).

## Вывод для скриптов

Каждая команда, кроме `mcp serve` на stdin и stdout, принимает `--json` и печатает одно значение JSON в stdout.
Ошибки идут в stderr тоже в JSON, с кодом, по которому можно ветвиться. Коды перечислены в
[справочнике команд](./commands.md#exit-codes).

## Агенты

`gthb skill install` кладет навык инструмента туда, где его ищут Claude Code, Codex, Gemini CLI и OpenClaw. Агент с
терминалом потом сам запускает `gthb`. `gthb skill install --for hermes` еще и добавляет эту папку в настройки
Hermes Agent, поэтому простой `skill install` Hermes не трогает.

Приложение без терминала, например Claude Desktop или Cursor, подключается через MCP. `mcp config` печатает запись,
которую нужно вставить в его настройки, а `mcp add` так же настраивает Claude Code или Codex:

```sh
gthb work mcp config                                   # the entry for Claude Desktop, Cursor and others
gthb work mcp add claude-code --allow-writes           # or codex
gthb work mcp check                                    # the tools the agent gets
```

`gthb` только читает GitHub, поэтому агент через MCP ничего там не изменит. Но он может писать в копию на вашем
компьютере, например заметки и теги, поэтому `mcp add` просит `--allow-writes`. Чтобы закрыть агенту живой API,
запретите группу: `gthb work config set permissions.api deny`.

Для ChatGPT и Claude в браузере нужен ваш собственный туннель к этому компьютеру, например Tailscale Funnel, и его
публичный адрес. `gthb work mcp server start --public-url` с этим адресом отдает профиль на `127.0.0.1` за
туннелем. Браузерное приложение входит по одноразовому коду, который печатает команда. `mcp server status` показывает
адрес, код входа и вошедшие приложения, `mcp server stop` останавливает сервер, а `gthb work mcp revoke` завершает
все входы.
