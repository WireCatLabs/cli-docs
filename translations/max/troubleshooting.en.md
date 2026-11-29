---
title: "Troubleshooting"
---

Almost any `max` failure is fixed with one command: there is no login, the profile is not named, MAX asked you to wait or the hourly send limit ran out. Find the error text among the headings: under each one it says what happened and which command to run.

Start with `max personal doctor`: it checks the installation and does not connect to MAX. The exit code is the number a command ends with. Scripts and AI agents read it, and the [exit code table](#коды-возврата) leads from each code to the right section.

**On this page:**

1. What usually happened
2. How to fix it, fastest first
3. Start with `max personal doctor`
4. Installation
5. Login and profiles
6. Settings and option values
7. Chat search
8. Limits and permissions
9. MAX and network
10. After sending
11. Local copy and search
12. Background server
13. Check that everything works
14. Reporting a problem
15. Partial results and recovery actions
16. Exit codes

## What usually happened

- The login expired or was ended in the MAX app on your phone.
- The command has no profile name, or a typo in the command was read as a profile name.
- MAX answered “too many requests” and asked you to wait.
- The hourly send limit or the profile's list of allowed recipients stopped the action.

## How to fix it, fastest first

1. Read the hint under the error: it usually names the command that fixes everything.
2. Run `max personal doctor`. It sends nothing and does not connect to MAX.
3. Find the error text among the page headings and run the command from that section.
4. If the cause is not clear, repeat the command with `--trace`: it shows each request to MAX as it runs, without message text ([diagnostics](./diagnostics.md)).
5. If that did not help, create a report: `max personal doctor reports create` ([reporting a problem](#как-сообщить-о-проблеме)).

In the output of `--json`, an error that ends the command is one line in stderr, `{"error":{"code":"…","message":"…"}}`, and the return code says the same as `code`. All codes are also in the [exit-code reference](./commands.md#коды-возврата).

## Start with `max personal doctor`

```sh
max personal doctor
```

`max personal doctor` connects nowhere. It reports runtime/version, settings, token presence and keyring entry (including `MAX_*_DIR` relocation), shared storage, run directory and any login pause. It works even when other commands fail. A profile without a session is a reported condition, not an error; exit code remains `0`. It never prints a token, only presence and source.

```sh
max personal doctor --online
```

`--online` also logs into MAX once and starts the MCP server. Doesn't send anything and doesn't mark anything as read. login counts towards the MAX limit on logins, so if there is an error it is not repeated ([as shown by `max personal doctor`](./diagnostics.md#проверить-установку-max-personal-doctor)).

## Installation

### `max` is not found after installation

Installation succeeded, but the terminal cannot find `max`. Diagnose without that command:

```sh
npx @wirecat/max-cli personal doctor
```

Here `personal` is the profile name you chose at login; yours may differ. `max on PATH` reports whether it was found; the note below explains the fix.

**Windows.** npm puts commands in `%APPDATA%\npm`. If absent from `PATH`, `max personal doctor` prints two PowerShell lines: one fixes the current window, the other future windows. Check manually:

```powershell
npm prefix -g
$env:Path -split ';'
```

The first command shows the directory; the second shows current `PATH`. If the directory is listed but `max` remains missing, reopen the terminal. A window opened before installing Node does not see the updated `PATH`.

**PowerShell says “running scripts is disabled on this system”.** npm creates `max.ps1` and `npx.ps1`; PowerShell normally restricts scripts. Use `max.cmd` and `npx.cmd`, which are unaffected (`npx.cmd @wirecat/max-cli personal doctor`), or permit scripts for your user account:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

**Linux and macOS.** npm's command directory is `$(npm prefix -g)/bin`. `max personal doctor` prints `export PATH=…`; add it to `~/.zshrc` or `~/.bashrc`.

**On `PATH` there is another `max`.** If previously in `PATH` there is someone else’s program with the same name, `max personal doctor` will name its path. Call ours using the full path or put its directory earlier.

### `npx @wirecat/max-cli` installs the wrong version

`npx` caches packages. An explicit version bypasses that cache:

```sh
npx @wirecat/max-cli@latest --version
```

## Login and profiles

### "no session for profile "personal""

```json
{"error":{"code":"authentication_error","message":"no session for profile \"personal\" — run `max personal setup` in a local terminal; agents: read `max skill show`"}}
```

Code `4`: no token for this profile. You may not have logged in, may have logged into **another profile**, or may have used different directory variables.

```sh
max personal setup                  # первый запуск
max personal chats list    # или назвать профиль, в который входили
```

Resume an interrupted first run with `max personal setup`. An expired token requires an explicit fresh login: `max personal session start qr`. Your agent reads `max skill show` before login.

⚠ A common cause when a token definitely exists is `MAX_CONFIG_DIR` set in one terminal but not another. Directory overrides also change keyring entries, so a session saved with them is invisible without them. Check `env | grep MAX_`.

### "profile "shop" is a bot"

```json
{"error":{"code":"authentication_error","message":"profile \"shop\" is a bot — its commands are `max shop bot …`; `max shop session start` would add a personal account to it"}}
```

A personal-account command was run on a bot profile. Bot commands begin with `bot`:

```sh
max shop bot chats list
max shop bot messages list -100
```

`max shop session start` is unnecessary unless you also want a personal account under that name. `max shop doctor` shows what the profile contains.

### "no token found for profile "personal", although it has logged in on this machine"

Return code `4`; for `max serve` and a scheduled run it is `12` with reason `credentials.unreachable`: they try again later. The profile on this computer has already been logged in, but the token is not readable. Almost always this is a password storage that is locked or that `max` cannot reach. Right after the computer starts, the storage opens only when you log in to the system, and a scheduled run waits for that by itself. From cron, via ssh or from another environment without `XDG_RUNTIME_DIR`, `max` cannot reach the storage. **Do not log in again** - this will add another device to your account, and the next time from the same environment the token will not be read again. `max personal doctor` will show whether it sees the token; how to set up cron - in the section [run according to schedule](./recipes.md#как-запускать-по-расписанию).

### “MAX refused this profile's last login for too many attempts”

Code `8`: MAX rejected excessive login attempts. `max` remembers the rejection and does not log in until the stated time, including commands, `max personal session start` and the background server. Consecutive refusals increase the wait: 1 minute, 5 minutes, 30 minutes, 1 hour, 6 hours, then 1 day. Successful login resets it.

**Wait.** An early login is another attempt counted by MAX; repeated attempts can prolong restrictions. Reduce scheduled login frequency. `max personal doctor` shows the pause expiry.

How the request rate, waits and parallel commands work - in [constraints and expectations](./limits.md).

The background server (`max personal serve`, `max personal server start`) stops after any authentication rejection rather than retrying. It still reconnects after network failures.

### A typo in a command is read as a profile name

The first word is a profile unless it is a command. A misspelled command can therefore become a profile name:

```text
"chat" is not a command, so it was read as a profile name — and no command followed it.
```

The command is `chats`, plural. `max commands` lists all commands.

## Settings and option values

### "is an unknown setting"

```json
{"error":{"code":"configuration_error","reason":"config.invalid","message":"…/config.json: profiles.personal.limitt is an unknown setting","retry":{"safe":false}}}
```

Code `3`. In a settings file, a field that is not in the schema is almost always a typo, and the message states its path. Rejected on purpose: a silently ignored field is worth half a day of bewilderment. All fields are in the [configuration reference](./configuration-reference.md).

### "--limit takes a whole number from 1 upwards, not "abc""

Code `2`. The same applies to `--page`. Without validation, a nonnumeric value could silently produce an empty list.

### "query.invalid-date … use an ISO date, today, yesterday, 30m/2h/7d ago, or a quoted timestamp with offset"

Code `2`: the query could not parse the time in `date<…` or `date>…`. It accepts an ISO 8601 date, `today`,
`yesterday`, a relative time, or an exact time in quotes with seconds and an offset:

```sh
max personal messages list 0 'date<"2026-09-20T01:00:00Z"'
max personal messages list 0 'date<2h'
```

For a message ID, use `id<…`: the time is encoded in the ID, without needing a previous chat read.

### "--at-time takes a time like 2026-09-25T09:00 or a delay like 30m, 2h, 1d"

Code `2`: `--at-time` accepts local time or a delay in minutes, hours or days, not seconds. The minimum is one minute from now; the maximum is one year.

### "--timeout takes a duration with a unit — 500ms, 30s, 2m, 4h or 1d"

Code `2`: `--timeout` and `MAX_TIMEOUT` accept `ms`, `s`, `m`, `h` or `d`. A number without a unit is rejected.

### “--all and --page ask for different things; use one or the other"

Code `2`: both options were supplied. The command refuses rather than choosing one and returning misleading output.

## Chat search

### "matches N chats"

```text
"Иван" matches 2 chats — name one by its id:
  123  Иван Петров
  456  Иван и друзья
```

Code `2`: the name fragment matched multiple chats. The command refuses to guess because a wrong send cannot be undone. Give a more specific name or use an ID from the list.

### "no chat matches"

Code `6`: no matching chat. Names come from login data; a direct chat uses the other person's name. If the contact is unknown, it may have no title, so use its ID from `max personal chats list`.

## Limits and permissions

### "profile... has sent N messages in the hour..."

Code `8`: the profile's hourly `sends_per_hour` limit was reached; default 30. The error shows when sending is possible again. Raise it only if intended: `max personal config set sends_per_hour <n>`.

### "chat... is not on the recipient list of profile..."

Code `7`: the recipient list excludes this chat. If you want to permit it, add it yourself: `max <профиль> recipients add <чат>`. The agent must stop and ask ([send protections](./security.md#защита-от-отправки-не-туда)).

### “profile … does not let … write” or “profile … denies …”

Code `5`, before contacting MAX. Profile `permissions` blocked the action: `deny` blocks reading too; `readonly` blocks changes. The error identifies the key, its source and the command to allow it ([permissions](./configuration-reference.md#права-доступа)). The agent must ask you rather than change the setting itself.

### “…asks before it acts”

Code `7`. The command level is `ask`, but there is no one to answer: there is no terminal, or the command was launched from `--json` or `--jsonl`. The error names a flag that answers "yes": `--allow-dangerous` for deletion, `--yes` for any other change. Add it only if you really wanted it. The agent should stop and ask you.

### Saved limit

If the messenger specifies a wait time, `max` remembers it for the operation and chat. A retry before it expires immediately returns code `8` without contacting the messenger. MAX does not currently specify such times, so no hold is recorded for a personal MAX account and sends are not held. A sign-in cooldown in `max` protects against frequent sign-ins; `max personal doctor` shows its duration.

Remembered waits and send holds appear in `max personal server status` (`flood`). `max personal flood
clear` forgets them without changing anything in MAX. Run it only when MAX is no longer limiting the account. MCP has no such command: an agent must not clear a limit to retry.

## MAX and network

### “MAX answered with something we did not expect”

A stderr warning while the command **still works**. The response differs from the specification because the unofficial protocol can change without notice.

If fields become empty afterward, this may explain why. Report the full warning line: it includes the field path and expected type without content.

### Command hangs

The connection exists but no response arrives. After the timeout, it returns code `9`, `timeout`.

```sh
max personal chats list --trace
```

A `→` without its matching `←` means a request left without a response: investigate the network or MAX ([reading traces](./diagnostics.md#показать---trace)).

There are two separate limits:

```sh
max personal chats list --timeout 30s     # на команду целиком, включая вход
```

`timeout_ms` in [Configuration](./configuration.md) limits **one response**. A command makes several requests, so total time can be a multiple of it. `--timeout` limits the whole run, returning code `9` and closing the connection.

If there are no trace lines and the command still does not return, report a defect with `--trace` output. A command that prints a response but fails to exit is also a defect.

## After sending

### `outcome_unknown` after sending

Code `14`: **the message may have been sent**. The request left but no response arrived, so neither success nor failure is confirmed.

Retry **only with the same `--operation-id`** shown in the error; MAX deduplicates it:

```sh
max personal messages send 0 "текст" --operation-id 1789784741828
```

Never retry without `--operation-id`: that creates a second message.

`max sales bot` has no `--operation-id`. Check the chat before retrying.

### Ctrl-C

Code `130`: the command stops and closes its connection. During a send, the message may already have gone through. Check the chat (`max personal messages list <чат> --limit 3`) before retrying.

Declining a change confirmation also returns this code, without performing the action.

## Local copy and search

### “the message store was written by a newer version …”

Code `3`: another CLI, such as `tg`, or a newer `max`, upgraded the shared store beyond this version's support. Run `max upgrade`. No stored data is lost.

### “two different copies of the store: … — nothing was moved or changed”

Code `3`, on the first run after an update. The shared copy moves once to the WireCat folder, but both the old folder and the WireCat folder hold a `wirecat.db` with different contents — usually because an older `max`, `tg` or `wcat` created a new copy in the old place after the move. Nothing was changed. Keep the copy you need, remove the other, and run the command again. Update all CLIs that share the copy together.

### “nothing recorded for profile … yet — run the command once without --offline”

Code `6`. `--offline` uses only the local copy, and this profile has not yet retrieved anything into it. First run a command with a connection, for example `max personal chats list`.

### `search messages` doesn't find anything

Searching all chats reads the local archive; without `--discover`, searching for words in one named chat also asks the MAX server. An empty response does not prove that there is no message. Check `coverage.next` in the answer `--json`: run the suggested command only after the owner agrees, then search again. `max personal messages sync <чат>` downloads one chat; `max personal messages sync --all --background` downloads every chat at once, and the owner starts it ([download history](./archive.md#скачать-историю), [prepare archive for search](./search.md#сначала-подготовьте-архив)).

### Empty chat list

First check whether you are reading only local storage:

```sh
max personal chats list --trace     # видны ли запросы к MAX
max personal contacts sync         # заново получить полный список контактов
```

If the first run listed chats but the next consecutive run is empty, that is a bug; report it. Subsequent logins may return only changed contacts; the remaining contacts come from the shared local store.

## Background server

### "max serve is already running for profile ..."

Code `2`: only one `serve` per profile. `max personal server status` shows the process and start time; `max personal server stop` stops one started through `server start` or a service.

### The server does not start in the background

The reason will be shown by `max personal server logs`. The usual reason for the service is the keyring: the service starts before the keyring is open, or without `XDG_RUNTIME_DIR`. While the keyring is locked, `serve` exits with code `12`, and systemd starts it again after 30 seconds. If you transferred Node or `max`, run `max personal server install` again: the service starts the paths with which it was installed ([background server](./archive.md#новые-сообщения-сразу-max-serve-и-max-watch)).

## Check that everything works

```sh
max personal doctor
max personal account show
max personal chats list --limit 5
```

`doctor` answers with no errors in the login line, `account show` names your account, and `chats list` shows the latest chats. None of these commands sends anything or marks anything as read.

## Reporting a problem

```sh
max personal doctor reports show          # что попадёт в отчёт и чего в нём не будет
max personal doctor reports create   # записать отчёт в файл и назвать, куда его приложить
```

`create` writes `max-report-<время>.json` in the current directory with permissions `0600`. It contains version, runtime/system, doctor results, the latest failed run and the latest 20 write actions. It excludes message text, chat/person names, phone numbers and tokens. Chat/message ids become consistent labels within the report but different labels in another report. Every run, failed ones included, is saved automatically without `--record` ([run records](./diagnostics.md#каждый-запуск-сохраняется-сам)). Select another run with `--run <id>`; `max personal runs list` shows ids.

The command then prints a link for opening a new issue at [github.com/WireCatLabs/max-cli/issues](https://github.com/WireCatLabs/max-cli/issues), with the title and draft text already filled in. You need a GitHub account. Drag the report file into the text field, describe what you did and what happened, then click “Submit new issue”.

GitHub issues and attached files are public.

⚠ Never attach `~/.cache/max-cli/` or `~/.local/share/WireCat/`: they contain message text.

## Partial results and recovery actions

Each failed item of a partial result includes an `error` with a code, a message and `retryable`:
whether this item can be retried. `retryable` never authorizes automatic write replay: for `outcome_unknown`,
verify whether the action happened first. API limits cannot be increased through local settings;
reduce or split the input instead.

An HTTP 429 while downloading an attachment stops new files in the batch. HTTP 413 is a provider limit; raising a local budget cannot change it.

A failed independent file or history page returns partial results with exit code `0`,
`complete: false` and `batch` or `issue`. Completed downloads and earlier history pages remain
saved. If a provider wait is too long to finish, single-chat `messages sync` includes `issue.retry_after_ms`
and a `resume` boundary; multi-chat fetch exposes per-chat issues and downloads use checkpoints; do not repeat requests before the wait ends. Partial background jobs have
state `partial` and can be retried with `max personal store jobs retry`. Check completeness as well as the exit code.

## Exit codes

| Code | Name | Usual meaning | Help |
|---|---|---|---|
| `1` | `internal_error` | failure in `max` itself | [report](#как-сообщить-о-проблеме) |
| `2` | `validation_error` | a value or combination of options that `max` does not accept; a typo in a command or option; name matches multiple chats | [typo](#опечатка-в-команде-читается-как-имя-профиля), [values](#--limit-takes-a-whole-number-from-1-upwards-not-abc), [multiple chats](#matches-n-chats) |
| `3` | `configuration_error` | error in `config.json`, or a newer version recorded the local copy | [settings](#is-an-unknown-setting), [local copy](#the-message-store-was-written-by-a-newer-version-) |
| `4` | `authentication_error` | no login, session ended, or keyring is unavailable | [no session](#no-session-for-profile-personal), [token not readable](#no-token-found-for-profile-personal-although-it-has-logged-in-on-this-machine) |
| `5` | `permission_error` | `permissions` profile banned | [not allowed](#profile--does-not-let--write-или-profile--denies-) |
| `6` | `not_found` | there is no such chat, message or person; the local copy is still empty | [no chat](#no-chat-matches), [nothing saved](#nothing-recorded-for-profile--yet--run-the-command-once-without---offline) |
| `7` | `confirmation_required` | the chat is not in the list of recipients, or the action is waiting for confirmation, and there is no one to answer | [list of recipients](#chat--is-not-on-the-recipient-list-of-profile-), [asks](#-asks-before-it-acts) |
| `8` | `rate_limited` | profile limit per hour, or MAX asks to wait | [hour limit](#profile--has-sent-n-messages-in-the-hour-), [too many inputs](#max-refused-this-profiles-last-login-for-too-many-attempts) |
| `9` | `timeout` | MAX did not respond in time, or `--timeout` stopped command | [command hanging](#команда-висит) |
| `10` | `network_error` | MAX not available from here | [command hanging](#команда-висит) |
| `11` | `provider_error` | MAX refused the request | [report](#как-сообщить-о-проблеме) |
| `12` | `provider_unavailable` | failure on the MAX side | [report](#как-сообщить-о-проблеме) |
| `13` | `invalid_response` | response that `max` could not read | [unexpected answer](#max-answered-with-something-we-did-not-expect) |
| `14` | `outcome_unknown` | the connection was lost after sending, or the `max sales bot` gateway responded with 502, 503 or 504 to the change: the message could have been sent | [outcome unknown](#outcome_unknown-после-отправки) |
| `130` | `cancelled` | pressed Ctrl-C or answered “no” to a question | [Ctrl-C](#ctrl-c) |
