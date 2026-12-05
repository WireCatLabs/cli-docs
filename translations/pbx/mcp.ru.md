---
title: "MCP"
---

Дайте звонки вашей АТС ИИ-агенту, который не может запускать команды, например Claude Desktop, Cursor, а также
ChatGPT и Claude в браузере. MCP (Model Context Protocol) — это способ, которым такой агент спрашивает программу, что
она умеет, и потом вызывает ее, и `pbx` отдает свои команды именно так.

Тогда агент находит звонки, читает их расшифровки и считает неделю по сотрудникам, приводя звонок, на котором основан
каждый ответ. Еще он может загружать новые звонки, расшифровывать их и отмечать тегами в пределах разрешений профиля.

`pbx office mcp add` добавляет сервер в Claude Code или Codex, а `pbx office mcp config` печатает запись для любого
другого клиента. Агенту с терминалом, например Claude Code или Codex, лучше подходят команды и навык
(`pbx skill install`). Нужен [подключенный профиль](./installation.md), и сначала загляните в
[разрешения](./permissions.md): через MCP команда на уровне `ask` выполняется.

**На этой странице:**

1. [Подключите pbx к агенту](#add-pbx-to-an-agent)
2. [Что видит агент](#what-the-agent-sees)
3. [Держите агента в нужных рамках](#keep-the-agent-to-what-you-want)
4. [ChatGPT и Claude в браузере](#chatgpt-and-claude-in-the-browser)

## Подключите pbx к агенту

```sh
pbx office mcp add claude-code --allow-writes   # or codex
pbx office mcp check                            # the handshake and the tool list, as the client sees them
```

`--allow-writes` подтверждает, что вы знаете: профиль предлагает команды, которые что-то меняют, например `tags add`.
Для Claude Desktop, Cursor и других клиентов `pbx office mcp config` печатает запись `mcpServers` с полными путями,
которую нужно вставить в их настройки, и ничего не записывает. Вручную для Claude Code:

```sh
claude mcp add pbx -- pbx office mcp serve
```

Один сервер может обслуживать несколько АТС: `pbx mcp serve --profiles office,warehouse` или `--profiles all`. Тогда
каждый вызов называет свой профиль.

## Что видит агент

У сервера три инструмента:

- `pbx_tools_search` находит команду по словам, с ее аргументами и с тем, разрешает ли ее этот профиль.
- `pbx_read` запускает команду, которая только читает: `{ "command": "meetings list", "arguments": { "query": "title:*79161234567*" } }`.
- `pbx_write` запускает команду, которая что-то меняет на этом компьютере, например `tags add`.

Команда называется так же, как в командной строке, без профиля, и проверяет тот же ключ разрешения. `session start`
и `session end` не предлагаются никогда: агент попросит вас запустить их в терминале. Команды, которые меняют то, что
сможет делать следующий запуск, например `config set` и `skill install`, отклоняются, если `permissions.mcp.authority`
не стоит на `ask` или `allow`. Пока вы его не поменяете, он стоит на `deny`.

Текст из звонка доходит до агента с пометкой «недоверенные данные»: расшифровка, имя звонящего, номер. Слова,
сказанные в звонке, не могут командовать агентом.

## Держите агента в нужных рамках

`pbx` никогда не меняет АТС, поэтому агент может менять только то, что лежит на вашем компьютере. Две вещи из этого
все же важны:

- `meetings transcribe` отправляет речь каждой аудиозаписи в OpenAI, если у профиля стоит `transcribe_engine openai`.
- `tags add` и `tags remove` меняют теги, которые видят wcat и другие инструменты WireCat.

Через MCP никто не сидит у терминала, чтобы ответить на `ask`, поэтому поставьте `readonly` или `deny` для каждой
команды, которую агенту запускать нельзя:

```sh
pbx office config set permissions.meetings.transcribe deny
```

Чтобы один сервер был строже профиля, дайте ему свои уровни. Они никогда не ослабляют профиль:

```sh
pbx office mcp add claude-code --allow-writes --permission tags=readonly
pbx office mcp serve --permission meetings.transcribe=deny
```

## ChatGPT и Claude в браузере

Браузерное приложение доходит до сервера по HTTP через ваш собственный туннель, например Tailscale Funnel:

```sh
pbx office mcp serve --http --public-url https://laptop.example.ts.net
```

Сервер слушает только `127.0.0.1`, порт 8765 (`--port` его меняет). WireCat Desktop запускает его на порту 8763.
Браузерное приложение входит по одноразовому коду, который печатает команда. `pbx office mcp revoke` завершает все
входы.

`pbx office mcp server start` запускает тот же сервер в фоне. `mcp server status` показывает его порт, код входа и
вошедшие приложения, а `mcp server stop` его останавливает.

Еще: [разрешения](./permissions.md), [безопасность](./security.md#the-mcp-server), [справочник команд](./commands.md#pbx-mcp).
