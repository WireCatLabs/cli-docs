---
title: "Настройки"
---

Решите один раз, что агенту можно менять в Linear, сколько показывает одна команда и что хранит запуск. Каждая
настройка занимает одну строку, а `config show` говорит, откуда взялось каждое значение: из файла, из переменной или
по умолчанию.

Настройки хранятся в одном файле, `config.json`, в папке, которую показывает `linear doctor`. У каждого профиля своя
часть, а `defaults` действуют для всех профилей.

```sh
linear work config show
linear work config set limit 50
linear work config unset limit
linear work config set limit 20 --defaults           # for every profile
```

## Разрешения

`permissions` решает, что команда может делать для этого профиля: `allow`, `ask`, `readonly` или `deny`, для каждого
ключа разрешения. Ключ это имя команды, например `issues.update`, или группа, например `api`:

```sh
linear work config set permissions.api readonly              # the Linear API reads, never writes
linear work config set permissions.issues.assign-others allow   # let issues go to colleagues
```

По MCP спросить некого, поэтому `ask` пропускает команду. `WCLINEAR_READ_ONLY=1` запрещает любую запись, что бы ни
говорили разрешения. Встроенные уровни и все ключи описаны в [разрешениях](./permissions.md).

## Записи запусков

Каждая команда сохраняется как запуск для `linear runs list` и `runs show`. Если `record` равен `false`, сохраняются
только неудачи, а `--no-record` не сохраняет ничего. `session status --check` работает внутри запуска, поэтому
`--record` его сохраняет. `record_input` решает, хранит ли запуск введенные вами слова. Он равен `true`, пока вы не
поставите `false`. Секреты маскируются в любом случае, см. [Безопасность](./security.md).
