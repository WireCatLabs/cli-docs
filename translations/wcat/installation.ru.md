---
title: "Установка"
---

Установите wcat за несколько минут и проверьте, что он запускается. Установка нигде не выполняет вход, не
запускает фоновую службу и не читает ваши заметки или почту. wcat читает папку, только после того как вы ее добавили и
запустили `wcat sync`. Синхронизация по таймеру включается отдельно: `wcat jobs start`.

Нужен Node.js, программа, которая запускает wcat, на Linux. pnpm или npm скачивает пакет **`@wirecat/wirecat`** и добавляет
на компьютер команду **`wcat`**. Затем навык, короткий набор инструкций, объясняет ИИ-агенту, как пользоваться wcat.
wcat хранит текст в локальном хранилище. Это один файл базы данных на вашем компьютере, общий с
[tg](https://github.com/WireCatLabs/tg-cli), [max](https://github.com/WireCatLabs/max-cli) и другими инструментами
WireCat.

**На этой странице:**

1. Что нужно для работы
2. Установка
3. Первый запуск
4. Windows
5. Из исходников
6. Где лежат файлы
7. Обновление
8. Удаление
9. Разработка
10. Дальше

## Что нужно для работы

- **Node.js 22.16+ (ветка 22.x) или 24+**, с pnpm или npm. Node.js 23 не поддерживается. Если его нет, попросите агента помочь или скачайте с [nodejs.org](https://nodejs.org). Команда работает и под **Bun**.
- Linux. macOS и Windows пока не проверены.
- Около 250 МБ на диске для установки. Большая часть — общий код WireCat: графики, распознавание речи и аудиодекодеры.

Дополнительные требования зависят от используемого источника:

| Источник | Что нужно |
|---|---|
| Заметки и документы | Ничего: [файлы, которые wcat умеет читать](https://wirecat.dev/en/docs/files) |
| Сообщения Telegram или MAX | [tg](https://github.com/WireCatLabs/tg-cli) или [max](https://github.com/WireCatLabs/max-cli). Они сохраняют чаты в локальном хранилище; wcat не входит в мессенджер |
| Поиск по смыслу | Модель поиска на компьютере, около 220 МБ. Скачайте ее один раз: `wcat models download embeddinggemma`. Без нее wcat ищет по словам |
| Почта | CLI [mail](https://github.com/WireCatLabs/mail-cli). Он копирует ваш почтовый ящик в локальное хранилище, а wcat ищет по нему ([почта](./mail.md#bring-mail-in-with-mail)). |
| Синхронизация по таймеру (`wcat jobs`) | Linux с systemd. На macOS и Windows запускайте `wcat sync` сами или своим планировщиком ([держите заметки в актуальном состоянии](./archive.md)) |

## Установка

**Проще всего попросить агента.**

```text prompt
Install wcat with pnpm add -g @wirecat/wirecat, then run wcat-wirecat skill install --for all.
Check Node.js and pnpm first and help me set them up if needed.
Then run wcat --version and wcat --help and tell me if it works.
```

**Или установите самостоятельно:**

```sh
pnpm add -g @wirecat/wirecat --config.minimumReleaseAgeExclude='@wirecat/*'
wcat-wirecat skill install --for all   # the agent skill; this first start also adds the `wcat` command
```

pnpm хранит одну копию каждого пакета для всех инструментов WireCat. Он ставит только версии, опубликованные не
меньше суток назад, а `minimumReleaseAgeExclude` снимает это ожидание для пакетов WireCat. У wcat нет скрипта
установки, поэтому установка добавляет только `wcat-wirecat`. Команду `wcat` записывает первая команда
`wcat-wirecat` или любого другого инструмента WireCat, включая `wcat-wirecat --version`. Подойдут и npm, и Bun: `npm install -g @wirecat/wirecat` или `bun add -g @wirecat/wirecat`, затем та же
вторая строка. В Windows откройте новый терминал, если `wcat` не найден.

Чтобы попробовать без установки (все равно нужен Node.js):

```sh
npx @wirecat/wirecat --help
pnpm dlx @wirecat/wirecat --help
bunx @wirecat/wirecat --help
```

Проверьте работу:

```sh
wcat --version
wcat --help            # the list of commands
wcat doctor            # the state this installation is in; --online also asks npm for a newer wcat
wcat commands --json   # every command and option, for agents and scripts
```

`wcat doctor` проверяет файл настроек, хранилище, папки заметок, модель поиска, таймер и навык агента. Для каждой проблемы он показывает команду исправления и завершается с кодом 1, пока что-то требует внимания. Проблемы в файле настроек тоже перечисляются — в `config.issues` вывода `wcat doctor --json`, в той же форме, что у doctor каждого инструмента WireCat. Файл настроек, его папка, хранилище и папка журнала запусков проверяются на то, могут ли их читать другие пользователи; такие перечислены в `files.problems` с текущим режимом доступа и нужным, а команда `chmod`, которая исправляет каждый, выводится на экран. Ни проблемы настроек, ни файлы, доступные другим, не меняют код выхода 0, так что отчет по-прежнему читается как ответ. `wcat doctor --json` возвращает те же сведения для агента.

`wcat --help` показывает команды, включая `notes`, `search`, `mail` и `sync`. Если установка завершилась, но команда `wcat` не найдена, откройте новый терминал: уже открытый терминал может не увидеть ее. Если это не помогло, папка команд менеджера пакетов отсутствует в PATH. `npm prefix -g` показывает ее (на Linux и macOS команда находится в подпапке `bin`); добавьте путь в PATH или попросите агента.

## Первый запуск

wcat не требует входа или отдельной настройки. Добавьте папку заметок, прочитайте ее и выполните поиск:

```sh
files folders add ~/Documents/Notes   # your notes folder; Obsidian format when it is a vault
wcat sync --only notes                    # reads the notes, their links and tags
wcat search notes "budget"
```

Затем [добавьте другие папки](https://wirecat.dev/en/docs/files). Чаты приходят через свои собственные инструменты:
настройте [tg](https://github.com/WireCatLabs/tg-cli), [max](https://github.com/WireCatLabs/max-cli) или wa для
Telegram, MAX или WhatsApp и [mail](./mail.md) для почты. wcat ищет по ним, как только они сохранены.

**Навык для агента.** `wcat skill install --for all` устанавливает навык wcat в папки, где его читают Claude Code (`~/.claude/skills/wcat/`) и Codex или Gemini CLI (`~/.agents/skills/wcat/`); `--for claude` или `--for agents` устанавливает его для одного назначения. `wcat skill show` показывает навык. Установка пакета не ставит навык.

## Windows

Windows пока не проверен. Откройте PowerShell и используйте `npm.cmd`: PowerShell может блокировать скрипт `npm`.

```powershell
npm.cmd install -g @wirecat/wirecat
wcat --version
```

Затем откройте новый терминал: npm не может изменить PATH уже запущенного терминала. Установщик Node.js обычно добавляет папку команд npm в PATH; `npm.cmd prefix -g` показывает, какая это папка.

## Из исходников

Это нужно для изменения кода wcat или использования еще не выпущенной версии.

```sh
git clone git@github.com:WireCatLabs/wirecat.git
cd wirecat
pnpm install
pnpm build
```

Затем добавьте команду в PATH:

```sh
pnpm link --global   # now plain `wcat` works
```

или запускайте по пути без создания ссылки:

```sh
node dist/bin/wcat-wirecat.js --help
```

## Где лежат файлы

| Данные | Linux и macOS | Windows |
|---|---|---|
| Настройки | `~/.config/wcat/` | `%APPDATA%\wcat\Config\` |
| Состояние | `~/.local/share/wcat/` | `%LOCALAPPDATA%\wcat\Data\` |
| Кэш, который называет `wcat doctor`; wcat пока ничего там не хранит | `~/.cache/wcat/` | `%LOCALAPPDATA%\wcat\Cache\` |
| Общее хранилище с tg и max | `~/.local/share/WireCat/wirecat.db` | `%LOCALAPPDATA%\WireCat\Data\wirecat.db` |
| Общие модели поиска | `~/.local/share/WireCat/models/` | `%LOCALAPPDATA%\WireCat\Data\models\` |
| Таймер после `wcat jobs start` | `~/.config/systemd/user/wcat-import.timer` и `.service` | — |

- **Настройки**: `config.json` ([справочник](./configuration.md)): таймер и разрешения.
- **Состояние**: блокировка одновременных синхронизаций (`import.lock`) и результат последнего запуска таймера (`auto/`).
- **Локальное хранилище** содержит заметки, почту, сообщения, теги, задачи и память. Файлы заметок и почтовый ящик остаются на своих местах; хранилище содержит копию их текста.

При первом запуске wcat один раз переносит под эти имена папки memo (`cli-memo`), его записи в связке ключей, его
таймеры и навык агента. Папка, в которой у wcat уже есть файлы, никогда не объединяется: папка memo остается, и wcat
сообщает об этом.

`~` означает домашнюю папку. Переменные среды меняют расположение: `WCAT_CONFIG_DIR` — настройки, `WCAT_STATE_DIR` — состояние, `WCAT_CACHE_DIR` — кэш, `MESSAGING_STORE` — сам файл хранилища, `WIRECAT_STATE_DIR` — папка WireCat с хранилищем и моделями.

Команды задач также читают `~/.config/wcat-tasks/config.json` (`WCAT_TASKS_CONFIG_DIR` меняет его расположение), если он существует. wcat никогда в него не пишет, и он вам не нужен. Таймер запускает `wcat sync` с `WCAT_AUTO=1`, что отмечает запуск таймером: такой запуск пропускает проверку обновлений и ничего не делает, если таймер выключен в настройках. Когда другой инструмент (например, долгий `gthb sync`) держит хранилище дольше, чем ждет запись, запуск таймером оставляет этот шаг следующему запуску: ответ называет его в `deferred` и в `meta.issues` с причиной `store.busy`, а запуск завершается с кодом 0, поэтому systemd не поднимает тревогу о сбое. После 6 таких запусков подряд (полчаса при интервале по умолчанию) `wcat jobs status` и уведомление после каждой команды называют его сбойным, пока запуск таймером не пройдет, так что хранилище, которое остается занятым, будет замечено. `wcat sync`, запущенный вами вручную, завершается ошибкой `store.busy`. Расшифровка встречи, слишком длинная для индексации (больше 4 МиБ или 10000 строк), указывается в `left_out` и в `meta.issues` при каждом запуске, таймером или нет, и запуск все равно завершается с кодом 0: поиск находит эту встречу по словам.

> ⚠ **Задавайте эти переменные везде или нигде.** Без них команда читает другие настройки и другое хранилище и сообщает об отсутствии папок или почты. Таймер сохраняет переменные при `wcat jobs start`; повторите команду после их изменения. tg и max читают то же хранилище только с одинаковыми `MESSAGING_STORE` или `WIRECAT_STATE_DIR`.

<a id="обновление-и-удаление" />

## Обновление

```sh
wcat upgrade --check           # only say whether a newer version exists; installs nothing
wcat upgrade                   # update with the package manager that installed wcat: npm, pnpm or Bun
wcat skill install --for all   # the skill of the new version
```

Раз в день wcat запрашивает npm о новой версии и, если она есть, выводит строку в stderr после команды. Уведомление показывается только человеку в терминале: не с `--json`, не в канале и не при запуске таймером. Отключите его через `"update_check": false` в настройках или `WCAT_NO_UPDATE_CHECK=1`. wcat не обновляет себя самостоятельно.

- **Таймер** использует обновленный wcat со следующего запуска, без перезапуска. Если сменить версию Node.js (например, через nvm) и установить wcat там, следующая команда `wcat` обновит путь таймера. Удаление старого Node.js его не сломает. Путь таймера меняет только глобальная установка: запуск из исходников, через `npx` или из `node_modules` другого инструмента не меняет таймер.
- **`wcat mcp serve`** использует старую версию, пока агент его не перезапустит. Перезапустите агента или его сервер MCP.

Из исходников: `git pull && pnpm install && pnpm build`.

## Удаление

Удаление убирает команду wcat, сохраняя данные. Действуйте в таком порядке:

```sh
wcat jobs stop                       # if you turned on the timer: removes it while wcat still exists
pnpm remove -g @wirecat/wirecat    # or npm uninstall -g, or bun remove -g
rm -rf ~/.claude/skills/wcat ~/.agents/skills/wcat   # the agent skill
rm -rf ~/.config/wcat ~/.local/share/wcat ~/.cache/wcat   # wcat's settings, state and cache
```

Локальное хранилище остается. tg и max тоже используют его; там находятся заметки, почта, теги и память. Удаляйте `~/.local/share/WireCat/`, только если другие инструменты ее не используют: она содержит все, что каждый из них сохранил.

## Разработка

Для работы над wcat соберите его [из исходников](#from-sources), затем запустите проверки:

```sh
pnpm lint && pnpm typecheck && pnpm test
```

## Дальше

[Добавьте заметки](https://wirecat.dev/en/docs/files), затем [подключите почту](./mail.md).
