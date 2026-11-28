---
title: "Установка"
---

Это руководство поможет установить wcat впервые, перенести его на другой компьютер, обновить или удалить. Вы проверите запуск и узнаете, где находятся его файлы. Добавление заметок и почты — следующий шаг, описанный в отдельных руководствах.

Термины на этой странице:

- **Пакет npm**: способ установки wcat. npm (либо pnpm или Bun) скачивает его и добавляет команду `wcat` на компьютер. Пакет называется **`@wirecat/wirecat`**, команда — **`wcat`**.
- **Node.js**: программа, которая запускает wcat. Установите ее первой.
- **PATH**: список папок, где терминал ищет команды по имени. `wcat` запускается по имени, только если его папка есть в PATH.
- **Локальное хранилище**: файл базы данных на компьютере с текстами заметок, почты и сообщений. wcat использует его вместе с [tg](https://github.com/WireCatLabs/tg-cli) и [max](https://github.com/WireCatLabs/max-cli).
- **Навык**: краткие инструкции для ИИ-агента по работе с wcat.

Установка не выполняет вход, не запускает фоновую службу и не читает заметки или почту. wcat читает папку или ящик, только когда вы добавляете источник и запускаете `wcat sync`. Синхронизация по таймеру включается отдельно: `wcat jobs start`.

<a id="обновление-и-удаление" />

## Что нужно для работы

- **Node.js 22.16+ (ветка 22.x) или 24+**, с npm. Node.js 23 не поддерживается. Если его нет, попросите агента помочь или скачайте с [nodejs.org](https://nodejs.org). Команда работает и под **Bun**; CI тоже запускает собранную команду под Bun.
- Linux. macOS и Windows пока не проверены: тесты wcat выполняются только на Linux.
- Около 250 МБ на диске для установки. Большая часть — общий код WireCat, который wcat пока не использует: графики, распознавание речи и аудиодекодеры.

Дополнительные требования зависят от используемого источника:

| Источник | Что нужно |
|---|---|
| Заметки и документы | Ничего: [форматы файлов](../files/notes.md#files-memo-can-read) |
| Сообщения Telegram или MAX | [tg](https://github.com/WireCatLabs/tg-cli) или [max](https://github.com/WireCatLabs/max-cli). Они сохраняют чаты в локальном хранилище; wcat не входит в мессенджер |
| Поиск по смыслу | Модель поиска на компьютере, около 220 МБ. Скачайте ее один раз: `wcat models download embeddinggemma`. Без нее wcat ищет по словам |
| Почта | CLI [mail](https://github.com/WireCatLabs/mail-cli). Он копирует ваш почтовый ящик в локальное хранилище, а wcat ищет по нему ([почта](./mail.md#bring-mail-in-with-mail)). |
| Синхронизация по таймеру (`wcat jobs`) | Linux с systemd. На macOS и Windows запускайте `wcat sync` сами или своим планировщиком ([обновление архива](./archive.md)) |

## Установка

**Проще всего попросить агента.**

```text prompt
Install wcat with npm install -g @wirecat/wirecat, then run wcat skill install --for all.
Check Node.js and npm first and help me set them up if needed.
Then run wcat --version and wcat --help and tell me if it works.
```

**Или установите самостоятельно:**

```sh
npm install -g @wirecat/wirecat
wcat skill install --for all     # puts wcat's skill where your agents read it
```

npm 11.17 и новее предупреждают о скриптах установки, не указанных в `allowScripts`; в npm 11 скрипты еще выполняются.
npm 12 блокирует их. Выполните команду `npm install -g --allow-scripts=…`, которую npm печатает под предупреждением;
она однократно разрешает только названные пакеты. Затем выполните `wcat skill install --for all` для установки навыка.
В Windows откройте новый терминал, если `wcat` не найден. С pnpm или Bun используйте `pnpm add -g @wirecat/wirecat`
или `bun add -g @wirecat/wirecat`, затем ту же `wcat skill install --for all`.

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
files sync                    # reads the notes, their links and tags
wcat search notes "budget"
```

Затем [добавьте другие папки](../files/notes.md#add-a-folder) или [подключите почту](./mail.md).

**Навык для агента.** `wcat skill install --for all` устанавливает навык wcat в папки, где его читают Claude Code (`~/.claude/skills/wcat/`) и Codex или Gemini CLI (`~/.agents/skills/wcat/`); `--for claude` или `--for agents` устанавливает его для одного назначения. `wcat skill show` показывает навык. Глобальная установка через npm делает то же самое, только когда `WCAT_INSTALL_AGENT` указывает куда: `all`, `claude`, `codex`, `cursor` или `gemini`; если переменная не задана или равна `none`, навык не устанавливается.

## Windows

Windows пока не проверен; эти шаги должны работать. Откройте PowerShell и используйте `npm.cmd`: PowerShell может блокировать скрипт `npm`.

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
node dist/bin/wcat.js --help
```

## Где лежат файлы

| Данные | Linux и macOS | Windows |
|---|---|---|
| Настройки | `~/.config/wcat/` | `%APPDATA%\wcat\Config\` |
| Состояние | `~/.local/share/wcat/` | `%LOCALAPPDATA%\wcat\Data\` |
| Кэш, который называет `wcat doctor`; wcat пока ничего там не хранит | `~/.cache/wcat/` | `%LOCALAPPDATA%\wcat\Cache\` |
| Общее хранилище с tg и max | `~/.local/share/WireCat/wirecat.db` | `%LOCALAPPDATA%\WireCat\Data\wirecat.db` |
| Общие модели поиска | `~/.local/share/WireCat/models/` | `%LOCALAPPDATA%\WireCat\Data\models\` |
| Таймер после `wcat jobs start` | `~/.config/systemd/user/memo-import.timer` и `.service` | — |

- **Настройки**: `config.json` ([справочник](./configuration.md)): папки и таймер.
- **Состояние**: что импортировано из каждой папки (`folders/`), блокировка одновременных синхронизаций (`import.lock`) и результат последнего запуска таймера (`auto/`).
- **Локальное хранилище** содержит заметки, почту, сообщения, теги, задачи и память. Файлы заметок и почтовый ящик остаются на своих местах; хранилище содержит копию их текста.

`~` означает домашнюю папку. Переменные среды меняют расположение: `WCAT_CONFIG_DIR` — настройки, `WCAT_STATE_DIR` — состояние, `WCAT_CACHE_DIR` — кэш, `MESSAGING_STORE` — сам файл хранилища, `WIRECAT_STATE_DIR` — папка WireCat с хранилищем и моделями.

Команды задач также читают `~/.config/cli-memo-tasks/config.json` (`WCAT_TASKS_CONFIG_DIR` меняет его расположение), если он существует. wcat никогда в него не пишет, и он вам не нужен. Таймер запускает `wcat sync` с `WCAT_AUTO=1`, что отмечает запуск таймером: такой запуск пропускает проверку обновлений и ничего не делает, если таймер выключен в настройках.

> ⚠ **Задавайте эти переменные везде или нигде.** Без них команда читает другие настройки и другое хранилище и сообщает об отсутствии папок или почты. Таймер сохраняет переменные при `wcat jobs start`; повторите команду после их изменения. tg и max читают то же хранилище только с одинаковыми `MESSAGING_STORE` или `WIRECAT_STATE_DIR`. Эти переменные предназначены для тестов и временных профилей.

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
npm uninstall -g @wirecat/wirecat   # or pnpm remove -g, or bun remove -g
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

[Добавьте заметки](../files/notes.md#add-a-folder), затем [подключите почту](./mail.md).
