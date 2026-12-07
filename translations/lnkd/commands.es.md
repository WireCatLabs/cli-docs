---
title: "Comandos de lnkd"
---

<!-- Generated from the command tree by pnpm generate. Do not edit. -->


Busca cualquier comando de lnkd, sus opciones y sus códigos de salida, con la seguridad de que coinciden con
tu versión: esta página se genera a partir del propio programa. Para la misma lista en JSON, ejecuta
`lnkd commands --json`. Las descripciones conservan el idioma de la ayuda.

**La primera palabra es el perfil**, un nombre que eliges tú: `lnkd personal config show`. `LNKD_PROFILE`
hace lo mismo para toda una sesión de la terminal. Nunca se da un perfil por supuesto: un comando que usa una cuenta
se detiene si no lo tiene y muestra los perfiles de este ordenador.

## Opciones para todos los comandos

| Option | What it does |
|---|---|
| `-V, --version` | output the version number. |
| `-v, --verbose` | more detail in what is shown: -v ids, -vv everything we know. Default: `0`. |
| `--json` | machine-readable output: one JSON value on stdout; --json=id,text keeps only those fields. |
| `--jsonl` | machine-readable output: one JSON object per line, for streaming and jq. |
| `--quiet` | diagnostics off; a failure is still said. |
| `--trace` | the connection's own log lines on stderr — never content. |
| `--debug` | on a failure, its whole record — cause and stack — in place of the short line. |
| `--timeout <duration>` | give up on the whole command after this — 30s, 2m, 500ms. |
| `--offline` | answer from what was recorded and never connect; fails if nothing was. |
| `--no-input` | never prompt or open interactive login; piped input remains available. |
| `--max-input-bytes <bytes>` | maximum buffered input bytes (default: 16777216). |
| `--max-output-bytes <bytes>` | maximum machine output bytes (default: 4194304; 0 disables). |
| `--brief` | found items as reference, title, time, author and excerpt only. |
| `--full` | found items with their whole text and every provider field. |
| `--compact` | one line per item for an agent: reference first, text last, paging and next steps as # lines. |
| `--dry-run` | preview parsed arguments and permissions before running the action. |
| `--yes` | go ahead without the question an ask level puts before a write. |
| `--record` | keep this run even where the config says record false; record_input false leaves the typed words out. |
| `--no-record` | do not keep this run, even if it fails. |

## `lnkd commands`

every command by section; --json prints its contract, one path per call

### `lnkd commands info`

one command contract, or all schemas, error reasons and explicit overrides

```sh
lnkd commands info [path]
```

| Argument | | What it is |
|---|---|---|
| `path` | optional | one command path; without one, export schemas, error reasons and explicit overrides. |

**Example:** `lnkd commands info commands`

## `lnkd session`

keep this profile's LinkedIn access token in the OS keyring

### `lnkd session start`

sign this profile in: the LinkedIn access token is asked hidden or read from stdin, never taken as an argument, checked with LinkedIn, and only then kept in the keyring, or in a private file. an access token from your own LinkedIn app, one per profile: the Member Data Portability API (Member) with scope r_dma_portability_self_serve to read your data, or Share on LinkedIn with scopes openid profile w_member_social to post

**Changes something on this computer only.**

```sh
lnkd session start [options]
```

| Option | What it does |
|---|---|
| `--credential-storage <storage>` | where the token is kept: keyring, which falls back to a private file by itself, or file. Default: `keyring`. |

**Example:** `lnkd personal session start`, `lnkd personal session start --credential-storage file`

### `lnkd session status`

show where this profile's token comes from: LNKD_TOKEN, the keyring or a file, never the token; --check asks LinkedIn whose token it is

```sh
lnkd session status [options]
```

| Option | What it does |
|---|---|
| `--check` | ask LinkedIn whether the token still works, and whose it is. |

**Example:** `lnkd personal session status`, `lnkd personal session status --check --json`

### `lnkd session end`

forget this profile's token on this computer; the token itself stays valid in LinkedIn. It leaves your LinkedIn app and its token as they are. To end the token on LinkedIn, remove your app under Permitted Services: https://www.linkedin.com/psettings/permitted-services

**Changes something on this computer only.**

```sh
lnkd session end
```

**Example:** `lnkd personal session end`

### `lnkd session list`

list the profiles on this computer and whether each has a token; picks none

```sh
lnkd session list
```

**Example:** `lnkd session list`, `lnkd session list --json`

## `lnkd sync`

copy fresh messages from LinkedIn's changelog (at most once an hour) and LinkedIn's whole snapshot of your data (a new round at most once a day) into the local store, where chats, messages and wcat search find them; a run stops before its deadline or --max-pages and the next one goes on from there

**Changes something on this computer only.**

```sh
lnkd sync [options]
```

| Option | What it does |
|---|---|
| `--rescan` | start the snapshot over from its first page now, dropping a round in progress and not waiting for its day. |
| `--max-pages <pages>` | at most this many new snapshot pages in this run. |
| `--allow-deletions <count>` | let a file the store holds back drop up to this many records LinkedIn no longer lists. |

**Returns:** linkedin sync — provider, profile, account, state, complete, stopped, progress, round_started_at, and 10 more; every field: lnkd commands info sync

**Example:** `lnkd personal sync`, `lnkd personal sync --max-pages 10 --json`, `lnkd personal sync --rescan`

## `lnkd status`

how far the sync is, in pages, and the last round that reached the store whole; reads only this computer

```sh
lnkd status
```

**Returns:** linkedin sync progress — job, profile, done, total, remaining, state, updated_at, cursor_age_ms, and 6 more; every field: lnkd commands info status

**Example:** `lnkd personal status`, `lnkd personal status --json`

## `lnkd chats`

read the conversations sync copied

### `lnkd chats list`

chats, newest first, archived ones included; the query is answered from the local store, so online, where the messenger filters nothing, it needs --offline

```sh
lnkd chats list [query] [options]
```

| Argument | | What it is |
|---|---|---|
| `query` | optional | field:value terms that narrow the list — the fields are below. |

| Option | What it does |
|---|---|
| `--limit <n>` | how many to show. |
| `--page <n>` | which page, starting at 1. |
| `--all` | every row, no paging. |

**Returns:** chat — ref, id, title, kind, unread_count, last_message_at, participants_count, provider, and 16 more; every field: lnkd commands info chats list

**Next usually:** `lnkd chats show <chat>`, `lnkd messages list <chat> [query]`, `lnkd messages show <chat> [message]`

**Example:** `lnkd personal chats list --limit 10`

### `lnkd chats show`

one chat: its kind, unread count, last message time and who is in it

```sh
lnkd chats show <chat>
```

| Argument | | What it is |
|---|---|---|
| `chat` | required | a conversation id or title. |

**Returns:** chat — ref, id, title, kind, unread_count, last_message_at, participants_count, provider, and 16 more; every field: lnkd commands info chats show

**Next usually:** `lnkd messages list <chat> [query]`, `lnkd messages show <chat> [message]`, `lnkd messages context <chat> [message]`

**Example:** `lnkd personal chats show "Book club"`

## `lnkd messages`

read the messages sync copied

### `lnkd messages list`

a chat's messages, oldest to newest

```sh
lnkd messages list <chat> [query] [options]
```

| Argument | | What it is |
|---|---|---|
| `chat` | required | a conversation id or title. |
| `query` | optional | where to start or which window: id<42, date>=2026-10-01 date<2026-10-20. |

| Option | What it does |
|---|---|
| `--limit <n>` | how many. |
| `--cursor <cursor>` | go on from where the last page stopped; page.next gives it. |

**Returns:** message — ref, id, chat_id, sender_id, sender_name, sender_is_me, timestamp, edited_at, and 34 more; every field: lnkd commands info messages list

**Next usually:** `lnkd posts show <post>`, `lnkd messages show <chat> [message]`, `lnkd messages context <chat> [message]`

**Example:** `lnkd personal messages list "Book club" --limit 20`

### `lnkd messages show`

one message, by its chat and id or by its msg: locator

```sh
lnkd messages show <chat> [message]
```

| Argument | | What it is |
|---|---|---|
| `chat` | required | a conversation id or title; or a msg: locator, with no message id after it. |
| `message` | optional | the message id. |

**Returns:** message — ref, id, chat_id, sender_id, sender_name, sender_is_me, timestamp, edited_at, and 34 more; every field: lnkd commands info messages show

**Next usually:** `lnkd posts show <post>`, `lnkd messages context <chat> [message]`, `lnkd posts update [post]`

**Example:** `lnkd personal messages show "Book club" 101`

### `lnkd messages context`

a message and what came either side of it, oldest first

```sh
lnkd messages context <chat> [message] [options]
```

| Argument | | What it is |
|---|---|---|
| `chat` | required | a conversation id or title; or a msg: locator, with no message id after it. |
| `message` | optional | the message id. |

| Option | What it does |
|---|---|
| `--thread` | the stored reply chain and replies instead of time neighbours; falls back when no graph exists. |
| `--thread-hops <n>` | at most this many links from the hit (default: 8). |
| `--thread-messages <n>` | at most this many messages in each thread context (default: 50). |
| `--thread-bytes <n>` | at most this many bytes of whole messages and links in each context (default: 65536). |
| `--thread-within <duration>` | messages within this long either side of the hit (default: 1d). |
| `--before-n <n>` | how many before it. Default: `5`. |
| `--after-n <n>` | how many after it. Default: `5`. |

**Returns:** message context — ref, id, chat_id, sender_id, sender_name, sender_is_me, timestamp, edited_at, and 46 more; every field: lnkd commands info messages context

**Example:** `lnkd personal messages context "Book club" 101 --before-n 3 --after-n 3`

## `lnkd search`

find messages by words and filters in what sync copied

### `lnkd search messages`

search messenger messages in the local store — what sync copied; --discover searches the archive only

```sh
lnkd search messages [query] [options]
```

| Argument | | What it is |
|---|---|---|
| `query` | optional | strict Lucene query: words, "phrases", AND/OR/NOT, field groups and date ranges; with --saved, more words AND-ed to it. |

| Option | What it does |
|---|---|
| `--thread` | the stored reply chain and replies instead of time neighbours; falls back when no graph exists. |
| `--thread-hops <n>` | at most this many links from the hit (default: 8). |
| `--thread-messages <n>` | at most this many messages in each thread context (default: 50). |
| `--thread-bytes <n>` | at most this many bytes of whole messages and links in each context (default: 65536). |
| `--thread-within <duration>` | messages within this long either side of the hit (default: 1d). |
| `--source <accounts>` | every account of this messenger held in the store; personal, bots or all — the same as in: in the query; or a list: group:work,telegram:Alice. |
| `--limit <n>` | how many. |
| `--page <n>` | which page, starting at 1. |
| `--newest` | newest first instead of best first. |
| `--exact` | bare words and quotes match their exact form only, as exact:word does; text: still matches every form. |
| `--context <n>` | messages before and after each hit; 2 in the terminal, 0 otherwise. |
| `--discover` | find partial word matches, eligible replies and, once messages have vectors, messages close in meaning in the local archive; results are evidence, not confirmed answers. |
| `--timezone <zone>` | the IANA timezone for calendar date boundaries. |
| `--saved <name\|id>` | run a saved search or an earlier run; options typed here replace its own. |

**Returns:** message hit — ref, timestamp, sender_name, sender_is_me, chat_title, timestamp_local, excerpt, matched_in, and 10 more; every field: lnkd commands info search messages

**Next usually:** `lnkd posts show <post>`, `lnkd messages show <chat> [message]`, `lnkd messages context <chat> [message]`

**Example:** `lnkd personal search messages draft --limit 10`

## `lnkd account`

this profile on this computer

### `lnkd account remove`

sign the profile out, then forget it on this computer: its settings, its saved sign-in and its files; --keep-data leaves its messages in the store, where search still finds them, --delete-data deletes them; asks first, or --yes

**Changes something on this computer only.**

```sh
lnkd account remove [options]
```

| Option | What it does |
|---|---|
| `--keep-data` | leave what the store holds of this account, still searchable. |
| `--delete-data` | delete what the store and the tool's own files hold of this account. |
| `--dry-run` | list what it would remove and keep, and change nothing. |

**Returns:** account removal — profile, data, dry_run, account, revoked, config_file, removed, kept; every field: lnkd commands info account remove

**Example:** `lnkd personal account remove --keep-data --dry-run`, `lnkd personal account remove --delete-data --yes`

## `lnkd api`

the raw LinkedIn API, one command per operation of LinkedIn's Member Data Portability pages; LinkedIn publishes no API description

### `lnkd api list`

list every LinkedIn API operation this CLI offers, without calling LinkedIn

```sh
lnkd api list [query]
```

| Argument | | What it is |
|---|---|---|
| `query` | optional | field:value terms that narrow the list — the fields are below. |

**Example:** `lnkd personal api list`, `lnkd personal api list effect:destructive --json=command,path`

### `lnkd api show`

show one operation's parameters and request schema, without calling LinkedIn

```sh
lnkd api show <operation>
```

| Argument | | What it is |
|---|---|---|
| `operation` | required | the operation as api list prints it (quoted), its old name, or its operation id. |

**Example:** `lnkd personal api show "member-authorizations" --json`

### `lnkd api member-authorizations`

whose token it is: the member's id and when they consented — read (GET /memberAuthorizations)

```sh
lnkd api member-authorizations [options]
```

| Option | What it does |
|---|---|
| `--q <value>` | the finder, always memberAndApplication. Default: `memberAndApplication`. |

**Example:** `lnkd personal api member-authorizations`

### `lnkd api member-snapshot-data`

one page of the member's full data copy: one domain's rows, such as INBOX or CONNECTIONS — read (GET /memberSnapshotData)

```sh
lnkd api member-snapshot-data [options]
```

| Option | What it does |
|---|---|
| `--q <value>` | the finder, always criteria. Default: `criteria`. |
| `--domain <value>` | one snapshot domain, such as CONNECTIONS; left out, every domain's pages in turn, and start counts across them. |
| `--start <value>` | the page's index, from 0; past the last page LinkedIn answers 404. |
| `--count <value>` | the page size LinkedIn's own next link carries (10). |

**Example:** `lnkd personal api member-snapshot-data`

### `lnkd api member-change-logs`

the member's changes of the last 28 days, since they consented — read (GET /memberChangeLogs)

```sh
lnkd api member-change-logs [options]
```

| Option | What it does |
|---|---|
| `--q <value>` | the finder, always memberAndApplication. Default: `memberAndApplication`. |
| `--count <value>` | events per page, 1 to 50; LinkedIn advises 10. |
| `--start-time <value>` | the first event's time, in epoch milliseconds, inclusive. |

**Example:** `lnkd personal api member-change-logs`

## `lnkd posts`

the posts this profile published here, from its own copy: the channel cannot be read back

### `lnkd posts list`

posts published from this profile, newest first

```sh
lnkd posts list [query] [options]
```

| Argument | | What it is |
|---|---|---|
| `query` | optional | field:value terms that narrow the list — the fields are below. |

| Option | What it does |
|---|---|
| `--limit <n>` | rows per page, 1–500. Default: `50`. |
| `--page <n>` | which page, starting at 1. Default: `1`. |

**Returns:** content post — kind, external_id, deleted; every field: lnkd commands info posts list

**Example:** `lnkd work posts list`, `lnkd work posts list published:>=2026-12-01`

### `lnkd posts show`

one post with its text, its authors and tags by name, its earlier versions and its last numbers

```sh
lnkd posts show <post>
```

| Argument | | What it is |
|---|---|---|
| `post` | required | the post's id at the source, as posts list shows it. |

**Returns:** content post detail — kind, external_id, deleted; every field: lnkd commands info posts show

**Example:** `lnkd work posts show 10`

### `lnkd posts search`

find posts in the copy by the words of their title and text, and by meaning once wcat sync built their vectors

```sh
lnkd posts search <words> [options]
```

| Argument | | What it is |
|---|---|---|
| `words` | required | every word must match, or any with OR; "a phrase", -word to leave posts out; three letters start words; a question finds what holds some of its words. |

| Option | What it does |
|---|---|
| `--exact` | words as written: no other forms, no nearest spellings, no meaning. |
| `--limit <n>` | rows per page, 1–500. Default: `50`. |
| `--page <n>` | which page, starting at 1. Default: `1`. |

**Returns:** content hit — kind, external_id, deleted; every field: lnkd commands info posts search

**Example:** `lnkd work posts search 'pricing -draft'`, `lnkd work posts search "how do we price the team plan?"`

### `lnkd posts create`

publish a new post now: the channel keeps no draft and cannot be read back

**Changes something in the service.**

```sh
lnkd posts create [options]
```

| Option | What it does |
|---|---|
| `--text <text>` | the post's text, as typed here; or --text-file. |
| `--text-file <path>` | the post's text, from a file, or - for stdin; or --text. |
| `--visibility <who>` | who sees it: connections or public; required. |
| `--link <link>` | an address the post shares; the card shows only what is sent. |
| `--title <title>` | the title of the link's card. |
| `--photo <file>` | an image file the post carries. |
| `--photo-alt <text>` | the image described, for those who cannot see it. |
| `--video <file>` | a video file the post carries. |
| `--at-time <time>` | not on this channel: a post goes out when it is created. |

**Returns:** content write — operation_id, post; every field: lnkd commands info posts create

**Example:** `lnkd work posts create --text 'Version 2 is out' --visibility connections`, `lnkd work posts create --text-file post.md --visibility connections`, `lnkd work posts create --text-file post.md --photo chart.png --photo-alt 'Sales by month' --visibility public`

### `lnkd posts delete`

delete a post this profile published, for good: the channel has no trash

**Changes something in the service.**

```sh
lnkd posts delete <post> [options]
```

| Argument | | What it is |
|---|---|---|
| `post` | required | the post's id, as posts list shows it. |

| Option | What it does |
|---|---|
| `--allow-delete` | say the delete is for good, as nobody gets the post back; checks posts.delete.force. |

**Returns:** content write — operation_id, post; every field: lnkd commands info posts delete

**Example:** `lnkd work posts delete 1001 --allow-delete`

### `lnkd posts update`

not on this channel: a post on this channel cannot change once it is out; delete it and publish a new one

```sh
lnkd posts update [post]
```

| Argument | | What it is |
|---|---|---|
| `post` | optional | the post's id. |

**Example:** `lnkd work posts update 1001`

### `lnkd posts publish`

not on this channel: posts create publishes at once on this channel: there is no draft to publish and no --at-time

```sh
lnkd posts publish [post]
```

| Argument | | What it is |
|---|---|---|
| `post` | optional | the post's id. |

**Example:** `lnkd work posts publish 1001`

### `lnkd posts unpublish`

not on this channel: this channel has no draft to take a post back to; posts delete --allow-delete deletes it

```sh
lnkd posts unpublish [post]
```

| Argument | | What it is |
|---|---|---|
| `post` | optional | the post's id. |

**Example:** `lnkd work posts unpublish 1001`

## `lnkd doctor`

the state this installation is in, without connecting unless --online

```sh
lnkd doctor [options]
```

| Option | What it does |
|---|---|
| `--online` | also connect once and read the account; sends nothing. |

**Example:** `lnkd doctor`, `lnkd doctor --json`

### `lnkd doctor reports`

problem reports

#### `lnkd doctor reports show`

what a problem report holds; writes nothing

```sh
lnkd doctor reports show
```

**Example:** `lnkd doctor reports show`

#### `lnkd doctor reports create`

write a problem report to a file, and say where to send it

**Changes something on this computer only.**

```sh
lnkd doctor reports create [options]
```

| Option | What it does |
|---|---|
| `--run <id>` | the run the report is about; the newest failed one if not given. |
| `--output <file>` | where to write it; a new file in this directory if not given. |

**Example:** `lnkd doctor reports create --output ./problem-report.json`

## `lnkd skill`

the instructions an agent is given for this tool

### `lnkd skill show`

print SKILL.md — `lnkd skill install` puts it where Claude Code, Codex, Gemini CLI and OpenClaw look for it, and where Hermes does on request; --for prints the copy already there

```sh
lnkd skill show [options]
```

| Option | What it does |
|---|---|
| `--for <agents>` | print the copy installed for these agents instead of this version's. One of: `claude`, `agents`. |

**Example:** `lnkd skill show`

### `lnkd skill install`

write SKILL.md to \~/.claude/skills/linkedin-cli/ (Claude Code) and \~/.agents/skills/linkedin-cli/ (Codex, Gemini CLI, OpenClaw); --for hermes also has Hermes read \~/.agents/skills, which changes Hermes's own settings, so all leaves it out

**Changes something on this computer only.**

```sh
lnkd skill install [options]
```

| Option | What it does |
|---|---|
| `--for <agents>` | which agents to install for. One of: `claude`, `agents`, `hermes`, `all`. Default: `all`. |

**Example:** `lnkd skill install --for agents`

### `lnkd skill status`

for each place `lnkd skill install` writes to, and for the copy Hermes reads: the path, the version installed there, and whether it is current, stale, missing or unversioned

```sh
lnkd skill status
```

**Example:** `lnkd skill status`, `lnkd skill status --json`

## `lnkd mcp`

serve this profile to an agent over MCP and set it up — `claude mcp add lnkd -- lnkd <profile> mcp serve`

### `lnkd mcp serve`

serve this profile to an agent over MCP, on stdin and stdout — `claude mcp add lnkd -- lnkd <profile> mcp serve`; `lnkd mcp serve --profiles a,b` or `--profiles all` serves those profiles from one server and each tool asks which

**Changes something in the service.**

```sh
lnkd mcp serve [options]
```

| Option | What it does |
|---|---|
| `--permission <key=level>` | make a permission stricter for this server only, like api.member-snapshot-data=deny; it never loosens the profile; repeat for more keys. |
| `--profiles <names\|all>` | serve several profiles from one server instead of one: names, comma-separated, or all for every profile. |
| `--http` | serve over HTTP on 127.0.0.1 for ChatGPT and Claude in the browser, behind your tunnel; the profile's permissions decide. |
| `--port <port>` | the local port for --http (default 8765). |
| `--public-url <url>` | the tunnel's https address the browser apps use, e.g. https://<name>.ts.net or https://<name>.ts.net/tg. |

**Example:** `lnkd personal mcp serve`, `lnkd mcp serve --profiles work,personal`, `lnkd personal mcp serve --http --public-url https://laptop.example.ts.net`

### `lnkd mcp revoke`

forget every login `mcp serve --http` gave a browser app, of this profile or of the server `--profiles` names; each app must log in again

**Changes something on this computer only.**

```sh
lnkd mcp revoke [options]
```

| Option | What it does |
|---|---|
| `--profiles <names\|all>` | serve several profiles from one server instead of one: names, comma-separated, or all for every profile. |

**Example:** `lnkd personal mcp revoke`, `lnkd mcp revoke --profiles all`

### `lnkd mcp server`

start, stop and check `mcp serve --http` in the background; status shows the login code for a browser app

#### `lnkd mcp server start`

start `mcp serve --http` apart from this shell and answer once it listens, with its login code

**Changes something on this computer only.**

```sh
lnkd mcp server start [options]
```

| Option | What it does |
|---|---|
| `--port <port>` | the local port (default 8765). |
| `--public-url <url>` | the tunnel's https address the browser apps use, e.g. https://<name>.ts.net or https://<name>.ts.net/tg. |
| `--permission <key=level>` | make a permission stricter for this server only; repeat for more keys. |
| `--profiles <names\|all>` | the server of several profiles that `mcp serve --profiles` serves: names, comma-separated, or all. |

**Example:** `lnkd personal mcp server start --public-url https://laptop.example.ts.net`

#### `lnkd mcp server stop`

stop `mcp serve --http` — only one that `mcp server start` started

**Changes something on this computer only.**

```sh
lnkd mcp server stop [options]
```

| Option | What it does |
|---|---|
| `--profiles <names\|all>` | the server of several profiles that `mcp serve --profiles` serves: names, comma-separated, or all. |

**Example:** `lnkd personal mcp server stop`

#### `lnkd mcp server status`

whether `mcp serve --http` runs, on which port and address, the login code for a new browser app, and the apps logged in

```sh
lnkd mcp server status [options]
```

| Option | What it does |
|---|---|
| `--profiles <names\|all>` | the server of several profiles that `mcp serve --profiles` serves: names, comma-separated, or all. |

**Example:** `lnkd personal mcp server status --json`

### `lnkd mcp config`

print the mcpServers entry for Claude Desktop, Cursor and others, with full paths; writes nothing

```sh
lnkd mcp config [options]
```

| Option | What it does |
|---|---|
| `--permission <key=level>` | make a permission stricter for this server only, like api.member-snapshot-data=deny; it never loosens the profile; repeat for more keys. |
| `--profiles <names\|all>` | serve several profiles from one server instead of one: names, comma-separated, or all for every profile. |

**Example:** `lnkd personal mcp config`, `lnkd mcp config --profiles all`

### `lnkd mcp add`

add this profile's local MCP server to Codex or Claude Code

**Changes something on this computer only.**

```sh
lnkd mcp add <client> [options]
```

| Argument | | What it is |
|---|---|---|
| `client` | required | codex or claude-code. |

| Option | What it does |
|---|---|
| `--allow-writes` | acknowledge that this profile offers writing tools. |
| `--permission <key=level>` | make a permission stricter for this server only, like api.member-snapshot-data=deny; it never loosens the profile; repeat for more keys. |

**Example:** `lnkd personal mcp add codex --allow-writes`

### `lnkd mcp check`

check this profile's local MCP handshake and tool list

```sh
lnkd mcp check [options]
```

| Option | What it does |
|---|---|
| `--permission <key=level>` | make a permission stricter for this server only, like api.member-snapshot-data=deny; it never loosens the profile; repeat for more keys. |

**Example:** `lnkd personal mcp check`

## `lnkd upgrade`

upgrade lnkd with the package manager that installed it; --check only looks

**Changes something on this computer only.**

```sh
lnkd upgrade [options]
```

| Option | What it does |
|---|---|
| `--check` | say whether a newer version exists, and install nothing. |

**Example:** `lnkd upgrade --check`

## `lnkd config`

the settings in force, and where each one came from

### `lnkd config show`

the profile, the profiles that exist, and each setting with where it came from

```sh
lnkd config show
```

**Example:** `lnkd personal config show`

### `lnkd config set`

save a setting to the configuration file

**Changes something on this computer only.**

```sh
lnkd config set <setting> <value> [options]
```

| Argument | | What it is |
|---|---|---|
| `setting` | required | one of: limit, timeout_ms, color, record, record_input, keep_runs_for_days, keep_successful_runs_for_days, keep_store_runs_for_days, runs_size_limit_mb, permissions, requests_per_minute, search_reranker, embedding_provider, embedding_model, embedding_base_url, embedding_dims, models, update_check, skill_hint, search_stemmers.cyrillic, search_stemmers.latin, owner_languages, crm.<provider>:<account>.links, crm.<provider>:<account>.company-types, crm.<provider>:<account>.scope, crm.<provider>:<account>.unassigned, crm.<provider>:<account>.self, crm.<provider>:<account>.stage-tasks, crm.<provider>:<account>.activities, crm.<provider>:<account>.files.max_files, crm.<provider>:<account>.files.max_file_mb, crm.<provider>:<account>.files.max_run_mb, crm.<provider>:<account>.files.run_minutes, crm.<provider>:<account>.files.days, crm.<provider>:<account>.files.max_total_mb. |
| `value` | required | a number, true or false; for a group tg:work,max:Alice,email:me@x. |

| Option | What it does |
|---|---|
| `--defaults` | change what every profile gets, rather than this profile. |

**Example:** `lnkd personal config set limit 20`

### `lnkd config unset`

remove a setting from the configuration file

**Changes something on this computer only.**

```sh
lnkd config unset <setting> [options]
```

| Argument | | What it is |
|---|---|---|
| `setting` | required | one of: limit, timeout_ms, color, record, record_input, keep_runs_for_days, keep_successful_runs_for_days, keep_store_runs_for_days, runs_size_limit_mb, permissions, requests_per_minute, search_reranker, embedding_provider, embedding_model, embedding_base_url, embedding_dims, models, update_check, skill_hint, search_stemmers.cyrillic, search_stemmers.latin, owner_languages, crm.<provider>:<account>.links, crm.<provider>:<account>.company-types, crm.<provider>:<account>.scope, crm.<provider>:<account>.unassigned, crm.<provider>:<account>.self, crm.<provider>:<account>.stage-tasks, crm.<provider>:<account>.activities, crm.<provider>:<account>.files.max_files, crm.<provider>:<account>.files.max_file_mb, crm.<provider>:<account>.files.max_run_mb, crm.<provider>:<account>.files.run_minutes, crm.<provider>:<account>.files.days, crm.<provider>:<account>.files.max_total_mb. |

| Option | What it does |
|---|---|
| `--defaults` | change what every profile gets, rather than this profile. |

**Example:** `lnkd personal config unset limit`

### `lnkd config migrate`

write each setting the file lacks at its default, keeping yours

**Changes something on this computer only.**

```sh
lnkd config migrate
```

**Example:** `lnkd config migrate`

### `lnkd config repair`

fix broken JSON syntax in the settings file — comments, a missing or extra comma, unquoted keys, single quotes, missing closing brackets at the end — keeping every value, with a backup beside it; refuses anything with more than one reading and changes nothing then

**Changes something on this computer only.**

```sh
lnkd config repair [options]
```

| Option | What it does |
|---|---|
| `--dry-run` | say what it would fix, and change nothing. |

**Example:** `lnkd config repair`, `lnkd config repair --dry-run`

## `lnkd runs`

recorded runs — what this tool did, and when

### `lnkd runs list`

recorded runs, newest first

```sh
lnkd runs list [query] [options]
```

| Argument | | What it is |
|---|---|---|
| `query` | optional | field:value terms that narrow the list — the fields are below. |

| Option | What it does |
|---|---|
| `--limit <n>` | how many to show. |
| `--page <n>` | which page, starting at 1. |

**Returns:** run — run_id, command, started_at, status, cli_version, profile, started_at_local, completed_at, and 25 more; every field: lnkd commands info runs list

**Example:** `lnkd personal runs list --limit 10`

### `lnkd runs show`

one run: what it was, how it ended, and every event it logged

```sh
lnkd runs show <run-id> [options]
```

| Argument | | What it is |
|---|---|---|
| `run-id` | required | an id from `lnkd runs list`. |

| Option | What it does |
|---|---|
| `--problems` | only failed responses, warnings and crashes. |

**Returns:** run details — run_id, command, started_at, status, cli_version, directory, event_count, events, and 24 more; every field: lnkd commands info runs show

**Example:** `lnkd personal runs show run-101`

### `lnkd runs path`

the directory holding one run

```sh
lnkd runs path <run-id>
```

| Argument | | What it is |
|---|---|---|
| `run-id` | required | an id from `lnkd runs list`. |

**Returns:** run location — path; every field: lnkd commands info runs path

**Example:** `lnkd personal runs path run-101`

## `lnkd store`

the shared local store every WireCat tool reads

### `lnkd store info`

the store file: where it is, its size, its schema against the one this tool speaks, which tools used it and how many rows it holds, by provider, chat kind, account, year (UTC) and attachment kind, over every account; changes nothing

```sh
lnkd store info
```

**Returns:** store info — path, exists, schema, opens, error, bytes, journal_mode, pages, and 12 more; every field: lnkd commands info store info

**Example:** `lnkd personal store info`

### `lnkd store recover`

check every page and search index of the store, say what is damaged, what it means and the commands that recover it; changes nothing

#### `lnkd store recover run`

copy every readable row into a new file with the sqlite3 program, rebuild the search indexes, mentions and vector index, check it, and put it in place of the store; the damaged file is kept beside it. Refuses while a WireCat timer or process has the store

**Changes something on this computer only.**

```sh
lnkd store recover run
```

**Example:** `lnkd personal store recover run`

### `lnkd store migrate`

bring the store up to this build's schema, then normalize, index and stem the messages and notes stored before it

**Changes something on this computer only.**

```sh
lnkd store migrate [options]
```

| Option | What it does |
|---|---|
| `--no-backup` | migrate even when no rollback copy can be written; older tools then cannot open the store again. |

**Returns:** store migration — path, exists, from, to, normalized, indexed, terms, stemmed, and 2 more; every field: lnkd commands info store migrate

**Example:** `lnkd personal store migrate`

## Códigos de salida

Decide según el código, no según el texto: el texto puede cambiar, el código no.

| Code | When |
|---|---|
| `0` | it worked |
| `2` | `validation_error` |
| `3` | `configuration_error` |
| `4` | `authentication_error` |
| `5` | `permission_error` |
| `6` | `not_found` |
| `7` | `confirmation_required` |
| `8` | `rate_limited` |
| `9` | `timeout` |
| `10` | `network_error` |
| `11` | `provider_error` |
| `12` | `provider_unavailable` |
| `13` | `invalid_response` |
| `14` | `outcome_unknown` |
| `15` | `conflict` |
| `130` | `cancelled` |
| `1` | anything else |
