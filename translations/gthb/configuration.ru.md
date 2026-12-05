---
title: "Настройки"
---

Агент получает через `gthb` только то, что вы разрешили, списки показывают столько строк, сколько вам нужно, а
запуски хранят только то, что вы хотите сохранить. Каждая настройка это одна команда, а `config show` показывает,
откуда взялось каждое значение: из файла, из переменной или по умолчанию.

Настройки лежат в одном файле, `config.json`, в папке, которую показывает `gthb doctor`. У каждого профиля своя
часть, а `defaults` действуют для всех профилей.

**На этой странице:**

1. [Права](#permissions)
2. [Переменные](#variables)
3. [Записи запусков](#run-records)
4. [Поиск по смыслу](#search-by-meaning)

```sh
gthb work config show
gthb work config set limit 50
gthb work config unset limit
gthb work config set limit 20 --defaults               # for every profile
```

## Права

`permissions` решает, что команда может делать в этом профиле: `allow`, `ask`, `readonly` или `deny`, для каждого
ключа разрешения. Ключ это имя команды, например `issues.list`, или группа, например `api`:

```sh
gthb work config set permissions.api deny               # no live GitHub API for this profile
gthb work config set permissions.memories deny          # no memories on the READMEs
```

`gthb` никогда не пишет в GitHub, поэтому права здесь решают, что агент может читать и что он может записывать в
копию на вашем компьютере, например заметки и теги. По MCP спросить некого, поэтому при `ask` команда выполняется.
`GTHB_READ_ONLY=1` запрещает любую запись в копию, что бы ни говорили права. `mcp serve --permission
api.list=deny` делает один ключ строже только для этого сервера.

## Переменные

| Переменная | Что делает |
| --- | --- |
| `GTHB_PROFILE` | профиль на весь сеанс оболочки |
| `GTHB_TOKEN`, `GTHB_TOKEN_OWNER` | токен и его владелец для скрипта или задания CI, вместо `session start` |
| `GTHB_READ_ONLY` | `1` запрещает любую запись |
| `GTHB_NO_UPDATE_CHECK` | `1` выключает ежедневную проверку новой версии |

## Записи запусков

Каждая команда сохраняется как запуск, для `gthb runs list` и `runs show`. Если `record` равен `false`, сохраняются
только неудачные запуски, а `--no-record` не сохраняет ничего для одной команды. `record_input` решает, сохраняет ли
запуск слова, которые вы набрали: `true`, `false` или `failed`, только для неудачных запусков.
`keep_runs_for_days` и `keep_successful_runs_for_days` решают, сколько хранятся запуски. Секреты скрываются в любом
случае, как сказано в разделе [безопасность](./security.md#files-on-disk-and-run-records).

## Поиск по смыслу

`sync --embed` создает векторы для поиска по смыслу. `embedding_provider` по умолчанию `local`, это модель на этом
компьютере. Ставьте `openai`, только если вы согласны, что текст ваших тикетов и README уходит в OpenAI.
