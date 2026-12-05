---
title: "Сравнение с другими инструментами"
---

Выберите инструмент для GitHub под то, что должен делать агент: читать ваши тикеты без интернета и без возможности
что-то изменить в GitHub или еще и открывать тикеты и проверять pull request. Таблица показывает для `gthb` и трех
других инструментов, что каждый находит, что может менять и как бережет ваш токен и ваш код.

Отметки `gthb` взяты из его команд, кода и документации и
проверены по gthb 0.1.0 5 декабря 2026 года, а не на живом аккаунте. Они проверяются
заново с каждым выпуском. Отметки других инструментов взяты из их собственной документации и кода, ссылки стоят в
таблице, проверены 3 декабря 2026 года. Ни в один инструмент мы не входили и ничего не проверяли вживую, и инструмент
может уметь больше, чем говорят его страницы.

Инструменты:

- **gthb**: этот инструмент. Хранит выбранные репозитории в локальном хранилище на вашем компьютере, дает операции чтения REST API
  GitHub и никогда не пишет в GitHub. Входит с fine-grained токеном.
- **[GitHub MCP Server](https://github.com/github/github-mcp-server)**: официальный MCP-сервер GitHub (34 926 звезд,
  изменен 2 декабря 2026 года). GitHub запускает его на `api.githubcopilot.com`, или вы запускаете его сами в Docker
  или как программу. Он читает и меняет репозитории, тикеты, pull request и многое другое.
- **[GitHub CLI](https://github.com/cli/cli)**: официальная командная строка GitHub, `gh` (47 442 звезды, изменена
  2 декабря 2026 года). Работает рядом с git: тикеты, pull request, релизы и любой вызов API из терминала.
- **[github-to-sqlite](https://github.com/dogsheep/github-to-sqlite)**: инструмент с открытым кодом, который копирует
  тикеты, pull request, коммиты и релизы в файл SQLite, к которому вы пишете запросы сами (477 звезд, изменен
  11 сентября 2026 года).

GitHub пускает программу по
[personal access token](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens)
или через вход OAuth или GitHub App в браузере. Fine-grained токен можно ограничить одним владельцем, некоторыми
репозиториями и правами только на чтение. Классический токен, который читает закрытые репозитории, может в них и
писать. Copilot и другие ИИ-продукты GitHub в таблицу не входят: это не инструменты, которые вы подключаете к своему
агенту.

✅ да · 🟡 частично · ❌ нет · ➖ нет в документации · n/a неприменимо

## Функции

| Задача | gthb | [GitHub MCP Server](https://github.com/github/github-mcp-server) | [GitHub CLI](https://github.com/cli/cli) | [github-to-sqlite](https://github.com/dogsheep/github-to-sqlite) |
|---|:-:|:-:|:-:|:-:|
| **Найти и прочитать** | | | | |
| Читать тикеты без интернета | ✅ | [❌](https://github.com/github/github-mcp-server/blob/9b7b2007fe2062f6ecc4e39b25404eac60f5f5da/README.md?plain=1#L3-L5) | [❌](https://cli.github.com/manual/gh_issue_list) | [✅](https://github.com/dogsheep/github-to-sqlite/blob/39b22de7a966da9cff5f90e0982fff34948ac412/README.md?plain=1#L53-L57) |
| Найти тикет по словам | ✅ | [✅](https://github.com/github/github-mcp-server/blob/9b7b2007fe2062f6ecc4e39b25404eac60f5f5da/README.md?plain=1#L1129-L1138) | [✅](https://cli.github.com/manual/gh_search_issues) | [🟡](https://github.com/dogsheep/github-to-sqlite/blob/39b22de7a966da9cff5f90e0982fff34948ac412/github_to_sqlite/utils.py#L8-L20) |
| Вывести тикеты по статусу, метке или исполнителю | ✅ | [✅](https://github.com/github/github-mcp-server/blob/9b7b2007fe2062f6ecc4e39b25404eac60f5f5da/README.md?plain=1#L1115-L1127) | [✅](https://cli.github.com/manual/gh_issue_list) | [🟡](https://github.com/dogsheep/github-to-sqlite/blob/39b22de7a966da9cff5f90e0982fff34948ac412/README.md?plain=1#L53-L69) |
| Читать pull request, коммиты и релизы | 🟡 | [✅](https://github.com/github/github-mcp-server/blob/9b7b2007fe2062f6ecc4e39b25404eac60f5f5da/README.md?plain=1#L1532-L1548) | [✅](https://cli.github.com/manual/gh_pr_list) | [✅](https://github.com/dogsheep/github-to-sqlite/blob/39b22de7a966da9cff5f90e0982fff34948ac412/README.md?plain=1#L71-L130) |
| Сделать тикет своей задачей | ✅ | [🟡](https://github.com/github/github-mcp-server/blob/9b7b2007fe2062f6ecc4e39b25404eac60f5f5da/README.md?plain=1#L1080-L1083) | [🟡](https://cli.github.com/manual/gh_issue_edit) | ➖ |
| **Изменить** | | | | |
| Создавать и менять тикеты и pull request | ❌ | [✅](https://github.com/github/github-mcp-server/blob/9b7b2007fe2062f6ecc4e39b25404eac60f5f5da/README.md?plain=1#L1080) | [✅](https://cli.github.com/manual/gh_issue_create) | [❌](https://github.com/dogsheep/github-to-sqlite/blob/39b22de7a966da9cff5f90e0982fff34948ac412/README.md?plain=1#L10-L31) |
| **Агенты и безопасность** | | | | |
| Только читает, что бы ни разрешал токен | ✅ | [🟡](https://github.com/github/github-mcp-server/blob/9b7b2007fe2062f6ecc4e39b25404eac60f5f5da/README.md?plain=1#L1758-L1764) | [❌](https://cli.github.com/manual/gh_issue_create) | [✅](https://github.com/dogsheep/github-to-sqlite/blob/39b22de7a966da9cff5f90e0982fff34948ac412/README.md?plain=1#L242-L246) |
| Не показывает агенту код | ✅ | [❌](https://github.com/github/github-mcp-server/blob/9b7b2007fe2062f6ecc4e39b25404eac60f5f5da/README.md?plain=1#L1499) | [❌](https://cli.github.com/manual/gh_api) | ➖ |
| Токен хранится в системной связке ключей | ✅ | [❌](https://github.com/github/github-mcp-server/blob/9b7b2007fe2062f6ecc4e39b25404eac60f5f5da/README.md?plain=1#L197-L199) | [✅](https://github.com/cli/cli/blob/88e8d7abc3e5b1429f05d6902e7da61b91f23f1b/pkg/cmd/auth/login/login.go#L81-L84) | [❌](https://github.com/dogsheep/github-to-sqlite/blob/39b22de7a966da9cff5f90e0982fff34948ac412/README.md?plain=1#L41-L51) |
| Агент в терминале работает через команды, без MCP | ✅ | n/a | [✅](https://github.com/cli/cli/blob/88e8d7abc3e5b1429f05d6902e7da61b91f23f1b/README.md?plain=1#L16-L26) | [🟡](https://github.com/dogsheep/github-to-sqlite/blob/39b22de7a966da9cff5f90e0982fff34948ac412/README.md?plain=1#L10-L31) |
| **Подготовка** | | | | |
| MCP-сервер | ✅ | [✅](https://github.com/github/github-mcp-server/blob/9b7b2007fe2062f6ecc4e39b25404eac60f5f5da/README.md?plain=1#L3-L5) | ➖ | ➖ |
| Работает из ChatGPT или Claude в браузере | 🟡 | [✅](https://github.com/github/github-mcp-server/blob/9b7b2007fe2062f6ecc4e39b25404eac60f5f5da/README.md?plain=1#L31-L35) | n/a | n/a |
| Несколько аккаунтов, каждый назван в команде | ✅ | ➖ | [🟡](https://cli.github.com/manual/gh_auth_switch) | [🟡](https://github.com/dogsheep/github-to-sqlite/blob/39b22de7a966da9cff5f90e0982fff34948ac412/README.md?plain=1#L61-L63) |

| | gthb | GitHub MCP Server | GitHub CLI | github-to-sqlite |
|---|---|---|---|---|
| Установить | npm, Node 22.16+ или 24+ | для сервера GitHub не нужно, вы добавляете его адрес в ИИ-приложение. Или Docker, или программа, которую вы собираете | Homebrew, пакеты или готовый файл | pip |
| Вход | fine-grained токен только для чтения, один владелец | OAuth в браузере или personal access token | OAuth в браузере или токен | personal access token в файле или переменной окружения |
| Лицензия | Apache-2.0 | MIT | MIT | Apache-2.0 |
| Цена | бесплатно | не указана на его странице | бесплатно | бесплатно |

Заметки к столбцу `gthb`:

- **Вход.** `session start --owner octo-org` принимает fine-grained токен из stdin или скрытого запроса, никогда из
  аргумента, и проверяет его в GitHub, прежде чем сохранить. Классический токен и токен OAuth он отклоняет, потому
  что они могут писать. Токен хранится в системной связке ключей или в закрытом файле на компьютере без нее. См.
  [начните здесь](./index.md#создайте-токен-только-для-чтения).
- **Без интернета.** `sync` копирует тикеты выбранных репозиториев с комментариями, метками, вехами и исполнителями,
  а также каждый README в локальное хранилище WireCat. После первого запуска он читает только то, что изменилось, а
  раз в день находит, что удалили в GitHub. `issues list`, `issues show`, `issues context` и `issues search` читают
  локальное хранилище.
- **Pull request, коммиты и релизы.** `sync` тоже хранит их, без кода и diff, но своих команд, чтобы их читать, у
  `gthb` пока нет. Агент читает их напрямую через группу `api`, поэтому в строке стоит «частично».
- **Ваша задача.** После каждого `sync` каждый открытый тикет, назначенный на вас, становится задачей WireCat и
  закрывается, когда тикет закрыт, удален или перешел к другому. `issues assign octo-org/app#12` делает вашей задачей
  любой другой тикет. Ни то, ни другое ничего не меняет в GitHub.
- **Только чтение.** Ни одна команда не пишет в GitHub. В группе `api` только операции чтения GitHub.
- **Без кода.** Группа `api` не включает операции, которые возвращают содержимое файлов, архивы, gist, логи или поиск
  по коду, и убирает из каждого ответа diff, текст отчета check run и секреты. Единственный файл, текст которого
  хранит `sync`, это README каждого репозитория.
- **Группа api.** В `gthb <profile> api` по одной команде на каждую оставленную операцию чтения, у каждой свои флаги
  и справка. `gthb skill show api` перечисляет их по группам.
- **ChatGPT или Claude в браузере.** `mcp serve --http` отдает инструмент за туннелем, который вы сами настраиваете и
  держите запущенным, поэтому в строке стоит «частично».
- **Несколько аккаунтов.** Каждая команда начинается с профиля, имени, которое вы выбираете для одного аккаунта и
  одного владельца. Профиль никогда не подставляется сам, даже единственный. См. [как пользоваться](./usage.md).

Заметки к другим столбцам:

- **github-to-sqlite в терминале.** Агент может запускать его команды, но отвечает запросами к файлу SQLite сам, без
  собственных команд поиска и списков, поэтому в строке стоит «частично». По той же причине поиск и списки тикетов у
  него частичные: он строит таблицу тикетов с полнотекстовым индексом, к которой вы обращаетесь через SQL или
  Datasette.
- **GitHub CLI, GitHub MCP Server и ваша задача.** Оба могут назначить тикет на вас в самом GitHub, через
  `gh issue edit --add-assignee @me` или `issue_write` сервера. Тикет меняется для всех, кто его видит, а задачи рядом
  с остальной вашей работой не появляется, поэтому в строке стоит «частично».
- **GitHub CLI и только чтение.** У `gh` нет режима только для чтения, он пишет все, что разрешает его токен. Читать
  и только читать его оставляет лишь токен с правами только на чтение.
- **GitHub MCP Server и связка ключей.** Его локальный сервер держит вход OAuth только в памяти, а personal access
  token кладется в переменную окружения в настройках вашего MCP-клиента.

## Когда другой инструмент подходит лучше

- **GitHub MCP Server**: агент должен еще и менять GitHub, например открывать тикеты, проверять pull request или
  запускать workflow, или вам нужны ChatGPT или Claude в браузере без запуска чего-либо на компьютере.
- **GitHub CLI**: вы работаете рядом с git и хотите из терминала переключиться на pull request, выпустить релиз или
  вызвать любую часть API, с записью.
- **github-to-sqlite**: вам нужна история многих репозиториев в одном файле SQLite, чтобы писать к ней SQL или
  смотреть ее в Datasette, без подключения агента.

Если `gthb` подходит, начните с [установки](./installation.md). Чтобы работать с агентом, см.
[как пользоваться](./usage.md).
