---
title: "Historial de cambios"
---

Cambios destacados de `@wirecat/wirecat` (`wcat`), con una sección por versión, de la más reciente a la más
antigua. Hasta 0.157.0 era `@wirecat/cli-memo` (`memo`). Se utiliza [versionado semántico](https://semver.org/). Antes
de `1.0.0`, una versión menor puede cambiar la API.

Las notas técnicas exactas de las nuevas versiones se conservan en inglés. Las instrucciones de uso están traducidas en sus guías.

## 3.10.38 — 06.12.2026

### Fixed

- **One `wcat sync` makes every record any WireCat CLI stored findable by meaning, until its time budget.** It now
  also embeds what the messengers (tg, max, slk, wa) synced, the notes and documents of files, drive and ydisk, the
  issues and comments of lnr and gthb, and the CRM activities of amo, attio, hubspot and b24, when their own sync ran
  out of time. A passage a CLI already embedded has a vector and is skipped. Messages go last, so a large messenger
  archive does not hold the other kinds back. The answer's `remaining` counts the passages still without a vector;
  0 means everything is found by meaning. Built on @wirecat/cli-core 3.15.5, whose syncs embed by default.
- **`search all` points to `wcat sync` when messages or events have no vectors yet**, not to a messenger's
  `conversations rebuild` or `gcal sync --embed`.

## 3.10.37 — 06.12.2026

### Fixed

- **The "meetings by meaning" step of `wcat sync` no longer blocks other tools writing to the store.** It wrote a page
  of up to 100 meeting transcripts in one write and held the store's lock for 5 to 7 s. Another tool writing at the
  same time (a `gthb sync`, another step) waited at most 5 s, so it failed with "database is locked". With cli-core
  3.15.4 each transcript is written in its own short write, a few milliseconds each, with a pause after it.
- **`wcat skill show search` and the business guide no longer say bank transactions are left out of `search all`.**
  They are part of the business results; `wcat transactions list` still filters them by field.

## 3.10.36 — 06.12.2026

### Fixed

- **`wcat search all` gives the first page to the hits that answer, not to one kind.** With cli-core 3.15.1:
  - Documents no longer take six of ten lines. One kind holds at most three things in a block of ten while another
    kind has a hit almost as close, so the mail or message that answers stays on page one.
  - A weak best hit of each source no longer leads the page.
  - Copies of one thing (a document under one title, mails of one thread) stand newest first inside their block of
    ten, with their dates, so the latest version is read first and the older one is still there.
  - `later` now reads mail: an older mail gets its thread's newest mail, and a document gets the newest document under
    its title, however late they came.
  - A long note found by meaning shows the passage of its best chunk instead of its first lines.
- **The wcat skill is back to the text that answered most questions in the memory benchmark.** The instructions
  agents read (`SKILL.md` and `wcat skill show search`) are again those of 3.10.33. An agent starts with the owner's
  whole question, checks each hit against the question's details, searches again on a near miss and lets the latest
  record win. The not-found wording added in 3.10.34 is gone: on held-out questions the older text answered more.

## 3.10.35 — 06.12.2026

### Added

- **`wcat search all --only code` searches synced GitHub pull requests alone.** cli-core 3.15.0 added `code` to
  `search all`, and a plain `search all` already reads it; `--only` now accepts it too.

## 3.10.34 — 06.12.2026

### Added

- **`wcat records import` reads a phone's call log and bank statements as they are.** SMS Backup & Restore's calls
  XML and a call log CSV come in as calls (`wcat events list event_type:call`), one per call, so an overlapping
  backup adds nothing. OFX, QFX, QBO and a bank's CSV statement come in as the account and its transactions, which
  wait for you in `wcat review`. `--date-order` now also reads a call log or statement CSV, `--timezone` a call log
  CSV, and the new `--currency` names a statement CSV's currency when it has no column for it
  ([Bring in another app's export](./business.md)).

### Fixed

- **A long meeting transcript no longer fails `wcat sync`.** The "meetings by meaning" step failed with "Transcript
  exceeds the vector text read budget" once the stored transcripts passed 4 MiB together, so every timer run exited
  1 and raised its desktop alert. cli-core 3.15.0 reads them a page at a time within that budget. A transcript over it
  on its own (over 4 MiB or 10000 lines) is left out: the sync names how many under `left_out` and in `meta.issues`,
  search still finds them by words, and the run exits 0.
- **Agents using the wcat skill say "not found" when no record states the asked fact.** On questions the archive
  could not answer, agents answered from a record on the same topic that stated another fact: the new time of a moved
  event when the owner asked for the original one, a message when a call was asked. The skill now has the agent
  answer only from records that state the facts the answer rests on. Without one, the agent says "not found", what it
  searched, and the closest record with how it differs. A judgement worked out from stated facts (free or not, a
  count) still counts, and a record that states the fact is still the answer.
- **One `wcat sync` embeds the whole backlog for search by meaning.** Each step of a sync embedded at most 600
  chunks, scaled down by the model's speed: with EmbeddingGemma, the default model, a sync embedded 97 meeting chunks,
  so 1,500 took about fifteen syncs. Now every step embeds until nothing is left or the sync's time budget is spent:
  `--timeout` when given, otherwise 10 minutes from the start of the sync. Each batch is saved, so a sync stopped by
  the budget answers `left` with the next step `wcat sync`, and the next run goes on. `--no-embed` and a missing
  model work as before. Notes are embedded by the files CLI and keep its own limit per run. A long sync holds the
  sync lock longer, so a `wcat sync` started by hand during a timer run is refused with `sync.running` for up to
  about 10 minutes.

## 3.10.33 — 05.12.2026

### Added

- **`wcat sync` embeds posts for search by meaning.** The posts and pages a content CLI keeps in the store (WordPress,
  LinkedIn) get their vectors in every sync, a bounded batch a run, as memories and calendar events do, and the
  answer says `posts by meaning: N chunks embedded`. `posts search` in those CLIs and `wcat search all` then find a
  post by what it means, not only by its words. See [the archive guide](./archive.md).

### Fixed

- **A timer run of a wcat build in a checkout or worktree leaves the systemd timer as it is.** A `wcat sync` with
  `WCAT_AUTO=1` from such a build rewrote `wcat-import.service` to start that build and enabled the timer again, and
  with a config that had the timer off it removed the timer. Now a timer run changes the timer only from the wcat the unit
  already starts or from a global install of npm, pnpm or Bun. That is the check any wcat command makes before it
  moves the timer to a new install. Any other build says on stderr that it left the timer as it is.
- **Search by meaning starts about a second sooner with embeddinggemma.** cli-core 3.14.8 loads the model's
  tokenizer from a cache written on first use (`tokenizer.cache.v8` beside the model) instead of rebuilding it from
  its 20 MB `tokenizer.json` on every call. On a benchmark store, `wcat search all` went from about 4.3 s to 3.45 s.
- **The archive page says where a phone recorder's calls get their vectors.** They are stored as documents and
  embedded with the notes; the meetings step covers meeting accounts such as the ones `zm` imports
  ([archive](./archive.md)).

## 3.10.32 — 05.12.2026

### Fixed

- **`wcat sync` embeds meeting transcripts and people.** Meetings that `zm` imported and a phone recorder's
  transcripts were found by words only until someone ran `zm meetings embeddings` for each account. Every sync now
  splits and embeds the transcripts of every meeting account, reports `meetings_embedded {chunks, left}`, and the
  `sync.embed-more` step names meetings while any are left. People get a chunk each with payments, transactions and
  tasks ([archive](./archive.md)).
- **cli-core 3.14.6.** Cancelled calendar events are found, with "Cancelled." in their text; one-to-one chats are
  built for search by meaning after group chats; embedding a meeting batch no longer loses it on a timeout.
- **The wcat skill no longer answers from a near miss.** An agent searched once, the right record was not in the
  first hits, and it answered from a record on the same topic with another year, event or person. The skill now has
  the agent check each hit against the question's person, event, date and "now", search again with names, other
  words, a `date:[… TO …]` window or `--source` when the hits only nearly fit, and say "not found" with what it
  searched rather than answer from a near record. When records disagree, the latest one that states the value wins,
  and the answer names the older value. A long text is read on through the `--page 2` its answer names, opened alone
  with `wcat show` so it keeps the whole page. The claim that the answer is nearly always in the first five hits is
  gone.

## 3.10.31 — 05.12.2026

### Added

- **Payments, bank transactions and tasks are found by meaning.** Every `wcat sync` embeds each of them as one chunk
  of its own fields, reports `records_embedded {chunks, left}`, and `search all` finds them by meaning as well as by
  words ([archive](./archive.md)).

### Fixed

- **`wcat sync` embeds messages imported through wcat.** A WhatsApp chat or SMS brought in with `wcat records import`
  was never split into chunks, so it had no vectors and was found by words only. Every sync now embeds them after
  the calendar events, reports `messages_embedded {chunks, left}`, and the `sync.embed-more` step names imported
  messages while any are left ([archive](./archive.md)).
- **cli-core 3.14.5.** A list query reads `field>=A field<B` as one date range, and the rest of cli-core 3.14.3 to
  3.14.5.

## 3.10.30 — 05.12.2026

### Fixed

- **A timer run of `wcat sync` no longer fails when another tool holds the store.** When a long write of another
  tool (a large `gthb sync`, for example) kept the store busy past the 5 s wait, a sync step failed as
  `command.crashed` ("this is a bug"), the unit exited 1 and systemd raised its failure alert. Such a step now
  fails as `store.busy`. In a timer run it is listed under `deferred` and in `meta.issues`, the run exits 0 and the
  next run tries again. After 6 such runs in a row, `wcat jobs status` and the notice after each command name it as
  failing until a timer run passes. A sync started by hand still fails, with `store.busy`
  ([installation](./installation.md)).
- **`wcat sync` embeds calendar events for search by meaning.** Events imported with `wcat records import` (an `.ics`
  file or a call log) were split into chunks but never got vectors, so `wcat search` found them by words only. The
  sync also said nothing was left while they had none. Each sync now embeds them as it embeds mail and memories,
  reports them under `events_embedded`, and reports `left` until every event chunk has a vector
  ([archive](./archive.md)).

## 3.10.29 — 05.12.2026

### Added

- **Bitrix24 calls are a recording rule source (`b24`).** `wcat recordings rules create` takes
  `{"tool": "b24", "profile": "<profile>"}` in `sources`, and a rule reads the calls `b24 <profile> meetings sync`
  stored, as it reads Beeline's and Asterisk's. A call with no transcript yet is sent to
  `b24 <profile> meetings transcribe`. Built on @wirecat/cli-core 3.14.2 (was 3.12.13).

### Fixed

- **The shipped `crm-note` prompt marks a doubtful number instead of stating it.** It checks each price and sum
  against the conversation and the deal, and every shipped prompt now shows the open deal's amount.

## 3.10.28 — 04.12.2026

### Fixed

- **`schedule agent … --on-pending-recordings` opens the store as wcat does**: its gate and input now read the store
  through wcat's own opener, with wcat's client name and rules, as every other wcat command. Before, they used
  cli-core's generic opener, which differed when the store file was missing. Built on @wirecat/cli-core 3.12.13 (was
  3.12.12).

### Security

- **cross-spawn 7.1.1 (GHSA-w3gc-668g-rf8f)**: a command with arguments could inject commands on Windows. Built on
  @wirecat/cli-base 3.2.8 (was 3.2.7), which pins the fixed version.

## 3.10.27 — 04.12.2026

### Fixed

- **`wcat recordings`, `wcat notifications`, `wcat system-events` and `wcat owner` work through the `wcat` command.**
  The launcher did not know these words and looked for a separate `wcat-recordings` program, so it failed with "no
  wcat-recordings on PATH"; only `wcat-wirecat recordings …` worked. A word the launcher does not know yet now goes to
  wcat whenever no `wcat-<word>` program is installed. So a mistyped tool name (`wcat tgg`) is now wcat's
  `validation_error` (exit 2) instead of `not_found` with reason `tool.not-installed` (exit 6); WireCat's own tool
  names, such as `tg`, still get `tool.not-installed`.
- **`wcat models speech show` reaches this wcat when an older one is also installed.** The launcher started this wcat,
  which then looked itself up on PATH again and could hand the line to an older npm install, which answered "unknown
  command 'speech'". Built on @wirecat/cli-base 3.2.7 (was 3.2.5).

## 3.10.26 — 04.12.2026

### Fixed

- **A waiting recording step longer than the scheduled agent's input is cut with a true note**: the input says where
  it was cut and names `wcat recordings show <ref> --json` to read it whole. Before, the run cut it with a note that
  the rest waits for the next run, which gave the same cut step again. The schedule's gate and input now come from
  cli-core's shared `recordingsAgentHooks`. Built on @wirecat/cli-core 3.12.12 (was 3.12.11).

## 3.10.25 — 04.12.2026

### Added

- **`wcat schedule agent recordings-agent <agent> "<prompt>" --every 15m --on-pending-recordings` writes the recording
  steps a rule leaves to your agent.** It starts only when a step waits for that agent, so a check every few minutes
  costs no model call, and the agent reads each waiting step (its prompt, its shape and the exact
  `wcat recordings update … --file -` command) as its first input. `wcat recordings status` says under `agent` how
  many steps wait and, when none is scheduled, the command that starts one.

### Fixed

- **Recording rules hand a CRM comment to the CRM's CLI on stdin**, never on its command line, where other programs
  could read it. A CRM CLI too old for that is refused when the rule is saved, and a send from an existing rule to it
  fails, both with `<tool> upgrade`: upgrade every CRM CLI a rule sends to.
- **`wcat recordings show` reports what a skipped CRM write ended in once it was sent** (`failed`, `proposed`), not
  `done`.
- **WireCat Desktop shows the notice for what it runs, and quiet hours hold Desktop's notice too.** In a command
  WireCat Desktop ran, this computer's notice of an alert that also goes to Desktop was marked sent though nothing was
  shown, so Desktop did not know to show its own. It is now marked `suppressed`, and Desktop shows it. A rule's quiet
  hours now hold the `desktop` route as well: the alert is listed at once, and Desktop's notice waits until the quiet
  hours end. Built on @wirecat/cli-core 3.12.11 (was 3.12.10).

## 3.10.24 — 04.12.2026

### Fixed

- **`wcat search all` reads Slack** (cli-core 3.12.9). A store filled from a Slack export, with no sign-in to slk,
  skipped every Slack account as an unknown provider and refused `--source slack`; Slack is now searched with the
  other messengers, `slk` its short name. The digest names it Slack.
- **A bank or card statement line found by `wcat search all` carries its statement date** (cli-core 3.12.10), not the
  time of the import, so a question about one month ranks that month's payments first. Payments, invoices, orders
  and contracts carry their own dates the same way.
- **The `wcat jobs` timer names Node by the stable link and stops rewriting a working unit.** When
  `~/.local/share/wirecat/node` leads to the Node that runs wcat, `wcat-import.service` names the link in `ExecStart`
  and its PATH, so `nvm uninstall` of an old version no longer breaks the timer. A unit whose `ExecStart` already runs
  the same Node and the same wcat by another path (a link the owner set by hand) is left as it is: before, every wcat
  command wrote the versioned path back. The unit gets `OnFailure=wirecat-alert@%n.service` when that template unit is
  installed. On cli-core 3.12.9.

### Security

- **`--from-app` is hidden from help, `commands --json`, the command pages and the skills.** It is WireCat Desktop's
  word that you clicked, and an agent that reads about it could pass it in a terminal. It still works in a terminal,
  and Desktop is unchanged. MCP tools never take it, and every MCP run is the agent's whatever it passes: you decided
  that an agent in a terminal runs with your rights by your choice, and that MCP is the boundary. On cli-core 3.12.10,
  which hides it on the shared owner settings (`models ai`, `models speech`, `models chats`, `models local-only`,
  `models picture-reading`, `notifications`, `recordings`) too.

## 3.10.23 — 04.12.2026

### Fixed

- **A recording rule that sends tasks to a CRM whose tool cannot make them is refused when you save it.** 3.10.16
  said a rule sends a comment and tasks to HubSpot, Attio, Bitrix24 or amoCRM. That was wrong for tasks: only HubSpot
  and Attio took them then, and in Bitrix24 and amoCRM each task failed only when it was sent. amoCRM takes tasks
  from amo-cli 0.8.4. Bitrix24 takes comments only for now. `wcat recordings rules create`, `update` and `import` now
  ask the installed CRM tool what it takes, and refuse `tasks` (or a comment) it cannot make, with the fix: remove
  them from the rule, or install a version that takes them. Built on @wirecat/cli-core 3.12.7 (was 3.12.5), which
  also keeps a meeting's files on `meetings sync --meeting`.
- **`wcat records import calendar.ics` puts each occurrence of a repeating event on its real date.** A weekly meeting
  was one event on its first date, so "the standup on 13 January" could not be found. Each occurrence is now its own
  event, a moved occurrence sits on its new date, and search shows the series once. A series with no end runs to a
  year past the import.
- **A cancelled event in an `.ics` import is kept and marked cancelled,** no longer left out: a cancelled meeting, a
  cancelled occurrence and a removed one (EXDATE). `wcat events list` shows it with `status: cancelled`, so "was the
  Tuesday sync cancelled?" has an answer. A file imported before keeps its old single series record beside the
  occurrences; delete it to drop it. Built on @wirecat/cli-core 3.12.8 (was 3.12.7).

## 3.10.22 — 04.12.2026

### Added

- **`wcat system-events` lists what happened in the tools, such as a failed sync or an expired sign-in.** `list`
  narrows with a query (`wcat system-events list type:auth.expired`) and goes on with `--cursor`, `types` says what
  each type means, and `watch --jsonl` prints new ones as they come. The events hold the tool, profile, codes and
  counts, never the text of a message.
- **`wcat notifications` shows and manages what the tools told you.** Since cli-core 3.12, a notice about an expired
  sign-in, a failed sync or a notification that could not be sent appears on this computer after a command, and in
  WireCat Desktop. Now `wcat notifications list` shows them, `mark-read` marks them read, and `rules` changes what you
  are told and where. To stop a notice: `wcat notifications rules update sign-in --status disabled`. Marking read,
  retrying and changing a rule are yours: an agent is refused, and MCP does not offer them.

## 3.10.21 — 04.12.2026

### Added

- **A slow computer can give `wcat search` longer than a minute.** `--timeout 2m` on any `wcat search` command sets
  this search's limit, and `WCAT_SEARCH_TIMEOUT=2m` sets it for every search; `0` removes it. The flag wins over the
  variable, and the default stays 60 s. A search that runs out of time now says both ways in its `timeout` error.

## 3.10.20 — 04.12.2026

### Fixed

- **A `wcat` command stops on SIGTERM or Ctrl-C.** The signal only asked the command to stop, and a search went on to
  its end; one `wcat search all` that looped ran for 11 hours and survived SIGTERM. Now wcat ends with 143 (SIGTERM)
  or 130 (Ctrl-C) at most 5 s after the signal, and a second signal ends it at once. A sync still stops at its next
  safe point after one signal.
- **A `wcat search` ends within a minute.** Past it the search fails with a `timeout` error (`command.timed-out`)
  instead of running on.

## 3.10.19 — 04.12.2026

### Fixed

- **`wcat recordings list` pages with `--page`.** It took only `--limit`, while its own next step said `--page`. It now
  takes `--limit` (50 by default) and `--page`, and answers `page.has_more` and `page.next_page`.
- **`wcat recordings confirm <id> --file -` reads the edited text from stdin.** A changed text is marked `edited: true`
  on the delivery, and `wcat recordings retry` sends the edited text again. An empty text is refused.
- **The recordings owner commands take `--from-app`** like every other owner command: `start`, `stop`, `retry`,
  `confirm`, `reject` and `rules create|update|delete|import|test|run`.
- **`wcat models ai keys remove` works when the OS keyring does not answer.** It removes the key from the file store and
  says so (`removed_from`, `keyring_answered: false`); with nothing to remove it says that instead of failing.
- **`wcat recordings rules export --output` is refused under `WCAT_READ_ONLY`.**

## 3.10.18 — 04.12.2026

### Fixed

- **The wcat skill tells the agent to search again when the lines answer only part of a question.** It allowed a
  second search only when no hit was about the question, so an agent that found one part of a two-part question
  answered with that part alone. It now searches for the missing part on its own.

## 3.10.17 — 03.12.2026

### Fixed

- **`wcat show` gives a long document whole in one call, and a huge one in pages.** It cut each text at 2000
  characters, so an agent opened a 9,000-character document a second time. The texts of one answer now share 10000
  characters: one document gets all of them, several split them, a short one keeps what it has and leaves the rest to
  the longer ones, and each keeps at least 500. A longer text comes in pages: the answer says `page 1 of 4`, the
  number of characters in all, and the exact command for the next page (`wcat show <ref> --page 2`), or that this is
  the last page. `--json` gives `page`, `pages`, `page_chars` and `next_page`, and a `show.page` next step.
  `--max-chars` sets each text's page size. `--compact` now prints the text too.
- **`wcat search all --compact` names who each record is from, and prints a short record whole.** A phone call
  printed as an `event`, often titled only by its number, and no event, issue, comment or note named a person, so an
  agent could not cite the source. A call is now `call` with its other side in the sender column; an event shows its
  organizer (`me` when it is the owner), an issue its assignee or creator, a comment its author, a note or document
  the `author:` of its front matter, and a mail the owner sent `to` whom. A record up to 1200 characters is printed
  whole instead of a 240-character excerpt cut again at 400.
- **A month in a question no longer pushes the answer off the page.** `wcat search` now
  moves a hit dated inside the month or date the question names past only the hit right above it, not past up to 50.
  "The court booking in August" now finds the mail written in June about it.
- **A mail is found by the name of the person it was sent to.** `wcat search "Арсений бронь корта"` finds the mail you
  sent to Арсений, not only the mails he wrote.
- **A question about a named person shows their mail on top, next to their chat.** `wcat search all` already put a
  named person's chat first; their mail now joins it there instead of sinking below other people's records.
- **`wcat search all` puts a hit that holds every word of the question above one that holds only some.** Each source's
  best hit still leads its lane.
- **A short record given whole shows its hidden characters again.** Search dropped a byte order mark (U+FEFF) from
  it, so the agent saw neither the character nor the `﻿` that marks it. It is shown as `﻿` again.

## 3.10.16 — 03.12.2026

### Added

- **One first and last name now joins people, in one source or across sources.** With cli-core's next release,
  `wcat people scan` and `wcat sync` join a Telegram contact and a mail sender of one full name, short forms read as
  full and namesakes too. A first name alone, `Саша` or `Женя`, a bot, a company and a pair you rejected or undid
  stay apart. `wcat people show` and `wcat context` mark such a person `joined by name only` and print the
  `wcat people unmerge` that undoes it; `--json` gives them as `name_merges`.
- **`wcat recordings start|stop|status`, `wcat recordings rules run|test` and `wcat recordings list|show`.** Your
  recording rules now run: in the background every 15 minutes once you start it (it is off until then), or now with
  `rules run`. `rules test` shows what a rule would take, its tokens and its whole prompt, and saves nothing. `list`
  and `show` are the run log: each step's output, model, tokens and cost. The results are kept on the recording,
  where search finds them, and sent where the rule's `deliver` says: a comment and tasks on the client's contact in
  HubSpot, Attio, Bitrix24 or amoCRM, a page in Notion, or a Markdown note in a folder. `recordings retry` sends a
  failed write again; with `ask_first`, `recordings confirm` sends a proposal and `recordings reject` drops it.
- **`wcat recordings update`** writes your agent's answer for a step with `"model": "agent"`.
- **Every failure says what to do.** A limit names itself with its numbers and reset time, for example: `Rule "sales
  calls": daily token limit reached (18,000 of 19,000 tokens used today)`, then the reason, the exact
  `wcat recordings rules update … --field tokens_per_day=…` command, and how many recordings wait.
- **`wcat models speech show|set|unset`: one transcription setting for every tool.** `set local` keeps recordings on
  this computer; `set openai [--model <model>] [--base-url <url>]` sends them to OpenAI or a service that works like
  it. Beeline, Zoom, Asterisk and Bitrix24 follow it once they are on this cli-core; a profile's own
  `transcribe_engine`, `transcribe_model` or `transcribe_url` still wins. Only you can change it.
- **`wcat models ai keys set|remove <address>`** stores or removes the key for one address, typed at a hidden prompt
  or piped on stdin, without choosing an AI model. A transcription failure for a missing or refused key names this
  command.

### Fixed

- **Correction to 3.10.12's note on one organization per company.** Companies merge at the end of
  `wcat records import`. A CRM tool's own sync merges them only once that tool is on cli-core 3.10.2 or later: Bitrix24
  and amoCRM are on 3.9.0 and HubSpot on 3.6.0, so their syncs do not merge yet.
- **The wcat skill shows an agent how to read everything about one person.** `wcat search people '<name>' --json`
  gives `person:<id>`, and `wcat context person:<id> --limit 10` lists their messages, mail, events and notes from
  every source. The `search` topic used `telegram:<name>`, which misses mail. When a person is `joined by name only`
  and the records look like two people, the agent tells the owner and never undoes the join itself.

## 3.10.15 — 03.12.2026

### Fixed

- **`wcat sync` no longer fails part way with "run wcat sync again" on a fresh store.** The notes step runs
  `files sync`, which stopped at its own 30 s default limit whatever `--timeout` wcat sync was given, so a slow first
  sync failed on a busy computer. wcat sync now gives files sync the time it has left, and a day when wcat sync has no limit; stopping wcat sync still stops it.

## 3.10.14 — 03.12.2026

### Added

- **`wcat organizations list` pages with `--limit` (500 by default, as before) and `--page`, says `has_more`, and gives
  each organization's `categories`**; `organizations show` and `context` name its `sources`, the source accounts whose
  records it joins (under a group lock, only the group's).
- **`wcat deals list person:"person:12"`** and `wcat leads list person:` keep the deals or leads that person is on, in
  any role.

## 3.10.13 — 03.12.2026

### Added

- **`wcat recordings rules` and recording prompts.** Save, check, list, change, export and import your rules for
  what WireCat makes of recorded calls and meetings: which sources and recordings, the steps with their prompt, model
  and output, where results go, and the limits (1,000,000 tokens a day per rule by default,
  `update --field tokens_per_day=<n>`). A rule that fails its check saves nothing and lists each problem with its
  fix. Prompts are `wcat templates … prompt/<name>`, five built in, with the new `templates create` and `delete`.
  Changing a rule or a prompt is the owner's alone. Running rules comes in the next releases.

## 3.10.12 — 03.12.2026

### Added

- **One company seen in several sources is one organization.** After a CRM sync or `wcat records import`, organizations
  with the same website or company mail domain, tax id or registration number merge, and so do ones with the same name
  and a shared person or phone. A shared name alone waits in `wcat review kind:organization_merge`. Every merge is
  listed with its reason in `wcat organizations show`, and `wcat organizations unmerge` takes it back exactly; the
  owner merges by hand with `wcat organizations merge`.
- **`wcat organizations list` and `show` give each organization's domains and tax ids, its people and its open deals.**
- **`wcat search people` finds people by their company or position**, and shows where each works.
- wcat moves to cli-core 3.10.3.

## 3.10.11 — 02.12.2026

### Added

- **`wcat search` finds a message by its chat's title, its sender's name and its date as well as its text**;
  messenger CLIs re-embed their messages on the next `conversations embed`. wcat moves to cli-core 3.10.1.

### Fixed

- **The wcat skill takes every question about the owner's data, even one that names a channel.** Its description
  and first line now say wcat answers questions about messages, mail, the calendar, calls and meetings, documents,
  notes and the CRM, even when the question names Telegram, WhatsApp, MAX, mail or the calendar, and that sending,
  syncing or changing something stays with that channel's tool. Before, it claimed only questions that named no
  single channel, so an agent asked about a Telegram chat or a meeting picked that channel's tool and never searched
  wcat.

## 3.10.10 — 02.12.2026

### Fixed

- **The wcat skill asks the agent to search with the owner's whole question**, typos and names kept, instead of a
  few key words. It answers from the compact lines when their text is whole and opens a record only when its line
  ends with `…`. A second search stays on `wcat search all`, since one kind (`search messages`) needs every word, and
  a `later:` line is opened before its sender is named. In a benchmark the agent with the old skill picked the wrong
  sender from a `later:` line and found nothing with `search messages`.

## 3.10.9 — 02.12.2026

### Added

- **`wcat owner organizations update --remove-domain <domain>` takes a website domain back from one of your own
  companies**, repeat it for more. A domain the company does not have is skipped. Addresses at that domain that mail
  linked to the company stay. See [people](./people.md).
- **`wcat owner companies` is now `wcat owner organizations`** (`list`, `add`, `update`, `remove`), the same word as
  `wcat organizations`. The old name still works and is no longer listed, so WireCat Desktop 0.12 keeps working. A
  saved permission for `owner.companies.*` now covers only the old name: save it again as `owner.organizations.*`.

### Fixed

- **wcat moves to cli-core 3.10.0 and cli-base 3.2.2**, for `removeOrganizationDomains` and the `--remove-domain` flag.

### Security

- **`search all` honours the CRM CLIs' `files.list` and `activities.list` keys.** Set to `deny` in wcat's config file
  or on `wcat mcp serve --permission`, they leave the text of downloaded CRM files out, and find no deal by its
  activities: the meaning search stops now, and the word search stops once wcat moves to the next cli-core. An agent
  sent from a CRM CLI to wcat reads no more than its CRM profile allows; the owner at a terminal still reads
  everything ([configuration](./configuration.md)).
- **`transactions.list` set to `deny` keeps wallet transactions out of `search all`**, ready for the cli-core that
  finds them.

## 3.10.8 — 02.12.2026

### Added

- **`wcat search all` points at the tasks that hold your words.** Tasks are not a kind it ranks, so when open tasks
  hold the words in their title or description, `next` names `wcat tasks list <words>`, which lists them. See
  [search](./search.md).
- **`wcat documents show` names the organizations a document names**, matched by their whole name in all of its text,
  as `files sources mentions` matches them; the people it names were already there.
- **`wcat people link` takes `person:<uid>` and `me`.** `wcat people link telegram:<your id> me` marks you, and
  `wcat people link email:<address> person:<uid>` joins a mail address to a person. Only you mark who you are. The
  hints of `wcat context` and of `person:me` now name these commands instead of `tg <profile> contacts link`.
- **The `mail-triage` and `morning-digest` skills are under 6 KB each**, with the rest in parts that
  `wcat skill show mail-triage-keep`, `mail-triage-propose`, `mail-triage-stage`, `morning-digest-compare` and
  `morning-digest-report` print. A scheduled mail-triage run still gets the whole skill in its input.

### Fixed

- **A `--compact` row prints the whole date with its year and your time zone's offset**, now that cli-core 3.9.0
  draws it (wcat moves to cli-core 3.9.0 and cli-base 3.2.0): `2025-06-03 20:15 +02:00` instead of `06-03 18:15`,
  and a day as `2025-06-03`, so an agent no longer reads `06-10` as 6 October. `--json` keeps every UTC field and the
  `<field>_local` beside it, as before.
- **A search answer with more hits says `# more: change the words`**, not `raise --limit`: a wider limit only pays
  for more of the same hits.
- **`wcat search all --help` and the search guide say what CRM search reads.** Deals and leads are found by their
  title, company, contacts, the notes, calls, emails and tasks a CRM CLI copied onto them, and the text of downloaded
  CRM files; the help said "title only".

## 3.10.7 — 02.12.2026

### Added

- **`wcat owner show` tells agents who you are and what your companies do, in one read.** Your name, the text about
  you, your files and folders, and each of your own companies with its domains, your role and position, its text,
  files and folders; `next` names what to read after it. `wcat owner update --name … --text-file …` writes yours, and
  `wcat owner companies list|add|update|remove` your companies: `add` finds the company by its domain, then its exact
  name, before it makes one, and refuses free mail and a domain another organization holds. Only you write them: an
  agent's terminal asks with `--as-owner`, WireCat Desktop passes `--from-app`
  ([people](./people.md#you-and-your-own-companies)).
- **cli-core 3.8.14 and cli-base 3.1.9.** The store calls behind `wcat owner` (the owner's name, the own company found
  by domain or name, website domains with the free-mail and held-domain checks) and the word `companies`. cli-core
  3.8.13 also brings its own changes.
- **`wcat messages list <chat>` reads one chat's or email thread's stored messages,** the newest page oldest first,
  narrowed by a `date` query (`'date>=7d'`), with `--limit` and `--cursor` for the page before. It reads wcat's store, as every wcat read does
  ([search](./search.md)).

### Fixed

- **`wcat show` reads every reference from the store and opens it with a wcat command, never another CLI.** A message
  or email now comes with its text, as a note, document or tracker item does, and `open` names `wcat messages show`,
  `wcat messages list`, `wcat people show`, `wcat meetings show` or `wcat documents show` instead of `tg`, `max`, `wa`
  or `files`. Before, `show` sent agents to `tg <profile> messages show`, which failed with a sign-in error wherever
  tg was missing or signed out, though the message was stored. Only a reference the store lacks still names the CLI
  that can fetch it.
- **`wcat projects status` and `projects evidence` read a chat with `wcat messages list`.** The step that reads a
  chat's messages named the messenger's own `messages list` and needed its profile; a sync of a chat held in part
  still names the messenger.
- **The wcat skill says how to read a found record and its neighbours** (`wcat show`, `wcat messages show --before-n
  --after-n`, `wcat messages list`) and no longer sends an agent to another CLI to read.

## 3.10.6 — 01.12.2026

### Added

- **`wcat organizations update <organization> --own on|off` marks one of your own companies, or says it is not one.**
  A CRM's own-company flag never undoes your word. Only you say it: an agent's terminal is refused unless
  `--as-owner` gets a yes, and WireCat Desktop passes `--from-app`. `organizations list` and `show` now say `own` and
  `own_by` (`owner` or `crm`), and `own:true` lists your own companies ([people](./people.md#organizations-and-projects)).
- **cli-core 3.8.12 and cli-base 3.1.8.** A CRM sync makes its users employees, and its company types customers,
  suppliers or partners, of every own company you marked, beside the ones that CRM flags; another CRM's own company
  stays that CRM's. cli-core 3.8.10 to 3.8.12 also bring their own fixes.

### Fixed

- **`wcat organizations show` finds an organization by its id in any store.** It looked among the first 500 by name, so
  in a larger store some were reported as not found.
- **Times come in your own time zone, with the offset.** Text answers (`search`, `show`, `messages show`, people,
  deals, review and digest lines) printed stored times in UTC, often with no mark, so a message sent at 00:30 in Madrid
  read as the day before. They now show the computer's zone, or the one `--timezone` names, as
  `2026-01-15 00:30 +01:00`. `--json` keeps every UTC field as it was and adds `<field>_local` beside it, such as
  `timestamp_local: "2026-01-15T00:30:00.000+01:00"`, with the zone in `meta.timezone`; `--json=ref,timestamp_local`
  picks it. Read the day from the local field. See [Answers for scripts and agents](./usage.md#answers-for-scripts-and-agents).

## 3.10.5 — 01.12.2026

### Fixed

- **`wcat records import` tells an iOS WhatsApp chat `.txt` without `--format`.** Its lines start with
  `[13/4/26, 10:01:02]`, and the leading `[` made wcat read the file as JSON rows and ask for `--type`.

## 3.10.4 — 01.12.2026

### Added

- **cli-core 3.8.9: a message's or an event's people by e-mail, phone, page or handle.** In `wcat records import`, a
  `sender`, `recipients`, `organizer` or `attendees` cell may hold `zorvia@acme-test.org`, `Name <address>`, `+34…`,
  a profile page or `handle:<name>`: the person is matched or made by it, never by name, so a `messages.csv` needs no
  `people.csv`. `records templates show message|event --format json` now gives an envelope that imports as it is.

## 3.10.3 — 01.12.2026

### Added

- **`wcat records import` reads the exports of other apps as they are**: a LinkedIn archive (the zip or its folder),
  a Google Contacts CSV, an `.ics` calendar (a file, or a folder or zip of them) and a WhatsApp chat (`.txt` or its
  zip). The kind is told from the files' names and shape;
  `--format linkedin|google-contacts|vcard|ics|whatsapp|tables|envelope`
  names it instead. Each goes into an import account you name (`--account import:linkedin`), and `records check`
  reads it in one dry run. The receipt prints what the export held but the import left out or read differently, one
  `notice <file>:<line>: …` each (cli-core).
- **WhatsApp options**: `--me "<your name in the chat>"` makes your messages outgoing, `--date-order dmy|mdy` reads a
  chat whose dates cannot tell day from month (such a chat is refused without it, never guessed), and `--timezone`
  names the zone of its times, this computer's by default; the receipt says which. A chat comes from its file or
  zip, not stdin, so it never becomes a second thread.

### Fixed

- **Built on @wirecat/cli-core 3.8.7** (was 3.8.6).

### Security

- **cross-spawn 7.1.2 instead of 7.0.6** (GHSA-ghv9-86vm-4v8m, critical). cli-base and the MCP client pin 7.0.6
  exactly, so a pnpm override lifts every copy until cli-base ships the bump.
- **cli-base 3.1.7**, whose cross-spawn 7.1.0 is past GHSA-ghv9-86vm-4v8m (critical). The release audit installs
  the packed package with npm, where the pnpm override does not reach.

## 3.10.2 — 01.12.2026

### Added

- **`wcat records import <folder>` imports a folder of tables in one run.** Each `.csv` or `.json` file's name gives
  its type (`people.csv`, `companies.csv`, `messages.csv`, `events.csv`), so a message's sender in `people.csv` or a
  person's company in `companies.csv` resolves in the same run. `records check <folder>` checks every file in one dry
  run. A file whose name names no table, or another kind of file, refuses the whole folder before anything is
  written, and each refusal names its file, line and column (`refused people.csv:14 email: …`) (cli-core). `--type`
  is not for a folder.
- **A JSON file that holds an array of rows is read as a table** of `--type`, its keys the template's column names
  (`wcat records import people.json --type person --account import:crm`) (cli-core).
- **Messages of any kind and meetings have tables and templates**: a LinkedIn message, a chat or an e-mail with its
  thread, sender and recipients, a meeting with its attendees. They go into an `import:<name>` account (cli-core).
- **A vCard file goes into an import's account** (`--account import:contacts`) as well as a phone's. A card's note is
  kept and found by search (cli-core).

### Fixed

- **`wcat search people <name>` finds a person a records import made.** Before, only a search by e-mail address found
  them (cli-core).
- **A JSON array given without `--type` is refused with a hint to pass it**, instead of an `envelope.invalid` error
  about the envelope. A `--type` sheet saved as `.json` is read as JSON rows, not as CSV. `--region` now also reads a
  table's phone numbers instead of being ignored.
- **A refusal of `records import`, `check` and `match` reads `refused <where>: <message> (<code>)`**, with `:` in place
  of ` · `. With `--json`, a table's refusal names its place in `meta.issues` (`people.csv:14 email`), not `/`.
- **Built on @wirecat/cli-core 3.8.5** (was 3.8.4).
- **`search all` runs about 340 fewer SQL statements per search.** The notes it ranks were read one statement per
  note, three times a search; now one statement per table (cli-core). On a synthetic test store a search runs 360 to
  550 statements instead of 705 to 890, and every hit and its order are the same.
- **Built on @wirecat/cli-core 3.8.6** (was 3.8.5).

## 3.10.1 — 01.12.2026

### Added

- **The morning digest keeps what it found on its own in `internal.gaps`.** For each lead that showed something the
  agenda did not, the report keeps one line in the owner's language with the section it belonged in and its
  references. The digest never shows it. The Monday digest sends the week's gaps along the digest's own routes as one
  message (cli-core). Nothing to set up: the routes and the schedule stay as they are.

### Fixed

- **`search all` runs about 130 fewer SQL statements when the question names a person, and about 60 fewer when it
  names nobody.** Each step read the index state and the named chat again; now once per search (cli-core). The hits,
  their order and their `later` records are the same.
- **An ordinary word no longer names a contact.** In "when is the coffee cupping at Boss Shen's shop?", "shop" matched
  a contact saved as "Small appliance shop" and added a hit from that chat (cli-core).
- **`wcat --help` lists hubspot under "Works with"** (cli-core).
- **Built on @wirecat/cli-core 3.8.4** (was 3.8.1).
- **`search people <address>` finds the person who has that e-mail address**, a person a records import made among
  them. A search by name read only the people an account had seen in a chat or mail, so it found no imported person;
  that part comes with the next cli-core, which lists an import's people under its account.

## 3.10.0 — 01.12.2026

### Fixed

- **`search all --compact` keeps 200 characters of a `later:` line, not 120.** At 120 an agent read "We'll do it on
  Sunday, May 25, at 3" and lost the "pm".
- **`search all` costs less when the question names a person**: about 60 to 80 fewer SQL statements per named
  person, same hits in the same order (cli-core).
- **Built on @wirecat/cli-core 3.8.1** (was 3.8.0).

## 3.9.0 — 30.11.2026

### Added

- **`search all --compact` shows `later`.** Each newer record that may change a hit prints as one indented line under
  it: `  later: <ref> · <time> · <start of its text>`, cut to 120 characters (whole with `--full`). The wcat skill
  tells agents to read with `--compact`, so before this they never saw it.
- **A person named in the question brings up their private chat.** "when is the cupping at Boss Shen's shop?" now
  puts the first hits of the chat with Shen Xinyi on top, the name left out of the search there (cli-core). On a
  synthetic store, 4 questions whose fact and correction were not in the top 50 show both at rank 1 or 2.

### Fixed

- **`search all --quick` leaves out `later`.** Search while typing reads words only.
- **Built on @wirecat/cli-core 3.8.0** (was 3.7.0).

## 3.8.0 — 30.11.2026

### Added

- **`wcat search all --json` shows the newer records that may correct a hit, under it.** Each of the first five hits
  can carry `later`: up to 2 newer records that mention the same rare words or follow in the same chat, so a plan
  that changed shows its update. Search ranks by match, not by date, so an old booking often came first and its
  cancellation far below or not at all. On by default; `--no-later` leaves them out. `--compact` does not show them
  yet.

### Fixed

- **A note hit's excerpt goes on past a short line.** A heading such as "Note: New parking space" now shows the lines
  after it, up to about 240 characters, so the answer is in the hit.
- **Built on @wirecat/cli-core 3.7.0** (was 3.6.3).

## 3.7.0 — 30.11.2026

### Fixed

- **Every command that only reads opens the store read-only**, as `wcat search all` does. `wcat search memories`,
  `wcat memories list`, `show`, `context`, `tasks list|show|agenda`, `projects list`, `people list` and the other
  reads opened it writable. On a store an older wcat left at version 81 each of them upgraded it to version 82 and
  built six indexes first, also when sent to `wcat commands --serve`, so WireCat Desktop's search waited for it. They
  now read the store as it is; `wcat store migrate` or the next `wcat sync` builds the indexes.
- **`wcat <group> …` reads the group's accounts read-only** before the command runs.
- **On a store where no base set of stages was made yet, `wcat stages show` lists the default columns without refs**
  instead of making the set. The first change to the stages makes it.
- **Built on @wirecat/cli-core 3.6.3** (was 3.6.2). Its `tasks show|agenda`, `stats tasks show`, `templates` and
  `models consents show`, which wcat mounts, read the store read-only too.

## 3.6.0 — 30.11.2026

### Added

- **`wcat search all` says which period each messenger and mail account holds, and how to fill a gap.** When the
  query names a period (`date:`, or in words: "in March 2024") or nothing is found, `missing` has one
  `{ field: "coverage", why }` entry per account read, and the terminal prints the same lines. A gap names the sync
  that fills it in the account's own tool, such as `mail personal sync --query 'invoice date:[2024-03-01 TO 2024-04-01}'`
  or `tg <profile> messages sync --all --since-time 2024-03-01`. The wcat skill tells agents to read these lines
  before answering "nothing there", and to run the sync only after the owner agrees. From cli-core's
  `periodGaps` and `heldPeriodLines`.
- **`wcat sync` embeds memories for search by meaning**, beside mail, bounded per run like mail.

### Fixed

- **`wcat search memories` searches as every other search does.** It held a memory only when it had every word, so a
  question such as "Where do I buy my coffee beans these days?" found none. Now it takes the query language (`OR`,
  `-word`, `"phrases"`, `word*`), ranks by bm25, finds the memories holding some words of a question, and, once
  `wcat sync` has embedded them, memories close in meaning. Each hit says `found_by`. `--exact` searches the words as
  written. `--limit` says its real cap, 200. See [memories](./memories.md).
- **A note's front matter no longer shows as its text** in a project's evidence context, a key document's title and
  the notes an answer reads, and the cited text a source review shows.
- **Your notes in `wcat context` show what they say, not their front matter**, in text, `--compact` and JSON alike;
  `wcat notes show` keeps the whole note.
- **`wcat search all` says when memories were searched by words only**, as it says for notes and events.
- **A query of dates alone names no lane it could not ask.** `wcat search all 'date:[2024-03-01 TO 2024-04-01}'`
  printed eight "not searched" lines for people, tags, projects, organizations, memories, posts, CRM and business
  records; they are named now only when `--only` asks for them.

## 3.5.0 — 30.11.2026

### Added

- **`wcat search all --quick` searches while you type**. It finds words, word starts and 3+ letter pieces of titles
  only: no meaning, no typo fixes, nothing written to the store. WireCat Desktop's quick search sends it through
  `wcat commands --serve`.
- **`search all` finds people, tags, topics, wcat's projects, organizations, memories and content posts** beside
  messages, mail and the rest. `--only people,tags` keeps to some of them. Each is left out where the MCP server
  denies its list (`people.list`, `tags.list`, `projects.list`, `organizations.list`, `memories.list`, and
  `posts.list` for content posts).
- **`search all` finds meeting passages by meaning** too (cli-core 3.6), with the model the other sources use, in each
  meeting account whose passages have its vectors. A broad title or name piece no longer hides the account's older
  meetings.
- **`wcat store migrate`** brings the store up to this build and builds every search index. `search all` names it
  when rows synced since the last build are not found by their words yet.

### Fixed

- **Searches open the store read-only and never write to it.** A store wcat may not write is
  still searched. Rows written since the index was last built are counted in the answer, with `wcat store migrate`
  as the next step.
- **`search all`'s step for meetings not indexed yet is `wcat store migrate`**, not `search meetings`, which no longer
  builds the index.

## 3.4.0 — 30.11.2026

### Changed — may break callers

- **Renumbered from 4.0.0, same code.** `bin/release` raised the major on its own for the new search default
  below, and only the owner picks a major
  ([WC-REL-7](https://github.com/WireCatLabs/cli-base/blob/main/docs/standards/releases.md#wc-rel-7--versions-are-xyz-a-break-raises-the-minor-anything-else-the-patch-and-only-the-owner-picks-a-major)).
  4.0.0 is deprecated on npm. npm never lets a number be published twice, so 4.0.0 stays taken and is not reused: a
  store that 4.0.0 moved to version 81 opens with 3.4.0 as it is. The 4.0.0 section below is this release under its
  old number.

- **`wcat search` returns 10 hits by default,** not 20: the skill's one search, and the right record is nearly
  always in the first five.

### Fixed

- **`wcat search … --compact` prints the hits and `# more`, not what the store lacks.** The same `# missing:
  coverage`, `# missing: found_by` and `# complete: false` lines ended every search, about a fifth of its output,
  and agents read them as a reason to search again. They still explain an empty answer, and `--json` keeps them in
  `missing` and `meta`.
- **`wcat sync` says when notes and documents still lack vectors.** It read the files CLI's answer in camelCase while
  the files CLI writes snake_case, so the files' embedding count, folder ids and unread files were lost. A run that
  leaves chunks for the next one now says so and answers a `sync.embed-more` next step.
- **The skill has a short read path.** One search with the default limit, a second only when no hit is about the
  question, and the write and owner rules in topic `proposals`.
- **`wcat commands` lists the groups;** `wcat commands <group>` lists one group's commands. Every command at once
  was about 37,000 characters. `--json` is unchanged.
- **`wcat search all --help` describes `--compact`.**
- **`search all` prints `# more` only when more records hold your words** (cli-core 3.5.0, was 3.4.1). It followed
  every search, since search by meaning always has a next neighbour. A note or document hit shows a line of its text,
  not `---` or its heading, and a compact line says a sender who is the chat's title, or a mail's subject, once.
  cli-core 3.5.0 also finds word starts from 3 letters and corrects typos beyond chat messages (store version 81).
- **`wcat --help` and `wcat help options` show wcat's own help** (cli-base 3.1.3, was 3.0.0), not the tool list.
- **The wcat skill description names the entry command.** Agents that searched before reading the skill guessed
  `wcat search "<words>"`, which fails because `search` is a group. The description now says to start with
  `wcat search all '<a few words>'`.
- **An unknown word after a command group names the group's commands and the search meant.** `wcat search MBA`
  failed with only `unknown command 'MBA'`. It now lists the commands of `search` and adds
  `wcat search all 'MBA'`, quoted for a shell and with the account group typed, also as the error's `next` step.
  The command is never run. The code, reason and exit code are unchanged.

## 4.0.0 — 30.11.2026

### Changed — may break callers

- **`wcat search` returns 10 hits by default,** not 20: the skill's one search, and the right record is nearly
  always in the first five.

### Fixed

- **`wcat search … --compact` prints the hits and `# more`, not what the store lacks.** The same `# missing:
  coverage`, `# missing: found_by` and `# complete: false` lines ended every search, about a fifth of its output,
  and agents read them as a reason to search again. They still explain an empty answer, and `--json` keeps them in
  `missing` and `meta`.
- **`wcat sync` says when notes and documents still lack vectors.** It read the files CLI's answer in camelCase while
  the files CLI writes snake_case, so the files' embedding count, folder ids and unread files were lost. A run that
  leaves chunks for the next one now says so and answers a `sync.embed-more` next step.
- **The skill has a short read path.** One search with the default limit, a second only when no hit is about the
  question, and the write and owner rules in topic `proposals`.
- **`wcat commands` lists the groups;** `wcat commands <group>` lists one group's commands. Every command at once
  was about 37,000 characters. `--json` is unchanged.
- **`wcat search all --help` describes `--compact`.**
- **`search all` prints `# more` only when more records hold your words** (cli-core 3.5.0, was 3.4.1). It followed
  every search, since search by meaning always has a next neighbour. A note or document hit shows a line of its text,
  not `---` or its heading, and a compact line says a sender who is the chat's title, or a mail's subject, once.
  cli-core 3.5.0 also finds word starts from 3 letters and corrects typos beyond chat messages (store version 81).
- **`wcat --help` and `wcat help options` show wcat's own help** (cli-base 3.1.3, was 3.0.0), not the tool list.

## 3.3.0 — 29.11.2026

### Fixed

- **A message hit no longer carries `ingested`** (cli-core 3.4.1, was 3.4.0). 3.4.0 added it for mail the server found
  but the store lacks. `found_in: "server"` alone says that now, for mail and messengers alike, and wcat reads only
  the store, so its hits never have it. `search all` hits name `found_in` too.

## 3.2.0 — 29.11.2026

### Fixed

- **Someone who writes to you in a Telegram, WhatsApp or MAX private chat you never answered is a stranger in
  `people list`**, as the owner ruled on 2026-11-29. Mail already worked this way. Your first reply there brings them back as
  a person, and so does a reply in another messenger, mail you wrote them, a meeting, a CRM deal, the address book, a
  small group, a task, or an alias or note you set yourself. `kind:all` and `kind:stranger` still list them. The first
  `people list` after the upgrade works out every kind again. The store moves to version 80, and tools on cli-core 3.0
  to 3.3 still open it.

### Security

- **Search by meaning no longer lets ONNX Runtime report to Microsoft** (cli-core 3.4.0, was 3.3.0). Microsoft's ONNX
  Runtime runs the meaning models once `wcat models download` placed it. Its usage telemetry is on by default: on
  Linux and macOS it kept a device id and an event queue in `~/.cache/Microsoft/DeveloperTools/.onnxruntime/` (macOS:
  `~/Library/Application Support/Microsoft/DeveloperTools/.onnxruntime/`) and sent usage events to Microsoft. wcat now
  turns it off before the runtime loads, for `search all` and every other search by meaning. A folder written before
  this release stays until you delete it. Measured before and after in
  [cli-testing](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/onnx-telemetry/README.md).

## 3.1.0 — 29.11.2026

### Fixed

- **The agent skill is now the first stop for any question about the owner's past, people, agreements or files that
  names no channel**: who said what, what was agreed, find the document, what do I know about someone. It starts with
  `wcat search all` and sends an agent to the channel's own tool (`tg`, `max`, `wa`, `mail`) only to send, sync or
  read a chat the owner named. The channel tools' skills now start only for requests about their own channel.
- **`wcat-wirecat --version` adds the `wcat` command.** Built with cli-base 3.0.0, whose bundle loader starts the tool
  after it prints the version, so the first start that `upgrade` and Desktop run after an install leaves `wcat` in
  place. The installation page no longer says `--version` alone does not count. Uses `@wirecat/cli-core` 3.3.0.

## 3.0.0 — 29.11.2026

### Fixed

- **A global install runs no install script.** pnpm 10 and later answered `pnpm add -g @wirecat/wirecat` with
  "Ignored build scripts … Run pnpm approve-builds -g", and npm 12 blocks the script with a warning. The script
  only wrote the `wcat` command and, when asked, the agent skill. `wcat-wirecat skill install --for all` does both,
  as the install steps already said.

### Removed

- **`WCAT_INSTALL_AGENT`.** It asked the install script for the agent skill; `wcat skill install --for all` installs it.

## 2.0.0 — 29.11.2026

### Added

- **`wcat show` gives a note's or a document's text.** It showed only the title and the `files notes show` command,
  so an agent opened each note a second time. The first 2000 characters come with the reference; `--max-chars`
  asks for more, and a cut text has a `show.whole` next step that reads all of it. A document's text is marked
  `untrusted`, as its title is.
- **Over MCP, a command that shows one record takes its reference as `ref` too.** `documents show`,
  `messages show`, `people show`, `organizations show`, `projects annotations show`, `review show` and the business
  `show` commands take `ref` as the same value as their own argument, which keeps its name. Agents called
  `documents show` with `ref` 55 times in one evaluation run. The command line takes the argument, as before.
  `records show` now takes its `record` over MCP at all; the server left it out.
- **`wcat sync` names its pointers as next steps.** New people matches give a `people review` step and memories
  whose sources changed a `review list kind:memory_source_review` step, so a JSON answer says what the text says.

### Changed — may break callers

- **cli-core 3.2.0.** `wcat_tools_search` gives at most 5 matches, with full arguments for the first 2 and no
  `output` schema (`schema: true` with an exact name gives it). A match shows `availability` only when the command is
  refused or asks first. A listing with no words gives each command one line.
- **A pipe gets JSON, as from every other WireCat CLI.** Without `--json`, wcat printed text when its output went
  to a pipe or a file, so an agent running it in a shell read text meant for a person. Now a terminal gets text and
  anything else gets the JSON answer, the rule every CLI on cli-core follows. A script that reads wcat's text from a
  pipe gets JSON now; `--compact` still prints one line per item.
- **`search all`, `search notes` and `search people` print their `searched:`, `not searched:` and `by words only`
  lines only to a person at a terminal.** A JSON answer already names the accounts read in `meta.accounts` and each
  source left out in `meta.issues`; the sentence why a source was not searched is now in `missing` too, so it is no
  longer lost. `search notes` names a source it could not read in `meta.issues` as well, and says
  `complete: false` then.

### Fixed

- **The MCP server tells an agent to open a note with `show`, and names each argument.** Its instructions named
  `notes show`, which wcat no longer has, and no argument names. The server now answers through cli-core's
  `answered`: each next step is judged by the command it names, and a read of records (messages, notes, documents,
  deals…) goes out without its empty fields, as every cli-core server answers.
- **The MCP Registry entry fits the registry's limit.** Its description was 108 characters and the registry takes
  at most 100, so 1.1.0 reached npm but not the MCP Registry. The next release publishes it there.

## 1.1.0 — 29.11.2026

### Fixed

- **The install steps show pnpm first**, `pnpm add -g @wirecat/wirecat`, with npm as the alternative. pnpm does not
  run wcat's install script, so the second step is now `wcat-wirecat skill install --for all`: it installs the agent
  skill, and this first start adds the `wcat` command.
- **Hints name the files CLI for notes folders, sources and their readers.** An error about a notes folder or a
  source reader, `context`'s line for a person with no note, and the account error for notes said `wcat folders`,
  `wcat sources` or `wcat notes`. Those commands moved to `files` in 1.0.0, so the hints now say `files folders`,
  `files sources readers` and `files notes`.
- **The skill's MCP topic opens a cited note with `show`.** wcat has no `notes show` since 1.0.0.

## 1.0.0 — 28.11.2026

### Changed — may break callers

- **memo is now `wcat`, published as `@wirecat/wirecat`.** The npm package `@wirecat/cli-memo` stops at 0.157.0, and
  `@wirecat/wirecat` starts at 1.0.0. Install
  the new one with `npm install -g @wirecat/wirecat`. Its program is `wcat-wirecat`, and the `wcat` launcher runs it
  as `wcat <command>`. The `memo` and `wcat-memo` programs are gone, with no alias. The MCP server is named `wirecat`
  (`dev.wirecat/wirecat` in the MCP Registry), and its tools are `wcat_read`, `wcat_write` and `wcat_tools_search`.
  The agent skill is `wcat`. The repository moved to
  [WireCatLabs/wirecat](https://github.com/WireCatLabs/wirecat).
- **wcat's folders, variables and keyring entries have wcat's name.** The folders are `~/.config/wcat`,
  `~/.local/share/wcat` and `~/.cache/wcat`. The variables start with `WCAT_` (`WCAT_CONFIG_DIR`, `WCAT_READ_ONLY` and
  the rest), and the keyring service is `wcat`. The first start of wcat moves memo's folders, its keyring entries, its
  `memo jobs` timer, its schedules and its agent skill to the new names, once, also on a bare `wcat-wirecat
  --version`. A folder that wcat already holds files in is never merged: memo's stays where it was, and wcat says so
  on stderr. A run with moved folders (a `WCAT_*_DIR` variable, or a `HOME` of its own) moves nothing.
- **Notes, folders, sources and import belong to the files CLI now.** `wcat notes`, `wcat folders`, `wcat sources`,
  `wcat import` and `wcat notes links` are removed. Use `files` (`npm install -g @wirecat/files-cli`) for them.
  `wcat search notes`, `wcat tags` and `wcat tasks` stay, and read the notes the files CLI stored. `wcat show` opens a
  note or a document with `files notes show`.
- **`wcat sync` runs `wcat-files sync` when the files CLI is installed,** and reports its folders as before. Without
  it, `wcat sync` embeds the stored mail and links people, and `--only notes` fails with `files.not-installed`. The
  `--folder` and `--ignore` options are removed: the files CLI has them.
- **`memo mail findings` is `wcat review findings list|show|add`, `memo mail review` is `wcat review mail`, and
  `memo mail subscriptions list` is `wcat review subscriptions list`.** The `mail` group is gone, with no alias. A schedule that ran the old words runs the new ones after the move.
- **`wcat doctor` no longer checks notes folders**, since the files CLI keeps them.
- **wcat is built on cli-core 3.0.0 and cli-base 2.1.0, and opens store version 79.** The package no longer carries
  its own copy of cli-core. Version 79 renames memo's ids in the shared store: memo's bots become `wcat-mcp`,
  `wcat-findings`, `wcat-mail-findings` and `wcat-scan` (memo's reader becomes the files CLI's `files-reader`), and the
  bulk mailbox becomes `wcat:bulk`. After that, every WireCat tool on a cli-core before 3.0 refuses the store until it
  is upgraded.

## 0.157.0 — 28.11.2026

### Added

- **`memo mail subscriptions list`.** The newsletters and lists you get: mail sent to many readers, one row per list
  (`List-Id`), or per sender when there is none, newest first, with its mail count, its newest mail and where to
  unsubscribe (an https or mailto address its sender's domain signed, and whether one click does it). `type:` keeps
  one mail type, `--source` some mailboxes, `--limit` and `--page` page it. Memo never unsubscribes. See
  [Newsletters and lists](./mail.md#newsletters-and-lists-you-are-subscribed-to).
- **`memo bots list type:`** filters bots by what they send: `alerts`, `receipts`, `newsletters`, `marketing` or
  `messenger`. See [Bots](./people.md#bots).
- **WireCat Desktop reads the MCP port from memo itself.** The manifest (`memo --wcat-describe`) now names the fixed
  MCP port 8767. Desktop reads it from the tool and keeps its own list only as a fallback. Built on cli-base 1.2.0.

### Changed — may break callers

- **`memo upgrade` moves you from memo to wcat.** memo is now `wcat`, package `@wirecat/wirecat`. This is the last
  `@wirecat/cli-memo`. `memo upgrade` installs `@wirecat/wirecat` (and `@wirecat/files-cli` when notes folders are
  set) with the package manager that installed memo, starts it once so it moves memo's folders, keys and timers, then
  removes `@wirecat/cli-memo`. While `@wirecat/wirecat` is not on npm it says so and changes nothing. `--check` shows
  the commands. Its JSON is new: `current`, `installer`, `memo_latest`, `wirecat`, `packages`, `commands`,
  `switched`, `removed`.
- **A daily line says to run `memo upgrade`.** On a terminal only, never in JSON, MCP or a timer run. It asks npm
  nothing.

## 0.156.0 — 27.11.2026

### Added

- **`memo doctor reports show` and `memo doctor reports create`.** They come with cli-core's shared doctor. `create`
  writes one file about a failed run for the author, with every id replaced by a label, and says where to send it.

### Changed — may break callers

- **`memo doctor` is cli-core's shared doctor.** Its JSON keeps every field it had and adds the shared ones: `version`,
  `runtime`, `paths`, `read_only`, `profile_lock` and `profiles` (always `null`, since memo has no profiles). Off a
  terminal, without `--json`, it now answers JSON, as every WireCat doctor does. The `chmod` that makes a file private
  is printed on stderr, also in the text answer, and no longer at the end of the file's line.
- **`memo commands --json` marks cli-core's shared commands with `origin: "cli-core"`**, as every other WireCat CLI
  does: `doctor`, `mcp`, `skill`, `guide`, `runs` and the rest. They said `handwritten`.
- **memo runs on cli-base 1.1.0** (was 1.0.0). See
  [cli-base's changelog](https://github.com/WireCatLabs/cli-base/blob/main/CHANGELOG.md).

### Fixed

- **`memo import`, notes folders and `sources add` read a file up to 10 GB, not 50 MiB.** The limit is cli-core's
  shared file budget: `MESSAGING_ATTACHMENT_MAX_MIB` sets another one, in MiB ([import](https://github.com/WireCatLabs/wirecat/blob/v3.10.38/docs/import.md#limits)).
  A notes file skipped for its size is read on the next import. A file is read whole into memory, so a large one
  needs that much free memory. A recording is heard up to 2 GiB, not 256 MiB, and still up to an hour.

## 0.155.0 — 27.11.2026

### Changed — may break callers

- A sender bot's reference is `bot:<id>`, as cli-core names it from 1.3. `memo bots show`, `memo bots move` and `--into`
  still take the old `sender-bot:<id>`. An agent's reference is now `agent:<id>`, and its type in JSON is `"agent"`
  where it was `"bot"` (`author`, `proposed_by`, `created_by`). See [people](./people.md).
- **memo runs on cli-core 2.0.0** (was 1.1.0). The first open moves the store to version 78, and a tool on cli-core
  1.x then refuses it, so memo 0.154.0 cannot open a store that another 2.0 tool already moved. Upgrade memo, the
  other WireCat CLIs and WireCat Desktop together. Mail search shows each email's type and reach after its labels. See
  [cli-core's changelog](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md).

## 0.154.0 — 25.11.2026

### Added

- **`memo bots list`, `memo bots show` and `memo bots move`.** A bot, a program that writes to you, is now kept apart
  from people (`sender-bot:<id>`), so `people list kind:automated` no longer shows it. `bots list` finds bots by a part
  of a name, address or username (`name:`) or by the organization they send for (`organization:`), a page at a time.
  `bots show` adds every move to or from a bot. `bots move <who> --kind bot|person` is your correction: it moves the
  sender's whole history, past and future, no rule moves it back, and moving it the other way undoes it. Only you can
  run it; an agent's move is refused. See [Bots](./people.md#bots).
- **`memo domain-lists update` and `memo domain-lists list`.** They download and show WireCat's pack of bank, shop,
  news and spam domain lists, which give more organizations a sector. Sender domains are matched on this computer
  only. `--commercial-only` leaves out the lists a paid service may not use, and `--offline` refuses the download.

### Changed — may break callers

- **memo runs on cli-core 1.1.0** (was 1.0.0). The first open moves the store to version 76: bots get their own table
  (version 75) and each email gets a type and a reach (version 76). Both are added only, so a tool still on cli-core
  1.0 keeps opening the store, but its views list no bots: upgrade memo and WireCat Desktop together. See
  [cli-core's changelog](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md).

## 0.153.0 — 25.11.2026

### Changed — may break callers

- **memo runs on cli-core 1.0 and cli-base 1.0** (cli-core 1.0.0, was 0.749.0; cli-base 1.0.0, was 0.132.0).
  cli-core 1.0 moves the message store to version 73 the first time it opens it: an id is never handed out twice,
  and a JSON column holds valid JSON. After that, only tools on cli-core 1.0 open the store. Watch for: upgrade every
  installed WireCat CLI to its 1.0 release first, and stop `serve`, `mcp` and every sync while memo migrates; the
  migration writes a rollback copy first and refuses to run without one. See
  [cli-core's changelog](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md).

### Fixed

- **Over MCP, an input that names no local file is passed as the agent wrote it.** A folder id or path in
  `memo folders remove`, `memo sync --folder`, `memo tags add|remove --folder`, a subfolder in `--subfolder`, a name
  or glob in `memo sync --ignore`, and a command path in `memo commands` were made absolute against the client's
  folder, so `--ignore Psychology` named a folder that does not exist.

### Security

- **An MCP call cannot name a credential folder, a WireCat tool's folder or the message store.** Every option and
  argument that takes a local file or folder (`memo notes export --output-dir`, `memo notes add --text-file`,
  `memo projects annotations export --output` and the rest) is checked by its real path before the call runs, so
  neither a link nor `..` gets past. A refused call answers `permission_error` (`access.denied`) with the option in
  `param`. A run in a terminal is unchanged.

## 0.152.0 — 24.11.2026

### Fixed

- **One bad part of the morning digest no longer costs the whole digest.** A section, item or health entry the agent
  wrote wrong is left out, and the digest ends with a line saying how many were left out. A meeting's time without an
  offset is read as local time. Both come with `@wirecat/cli-core` 0.749.0.

## 0.151.0 — 24.11.2026

### Fixed

- **The morning digest is kept when the agent cannot date one reply.** From 2026-11-21 one `reply` without `since` made
  the whole digest fail its check, and WireCat Desktop showed its raw text. A reply's `since` is now optional, as the
  morning-digest skill says.

## 0.150.0 — 23.11.2026

### Added

- **`search all` finds a tracker's issues, projects and comments.** Issues synced by a tracker CLI such as
  `linear` are ranked with messages, mail, notes and the rest; `--only tracker` reads them alone. An MCP client sees
  them only while `tracker.list` is not denied, and the hits say so when it is. See
  [Configuration](./configuration.md).

### Fixed

- **Deleting a person or an organization also deletes your notes about them.** Before, those notes stayed and lost
  the name. A note that only links to them still stays. `memo people delete` also deletes the people merged into
  that person earlier, so their name and aliases do not come back as a new person; `--json` lists them in `merged`.
  See [Delete a person](./people.md#delete-a-person).
- **Removing an account also removes the relationships it reported** and every fact, note or tag that points at its
  deals and leads. A person you merged with one it imported now stays.

### Security

- **An agent over MCP no longer gets `schedule exec`, `templates preview --file`, `templates edit`,
  `templates reset` or `models consents set`.** An agent runs a saved schedule with `memo schedule run <name>`.
  `schedule exec` runs only a schedule file in memo's own schedules folder; installed schedules keep running.

## 0.149.0 — 23.11.2026

### Added

- **`memo organizations delete` deletes an organization and what memo knows of it alone.** Without `--yes` it shows
  what would go and what stays without it (deals, leads, projects, notes) and changes nothing. Refused for one of your
  own companies and while an invoice, order or subscription names it. Only you run it. See
  [Organizations and projects](./people.md#organizations-and-projects).

### Fixed

- **`memo records clear` also deletes the organizations only that import made**, as it does for people.

## 0.148.0 — 23.11.2026

### Added

- **`memo people delete` deletes a person and what memo knows of them alone.** Without `--yes` it shows what would
  go (their identities, the tags, links and mentions that name them, what stays without them) and changes nothing.
  Messages, mail and meetings stay with their source. Refused for your own person and while an invoice, order or
  subscription names them. Only you run it. See [Delete a person](./people.md#delete-a-person).
- **`memo records clear` clears a test import whole.** `memo records clear --account n8n:test --yes` removes
  everything one source sent: its records, and the leads, deals and pipelines made from them. People and
  organizations stay. Without `--yes` it changes nothing and says how many records would go. It refuses an account
  that a WireCat tool syncs, such as `tg` or a CRM. Over MCP only the owner may run it. See
  [Bring data in from another system](./business.md#bring-data-in-from-another-system).

### Fixed

- **`memo records clear` also deletes the people only that import made.** A person you tagged or gave a task to, or
  one another source knows, stays.

## 0.147.0 — 19.11.2026

### Fixed

- **The morning digest reaches Telegram whole.** memo is on cli-core 0.712.0: a digest longer than one Telegram
  message goes as several messages in order, split between sections or items, never inside one, with
  "(продолжение)" on the later parts. Sections show up to 25 items instead of 5 to 7. Mail and the `report.json`
  that WireCat Desktop reads are unchanged.

## 0.146.0 — 19.11.2026

### Added

- **A `task-triage` agent proposes tasks from chats and meetings.** Scheduled with `memo schedule agent task-triage
  claude 'Run memo skill show task-triage and follow it.'`, it reads the Telegram, MAX and WhatsApp messages and the
  meetings since its last run and stages what you promised, what you were asked and the dates said, as findings you
  confirm. Before, only mail could propose a task. See [Tasks](./tasks.md#tasks-proposed-from-chats-mail-and-meetings).

### Fixed

- **`memo review agenda` shows the proposals that hold tasks first.** Hundreds of identity links no longer hide them;
  each says how many tasks it holds, and a note counts all of them. Its `tasks` section says when no agent proposes
  tasks, or when one was paused, fails or was refused, with the command that fixes it.
- **A task already open or waiting is not proposed again.** `memo projects actions add` and `memo meetings actions
  add` leave out a task whose title matches one, from any source, and answer `duplicates`. A read-only scheduled
  agent may now run both, as it runs `memo mail findings add`.

## 0.145.0 — 19.11.2026

### Added

- **`memo digest history`** lists the last reports a digest delivered, newest first, each item with how many digests
  in a row had it and what became of it since: you answered, they wrote again, nothing new, or a task done or still
  open. It is a read, so a digest's agent runs it under `MEMO_READ_ONLY` to say "second day without an answer" and to
  leave out what was already done. See [commands](./commands.md).
- **A digest's scheduled run catches up first.** Before its agent starts, memo runs again each sync you put on a timer
  in tg, max, wa and mail that is more than an hour behind, as that schedule says (its profile, its flags), for up to
  4 minutes in all. A morning digest no longer reads the night's 04:30 sync as the day. memo syncs no account you gave
  no schedule, and picks no profile.
- The digest's agent gets the agenda and the last three reports in its input, so it spends its calls on following
  leads.

### Changed — may break callers

- **`review agenda` lists owed mail from new senders under `mail`**, each marked "owed reply, new sender", instead of
  one count with a command. The `owed` section's `unknown` count stays.
- `review agenda` lists under `owed` a dialog whose newest message the sync has not stored yet, marked "newest message
  not synced: may be owed". Before, such a person was never shown.
- `review agenda`'s `health` names an account whose timer has not synced it for 36 hours, with `reason: null` and the
  hours since its last good sync, as `wirecat.report/1` allows.
- The morning-digest skill writes a deeper report: a reply for every person waiting, an item for every project that
  moved with what moved, today's and tomorrow's calendar, meetings with what was agreed, and mail worth a look. It
  compares each item with the last digests and says how long one waits, what changed, and leaves out what was done.
  It may make up to 20 memo calls, not 12.

## 0.144.0 — 17.11.2026

### Changed — may break callers

- **`review agenda`'s `crm` section lists what the CRM copy says changed**, read by cli-core's `store.crm.changes`:
  deals and leads made, moved between stages, won, lost or given another owner, and activities added or done on them,
  newest first. An edit that is none of these is no longer listed, and the 500 newest deals and leads are no longer the
  limit. A line no longer names the company.

### Fixed

- `memo context` lists under `files` the pages a person owns or last edited in any documents source, Notion
  included, not only Google Drive. The text answer heads them "Files, as their source reports".
- `memo context person:<id> --source …` and a group run list under `files` only the files of the documents accounts
  they read. Before, a file from any Google Drive or Notion account showed up.
- `memo context person:<id> --source …`, and `context`, `organizations context` and `projects context` in a group
  run, leave out the notes of a notes folder or documents account they do not read. Sources you added by hand are an
  account of their own and follow the same rule. The notes you wrote in memo belong to no account and always stay,
  while `search notes --source` reads them only when the list names `notes:internal`.

### Security

- **memo shows a CRM copy only as far as the user its sync signed in as may read it**: `deals` and `leads` `list`,
  `show` and `context`, `projects status`, `pipelines list` and `show`, `show`, `search all` and the agenda leave out
  the deals and leads of a copy assigned to another CRM user, as the CRM's own CLI does for that profile, and `deals`
  and `leads` `update`, `move` and `close` refuse them as not found. `show` marks such a reference unavailable and
  names nothing of it. A copy synced by the CRM's administrator, or by a CRM that limits nobody, shows whole as before.
  When a copy's sync named no user, or no sync of cli-core 0.678.0 or later recorded who may read it, the answer says
  why and carries `complete: false`.
- **The contexts around a CRM deal name none a CRM user may not read**: `organizations context`, `context` of a person,
  `deals` and `leads` `context`, `people review` and `relationships list` leave out the deals and leads of a copy
  assigned to another CRM user, and the relationships whose end is one, as the deal lists already did. When a copy's
  sync named no user, these answers say why and carry `complete: false`.

## 0.143.0 — 16.11.2026

### Added

- **`memo organizations context` lists what its people wrote, newest first.** A "History" section and `history` in
  JSON: their messages, mail, events and calls, each with the start of its text and, for a call, its direction, length
  and the employee, in this computer's time zone. Counts stay under "Written by its people". The texts are other
  people's words: `untrusted` names them.

### Fixed

- **memo starts on cli-core 0.680.0 and cli-base 0.106.0.** The shared `skill show` now takes `[name]`, a part of
  the skill or a skill shipped for a task, so memo's reviewed overrides of the shared `skill` command name that
  argument. Before this, memo refused to start against cli-core 0.680.0 with `contract.unacknowledged-override`.

## 0.142.0 — 16.11.2026

### Added

- **`memo context` leads with the person's history: what happened last, across every source, newest first.** Their
  one-to-one messages with the start of each text, mail, calendar events and phone calls, each call with its
  direction, length, the employee who took it and the start of what was said, in one list (`history` in JSON). `--limit`
  ends the page; `history.before_time` gives the time for `--before-time` to read the page before it, and `--since-time` bounds
  it (`30d`, a date). A recorded call or meeting under `meetings` has `snippet`, the start of its transcript. The texts
  are other people's words: `untrusted` names them. See [the person-brief scenario](https://github.com/WireCatLabs/wirecat/blob/v3.10.38/scenarios/person-brief.md).

### Fixed

- **`memo context` shows times in this computer's time zone and names it** (`times in Europe/Madrid`), not in UTC. A
  call at 16:30 in Madrid read 15:30 before. JSON keeps ISO times in UTC.

## 0.141.0 — 16.11.2026

### Added

- **An agent's `memo people link` merges at once on strong evidence**, and only uncertain matches wait for you. Memo
  decides, never the agent's word: one mobile number or personal address that only these two people have, from two
  different sources, and for a phone at least one of them a messenger or a call. The answer is `merged` with the
  evidence and the merge id, or `proposed` with `evidence.weak` saying why it waits. `people show` names the agent,
  run, reason and evidence of each agent's merge, and `memo people unmerge` undoes it. `agent_merges: propose` makes
  every agent's link wait as before ([configuration](./configuration.md#agent_merges)).
- **`memo people review` carries the context to decide.** Each match says what the two people share and why it is
  not strong (`strength`), and `sides`: each person's identities by source, last messages or calls with dates,
  companies and deals; `--full` adds phones, addresses, accounts and more text, and `--brief` leaves the sides out.
  `--kind merged` lists the agents' merges still in place, each with the command that undoes it
  ([people](./people.md#link-a-persons-accounts)).

## 0.140.0 — 16.11.2026

### Added

- **`memo facts history` lists the facts removed, newest first** (cli-core 0.674.0). Each row says which fact it was,
  what it was about, who removed it (you or an agent), when and why. It never shows what the fact said: removing still
  forgets that. `memo facts remove --reason <text>` keeps the reason there, and `memo facts reverse --reason <text>`
  keeps it on the reversed decision. An agent can read the log over MCP; only you can remove a fact.
- **memo ships its WireCat manifest, `contracts/wirecat.json`.** WireCat Desktop reads it out of the package before it
  installs memo, and shows the hosts memo may contact: the default addresses of the readers and AI models, this
  computer, and the shared update and model downloads. `memo --wcat-describe` answers format 2.

### Changed — may break callers

- **`memo projects evidence` and `memo projects status` take `--purposes`** for the comma list of chat purposes to
  read, as the family's flags name a list. `--purpose` still works for one more version, hidden from help and the
  command list. `memo relationships update --purpose` is unchanged: it sets one chat's purpose.

### Fixed

- **`memo notes export` and `memo notes edit --export` write a note's first subject as a link.** Only
  `memo notes add --export` wrote it before; the others left the first `--subject` out of the file (cli-core 0.674.0).

## 0.139.0 — 15.11.2026

### Fixed

- **`memo meetings list` counts Google Meet's transcript or Gemini notes as a transcript** (cli-core 0.668.0).
  `has_transcript` and the `has_transcript:true` filter now also count a Drive document that Meet named as the
  meeting's transcript or notes, and an imported Drive document on the calendar event whose title holds a transcript
  word ("Transcript", "Notes by Gemini", and their Russian and Spanish forms). Before, a Meet meeting with only Gemini
  notes was left out of the filter. An agenda or other document on the event does not count.

## 0.138.0 — 15.11.2026

### Added

- **A meeting carries its calendar page, the invitation answers, its series and its Drive files** (cli-core 0.665.0,
  was 0.664.0). `meetings list` and `meetings show` give each calendar's link to the event (Google's `https` link),
  your answer and the conference name, each participant's answer, how the meeting repeats, and the event's Drive
  files. WireCat Desktop's meeting card uses them for "Open in Google Calendar".

## 0.137.0 — 15.11.2026

### Added

- **`memo models chats show` and `memo models chats set <mode>`** (cli-core 0.664.0). They say whether chat text may
  go to a model off this computer: `allowed`, `ask` (needs `--yes`) or `denied` (refused even with `--yes`).

### Fixed

- **`memo review agenda` and the morning digest no longer crash** (cli-core 0.664.0). A project link from a chat that
  was since deleted made them stop with `command.crashed`. Such a link is now left out.

## 0.136.0 — 15.11.2026

### Fixed

- On macOS and Windows, `memo folders add` and `memo doctor` now see `~/Notes` and `~/notes/Daily` as overlapping
  folders. These disks ignore case, so memo read the shared files twice.

## 0.135.0 — 14.11.2026

### Changed — may break callers

- **`memo search meetings` without `--limit` shows 20 hits, not 100** (cli-core 0.663.0). The page now comes from
  the shared default limit, as other lists do. Pass `--limit` for a longer page.
- **Meeting time flags take one grammar** (cli-core 0.663.0). `memo meetings prepare` and `memo search meetings`
  take an ISO date or time with or without seconds and zone, a date alone, `today`, or `30m`, `2h`, `7d` ago; a time
  without a zone reads the computer's zone. A `memo tasks update --due` or `--remind-time` date alone is that day.

## 0.134.0 — 14.11.2026

### Changed — may break callers

- **Dates in list queries read the computer's zone, and a due date alone is the end of that day** (cli-core
  0.661.0). `today` and a bare date in `memo tasks list` and the other list queries started in UTC, and now start
  at local midnight, as search and the digest do. `memo tasks update --due 2026-11-20` sets the end of the 20th, so
  the task is not overdue all that day.
- **`memo folders add` picks a new folder's format when `--format` is not given.** A folder with Obsidian's own
  `.obsidian` folder in it or above it is `obsidian`, any other folder `markdown`; before, every folder was
  `obsidian`, so a `#word` in plain Markdown became a tag. The `--json` answer names where the format came from
  (`format_from`: `detected`, `option` or `saved`). `--format` still wins, and a folder memo already knows keeps
  its format. A bare path written before folder ids counts as never chosen, so it is detected too.
  See [Add a folder](https://github.com/WireCatLabs/wirecat/blob/v3.10.38/docs/notes.md#add-a-folder).
- **`memo folders add` refuses a folder inside or around one memo already reads.** Each file under both would be
  two notes. The `validation_error` names both folders, with reason `folder.overlap`; `memo doctor` reports such a
  pair in an existing config. See [Add a folder](https://github.com/WireCatLabs/wirecat/blob/v3.10.38/docs/notes.md#add-a-folder).
- **A `readonly` level no longer stops a sync** (cli-core 0.662.0, was 0.661.0). A command that only fetches from a
  service into the local store runs at `readonly`; `deny` still refuses it. Commands that write the owner's files or
  call another service stay blocked by `readonly`.
- **`memo models ai check` counts as reaching another service** (cli-core 0.662.0), so `readonly` stops its paid
  request to the model provider.

### Fixed

- **`memo documents show` says more text follows after emoji** (cli-core 0.661.0). `has_more` compared a length in
  UTF-16 units with one in code points, so a part holding emoji could report no more text before the end, and
  WireCat Desktop's "Show more" disappeared early. `text_offset`, `text_length`, `--cursor` and `--max-chars` all
  count Unicode code points.
- **Changing a folder's format reads its notes again.** After `memo folders add --format` or `memo folders update
  --format` with another format, the next `memo sync --only notes` parses every note of that folder again, even
  unchanged ones, so tags and links read in the old format are replaced. See
  [Markdown or Obsidian](https://github.com/WireCatLabs/wirecat/blob/v3.10.38/docs/notes.md#markdown-or-obsidian).

## 0.133.0 — 14.11.2026

### Added

- **`memo documents list`, `show` and `tree`: every document of every account.** Drive files, notes folders,
  sources added by hand and imports in one paged list with a total, newest change first, each with its source,
  folder, kind, size, link and whether its text is stored; narrowed by source, kind, folder, edit time, tag, person
  and words of its text. `tree` gives each account's folder tree with counts.
  See [usage](./usage.md#every-document).
- **`memo meetings list` and `show`: meetings, calls and calendar events as one row per real meeting.** A calendar
  event and its Zoom meeting are one row; each row names its sources, participants with their person refs, join
  links, recording, transcript and summary flags, linked documents and findings waiting for you. A window is read by
  overlap (`started_at:`, by days or by instants with their offset), latest first or oldest first (`--order start`).
  `show` adds the transcript lines with their times. See [usage](./usage.md#meetings-and-calls-in-one-list).

## 0.132.0 — 13.11.2026

### Added

- **`memo import` brings a folder of documents, transcripts and recordings, or a records file, into memo's search.**
  Text, Markdown, PDF and Word files, `.vtt` and `.srt` transcripts and, with `--transcribe`, recordings heard by the
  local speech model each become a document of the account you name, `--account import:<name>` or
  `phone:<exchange>`, keyed by its path in the folder: the same folder twice changes nothing, an edited file updates
  its own document, a recording is heard once, and a file gone from the folder is kept. A `.json` or `.jsonl` file
  goes to the records import. Links are not followed, nothing leaves the computer, and `--dry-run` writes nothing
  ([Import files and records](https://github.com/WireCatLabs/wirecat/blob/v3.10.38/docs/import.md)).
- **`memo sources add` keeps meeting transcripts.** A `.vtt` (WebVTT) or `.srt` (SubRip) file exported from a video
  call is kept as searchable text, one `Name: text` line per turn without the timings; before, it was refused as
  `source.unsupported`. WireCat Desktop's "Add to memory" takes them too
  ([Sources you add by hand](https://github.com/WireCatLabs/wirecat/blob/v3.10.38/docs/sources.md#add-a-source)).
- **An agent over MCP may run a schedule you made.** `schedule list`, `agents list`, `run` and `exec` are offered, as
  in every WireCat CLI. Making, removing, pausing or resuming a schedule needs `mcp.authority`, which defaults to
  `deny`. See [MCP](./mcp.md).
- **`memo context` lists the recorded calls and meetings a person took part in, in `meetings`**, beside `events`:
  each with its `meeting:` ref, account, title, start, length and whether it has a transcript. `meetings show` of the
  CLI that owns the account opens one. From cli-core 0.650.0, which also links a call to the CRM contact with the same
  phone.

### Changed — may break callers

- **`memo projects meetings link --fingerprint` with a stale fingerprint answers `conflict`, not
  `configuration_error`** (reason `meeting-project.stale`). From cli-core 0.651.0. A script that checks the code
  checks `conflict`, lists the proposals again and links with the new fingerprint.
- **memo needs `@wirecat/cli-core` 0.649.0**, which adds the `document` record type and the import-only provider
  `import`, and lets search read the documents of import-only accounts.
- **`memo stats tasks show` has no `--chat` any more: name the chat in the query, `-- chat:7`.** From cli-core
  0.648.0, as in tg and MAX. A chat with no account named is still refused.
- **Built on cli-core 0.656.0** (was 0.651.0). See the
  [cli-core changelog](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md).
- **A model address WireCat refuses now answers the reason `model.address-refused`, not `ai.address-refused`.** From
  cli-core 0.650.0, in `memo models ai set`, `memo answers create --analyze` and every other call to a model. A
  script that checks the old name checks the new one.

### Fixed

- **`memo review show --compact` prints the proposal as one line**, as `review` lists it: id, kind, title, score,
  who proposed it and the day. It printed the same `key: value` lines as without `--compact`.
- **`memo review confirm` and `reject --compact` print one line per decision and one per refusal**, under
  `# decided: N` and `# refused: N`. They printed only the counts.
- **`memo projects meetings link --fingerprint` keeps your `--reason` when you confirm an agent's proposed link.** The
  agent's reason stayed. From cli-core 0.651.0.
- **`memo notes add --export` writes the note's first `--subject` as a link in the file too**, as it does every later
  one. The file named only the others. `notes edit --export` and `notes export` still leave it out: the store does not
  return a note's first subject yet.
- **The sync health of the digest no longer credits a schedule with no profile to one named `default`.** A tg, MAX or
  WhatsApp sync timer that names no profile, in its arguments or its environment, now counts for no account, so a
  profile called `default` is never picked for you.
- **A release with new commands or a breaking change gets a new minor version.** `bin/release` raised only the patch
  number, so 0.131.86 and 0.131.87 shipped new commands as patches.
- **`memo mcp --help` no longer speaks of "this profile".** Memo has no profiles; it serves memo's commands.
- **`memo sync` finishes when the shared WireCat config starts with a byte-order mark.** A
  `~/.config/WireCat/config.json` saved by a Windows editor made the meaning-search step fail with "not valid JSON",
  so the sync ended incomplete. A config that cannot be read at all also no longer counts as the "read only" setup
  answer (cli-core 0.656.0).
- **`memo store recover run --json` prints JSON.** It printed the text report: `store recover` has a `--json` of its
  own, and it took the flag. A script or WireCat Desktop reading the answer now gets the JSON object.

### Security

- **`sources suggest` reaches only the hosts of the readers.** Its Ollama and API readers go through the host check:
  OpenAI's and Anthropic's APIs, this computer, and the addresses you set for Ollama and for the shared AI model. A
  local model may take up to 15 minutes on one source.

## 0.131.87 — 12.11.2026

### Added

- **`memo people resolve <id> organization` makes both "people" on a match a company's mailboxes.** For a match such
  as two contacts named after a company at its domain: every address on the match goes to one organization (the one
  named, else one with an address or the domain, else `--name`, else a new one named after the people's shared name
  or the domain; free mail needs `--name` or the organization). People who are only those addresses leave the people
  list as the company's; people with other identities keep them. The match closes; `--json` gives `organization`,
  `mailboxes`, `people` and `closed`. See [people](./people.md).
- **The `proposals` skill topic says how an agent sorts the owner's matches.** "Sorting the owner's matches for him":
  gather evidence, sort each match into one person, different people, one company or unsure, and hand the owner at
  most three commands to run.

## 0.131.86 — 12.11.2026

### Added

- **`memo actions edit <id> <finding> --fingerprint <hash> --set field=value`** changes a finding still waiting in a findings batch before you confirm it: its text and the fields its kind allows; `field=null` empties an optional one. Only the owner runs it; it answers the batch with its new fingerprint.
- **`memo groups rename <group> <name>` and `memo groups delete <group>`.** Rename keeps the members; delete removes the group and its memberships only. Both refuse a built-in, missing or taken name and answer with the groups. A later run in the old name is refused with the groups there are.
- **`memo people resolve <id> company --mailbox <address>`** marks an address as the company's on a match by name, not only on a shared mailbox. The answer names the `mailbox`.
- **`memo tasks list 'related:"deal:7"'`** (also `lead:` and `organization:`) lists the tasks of a deal, a lead or a client company: those `deals context` and `organizations context` count.
- **The digest reads Google Drive, Google Calendar and the CRM.** `review agenda` gains the parts `calendar` (events added, moved or cancelled, and those starting within a day), `drive` (documents edited) and `crm` (deals and leads the CRM changed, with the stage they moved to). A digest's sources take `drive`, `calendar` and `crm`.
- **Your coding agent can read a picture you add.** With `memo models picture-reading set request --agent claude`
  (or `--agent codex`, with an optional `--model`), `memo sources add <picture>` gives the picture to that agent and
  keeps the text it read, with the extractor `agent:claude` or `agent:codex/<model>`; this comes before the AI model.
  The default is `never`; only you turn it on. The picture goes to the agent's provider unless it runs a local model.
  The same setting lets `images read` in the messenger CLIs read a chat picture (cli-core).

### Changed — may break callers

- **On cli-core 0.643.0 and cli-base 0.97.0.** Agents in a scheduled run see other people's text marked as untrusted, and under the read-only lock an output file goes only into the run's own folder (`read-only.output-outside`). Lists and searches come back in one shape.
- **`memo digest add|edit --agent` takes the agents a schedule may start** (cli-core 0.643.0): claude, gemini and opencode, and codex with `--allow-dangerous`, your consent that it may run any program inside its sandbox. The others are refused (`agent.unrestricted`, with `restricted_reason`). A new digest with no `--agent` takes the one agent installed; with none or several it is refused (`digest.agent-unchosen`) and the error lists the choices. Before, it took claude. `--max-cost` and `--max-cost-per-day` for an agent that reports no cost are refused (`agent.cost-unknown`).
- **Your digests are saved again once, by themselves.** cli-core 0.643.0 runs a schedule only from the agent it keeps, never from the saved command, so a digest saved before stops. At your first memo command after the update, memo saves each old claude digest again when its command is exactly the one memo made. Any other one, and every codex one, waits: `memo digest list` shows `needs` with the command to run. Never in an agent's run or under the read-only lock.
- **`memo actions confirm <id> <findings...>` leaves the findings not named waiting.** Before, it rejected them. With no names it creates every finding still waiting; `reject` rejects only what waits.
- **`memo_tools_search` ranks by the words it matches** (cli-core). A task phrase in an agent's words finds its command; the help's examples count. See [the measurement](https://github.com/WireCatLabs/cli-testing/tree/main/performance/agents/tools-search).

### Fixed

- **Contacts** (cli-core): one name in private chats on two messengers is proposed as one person; a person in a two-way private chat is no longer `automated`; a person on one of your own accounts no longer takes that profile's label as their name; a person's phone, address and username come from the identity that wrote the most; `hr@` scores below `info@`, and the same company in the CRM counts as a trace.
- **A picture the AI model answers nothing to says so.** `memo sources add` gives `image.reason: "ai.empty-answer"`
  and a hint to choose a vision model, instead of `ai.failed`; with cli-core's fix, moondream on Ollama reads pictures.

## 0.131.85 — 12.11.2026

### Added

- **`memo models local-only set on|off` and `show`.** One switch that keeps every model call on this computer, in
  every WireCat tool, and a list of each feature with where its data goes. Off until you turn it on; only you turn it
  off (cli-core's local only).
- **The Ollama reader takes another address on this computer.** `memo sources readers set ollama --model <model>
  --base-url http://127.0.0.1:<port>` keeps it as `sources.base_url`; an address on another computer is refused
  (`reader.address-refused`).
- **`memo answers create --analyze` uses the AI model chosen with `memo models ai set`** when
  `MEMO_MODELS_ANALYSIS_PROVIDER` and `MEMO_MODELS_ANALYSIS_MODEL` are not set, with the key kept for its address.
- **A digest can run codex, with a model.** `memo digest add|edit --agent claude|codex --model <model>`; an edit that
  changes the agent drops the old agent's model unless `--model` names one. `memo digest list` and `show` give
  `harness` and `model`.

### Changed — may break callers

- **Plain http to another computer is refused for every model call**, and voice messages are heard by the downloaded
  model first (cli-core 0.642.0).

## 0.131.84 — 11.11.2026

### Added

- **Search takes part of a name.** On cli-core 0.640.0, `from:`, `to:`, `cc:`, `bcc:` and `chat:` take `*` and `?`:
  `from:Ярослав*` or `from:*Мила*` matches every person whose name, @username or alias fits, and a name that fits
  nobody lists the nearest ones. `subject:`, `content:` and `transcript:` take a word's start (`subject:отчет*`), and
  `mailbox:`, `label:` and `tag:` take patterns anywhere.
- **`memo people links resolve <who> test` hides a person as test data.** They leave every list, search and count, on
  every computer that reads the store; `memo people list kind:test` lists them, and `resolve <who> keep` brings one
  back as a real contact. Sure test data, a seed id or an address at a reserved domain such as `example.com` or
  `.test`, is hidden without asking.
- **`memo people show` lists every phone and address of an account** as `phones` and `emails`, as a CRM contact holds
  several.

### Fixed

- **Check the links no longer doubts a short form of a name or a name that repeats its mailbox.** Ярик and Ярослав,
  Bob and Robert, or a Drive account named after its own address no longer make a "shared address" doubt.
- **`memo search people` leaves out people hidden as test data.**

## 0.131.83 — 11.11.2026

### Changed — may break callers

- **A task found in a message takes the fields of a project task.** `memo tasks update` gives it `--priority`,
  `--agent`, `--status todo` or `in_progress`, another message kind with `--type`, and `--project` moves it into a
  project under that project's key, keeping its source message ([tasks](./tasks.md#moving-a-task-to-another-project)).
- **`memo tasks list` with any board field lists found tasks too.** `assignee:`, `priority:`, words and the other
  fields, `--sort` and `--cursor` no longer need `project:`: they list every task, project and found, and each item
  carries its `assignments`. `project:*` still lists project tasks only. `memo tasks counts` counts found tasks too.

### Fixed

- **`memo actions confirm` decides a meeting findings batch by the findings it names.** As for mail findings, the
  named finding IDs are accepted and the rest rejected, with `--fingerprint` checked when given; it used to refuse and
  point to `meetings actions confirm`.

## 0.131.82 — 11.11.2026

### Added

- **`memo people resolve <id> company --all` closes every match on the same mailbox in one answer.** The answer's
  `closed` lists every match it closed; without `--all` it is only the match named, as before
  ([people.md](./people.md)).
- **`memo people links resolve <who> keep` says a person `people links check` doubts is right as they are.** The
  identities in doubt stop being listed until one of them moves to another person; an identity that joins later is
  checked again, and an agent's split of the kept ones is refused. Only the owner runs it; WireCat Desktop passes
  `--from-app`. `--json` answers `{ "person": "person:<uid>", "kept": ["<provider>:<id>", …] }`.
- **`memo people show --json` gives `display_name`**, the name `people list` shows for the person: their own, else the
  first readable account name, a username, phone or address.

### Changed — may break callers

- **`memo people unlink` names the person the identities leave, with `--from person:<uid>` or `--from person:me`.**
  It is required, and an identity that sits on someone else is refused with `identity.held-elsewhere`; the message
  names who holds it and nothing changes. Before, a script that meant to take a colleague's mailbox off your card
  took it off the colleague. A run without `--from` is refused with `person.from-required`. The `fix` of
  `memo people links check` ends in the `--from` it needs.

### Fixed

- **`memo people links check` no longer lists a person you linked by hand under mixed names.** The identities the
  person held when you linked another to them count as seen by you; one that joins later is still checked.
- **Mail triage proposes a new contact only when the email's text gives a better name than the sender line.** A name copied from the sender line is metadata, so it no longer waits for your review ([mail.md](./mail.md)).

## 0.131.81 — 10.11.2026

### Added

- **`memo groups update <source> --scope personal|work` sets an account's scope**, which decides whether work views
  and meeting preparation read it; what search copied of the old scope moves with it. `--chat <chat>` pins one chat
  of the account instead, and `--scope account` takes the chat's own scope off. Only the owner runs it: a read-only
  lock refuses it and an agent over MCP does not see it. `groups list` shows each account's `scope`
  ([usage](./usage.md#groups-of-accounts)).
- **`memo people resolve <id> company [organization]` says a match's shared mailbox is a company's.** The address goes to the
  organization you name, else to the one that has the address or its company domain, else to a company of `--name`,
  else to a new company named after the domain. The two people are not joined and are not suggested again on that
  address. Only the owner answers it, as with `people confirm` and `people reject`
  ([people.md](./people.md)).

- **`memo people review --json` shows `shared` and `mailbox` on a match.** `shared` is `role` for an address such as
  `info@` and `line` for a company's address; `mailbox` is that address. Both are `null` on other matches.

### Changed — may break callers

- **`memo people review` lists the highest score first.** Matches with no score and splits follow, newest first, as
  before.

## 0.131.80 — 10.11.2026

### Added

- **`relationships list --json` says what a document at either end is**: `from_document` / `to_document` with its
  title, its folder path (`Clients/Acme/Contract`), the link that opens it (Drive's web link), when it last changed and
  its type, so a review of a document's relationship needs no second lookup. `path` and `url` are `null` when the
  source keeps no catalog entry for the document. Each row also says in `role_list` which role list its role comes
  from (`null` where the role is free text).
- **`relationships roles list` shows the `contract` and `related` lists**, and each built-in role's `labels` in
  English, Russian and Spanish. `related` is offered for what a person or an organization is to another: `colleague`,
  `adviser`, `investor`, `mentor`, `family`, `friend`; `relationships roles add related <role>` adds your own. Any
  other word is still kept, marked `custom` (cli-core 0.634.0).
- **`memo stats projects show` says how busy each project is, for all projects in one call**: the chats linked to it
  or its child projects, how many are muted, messages and yours in the period (`--since-time 30d` by default, or
  `all`), the newest message and the three busiest chats, busiest project first. A muted chat's messages are not
  counted. `--limit`, `--page` and `--json`. It is a light read for a dashboard; `memo projects status <project>`
  still says where one project stands.

## 0.131.79 — 10.11.2026

### Added

- **`memo people links check` lists people that may be wrong**, you first: your own person holding an identity under
  another name (a partner's mailbox, a spouse's messenger), test data, an identity joined by an address a person of
  another name has, and one person with different names and nothing in common. Each says why, the evidence, and the
  `unlink` or `unmerge` that would fix it. `--limit`, `--page` and `--json`. See [People](./people.md#people-that-look-wrong).
- **An agent's `memo people unlink` and `memo people unmerge` propose instead of being refused.** They need
  `--reason` and wait in `memo people review` (and `memo review`) as a split; only you carry one out. MCP now offers
  both commands to agents, as proposals.
- **`memo people confirm` and `memo people reject`** answer matches and splits by id or range, or `all` that
  `people review` lists; `all` shows what it would do until `--yes`. Only you; MCP does not offer them.
- `memo people review` lists splits beside matches, each row with its `kind`, and takes `--kind link|split|all`. A
  split row names one `person`, never a `persons` pair.

### Fixed

- **`memo people show person:me` shows you**, instead of saying nobody matches.
- **`memo people show` prints how, by whom and when each merge was made**, as its JSON already said.
- **`memo stats tasks show` counts every stored account when you name none.** It used to stop with "give --source"
  and a list of accounts. The answer now names the accounts it read in `accounts`, and each chat row keeps its own
  account. `--source` narrows it to one account, and `--chat` still asks for `--source`, since a chat belongs to one
  account.
- **On `@wirecat/cli-core` 0.633.0.** Search takes `muted:true` and `muted:false`, for the chats you muted.

## 0.131.78 — 10.11.2026

### Added

- **`people list` rows carry `username_source`**, the messenger the username belongs to, and each identity of
  `people show` its `phone` and `email`.

### Fixed

- **The owner's partner, a spouse's account and a company's phone no longer end up on the owner's person.** cli-core
  no longer merges anyone into you by a rule: an account you connect under another person's name waits in
  `people review` with the signal `account`, and a shared phone or address with you is not offered at all. A shared
  address such as `info@`, a company's phone and a bot's number join and propose no one. Undoing such a merge with `people unmerge` gives you your own name back.
- **Telegram and WhatsApp contacts are `person` again.** Whoever wrote to you one to one, or in a group of at most 10,
  has a tie. A CRM contact counts only through a deal or lead of yours; the rest of a CRM is `stranger`.
- **Names are found in either script.** `people list name:Светлана` finds Svetlana, and `people check` puts a
  transliterated name first as the same name.
- **`sources suggest --provider=ai-model` names what is missing.** With no AI model chosen it answers the reason
  `reader.ai-not-set`, and with no key `reader.no-key` (an `authentication_error`), where both answered
  `config.invalid`.

## 0.131.77 — 10.11.2026

### Added

- **`memo sources add` reads an image with your AI model.** After `memo models ai set <provider> --model <m>
  --allow-remote`, a PNG, JPEG or WebP image up to 4 MB is sent to that model, and its text (or a short description when it
  has little text) is kept and searchable. The answer's `image` says `read_by`, or why the image is kept by its name
  only: `ai.not-set`, `ai.images-not-allowed`, `ai.key-missing`, `ai.owner-only` (an agent added it),
  `ai.setting-invalid`, `image.unsupported` or `ai.failed`. The image leaves
  this computer, except with Ollama. `memo models ai show|set|unset|remove|revoke|check` come from cli-core.

- **`memo sources readers set ai-model` reads sources with the same AI model and key.** One key and one model now
  serve images and facts: the reader uses what `memo models ai set` chose, and `leaves_computer` follows it (false for
  Ollama on this computer), and `model` names the one it read with. It takes no `--model`. WireCat Desktop offers it
  in «Чтение фактов» in place of its own key form.

### Fixed

- **`memo sources readers` works on a computer with no system keyring.** The reader keys fell back to nothing; they
  now use the 0600 file that `memo models keys set` writes there.
- cli-core 0.628.0.
- **`memo commands --serve` answers two requests of one command at once each with its own options.** Every request
  shared one program, and commander keeps parsed options on the command, so `people list kind:person --limit 1` and
  `people list kind:organization --limit 2` sent together both answered organizations, two per page. WireCat Desktop's
  People tabs showed pairs of equal counts. Each request now builds its own program.

## 0.131.76 — 10.11.2026

### Added

- **`memories list`, `facts list`, `actions list` and `agents list` take `--page`.** They stopped at 500 rows, so
  WireCat Desktop's Memory page could not show more of a kind. `--limit 500 --page 2` gives the next 500 in the same
  order, newest first, each row once, and `page.next_page` says when there is one, as `relationships list` does. A
  page at the 500 cap now says `has_more: false` when nothing follows, where it used to say `true`.

- **cli-core 0.627.0: `memo models ai` and a command server that answers 8 requests at once.** `models ai
  show|set|off|forget|check` picks the one AI model every WireCat tool uses. `memo commands --serve` now says
  `"concurrent":8` and answers several requests from WireCat Desktop together, each with its own output and exit
  code.
- **`records import` and `records check` take a CSV sheet of one type** (`--type invoice`): `;` or `,`, a byte-order
  mark, `10 000,50` and `09.11.2026` as Excel writes them in Russian or Spanish. Each refusal names the sheet's line
  and column. **`records templates show <type>`** writes the header row to fill (`--locale ru` puts `;` between cells)
  or an example envelope (`--format json`); **`records templates list`** lists the types and their columns. WireCat Desktop's Storage import uses both.
- **`memo sources preview <url>`: a web page as `sources add` would read it, with nothing kept.** It answers the
  title, site, description, the first lines of the text and its size, and refuses what `sources add` refuses. WireCat
  Desktop shows it in "Add to memory" before you save ([Sources you add by hand](https://github.com/WireCatLabs/wirecat/blob/v3.10.38/docs/sources.md#look-at-a-page-before-adding-it)).

### Changed — may break callers

- **memo is built on cli-core 0.625.0** (was 0.624.0): records templates and CSV sheets, and a `stranger` kind in
  `people list` for a named person with no tie.

### Fixed

- **A failed `sync`, `doctor`, `digest run` or `digest backfill` under `commands --serve` keeps its exit code to
  itself.** The server answers several requests at once, and these four wrote the one process exit code, so the code
  went to whichever request ended next. They now set it for their own request.

## 0.131.75 — 09.11.2026

### Added

- **Digests by name: `memo digest list|add|edit|run|pause|resume|remove`.** Each digest has a title, its times
  (`--at 08:30 --at 18:00`, or `--at 'mon,fri 09:00'` on those days), the sources it reads (`--source telegram,mail`;
  `all` reads everything), its routes (`--deliver-to telegram-bot:<profile>/<chat>`, `email:<profile>/<address>`;
  `none` sends nowhere), its brief (`--text`) and its cost caps; `--paused` makes it off its timer. A daily digest reads a day, a weekly one the week, and
  one that runs more than once a day reads since its previous time. `digest run` builds one now: along its routes,
  only along the ones `--deliver-to` names, or with `--no-notify` nowhere. `digest list --json` gives each digest's
  last and next run. The morning digest is listed first, and its schedule, brief and templates stay where they were.
  Only the owner changes or runs a digest; each run is a paid model call.
- `digest brief show|edit|reset`, `digest backfill` and `templates` take a digest's name (`report/<name>`); a
  digest without its own template uses the morning digest's.
- `review agenda --source <sources>` reads only the sources given; a digest's run reads the digest's own sources
  without it.
- **`memo people check <name...>`**: people whose names start like the typed words, in any order, the same name
  first (`same_name`), so a form can show likely duplicates before adding a person.

### Changed — may break callers

- **`memo people list` lists one kind of person at a time**, people by default, the ones who write to you most first.
  `kind:` is `person`, `organization`, `automated`, `unsorted` or `all`. A person is you, someone you added by hand or
  assigned a task, or a named person with a tie to you: a one-to-one chat, a group of at most 10, mail you wrote, a
  meeting, a CRM or your address book. Bots, newsletters and notifications are `automated`; companies (an
  organization's account, `info@`, ООО, LLC, Airlines…) are `organization`; the rest, such as authors seen only in big
  groups and accounts with no name, is `unsorted`. The answer's `next` step `people.kinds` says how many each other
  kind holds. Each person now has `display_name` (no wrapping quotes; «Без имени» or a name with no letter shows the
  username, phone or email; `name` stays as stored), `kind`, `kind_signals`, `contact`, `phone`, `email`, `username`,
  `messages_from`, `last_contact` and `ties`. The list pages (`--page`) with an exact total, sorts by
  `--sort interactions|recent|name|tasks` and searches by `name:<text>` (3 characters at least). Run
  `<messenger> <profile> contacts sync` once per messenger account: until then nobody has the address-book tie.
- **`memo search people`** lists people with a tie first; each hit has `ties`, empty for someone with none.

## 0.131.74 — 09.11.2026

### Added

- **`memo search all --harder`: a hosted model reorders the first 30 results.** The model reads the question with the
  results and puts the ones that answer it first. It is off until you allow it with
  `memo models search-consents set <provider> --yes` (Anthropic, OpenAI or an OpenAI-compatible service such as
  OpenRouter), and then only a search with `--harder` sends anything: the question and the first 30 results (date,
  title, up to 400 characters each) go to that provider. A missing key, a wait of more than 5 seconds or any error
  keeps the usual order and says why. On synthetic data it raised recall in the first ten from 0.79 to 0.88 (reworded
  questions) and from 0.32 to 0.39 (LifeBench sample) over Memo's own search. With `--json`, `meta.ranking` gives the same as data: whether the
  model's order was used, why not, the provider, model, endpoint, results sent, cost, tokens and time. See
  [Search harder](./search.md#search-harder).

### Changed — may break callers

- **memo is built on cli-core 0.623.0** (was 0.620.0). Desktop's pages can keep one memo process running
  (`commands --serve`) instead of starting memo for every call; `relationships list include:ended` answers in a
  fraction of a second on a store with a busy person, not minutes; the store file's `-wal` is capped at 64 MiB.
- **A Drive document's owner and last editor show once in `memo context`, under its files.** Google's own record
  of who owns a document is a fact the source reports, not a suggestion waiting for review, so it would also have
  appeared among the relationships.

### Security

- `search all` run by an agent from a shell leaves out the deals and leads memo's saved permissions deny (`deals`,
  `deals.list`, `leads`, `leads.list`), as an MCP client's search and `deals context` already did, and its `issues`
  say which key. Before, such a run still showed the titles of denied deals. The owner at a terminal still finds
  everything.

## 0.131.73 — 09.11.2026

### Added

- **`memo search all` finds meetings, from every meeting account, personal and work.** It reads each account's
  search index and ranks meeting passages with messages, mail, notes, events, CRM and business data, at most 3 per
  meeting. A transcript hit's `next` step is `memo meetings passage <cue_ref> --source <provider>:<account>`.
  `missing` names an account whose index is not built yet, and `next` gives
  `memo search meetings <query> --source <provider>:<account>`, which builds it. `missing` also names a meeting account
  that could not be read. `--source zoom:work,notes` reads only the accounts it names; `--only` takes `meetings` too.
  In a group, meetings come from the group's meeting accounts only. Unless the permissions let `search.meetings` and
  `meetings.passage` go ahead (`allow` or `readonly`), meetings are left out and `missing` says so; `ask` leaves them
  out too.

### Changed — may break callers

- **`memo digest backfill` takes `--since-time <date> --until-time <date>`, no longer `--from` and `--to`.** Across
  WireCat CLIs `--to` names a recipient (a chat or an address), so the date range now uses the pair memo's other
  commands already read. WireCat Desktop's Digests screen sends the new flags, and the old ones to an older memo.

## 0.131.72 — 09.11.2026

### Added

- **`memo sources suggest <ref>` has the reader you chose propose facts from a source.** Each fact comes with the
  exact words it rests on, checked against the stored text; a fact whose quote is not there is dropped, and one
  already stored from the source is named as `duplicate_of`. The rest wait as one findings batch citing the source,
  staged by `memo-reader`, that only you confirm (`memo actions confirm`), even with `agent_decisions` on. The same
  text read again by the same reader answers `reused: true` without asking it; `--rescan` asks again.
- **`memo sources readers list` and `memo sources readers set <reader> [--model]`.** The readers are Claude Code and
  Codex (your own sign-in, tools off, an empty folder), Ollama on this computer, and the OpenAI and Anthropic APIs
  with the key `memo models keys set` keeps. The list says for each whether it is ready, whether the text leaves this
  computer and whether it could read files; only you choose one, kept as `sources.reader` and `sources.model`, and
  memo never picks one. Over MCP, `sources suggest`, `sources readers set` and `models keys` are not offered.
- **`memo people show`, `review`, `scan`, `link`, `unlink` and `unmerge`: who is who across sources.** `show` gives a
  person's identities by source, the accounts that saw each with their scope, the merges and the open matches, naming
  the people as they are now; each match says its `signal`, the `identity` and `with` it names, and whether confirming
  `joins` the two people or moves one identity. `scan`, and every `memo sync` (`--only people`), joins people on the
  same email address in any scope when no third person has it and it is not a role address (`info@`, `support@` …),
  and on a phone number exactly two people have when one has it in Telegram, MAX or WhatsApp. A role address only
  proposes a match, and a no-reply address neither joins nor proposes anyone. A pair the owner rejected is never
  joined, but new evidence about it proposes it again; the rejected evidence never does. Other shared numbers and
  addresses, and a meeting guest's typed address, wait in `review`, which says `has_more` when `--limit` cuts it.
  `link` links for the owner; an agent's link waits for the owner as an `identity_link` match and needs `--reason`.
  `unlink` (one identity, or several to one new person, each by its exact id: a name is refused with
  `identity.not-found`) and `unmerge` are the owner's alone: an agent is refused (`identity.owner-only`), MCP does not
  offer them, and WireCat Desktop passes `--from-app`. `memo review kind:identity_link` lists the matches. They are
  owner-only, so an agent's `review confirm` is refused. `memo skill show proposals` is the agent's guide.

## 0.131.71 — 09.11.2026

### Added

- **Base stages: `memo stages show|create|rename|move|remove|list|set|confirm`.** The owner's own stages
  of deals and of leads, the columns of a board across every pipeline and CRM, and every other stage mapped onto
  them, suggested by memo and confirmed by the owner. Each command takes `--json`. In a group they count and list only
  the group's pipelines and the owner's own. Editing the base set and `confirm` are the owner's own
  (`stage.owner-only`). An agent's `stages set` stays a suggestion. `deals move` and `leads move` take a base stage's
  `stage:<id>`: the owner's deal moves to the one stage of its pipeline mapped there. Several give
  `stage.choice-required` with `candidates`, none gives `stage.unmapped`, and a CRM's copy gives `stage.crm-copy`
  with its `writes_with`. Rows of `deals list` and `leads list` gain `base_stage`, `null` until confirmed. Needs the
  cli-core release with base stages (store version 60).
- **`writes_with` on CRM rows of `deals list`, `leads list` and `pipelines list`**: the CLI that changes the row on
  its CRM (`tool`), the row's `account`, and the `profile`, named only when exactly one profile of that CLI is on the
  account; otherwise `null`, with `profiles` and `why`. In a group, a profile on an account outside it is never named.
  The owner's own rows have `null`. WireCat Desktop's Clients board reads it to move a card's stage through b24.
- **`memo relationships roles list [list:<list>] | add <list> <role> [--label] | remove <list> <role>`**: the roles a
  relationship may take, built in and your own (cli-core's role lists). Only you change them; one still held is kept.
- **`memo search people` finds a person you added by name only.**
- **`memo relationships add --kind reports-to|customer-of|partner-of`, `--position` (the job title), `--start-date`,
  `--end-date`**, and `relationships update --position --start-date`. `memo relationships end <id> --end-date <date>` says
  a relationship ended; it stays, as `ended`.
- **`memo organizations context <ref>` is the organization's whole picture** (cli-core's `organizationContext`): its
  people by role, customers, suppliers and partners, projects, open deals and leads, invoices, payments and orders as
  stored, how much its people wrote, open tasks, categories and `coverage`, then its notes and tags.
- **`memo deals context <ref>` and `memo leads context <ref>`, `--brief` for an agent** (cli-core's `dealContext`):
  stages, client, people with roles and standing, owner, project, money reached by project or client, its people's
  messages, mail and meetings in its lifetime marked `proposed`, open tasks and `coverage`.
- **`memo deals update <ref> --project <key>`** (and `leads update`) sets the project a deal belongs to, a CRM's copy
  too; an empty value clears it.
- **`memo organizations list category:client`**, and `supplier`, `partner`, `employer`: read from relationships.
- **`memo relationships list` filters `kind:`, `role:`, `standing:`, `from:`, `to:`, `at:<day>`, `include:ended`**
  and pages with `--limit` and `--page`, the pending proposals with them (cli-core's `listRelations`). `about:` gives
  each row its `direction` (`outgoing` or `incoming`) and an incoming one its `inverse` (`manages` for `reports-to`). Every row shows its `standing` and the account that reported it; a role
  saved before the role lists is kept and marked `custom`.
- **`memo search all --only crm`** searches deals and leads alone; `search all` names them in its help.
- **Account groups: `memo <group> …`, `MEMO_GROUP` and `MEMO_GROUP_LOCK` (WC-ACCT-13).** Memo reads every account
  by default (`all`, also `memo all …`); a group is an opt-in list you save. A first word that is no command is a
  group: `memo work search all "renewal"` reads only its accounts. Without `--source` a read takes the group; a given
  one is narrowed to it, and an outside `--account` is refused. A command that reads one kind, such as `search mail`,
  takes the group's accounts of that kind. A word that is neither a command nor a group names the groups. What you
  made yourself (notes, projects, tasks, invoices, memories, facts) shows in every group. `MEMO_GROUP_LOCK=work` pins
  the process, `memo mcp serve` included, and fails closed: only the commands that keep to a group run, and a
  reference or a bare id of account data outside it, another group, `all` and every group change are
  `permission_error`. Under the lock, evidence, sources, proposals and actions of an outside account are left out
  and counted, never shown or decided, and a context counts the accounts it kept out instead of naming them.
  `pipelines list` and `pipelines show` keep to the group too: in a group, a name means the group's pipeline of that
  name. Needs cli-core with the group lock (cli-core#2632).
- **`memo groups list | add <group> <source> | remove <group> <source> | move <source> <from> <to>`.** The
  list shows each account with its profiles in every app, why it is in, `also_in`, the duplicates and the
  profile-name suggestions. `memo groups add work <provider>:<account>` is the command a CRM sync's `group_hint`
  names.
- **`memo models keys set|remove <provider>`**: the key write-time enrichment sends, read from stdin or a hidden
  prompt (never an argument) into memo's keyring entry `embeddings:<provider>`. `--json` answers
  `{ provider, stored: true, source: "keyring" | "file" }` and `{ provider, removed, from }`; the key is never printed.
- **`reason_id` beside `reason` in `item.enrichment`** of `memo sync --json`: `enrichment.no-key`, `key-rejected`,
  `unreachable`, `rate-limited`, `bad-replies`, `cancelled` or `error`, so a window can word it itself.

### Changed — may break callers

- **`memo context person:<id>` reads every account that saw the person** (cli-core's `canonicalPersonContext`): two
  accounts no longer ask for `--source`, and a CRM-only or name-only person answers too. Every context has
  `business` (organizations, reporting lines, deals, projects and categories, each relationship with its `standing`);
  `person:` answers carry `coverage`. `relationships` now holds a CRM's `reported` links beside yours, each with its
  `standing`, where before it held confirmed links only.
- **`memo relationships list` gives each row's `status` as its standing**: `confirmed`, `reported`, `proposed` or
  `ended`. A CRM's link said `proposed` before, though no proposal waited for it. `projects context` gives each
  relationship its `standing` too.
- **`memo organizations context` answers cli-core's organization context**: `people`, `customers` and the other
  sections replace `relationships`; `notes` and `tags` stay.
- **A role is one from the registry's lists** (cli-core#2629): `--role cto` is refused with the list.
  memo's own examples and tests now use list roles.
- **EmbeddingGemma is memo's default search model** (cli-core 0.619.0). With no `memo models set`, sync embeds and
  search by meaning use it; a machine that has e5-small and not EmbeddingGemma keeps e5-small. `memo models download
  embeddinggemma` asks for no terms: the download writes the Gemma notice beside the model, and `THIRD_PARTY_NOTICES`
  names it. A timer run embeds fewer chunks with it, so it still ends in time.
- **`item.enrichment` is the only enrichment report of `memo sync --json`**: `notes_embedded.enrichment` and
  `mail_embedded.enrichment`, which repeated its parts, are gone.
- **A sync that sent records and got none back enriched says `failed`**, with its reason, not `done`. Notes failed
  beside mail enriched reads `stopped`.

### Fixed

- **`memo search all` leaves deals and leads out when memo's permissions deny them**. It showed their
  titles under `search all`; now it names what it left out.
- **`memo projects status` help no longer promises "confirmed" deals**: a deal has no confirmation.

## 0.131.70 — 09.11.2026

### Added

- **`memo digest brief show | edit | reset`: your own instructions on what the morning digest collects.** Write
  which projects, people and topics matter, what to skip and how many items you want; `memo skill show
  morning-digest` then ends with a section "The owner's brief" holding your text, and says the brief adds to the
  skill and wins where it contradicts one of its rules. The run itself does not change: it stays read only, with
  memo as its only tool and the schedule's cost cap. `edit` opens `$EDITOR`, or takes `--file <file>` (`-` reads
  stdin); `--undo` puts back the body your last change replaced, and `reset` removes the brief, which `edit --undo`
  brings back. At most 4000 characters, because every morning run reads it (`brief.too-long`). Only you change it:
  an agent is refused (`brief.owner-only`), and so is any change under `MEMO_READ_ONLY`. `show --json` answers
  `{ body, chars, limit, updated_at, updated_by, history }`. It is kept in the shared store beside the digest's
  templates. Without a brief, the skill reads as before.

## 0.131.69 — 09.11.2026

### Added

- **An engagement level on a person's membership of a project.** `memo relationships add` and
  `memo relationships update <id>` take `--engagement none|low|medium|high`: how much you deal with that person
  yourself, not how active they are. Without one it is unknown; `--engagement ''` clears it. It is shown in
  `relationships list`, `review show` of a change, `projects context` and every relationship answer
  (`engagement`). `projects context` and `relationships list` put people in the order high, medium, unknown, low,
  none. A low member stays a member, so `projects evidence` still reads what they write.
- **A role note beside the role.** `--role-note <text>` on `relationships add` and `relationships update` keeps what
  the role means here in your words (`role_note`), while `--role` stays one of its list.
- cli-core 0.618.0.

## 0.131.68 — 09.11.2026

### Added

- **The scheduled mail triage files a sender as envelopes itself.** A `memo schedule agent` run may now run `mail`
  too, under `MAIL_READ_ONLY`: it reads mail and adds `mail <profile> rules add --sender|--list-id … --do envelope`
  for a sender it is sure only sends newsletters, promotions or notices, at most 5 per run, and lists the others for
  you. mail refuses it any other rule and any other change; this needs a mail release that has the narrowed
  `rules add`, and until then the triage only lists the rules. A schedule saved by an older memo allows only `memo`;
  add it again to replace it.
- **`memo digest backfill --from <date> --to <date> [--yes] [--json]`: the morning digests of past days.** For each
  day without a digest, the morning-digest schedule's agent runs as its timer does (the same skill, harness flags and
  per-run cap), reading the agenda as of that day's run time, and the run is kept as that day's in the schedule's
  `runs/`, with `"backfill": true` in its `.report.json`, for WireCat Desktop's digests screen. It is never sent to
  Telegram or mail, and the last run, `latest.md` and `latest.txt` stay as they were. Without `--yes` it prints the
  days it would build, the days skipped and the estimate (the days times the last run's cost): `--json` answers
  `{ days, skipped, estimate_usd }`; with `--yes` also `built` (`date`, `at`, `exit_code`, `cost_usd`), `left` and
  `cost_usd`. Each run counts in today's spend, and no day starts once it reaches the schedule's daily cap or a day
  fails; the days it leaves are in `left`. Only the owner runs it: an agent is refused (`backfill.owner-only`), and
  so is `MEMO_READ_ONLY`; WireCat Desktop passes `--from-app`.
- **`review agenda --before-time <time>`** builds the agenda as of a past ISO time or date: `--since-time` counts back
  from it, items dated later are left out, and the tasks "new since" start at the digest report before it. The store
  keeps only what holds now, so a chat or thread answered since reads as answered.
- **The morning-digest skill puts `person:<id>` and `project:<key>` refs on items** where memo printed them, after the
  ref of where the item happened, so Desktop and the digest's links open the person or the project; and for a past
  day's run (`backfill:` in its input) it reads the agenda with the window given and writes from the agenda alone.
- cli-core 0.618.0.
- **A pull request adds its changelog entries as a fragment, `changes/<branch>.md`.** Open pull requests no longer
  conflict under `## Unreleased`. `pnpm docs:check` checks each fragment, and `bin/release` collects them into the
  version's section. An entry under `## Unreleased` still works during the move.

## 0.131.67 — 09.11.2026

### Added

- **`memo templates`: the owner's own templates of the morning digest, per channel and language.**
  `memo templates list [query...] | show | edit | preview | reset <key> --channel telegram|email|text
  [--locale ru|en]`, from cli-core's `templates` group, kept in the shared store; `templates list channel:telegram
  source:stored` narrows the list by `key`, `channel`, `language` and `source`. `edit` opens `$EDITOR` or takes
  `--file <file>`, and checks the template against a synthetic report and the last real digest before it saves
  anything; `edit --undo` puts back the body the last change replaced, and `reset` returns to the shipped template.
  `edit` and `reset` are the owner's alone: `MEMO_READ_ONLY` and an agent's run are refused. `memo commands` lists
  the group under Automate. The digest's task line gains "без срока: N · открыть" for open tasks with no due date.
- cli-core 0.616.0.
- **`memo sources add <path|url|->` keeps one file, web page or pasted text as a document of its own**, searchable
  and citable like a folder document, with `--title`, `--subject` (repeatable), `--keep-copy` and `--max-chars`. A
  file is read by cli-core's readers, a link once from this computer as a public page (no cookies, no private
  addresses, 50 MiB, 30 s, 5 redirects), and `-` reads stdin. Only the text is kept unless `--keep-copy` copies the
  file into memo's data folder. Adding the same source again changes only its subjects; content already in a folder
  or Drive is answered as `duplicate_of`. The answer says what was read and kept, and whether it is searchable by
  meaning; refusals keep cli-core's `source.*` reasons with what to do next. An agent's subjects wait unconfirmed.
- **`memo sources show`, `memo sources mentions` and `memo sources remove`.** Show gives a source's text (bounded by
  `--bytes`), what it is (kind, address, type, size), its subjects and the facts, memories and findings batches citing it; mentions lists the known people
  and organizations named in it; remove (yours only) deletes the source and its kept copy and names what cites it.
- **Folder import reads web pages saved as `.html` and `.htm`.** A watched folder that holds them imports them on
  the next `memo sync`.
- **Over MCP, `sources add` takes text only**, so an agent cannot make memo read a file or open an address;
  `sources remove` is not offered.
- **Memories and facts follow their sources.** When a cited source changes, goes, is replaced or is contradicted,
  memo opens a source review (`memory_source_review`) and marks the record; its status never changes on its own.
  - `memo memories check [--limit N]` looks again, and `memo sync` does it as its last step, "memories follow
    sources"; a failure there is reported as `source_check_failed` and never fails the sync. `check --json` answers
    `checked`, `baselined`, `raised`, `refreshed`, `closed` and `changed_refs`, the changed sources no findings
    batch reads yet, for an agent to read again with `projects actions add`. A run names a change once; with
    `--since-time` it also lists what earlier runs, such as the timer's sync, found changed since then.
  - `memo memories challenge` and `memo facts challenge <ref> --evidence … --reason … [--suggest …]` say a record no
    longer holds. An agent may run them; they only open or add to the owner's review.
  - `--quote <ref>=<words>` on `memories add` and `facts add` keeps the words a record rests on, so an edit that
    keeps them raises nothing. A quote the source does not say is refused (`evidence.quote-not-found`), and one that
    names no `--evidence` reference too (`evidence.quote-unmatched`).
  - `memo review` lists `kind:memory_source_review`. `review show` gives each source as cited and as it is now, the
    challenges and suggestions, and the command for each answer. `review confirm` says it still holds, `review
    reject` dismisses it; both are the owner's alone, and `--from-app` counts as the owner. Correct with `memories
    add --supersedes`, withdraw with `memories invalidate` or `facts reverse`.
  - `memories list/show` and `facts list/show` carry `source_review`: the open review's `id` and `cause`, or `null`.
  - `memo review agenda` has a `sources` section: the source reviews raised since `--since-time`, and the sources
    found changed since then that no review or findings batch names. A review that only grew in place is not listed
    again.
- **An agent may propose a correction of a memory.** `memo memories add --supersedes memory:<id>` from an agent, or
  `memories add` with `supersedes` through the MCP server, no longer fails with "only the owner corrects a memory". The
  correction waits as proposed, and the memory it corrects stays as it is until you confirm the correction; rejecting
  or removing it leaves that memory. Yours still applies at once (cli-core 0.616.0).

## 0.131.66 — 08.11.2026

### Added

- **`memo records import` and `records check` take `--region <country>` for a vCard file** (`ru`, `gb`, in any
  case): a phone number written without `+` is read in that country, so the contact matches the person the number
  already names instead of becoming a second one. An envelope names its region in `options.phone_region` instead.

### Changed — may break callers

- **`memo subscriptions add` and `subscriptions update` take `--period <count-unit>` (`1-month`, `1-year`) instead of
  `--every`**, which shipped in 0.131.64. `--every` in every WireCat tool is a timer's `<duration>`, such as `5m`, and
  one flag with two kinds of value failed the shared audit. `--every` on subscriptions is now an unknown option, with
  no alias: rename it in scripts and agents' prompts. The JSON answer's `interval` is unchanged.

## 0.131.65 — 08.11.2026

### Fixed

- **`review agenda` no longer names a synced account as having no sync schedule.** An account stored or synced
  within a day gets no `health` line at all; a tool's schedule counts for the profile it runs as, by its
  `<PREFIX>_PROFILE` or its first argument (`tg second messages sync`); a running `serve` counts for its profile's
  account; and an account that no profile of its tool holds gets no line, since memo cannot tell what syncs it. A
  `no-schedule` account with nothing new in 30 days is stale since its last stored message, not for 0 hours.

### Added

- **`review agenda`'s `tasks` counts `undated`**: every open task with no due date, however old, in `--json` and
  `--compact`; the morning-digest report copies it as `tasks.undated`.

## 0.131.64 — 08.11.2026

### Fixed

- **`relationships add --role` help no longer suggests `cto`.** A person's role in an organization or a project
  comes from that relationship's list, so the help, the example and `docs/people.md` now name valid roles
  (employee, contributor).
- **`memo records link custom:quote:Q-7` reads the type `custom:quote`.** A record key was split at its first colon,
  so a custom type was read as `custom`.
- **`memo records import` streams JSONL** from a file or stdin a record at a time instead of reading the whole file
  first, and its text receipt names the review kinds of what it proposed, the records left unmatched, the values kept
  as data only, and when a list stopped at 1000 entries. Every refusal is also printed on stderr as it happens, one
  line each, including those past the receipt's 1000.
- **`memo records import --json` gives a valid answer for an empty file, a JSON array or a refusal with no place in
  the file**: its issue names `/`, the envelope's root, where it named an empty pointer the answer schema refuses.
- **A missing or unreadable records file is `not_found` (`records.file-missing`) or `validation_error`
  (`records.file-unreadable`)**, not a system error.

### Added

- **`memo show` and each business `show` list where an entry came from** (`sources`): the source records mapped to
  it and the records whose relations name it, such as a quote `quoted-for` a deal. This covers products, contracts,
  subscriptions, wallets, transactions, invoices, payments, orders, deals, leads and pipelines. The title of one an
  import or a CRM made is the source's words, so `memo show` marks it `untrusted`. An MCP client denied
  `records.show` gets no `sources`, as `records show` would refuse it.
- **`memo show` opens invoices, payments, orders, deals, leads, pipelines, products, contracts, subscriptions, wallets
  and transactions** with memo's own `show`: its `open` names `memo invoices show invoice:4` and the like, where it
  said nothing opens them.
- **Products, contracts, subscriptions, wallets and transactions.** `memo products` (list, show, add, update) keeps
  the goods and services you sell or buy with their prices, written directly by anyone. `memo contracts` (list, show,
  add, update) keeps their dates, renewal and notice, and `show` gives the last day to give notice; one with an amount
  from an agent waits for your review. `memo subscriptions` (list, show, add, update, cancel, and `prices add`) keeps
  who supplies and who pays, how often (`--every 1-month`) and every price it had; a new price is a row of its own and
  an agent's is a proposal of its own. `memo wallets` (list, show, add, update) keeps bank accounts, cards and cash in
  one currency each; `show` computes the balance from the opening balance and the confirmed, booked transactions, with
  what is pending beside it, and only you set the opening balance. `memo transactions` (list, show, add, update, and
  `splits add`/`remove`) keeps what a statement shows moving, the payment it settles and its categories. Every list
  filters with query words, and every write from an agent that feeds money totals waits as a proposal; `memo review`
  lists and decides `contract`, `subscription`, `subscription_price` and `transaction`. Over MCP, `wallets update`
  is refused by default, as it carries the opening balance; `wallets show` gives an imported wallet's opening balance
  as its source sent it (`source_says`) until you set one. A contract's parties come later, with cli-core's
  relationships: `contracts add` takes no `--organization`, `--person` or `--role` yet.
- **`memo orders lines` and `memo invoices lines` (add, remove).** An order or an invoice is made of lines, each a
  quantity at a price given as `--amount`, and its total is their sum; `--product` copies the product's name and price,
  so a later price change leaves the line as it is, and `--amount` overrides its price. `orders show` and
  `invoices show` list the lines in their text.
- **`memo payments add --refund-of <payment>`** records a refund: a payment going the other way, never more than the
  payment it gives back for.
- **`memo records show`, `records delete` and `records match`.** `show` prints one record as its source said it;
  `delete` marks it deleted as an import's delete does, keeping the entry made from it flagged for you; `match` links
  every waiting person, organization and project of a source to the one entry its identifiers name, or makes one.
  `records list` takes `unmatched:`, `entity:` (the records mapped to one of your entries), `batch:` and `deleted:`,
  and `records show` lists the records that name the record (`incoming`).
- **`memo records import` and `records check` take a vCard address book** (`.vcf`, `BEGIN:VCARD`) as a phone's
  contacts, under `--account phone:<device>`; what the converter kept without matching is printed as a notice.
- **`memo events list` lists the calendar events of every account in the store, phone calls included.** A call
  imported with `memo records import` showed only in `search all`; it is now listed with no query, beside the
  calendars gcal stored. Without `starts_at` the list covers the last 30 days and the next 7, latest first, and names
  each account it read. `account:`, `calendar:`, `event_type:` and `starts_at` narrow it. `memo events show event:42`
  opens one, and `memo show event:42` now names it. Over MCP, `events.list` set to `deny` also leaves events out of
  `search all`, and `events.show` refuses `memo show` of an event.

### Changed — may break callers

- **`memo records check` is a write for MCP** (asked by default): a dry run holds the store's write lock and grows
  the write-ahead log for its length, so `MEMO_READ_ONLY` refuses it too.
- **A person, organization or project a records file names is matched or made on import** (cli-core's records
  envelope): one exact e-mail, phone or other identifier links it, none makes it, two or more leave it waiting for
  `memo records link`. A record that waited for `records link` before is matched or made on its next import, so its
  invoice or payment becomes a proposal at once. Run `memo records check` on a file before its next import to see it.

## 0.131.63 — 08.11.2026

### Added

- **`memo show` opens invoices, payments, orders, deals, leads and pipelines** with memo's own `show`: its `open`
  names `memo invoices show invoice:4` and the like, where it said nothing opens them.

### Security

- **`memo show` over MCP refuses a reference whose own command the server denies.** A server whose permissions denied
  `invoices` (or `invoices.show`) refused `invoices show`, yet `memo show invoice:4` gave the agent the invoice's
  number, amount and counterparty, and the same for an order, a lead and a pipeline. It is now a `permission_error`
  naming the key, for every kind memo opens, whether the key is passed with `--permission` or saved in the config file.
- **`search all` over MCP no longer shows deals or leads an agent may not list.** A server denying `deals.list` or
  `leads.list` refused those lists but still showed deal and lead titles in `search all`; those hits are now left out,
  with a `permission_error` issue for source `crm`. `crm.list` leaves the whole CRM lane out. `--only crm` and
  `--only business` name those lanes, and are refused when the lane may not be read.

## 0.131.62 — 08.11.2026

### Added

- **`memo review agenda` says what it read and which accounts need a sync.** `scope` gives the window, each source
  with its number of accounts, and how many chats, personal mail threads, tasks and meetings it read; `tasks` counts
  the overdue, today, tomorrow and new tasks and gives `new_since`; `health` names each account whose sync needs a
  look: `sync-failed` (its scheduled sync fails: since when and the failure's reason id), `no-schedule` (no schedule
  and no running `serve` syncs it) or `quiet` (it syncs, but nothing new for longer than three of its usual gaps,
  and at least three days). Each account is named by its name, username or address, never its id. `--compact` prints
  the three as JSON lines that the morning-digest skill copies into the report.

### Changed — may break callers

- **The agenda's `tasks` section is the open tasks created since the last morning-digest run** (a day back when it
  never ran; the start of the failures while it fails) **and those overdue, due today or due tomorrow**, by the local
  day, project tasks included. Each says which of these it is, who asked, who does it and its due date. Tasks only to
  check, and the "open tasks without a date left out" note, are gone.
- **`owed` lists people only.** Dialogs the messenger marks as a bot, and Telegram's service notifications, are left
  out.
- **`coverage[].stale` is gone**, and the `coverage:` line no longer prints STALE: when the store last saved
  something says nothing about the sync. `health` says it instead.
- The morning-digest skill copies `scope`, `tasks` and `health` from the agenda into the report, writes one `task`
  item per agenda task with its `task:` reference, and lists only people as owed replies.

### Security

- **`search all` over MCP no longer shows business data an agent may not list.** A server whose permissions deny
  `invoices.list`, `payments.list` or `orders.list` (or their group) refused those lists but still showed their
  titles in `search all`; those hits are now left out, with a `permission_error` issue for source `business`. The new
  key `business.list` leaves the whole business lane out, and `--permission` and the config file accept it. A page
  of `--limit` hits reads on past the hidden ones, up to five more pages, so it is not cut short by them.

## 0.131.61 — 08.11.2026

### Added

- cli-core 0.612.0.
- **Write-time enrichment, off by default** (cli-core's `models consents`): `memo models consents show`,
  `set <openai|anthropic> --model <m>` (a preview until `--yes`) and `revoke`. With it on, `memo sync` sends the notes,
  documents and mail not yet enriched to the chosen provider, up to 600 of each a run, before it embeds.
- **`memo sync` reports what enrichment sent**, notes and mail together, so a failure is not silent:
  `enrichment: {status, provider, model, sent, enriched, failed, left, input_tokens, output_tokens, cost_usd,
  reason}` in `--json`, and a line in the text. It is there even when the embedding model is missing. Absent while
  enrichment is off.
- memo reads the provider key from its keyring entry (`cli-memo` / `embeddings:<provider>`, then `cli-memo` /
  `<provider>`) after `OPENAI_API_KEY` / `ANTHROPIC_API_KEY`, so a desktop started from the launcher finds it.

## 0.131.60 — 08.11.2026

### Fixed

- **An exact word that only word search finds stays on the page of `search all`.** After the first hit of each
  source, hits were ordered by the search model's score, and a hit only words found had none, so it sorted behind
  every hit the model found. It now takes the score of the hit above it in its own source (cli-core 0.611.0).

## 0.131.59 — 08.11.2026

### Added

- **A project's group senders can be decided together.** A person `relationships scan` proposes because they write
  in a project's group now says which group and how much ("wrote 40 messages in «Sales» (25 people)"), and the
  proposal's evidence leads with the group. When a scan proposes two or more senders of one group, its answer lists
  the group under `groups`, with the command to review them: `memo review list via:<chat>` lists the proposals whose
  evidence holds that reference, and its `next` step confirms them all in one `memo review confirm`. A pending
  proposal takes the new reason on the next scan (cli-core 0.610.0's `chat-senders@3`).
- **`search all` also finds invoices, payments, orders, contracts, subscriptions, products and wallets** by the words
  of their numbers and names, as the `business` source (cli-core 0.610.0). Like deals, it reads title words only, so
  a query with `?`, `-` or `*` leaves it out with the reason.

## 0.131.58 — 08.11.2026

### Changed — may break callers

- **The morning digest answers with one `wirecat.report/1` JSON document** instead of text: sections and typed
  items (reply, question, task, fact, risk, money, decision, meeting) with who, topic and what to do, and a list of
  stale sources. WireCat renders it per channel with the owner's headings, emoji and layout (cli-core's report
  renderer, 0.609.0), so the agent no longer writes any of them.

## 0.131.57 — 08.11.2026

### Fixed

- **memo embeds and searches with the model chosen by `memo models set`.** A downloaded EmbeddingGemma or
  e5-large was never used: memo embedded and searched with e5-small whatever was chosen, and `embedding_model` was
  not a memo setting. The next `memo sync` runs give your notes and mail vectors from the new model a part at a time;
  the old model's vectors are kept, so going back is instant.
- **The missing-model message names the model that is missing** and the exact download, with `--accept-terms` for a
  model that needs it; it always named e5-small.
- **A sync with a slower model embeds fewer chunks a run**, so a timer run still ends within its five minutes.
- `memo doctor` reports the search model in use, not always e5-small.

## 0.131.56 — 08.11.2026

### Fixed

- **A question with a time in it finds what its words hold again, with no search model downloaded.** "When is the
  steering committee meeting? Answer as HH:MM" and `steering committee 10:30` found nothing: the time made the
  question look like syntax, so every word had to be in one record. When nothing holds every word of a short search,
  `search all` now names the word no record holds (cli-core 0.609.0).
- **`search all` gives the page to the best hits of every source.** Mail and notes took turns, five each, however
  weak one source's hits were, and mail asked the search model a different question than notes did. A hit only words
  found keeps its place among its source's hits (cli-core 0.609.0).

### Added

- **`memo models set` and `memo models add`** come with cli-core 0.609.0; memo itself still embeds and searches with
  e5-small until it follows the chosen model.

## 0.131.55 — 08.11.2026

### Fixed

- **Over MCP, `notes add` and `notes edit` no longer read `--text-file` or write `--export`.** `-` read the MCP
  server's own stdin, a path read any file of the computer memo runs on into a note an agent could read back (a
  remote client's included), and `--export` wrote a file into any folder the agent named. Both options are left out
  of the MCP catalogue, and a run over MCP refuses them with `permission_error` before the note is saved; an agent
  gives the note as `text`.

## 0.131.54 — 08.11.2026

### Fixed

- **The scheduled mail triage no longer acknowledges mail its input left out.** The input was cut at 60,000
  characters mid-text while the cursor printed with it covered the whole batch, so the mark could move past emails
  the agent never saw. memo now builds the input under that cap, leaves whole emails out in store order, and gives
  each mailbox the cursor and findings key of the last email shown; the next run starts at the first one left out.
  When even the first email, or a group of held emails that share one cursor, does not fit, their texts are
  shortened to fit (`text_cut: true`, with a hint to read them whole), in any mailbox; past the first mailbox not
  below 300 characters, else the mailbox waits unacknowledged for the next run (cli-core 0.606.0's
  `email.cursor`).

## 0.131.53 — 08.11.2026

### Fixed

- **The morning digest is written in the owner's language, without references, commands or Gaps and Coverage
  sections.** The `morning-digest` skill now asks for plain text in the sections and line shapes of the digest
  format; the agent keeps what the agenda missed out of the report. One line says a source has not synced for over
  24 hours.
- **cli-core 0.606.0: the mail triage agent no longer repeats the same batch all day.** A batch of held emails only
  reused the findings key of the run that set the mark, so staging was refused (`mail-findings.key-used`), the mark
  never moved and every scheduled run paid for the same emails again. It now takes a key of its own. Each email in
  `review --holder` also carries the cursor that ends the batch at it.

## 0.131.52 — 08.11.2026

### Fixed

- **`memo sync` names a damaged store instead of a bug.** "database disk image is malformed" or "file is not a
  database" from the shared store was `internal_error (command.crashed)`, "the command failed; this is a bug", in the
  sync's summary and the scheduled sync's failure banner. It is now `configuration_error (store.damaged)`: the store
  file is damaged, and `memo store recover` says what is lost and how to recover it (cli-core 0.605.0).
- **A `memo sync` source that finds the store damaged stops later writes.** Its failure leaves the damage mark beside
  the store, as a failed command already does, so the next sync and every other tool's write refuse with
  `store.damaged` until `memo store recover` (cli-core 0.605.0). `memo doctor --deep` records memo's version in the
  store's health mark.

## 0.131.51 — 07.11.2026

### Fixed

- **WireCat Desktop can decide as you.** Desktop runs memo with no terminal, so memo refused every confirm, reject and
  forget from its Memory page with `decision.decider-unknown`. Every command that decides or writes as you now takes
  `--from-app`, which Desktop passes: the run is recorded as yours with no question. It is the app's word that you
  acted there, not a security check; it is not offered over MCP.
- **cli-base 0.82.0.** Its shared flag vocabulary knows `--from-app` and `--status`, so memo's command lint takes
  them from there: the three `--status` overrides on `tasks add`, `update` and `move` are gone, and the override
  budget is 13, down from 16.

## 0.131.50 — 07.11.2026

### Fixed

- **A note is dated by its file, not by the moment memo imported it.** `search all`'s `timestamp`, `search notes`'
  `updated_at`, `date:` and the order of notes about a person read the note's front matter `date` (a bare day is
  midnight where you are), else the file's modification time. An agent asked when "9 days from today" falls counted
  from the import day. The next `memo sync` dates the notes already stored, without reading or embedding them again
  (cli-core 0.604.0, `dateFileNotes`).

## 0.131.49 — 07.11.2026

### Added

- **`memo folders remove <id|path>`** stops reading a notes folder on this computer; its notes stay in the store.
  With `--allow-delete --yes` it also deletes the folder's notes and their text from the store; without `--yes` it
  says how many it would delete (`confirmation_required`). The files are never touched.
- **`memo sync --json` writes progress lines to stderr** while it reads a notes folder:
  `{"event":"progress","step":"notes","done","total","unit":"files","label":<folder id>}`, counts only, at most two a
  second, so an app can draw a bar.
- **`memo search all --json` says why it skipped a source.** Each entry of `meta.issues` carries `reason`, a dotted
  id such as `query.unknown-value` for `kind:nonsense`, as cli-core's `search all` does (cli-core 0.604.0).

### Changed — may break callers

- **A `?` that ends a word in a search is a question mark, not a wildcard.** `memo search all 'ready?'` and
  `'что с бюджетом?'` find "ready" and "бюджет"; before, `?` asked for one more character, so the word itself was
  missed. A `?` inside a word (`inv?ice`) is still one character (cli-core 0.604.0).

### Fixed

- **Any memo command, a read too, no longer starts or enables the sync timer.** After each command memo points the
  timer at the memo that just ran, and it rewrote the whole unit with the caller's PATH, then ran
  `systemctl --user enable --now`. A program with another PATH, like the WireCat app reading a status, so started a
  timer the owner had stopped by hand. Now memo changes only the program line, when the install moved, and reloads
  systemd without starting anything.

- **A search for text with a colon or another special character finds what holds it** (#674). `memo search all
  'meeting at 10:30'`, `'Answer as HH:MM'` and `'a:b'` read the word before the colon as a field, every source refused
  the query, and the answer was empty. `search all`, `search messages`, `search mail`, `search notes`,
  `search memories` and `meetings search` now read such a word as text, and the same for a URL, an unbalanced
  quote or bracket, `^`, `~`, `[]`, `{}` and `<>`. A lone emoji beside other words no longer empties the answer. Field
  queries (`content:invoice`, `from:`) and Boolean operators keep their meaning (cli-core 0.602.0).

- **cli-core 0.604.0.** In `search all`, a question's hit that both the words and the meaning found keeps the better
  of its two ranks (#2620).

## 0.131.48 — 07.11.2026

### Fixed

- **cli-core 0.602.0.** A search with a colon, a URL or other syntax characters in plain text is read as words
  (#2607), a recovery refuses while another runs and clears invalid JSON values (#2619), and `foldName` folds ё into е.

### Changed — may break callers

- **`memo schedule agent` and `memo schedule command` take `--deliver-to <route>`, no longer `--to <route>`**
  (cli-core 0.600.0, cli-base 0.80.8). `--to` names who a message is for in every CLI, so the route flag got its own
  name. `memo schedule list` names the routes `deliver_to`. A schedule saved with `--to` goes on delivering. memo's
  command lint now takes `--notify-on`, `--deliver-to`, `--max-cost-per-day`, the deal, lead and pipeline groups and
  `store recover` from the shared vocabulary: four overrides and four baseline entries are gone, and the override
  budget is 16, down from 20.

## 0.131.47 — 07.11.2026

### Added

- **`memo store recover`** says whether the shared store is damaged, what that means and what to run;
  **`memo store recover run`** rebuilds a damaged store from every row it can read and keeps the damaged file beside
  it. **`memo doctor --deep`** reads every page of the store; without it doctor checks the header and schema, and a
  damaged store is a problem with its fix (cli-core 0.599.0).

### Fixed

- **Opening the shared store twice in one memo process no longer drops the first connection's locks** (cli-core
  0.599.0). Another process could then delete the write-ahead log under a writer still using it, which can damage
  the store.

## 0.131.46 — 07.11.2026

### Changed — may break callers

- **The scheduled mail-triage agent starts with its skill and each mailbox's review on its stdin** (cli-core 0.597.0
  `agentInput`). It no longer spends model turns on `memo skill show` and `memo mail review`; on the real store a dry
  run took 5 turns and 0.04 USD instead of 11 turns and 0.08 USD. The skill tells it to stage a mailbox in one
  `memo mail findings add` call and what a `duplicates` answer means. Recreate the schedule with the prompt
  `Follow the input above.`; `memo skill show mail-triage` works as before.

## 0.131.45 — 06.11.2026

### Added

- **`memo schedule agent` and `memo schedule command` take `--notify-on always|failures|never` and `--to <route>`**
  (cli-core 0.592.0). `--notify-on` says when a run shows a desktop notice; `--to` also sends the result, when
  `--notify-on` says so, to `telegram-bot:<profile>/<chat>` or `email:<profile>/<address>`; repeat it for more.
- **`memo mail findings add` (and `--dry-run`) leaves out duplicates and stages the rest.** A finding whose order,
  invoice, payment, task or fact is stored, already waits in a proposed batch or came earlier in the same batch is not
  staged. The answer lists it in `duplicates` with `duplicate_of` (the reference that holds it, such as `order:7` or
  `<batch>/<finding>`) and reason `findings.duplicate`. Same means: order by shop and number or `source_url`; invoice
  by counterparty and number; payment by amount, currency, date and party; task by `external_id` or `source_url`; fact
  by its text and subject. A batch of only duplicates stages nothing (`staged: false`). A rejected record holds
  nothing.

### Fixed

- **`memo search messages` finds a short reply by a question about it.** A question typed as a sentence now searches
  as `memo search all` does: records holding some of its words, and a direct reply by the message it answers, so
  "let us leave it until summer" is found by "when will the price sync be done?". Plain words still must all be in
  the message. `search all` finds mail by meaning through the vector index (cli-core 0.593.0): 3.9 s instead of
  9.5 s warm, and far less on a cold disk, on a large mailbox.
- **`memo search all` names a source it skipped** instead of printing `undefined not searched`.

### Changed — may break callers

- **memo runs on cli-core 0.593.0.** `deal`, `lead` and `pipeline` answers use cli-core's shared entities, so
  `--json=<field>` is checked against them. `memo review agenda` asks cli-core which senders you have written to
  instead of reading the store with its own SQL.
- **`memo review agenda` lists owed mail only from senders you know.** A known sender is linked to a person with
  other identities, or an address you have written to before (any mailbox). Owed mail from other senders, mostly
  automated, is one line: how many, with a `next:` command that lists them. Owed messenger chats are unchanged. JSON
  `owed` gains `unknown: { count, next[] }` when any were counted, and its `total` counts the listed items only.

## 0.131.44 — 06.11.2026

### Changed — may break callers

- **memo runs on cli-core 0.590.0: `projects status` calls a money request found by words `asked`, not `open`.** The
  `amounts` signal (version 3) gives `state: "asked"` and `next` says `money asked`. A word match cannot tell a real
  request from a price you quoted, and "open" read as a debt.
- **An agent's `memo organizations add` and `memo organizations rename` write at once**, as the owner's do and as deals
  do. They no longer leave an `organization_add` or `organization_rename` proposal in `memo review`; only memo's
  `permissions` settings limit them. `--reason` and `--as-owner` are gone from both commands. Proposals already in a
  store stay listed and decidable in `memo review`.

### Fixed

- **`memo context person:<id> --source <account>` no longer rejects the account it suggests** when the person has
  several identities on that one account (the owner with two Telegram ids). The waiting proposals' `next` and text
  name `project:<key>`, not `project:project:<id>`.

### Added

- **`memo context` and `memo projects context` break the waiting proposals down by kind.** `proposals` (person) and
  `review.waiting` (project) carry `kinds` next to `count`, and the person's answer names `next`: `review list`.
- **`memo review agenda`: the morning digest in one read, no model call.** In a fixed order it lists everything new
  in what you tagged `watch` (chats, mail threads, people, projects, a meeting's series: `memo tags add watch …`),
  replies you owe in messengers and personal mail over the last 7 days, new personal mail, meetings that ended,
  tasks due or overdue, projects that moved and proposals waiting. Each item has its reference, who, when, one line
  of text and why; a section cut by `--limit` or `--max-output-bytes` counts what it left out and names the command
  that reads it. `coverage` says how fresh each account is. `--compact` is the agent's form.
- **The `morning-digest` skill** (`memo skill show morning-digest`) reads the agenda, follows only what it points at
  and reports as gaps what it found that the agenda missed. It is not scheduled for you.

## 0.131.43 — 06.11.2026

### Added

- **`memo search all` also finds deals and leads (cli-core 0.589.0)**, yours and every CRM account's copies, by the
  words of their title; `meta.accounts` names `crm:internal` among the accounts read.

### Changed — may break callers

- **`memo projects status` states money only from the books (cli-core 0.589.0).** `money` sums what confirmed open
  invoices still owe and never an amount found by words in messages, so a project with no confirmed invoices answers
  `money: []`. When the project or a child has a confirmed invoice or payment, `amounts` is left out: its word match
  also found your own quotes, product prices and deposits and called them open. Billed, paid and owed stay in
  `finance`. A project with no books still lists `amounts`, marked `basis: pattern`.

## 0.131.42 — 06.11.2026

### Added

- **`memo deals`, `memo leads` and `memo pipelines`: sales pipelines and what is in them (cli-core 0.588.0, store
  version 52).** `memo deals add <title> <stage> [amount] [currency]` and `memo leads add <title> [stage]` record one
  with `--organization`, `--person` and `--role` (owner, contact, decision-maker), `--due` and `--project`; `list`,
  `show`, `move <ref> <stage>` and `close <ref> won|lost [--reason]` follow. Memo starts with one lead pipeline,
  `Leads` (new, contacted, qualified, won, lost). `memo pipelines add <name> <stage...> [--kind lead]` makes one
  (stages named won or lost end a deal), `memo pipelines list` lists them, and `memo pipelines show <pipeline>` gives
  per stage the open rows, how many reached it and the conversion to the next, with won, lost and the win rate. A
  pipeline is named by `pipeline:<id>` or by a name only one has. An agent writes all of this as you do, at once; the
  `permissions` keys limit it over MCP. `memo projects status` lists up to five open deals of the project (`deals`).

## 0.131.41 — 06.11.2026

### Added

- **`memo invoices list number:<number>`** lists the invoice with that printed number, as `memo orders list
  number:` does for orders. Before, `number:` was refused as an unknown field.

### Changed — may break callers

- **Every mail finding needs `reason`, a fact, a memory and a new contact too.** The mail-triage skill said invoices
  and orders take none while the check refused them without one. `memo mail findings add --help` now lists each
  kind's fields from the check itself, and a missing one is refused by name (`finding.missing-field`).

### Fixed

- **A mail task with a due date stages.** The skill and `--help` show the form the check takes,
  `"due_at":"2026-11-09T09:00:00Z","due_evidence":["<ref>"]`, and each refusal names what is wrong.
- **`memo messages reset` to where the mark already is counts as a reset.** It says "mark unchanged … counted as a
  reset" and gives `resets`, and the next mail-triage run gets a new findings key instead of being refused.
- **`memo mail review --holder` gives no findings step when there is no new mail.**
- **`memo review status --json` has a real output schema.** `memo commands info review status` described a generic
  list; it now describes the answer: `item.mail[]` (account, threads, owed, waiting, the agents' marks),
  `item.proposed` and `item.waiting` (count, kinds, complete), `item.quiet`.
- **`memo schedule list` gives an agent schedule's cost caps, and its schema lists what it prints.** `max_cost_usd`
  (one run's cap, null when none) and `max_cost_per_day_usd` (the daily cap in force) join `spent_today_usd`, which
  the strict output schema refused before; the text says `today $0.84 of $5.00`.

## 0.131.40 — 06.11.2026

### Changed — may break callers

- **`memo projects status` has room under its size limits again (cli-core 0.583.0).** On the E7 fixture JSON
  goes from 3,998 to 3,644 bytes (limit 4,096) and `--compact` from 1,511 to 1,363 (limit 1,536). `item.window` is
  gone (read `meta.window`); a listed item leaves out `chat` when its `ref` is a message of that chat, `basis` when
  it is `store`, and a promise's `data.source`; `who.name` and a chat's `role` are left out instead of `null`. The
  `next_command` gaps are one `missing` entry, their reasons joined by `; `. Compact prints the days and zone once
  above the first section. The text form is unchanged.
- **Every mail finding needs `reason` (cli-core 0.583.0).** A `new_contact`, a `fact` or a `memory` without one is
  refused (`finding.missing-field`); the mail-triage skill says so. `memo mail review --holder` gives no
  `mail-findings.add` step when it gives no emails.
- **A `--compact` list in time order says each day once (cli-core 0.583.0).** When its days hold three rows on
  average, a `# YYYY-MM-DD` line opens each day and its rows print only `HH:MM`.

## 0.131.39 — 05.11.2026

### Added

- **`memo organizations rename <organization> <name>` renames an organization.** Run by you it renames at once. An
  agent's rename is a proposal (`status: proposed`): the organization keeps its name until you confirm it in
  `memo review`; `--reason` says why (cli-core 0.582.0).

### Fixed

- **`memo organizations list name:*acme*` works.** The help listed `name`, but the list failed on it. It ignores
  case in any script, and `*` stands for any text (cli-core 0.582.0).

## 0.131.38 — 05.11.2026

### Fixed

- **A scheduled mail-triage agent reads the whole skill again.** 0.131.37 grew `memo skill show mail-triage` to
  16.7 KB, and Claude Code saved that output to a file the scheduled agent may not read, so a run stopped at the
  first lines. The skill is back under 14.7 KB, and a test keeps it there.

## 0.131.37 — 05.11.2026

### Added

- **`memo mail findings add --key <key>`** stages the batch under the key `memo mail review --holder` gave in its
  `mail-findings.add` step; the JSON may leave `key` out, and a different one there is refused
  (`findings.key-mismatch`). The review now hands on that step before the acknowledge step.

### Fixed

- **A mail-triage run after `memo messages reset` stages its findings.** The key of a mark moved back ends in
  `-r<n>` (cli-core 0.581.0), so the run no longer reaches the key of a batch staged before the reset and still
  waiting (`mail-findings.key-used`), and its mark moves on.
- **The mail-triage skill gives the key, the fields and the list terms.** It passes `--key` from the review's step
  instead of building the key from the cursor, lists the fields each finding kind takes (`title` is a task's alone),
  and looks up invoices with `field:value` terms, such as `memo invoices list number:FACT-2026-00012`.

## 0.131.36 — 05.11.2026

### Added

- **`memo mail findings add --dry-run` checks a batch and stages nothing.** It makes every check staging makes,
  invoices, payments and orders tried and rolled back, and answers `valid` with `problems`: each refused finding's
  id, kind and message, and the batch's own (`mail-findings.key-used`). It runs under `MEMO_READ_ONLY`. The
  mail-triage skill builds the whole batch, checks it, fixes every problem and then stages it once.
- **Mail findings name a party the store does not hold yet.** An invoice takes `counterparty_name`, a payment
  `payer_name` and `payee_name`, an order `customer_name`, each with an optional `<party>_email` from the cited mail;
  your accept finds the organization or makes one (cli-core 0.580.0).

### Fixed

- **An unknown finding field is named**, with its finding's id and kind and the fields that kind takes.
- **An order is not proposed twice**: one already waiting in a proposed batch is refused (`order.proposed`), and the
  skill sends an `order_update` only when the stored order's status changed.
- **The mail-triage skill no longer shows a `|` inside a command** and says that each Bash call is one memo command
  with nothing before or after it, which is all `Bash(memo:*)` allows.

## 0.131.35 — 05.11.2026

### Added

- **`memo organizations show organization:<id>` prints one organization.** `organizations context` still adds its
  relationships, notes and tags. Together with `organizations list [query]` the owner finds the id that `memo records
  link <external> organization:<id>` needs without reading the store.

### Changed — may break callers

- **An agent's `memo organizations add` is a proposal, not an organization.** It answers the proposal (`status:
  proposed`) and the organization exists once you confirm it in `memo review`; `--reason` says why. Run by the
  owner it still writes directly, and `--as-owner` follows the same rule as the other writes (cli-core 0.579.0).

### Fixed

- **The lint baseline no longer lists `invoices`, `orders`, `payments`, `records` and `payments allocate`:** cli-base
  0.78.0 has the words.

## 0.131.34 — 05.11.2026

### Changed — may break callers

- **`memo projects status --json` fits in 4 KB again, and `--compact` in 1.5 KB (cli-core 0.578.0).** The
  `last_message`, `reply_next` and `coverage` lists are gone: each chat row carries `last`, `next`, `waiting_since`,
  `addressed`, `overdue` and, for a chat held in part, `held` and `sync_command`. Others' questions in a group with no
  role, and others' word-found promises in a group, are counted on the row as `unlisted` instead of listed. Items no
  longer carry a `title`; `finance` is left out when empty. "Your move since" counts from their first unanswered
  message. The text form is unchanged.

## 0.131.33 — 05.11.2026

### Added

- **A task keeps its id in an outside service and the page it is about.** `memo tasks add --external-id
  avito:4512345678 --source-url https://www.avito.ru/…`; `tasks show`, `tasks list` and `tasks add` answer
  `external_id` and `source_url`. The id is `<service>:<id>`, so ids of two services never collide; the page is an
  http or https address only (`task.external-id`, `task.source-url`). Mail findings take both on a `task` and
  `source_url` on an `order` (the order's page at the shop), and `memo review confirm` keeps them. Needs cli-core's
  store version 51.
- **`memo messages reset` moves the mail agent's mark back, for the owner only.** `--holder mail-triage --last 8` or
  `--since-time 2026-11-04T00:00:00Z`, with `--source email:<account>`; `--dry-run` only counts. The answer says how
  many emails the agent reads whole again, how many bulk ones come again as excerpts and how many are skipped again.
  An agent, a scheduled run and `MEMO_READ_ONLY` are refused, and MCP lists it as unavailable (`messages.reset` is
  `deny`, like the other owner operations).
- **The `mail-triage` skill turns marketplace messages into tasks.** An email saying a person wrote to the owner or
  asks him to call back (Avito, Cian, Yandex Go, auto.ru, hh.ru) is always a task "Reply on <platform> to <name>",
  one per counterpart per day, with `source_url` set to the conversation or listing link and `external_id` to the
  platform's id when the email shows one. Pure listing alerts and ads stay dropped. A new hard rule: copy every
  `msg:` ref whole, never shortened.

### Fixed

- **`memo mail findings add <path>` with no such file answers `not_found` (`findings.file-missing`)**, not
  `command.crashed`; `meetings actions add` and `projects actions add` too. A path that is a folder is a
  `validation_error`.
- **The mail page names the example profile `personal`, not `ya`**, as the mail CLI's own docs do. No behaviour
  changes.

## 0.131.32 — 05.11.2026

### Fixed

- **The scheduled mail-triage agent can stage its findings again.** Claude Code refused its
  `memo mail findings add - … <<'JSON'` call in `dontAsk` mode once the JSON held real mail text. `mail findings add`,
  `meetings actions add` and `projects actions add` now also take the findings JSON itself as the argument: one
  that starts with `{` is the JSON, `-` is stdin and anything else a file, as before; the 65536-byte limit is the same.
  The `mail-triage` skill passes the JSON as one single-quoted argument and writes an apostrophe inside it as ’.

## 0.131.31 — 05.11.2026

### Added

- **The mail-triage agent sees orders, invoices and site lead forms that carry an unsubscribe link.**
  `memo mail review --holder` left out every email sent to many; now only surely-newsletters stay out, counted under
  `missing`, and the rest comes after the other mail as its subject and first lines (`email.excerpt_only`). The
  agent reads one whole with `memo messages show <ref> --trimmed` when it looks like an order, an invoice or a
  request; the `mail-triage` skill says how. The config file gets the settings, with their defaults:
  `mail_bulk_excerpts`, `mail_bulk_excerpts_per_read`, `mail_bulk_excerpt_chars`, `mail_bulk_newsletter_score`,
  `mail_bulk_newsletter_words`, `mail_bulk_newsletter_senders`, `mail_bulk_order_words`. The `--on-new-mail`
  schedule counts these excerpts as waiting mail.

## 0.131.30 — 05.11.2026

### Added

- **`memo orders list|show|add`.** An order says for whom (you, or `--person`/`--organization`) and why
  (`--kind personal|business|client|other`), the shop, its number (`--title`), amount and currency, and its status
  (`placed`, `shipped`, `delivered`, `cancelled`, `returned`; a later mail moves it on). Yours is confirmed at once;
  an agent's waits in `memo review` (`kind:order`). `orders list number:<n> supplier:<shop>` finds one shop's order.
- **Mail findings carry invoices, payments and orders.** `memo mail findings add` takes the kinds `invoice`,
  `payment`, `order` and `order_update` (a later mail's status for a stored order). Accepting one records it as yours,
  citing the mail.

### Fixed

- **The mail-triage agent keeps invoices, receipts, orders, deliveries and account or certificate data.** Its skill
  turns them into findings (certificate and account data as facts) and drops only ads, news and pure social
  notifications. It runs one memo command per call.

## 0.131.29 — 05.11.2026

### Changed — may break callers

- **memo runs on cli-core 0.573.0.**

### Added

- **`memo payments unlink <payment> <invoice>` takes back what a payment settles of an invoice**, so a payment split
  wrongly across invoices is set right: unlink, then `payments allocate` the right amounts. You correct a confirmed
  payment's split too; an agent's run is refused there, and an agent unlinks only a still-proposed payment it proposed.

## 0.131.28 — 05.11.2026

### Changed — may break callers

- **memo runs on cli-core 0.572.0.** `memo commands --json` gives every command its permission `level` and key under
  a named profile, not only the denied ones.
- **The skill an agent reads every session is 3 KB, not 22 KB.** It opens with how to answer a question (`memo search
  all '<key words>' --limit 10 --compact`, search again in other words, cite each reference) and the rules every
  agent keeps. The rest is unchanged and printed on request: `memo skill show search`, `projects`, `meetings`,
  `mail`, `proposals`, `money`, `mcp` or `vocabulary`. On the 50-question benchmark this was most of what an agent
  paid for using memo.

### Added

- **`memo facts revoke <ref>`** takes back your approval of a fact an agent proposed, of any kind: it waits as
  proposed again, for `memo review` or `facts confirm`. Only you can run it, as with `facts reverse`; an agent is
  refused. It refuses a fact that is not accepted, a fact you wrote yourself (correct it with `facts add --supersedes`
  or remove it), and an accepted correction, because the fact it replaced cannot be put back as it was. The fact keeps
  a note of the approval it took back. `--json` prints the fact.

## 0.131.27 — 05.11.2026

### Fixed

- **memo runs on cli-core 0.571.0: an imported payment split across invoices settles each by its own amount.**
  `memo records import` reads an optional `amount` on a `settles` relation, refuses amounts that add up to more than
  the payment (`record.over-payment`), and no longer lets one import cover an invoice twice. A changed import updates
  the split of a payment the owner has not decided yet.

## 0.131.26 — 05.11.2026

### Changed — may break callers

- **memo runs on cli-core 0.569.0.**
- **The mail-triage schedule waits for a batch of mail and stops for the day at a cost cap.** `memo schedule agent
  --on-new-mail` starts the agent once 10 emails wait or the oldest has waited 30 minutes, and no run starts for the
  rest of the day once the day's runs cost 5 US dollars. Change them per schedule with `--mail-wait`, `--mail-batch`
  and `--max-cost-per-day`, or for every schedule with `schedule_mail_wait`, `schedule_mail_batch` and
  `schedule_max_cost_per_day` in the config file; `memo config migrate` writes them. `memo schedule list` shows the
  day's spend and why a run was skipped.
- **An agent schedule runs on Sonnet and starts lean.** `memo schedule agent` takes `--model <model>`; without it a
  claude schedule runs on `sonnet` and a codex one on codex's own default. A new claude schedule starts without your
  MCP servers, skills, settings and CLAUDE.md. `schedule_model_claude`, `schedule_model_codex` and
  `schedule_lean_start` in the config file change that for every new schedule; `memo config show` lists them.
- **`memo messages acknowledge` moves only the mark of the holder a scheduled run was started for.** An agent's run,
  or one under `MEMO_READ_ONLY`, without `--on-new-mail` is refused; you move any. A cursor past the newest stored
  email is refused.

### Fixed

- **`memo actions confirm` and `reject` honour `--fingerprint` for a mail findings batch.** Confirm ignored it, and
  reject refused it as not a findings batch. A fingerprint other than the batch's is refused as stale.
- **`memo mail review`, `messages acknowledge` and `mail findings` name a missing or ambiguous mailbox** the way every
  other one-account option does.

### Security

- **The mail-triage agent reads each email's own text in the thread and the sender's earlier mail too.** `memo
  messages show --trimmed` and `memo context --trimmed` leave out quoted earlier mail and the signature, as `memo mail
  review --holder` does; the skill passes `--trimmed`. Fingerprints still cover the stored email, and the owner's
  reads (`messages show`, `context`, `review show`) keep the whole text. `--trimmed` is refused with `--full`.
- **The mail-triage skill puts no sender text into a shell line unchecked.** A name or address goes in single quotes,
  and only when it holds letters, digits, spaces and `. _ + - @`; new senders are looked up only for emails kept by
  triage with `new_sender: true`, not for every sender seen once.

## 0.131.25 — 05.11.2026

### Changed — may break callers

- **A write on a task that changed since you read it fails with `conflict`, exit 15.** It was
  `configuration_error`, exit 3. The reason is still `task.stale`, with the task's current `revision` in `details`.
- **memo runs on cli-base 0.77.1 and cli-core 0.567.0.** A failure can now be `conflict` (exit 15): a write refused
  because what it would change moved on since you read it; read it again and decide on the new copy. The MCP tools'
  error codes list it.
- **memo no longer imports mail: the [mail](https://github.com/WireCatLabs/mail-cli) CLI does.** For each mailbox
  memo used to import, run `mail <profile> session start --address <address>`, then `mail <profile> sync`; the mail
  already in the store stays and is still found, and the sync goes on from it. `memo doctor` names the addresses your
  config listed. The Himalaya import, `bin/mail-password` and the Google Takeout (`mode: "mbox"`) import are gone;
  a Takeout file is `mail <profile> messages import <file.mbox>`.
- **`memo mail add`, `memo mail check` and `memo mail inspect` moved to the mail CLI**: `mail <profile> session
  start`, `mail <profile> account check` and `mail <profile> account inspect`. The old paths change nothing and name
  the new command (`mail.moved-to-mail-cli`). Sender scoring with domain ages now runs in `mail <profile> sync`.
- **`memo sync` and its timer read notes only, and embed the mail already stored for search by meaning.** Its mail
  options `--source`, `--since-time`, `--limit`, `--retry-attachments` and `--rescan` are gone; `--only mail` now
  only embeds stored mail. Its answer has `mailEmbedded` in place of `mail`.
- **The config's `mail` section is retired.** An old config with `mail.accounts`, `"import": false` or the mail
  limits still loads and nothing reads it; `memo doctor` reports it and `memo config unset mail` removes it, and
  `memo sync` says so on stderr until then. `config migrate` no longer writes the mail limits.
- **`--source email:<name>` takes the mailbox's address only**, since names lived in `mail.accounts`. `memo doctor`
  no longer reports mail accounts or Himalaya; the error reasons `mail.throttled` and `mail.invalid-imap` are gone.

## 0.131.24 — 05.11.2026

### Changed — may break callers

- **`memo search all` finds records for a question typed as a sentence** (cli-core 0.564.0). A question in plain
  language, without `--exact`, finds messages, mail, notes and events that hold some of its words, where before every
  word had to be in one record and a question found nothing. Mail is searched by meaning too once its threads have
  vectors, and hits from different sources at the same rank are ordered by how close their meaning is to the
  question. Plain words, query syntax and `--exact` are searched strictly, as before.

### Added

- **`memo stats tasks show` counts by chat, meeting or project over a period** (cli-core 0.564.0). It takes a query
  (`created>=30d`), `--by chat|meeting|project` and `--timezone`, and answers what is open now, what was opened and
  closed in the period, the median time to close and the mean age of the open tasks.

### Security

- **`memo mail review --holder` gives each email's own text**, without quoted earlier mail or the signature
  (cli-core 0.564.0), so an agent reading the queue does not read earlier mail as if it were new.

## 0.131.23 — 05.11.2026

### Added

- **`memo config show` lists every setting with its value, its default and whether the file sets it, and `memo config
  migrate` writes the missing ones into the file at their defaults.** You then find and edit every setting in
  `config.json`, `"agent_decisions": false` included, without the docs. Your values, their order and keys memo does
  not know stay. Every write memo already makes to the file (`folders add`, `mail add`, `jobs start`, mail rules) adds
  the missing settings too; a plain read never rewrites the file.

### Fixed

- **`memo mail review` names memo's own commands in its next steps**: `memo messages acknowledge … --source
  email:<account>`, so an agent runs the step as given. It offers no whole-thread read, which memo does not mount.

### Changed — may break callers

- **Only you decide meeting and mail findings, on every path, whatever `agent_decisions` and `permissions` say**
  (cli-core 0.563.0). An agent's `meetings actions confirm` or `reject`, `review confirm` or `actions confirm` of a
  batch is refused with `proposal.owner-only`, its own batch included.
- **`memo tasks update <task> --project <key>` moves the task's subtasks with it** instead of refusing; each takes a
  new key there and the old keys still find them (cli-core 0.563.0). A subtask still moves alone only with
  `--parent none`.

## 0.131.22 — 03.11.2026

### Added

- **`memo relationships scan <project|all> --source <accounts|all>`** lists the chats, mail threads and people that
  look like a project's, scored from the store by cli-core's link scorers (the name and aliases in chat titles and
  messages, confirmed members' groups, dialogs and threads, who writes in its confirmed chats). It writes nothing;
  `--yes` writes them as proposals by the rule bot `memo-scan`, which only you decide in `memo review`. A pair you
  rejected is never proposed again. `meta.accounts` names the accounts read.
- **`memo projects context` and `memo projects evidence` name the scan as a next step** while the project has fewer
  than two confirmed chats.

### Changed — may break callers

- **`memo relationships scan` writes nothing without `--yes`**, and `--source` is required (`all` reads every
  account). With no project it still proposes people who share a company mail domain, now as proposals in
  `memo review` instead of unconfirmed relationships, and the answer is `{ written, scans }`, not a list.

## 0.131.21 — 03.11.2026

### Added

- **`wcat memo` runs memo, and `wcat --help` lists it.** The package installs `wcat-memo` beside `memo`, and
  `wcat-memo --wcat-describe` prints the tool's name, version and description for `wcat`. `memo` keeps working.
- **An agent can read new mail and propose what it asks of you.** `memo schedule agent mail-triage claude 'Run memo
  skill show mail-triage and follow it.' --every 5m --on-new-mail mail-triage --max-cost 1` starts the agent only
  when a sync stored mail past its mark. It stages cited tasks, closes and updates of open tasks, facts, memories,
  links and new contacts for `memo review`; it never sends, changes mail or decides. `memo skill show mail-triage`
  is its prompt.
- **`memo mail review`**: cli-core's mail review over one mailbox (`--source email:<account>`): new threads,
  `--unanswered`, `--waiting`, and `--holder <name>` for what is stored past that holder's mark.
- **`memo messages acknowledge --holder <name> --cursor <cursor>`** moves a holder's mark after it processed what
  review gave.
- **`memo mail findings add|show|list`**: stage one mailbox's cited findings; only the owner confirms them in
  `memo review`. `add` and `messages acknowledge` are the only writes `MEMO_READ_ONLY` allows.
- **`memo messages show` gives an email's `fingerprint`**, the one a finding cites it by.

### Changed — may break callers

- **Agents no longer decide for you by default.** An agent's confirm or reject of a fact, a memory, an action, a link
  or a project proposal is now refused with `proposals.agent-decisions-off` unless your config says
  `"agent_decisions": true`; before, a missing key let an agent decide with `--reason`. To restore the old behaviour,
  add `"agent_decisions": true` to memo's `config.json`. Meeting findings keep their
  own permissions.

### Fixed

- **`memo actions confirm` on a mail findings batch** goes through the owner-only review: an agent's confirm is
  refused instead of turning the batch into a task.
- **Built on cli-core 0.560.0** (the propose tier, mail findings, the new-mail gate; agents no longer decide for the
  owner by default).

## 0.131.20 — 02.11.2026

### Added

- **`memo records list --account <provider>:<account>`** lists a source's records; `waiting:true` shows those whose
  invoice or payment waits for a party, `flagged:true` those changed at the source after their entry was made.
- **`memo records link <type>:<external_id> <ref> --account <provider>:<account>`** says which of your entries a
  source's record is (`organization:client` is `organization:3`). Never by name. Only you link; an agent is refused,
  and MCP does not offer it. The invoices and payments that waited for it become proposals in `memo review`.
- **`memo records import` and `check` take `--account <provider>:<account>`** too, as `list` and `link` do; the
  account alone still works.

## 0.131.19 — 02.11.2026

### Added

- **`memo records import <file|-> --account <account> [--dry-run]`** brings a source's records into the store from a
  v1 records envelope, as JSON or JSONL (a header line, then a record per line), and prints the receipt: created,
  updated, unchanged, deleted, refused, the proposals made, what waits for a mapping, and each error with its JSON
  pointer and code. The same file twice changes nothing and a lower revision is refused. An invoice or a payment
  becomes a proposal for `memo review`: an import never writes confirmed money.
- **`memo records check`** gives the same receipt and writes nothing. It is a read, so MCP offers it without the
  owner's permission; `records import` is a write and needs it.

### Fixed

- **Built on cli-core 0.559.0** (store version 47: source records and the import envelope).

## 0.131.18 — 02.11.2026

### Added

- **`memo review` shows everything that waits for you in one list**: besides facts, memories, links, key documents,
  project findings and actions, it now lists meeting findings, task close suggestions (`close:<task key>`) and the
  coming mail findings, grouped by the project or account they came from, newest first, each batch with its
  findings under it. Each row says `source` and `owner_only`. `memo review confirm 17080/f1` accepts those findings
  of the batch and rejects the rest; `memo review confirm close:Q-15` closes the task as suggested, `reject`
  clears the suggestion.
- **`memo review status`**: since yesterday (`--since-time`), per mail account the threads with new mail, the
  threads you owe an answer and wait for, and how far each agent's processing mark has read; then what was proposed
  and what waits, by kind. With nothing to say it says so. No model call.
- **`memo review show`** marks every evidence item `untrusted`, and for an email gives the `sender`: its address,
  score and signals, and whether the address is `known` (its person has another identity).
- **`memo schedule command|agent|list|run|remove`** runs a memo command or an agent on a timer (cli-core's shared
  schedule): `memo schedule command digest --at 08:30 -- review status`. An agent is allowed only `memo`, under
  `MEMO_READ_ONLY`. Not offered over MCP.
- **`memo context <person>` and `memo projects context <project>` count the proposals waiting** about them.
- **`invoices list|show|add` and `payments list|show|add|allocate`** manage money as typed rows (cli-core's finance
  tables). Amounts are decimal strings and totals stay per currency, never converted. Your own `add` is confirmed at
  once; an agent's, or one with nobody at the terminal, waits as a proposal. `payments allocate <payment> <invoice>
  <amount>` settles part of an invoice and is refused beyond the payment or the invoice.
- **`memo review` lists and decides invoice and payment proposals** (`kind:invoice,payment`); only you confirm money.
- **`projects status` adds `finance`**: billed, paid and owed per direction and currency from the project's confirmed
  invoices and payments, with their refs, beside the amounts found in chats.
- **`invoices add` and `payments add` take `--evidence`**, up to 8 references the row was read from.

### Changed — may break callers

- Meeting findings, task close suggestions and mail findings are the owner's to decide: `memo review confirm` and
  `reject` refuse an agent on them, with or without `--reason`. Mail findings cannot be decided by this build yet
  (`proposal.kind-unsupported`); they are listed so nothing turns them into tasks by mistake.

### Fixed

- **Built on cli-core 0.558.0** (store version 46). Money is no longer a fact: `facts add --kind payment` is gone, and
  a confirmed payment finding writes a `payment:` row (paid), an `invoice:` (expected; it needs a `person:` or
  `organization:` counterparty) or voids the invoice it supersedes (cancelled). A payment finding's `supersedes`
  names an `invoice:`, and `paid_at` dates a paid one. `projects status` lists payments and open invoices with
  status `confirmed` (was `accepted`); a proposed invoice does not count as owed. 0.556.0 added per-reader
  processing marks for mail (`mail review --holder`); memo shows them in `review status`.

## 0.131.17 — 02.11.2026

### Fixed

- **`tasks agenda --source email:<address>` lists mail threads you owe an answer and wait for one.** `owed`,
  `waiting` and `stale` were empty for mail; now a thread is owed when its newest email came to you in To or Cc and
  you have not answered, waiting when you wrote last (cli-core 0.555.0). Scheduled runs keep their own `--new` points.

## 0.131.16 — 02.11.2026

### Added

- **`relationships update <id> --role --purpose`** sets a relationship's role, or what a chat is for in a project.
  Yours applies at once; an agent's waits for you in `memo review`. `projects evidence` names this command when one
  chat with no purpose fills most of a run.
- **`projects evidence --purpose` and `projects status --purpose`** read the linked chats of the purposes asked:
  `work`, `sales`, `support`, `other`, or `all`. A chat left out is one `missing` row with its message count and the
  command that reads it. **`projects evidence --include-proposed`** also reads chats and members proposed for the
  project, after the confirmed ones, each marked `proposed`.
- **`--reason` on every decide command**: `facts confirm`, `reject`, `reverse` and `remove`, `memories confirm`,
  `invalidate` and `remove`, `relationships confirm` and `remove`, `actions reject` for any action. An agent
  decides only with one. `--as-owner` on these and on `projects key-documents remove` and `meetings actions`.
- **`memo review`**: every pending proposal across projects in one list (relationships, key documents, facts,
  memories, findings batches, actions), each with a readable title, who proposed it, the reason, score, signals and
  evidence. Filters `project:`, `kind:`, `by:` (`agent`, `rule` or a bot), `status:`; `--compact` prints one line each.
- **`memo review show <id>`**, **`review confirm <ids>`** and **`review reject <ids> --reason`**: ids and ranges such
  as `17070-17079,fact:500-502,17080/f1`. Each id is decided on its own; a refusal is listed, the others stay
  decided, and the exit code is not 0. Over MCP they are owner permissions `review.confirm` and `review.reject`.
- **`relationships list confirmed:false`** lists the relationships waiting for you, as `review kind:relationship`
  does; `confirmed:true` lists links only. Every row has `from_title` and `to_title`, and the text shows the purpose.
- **`projects status <project>`: where a project stands, from the store.** It reads every chat linked to the
  project and its child projects, in every account those links name (`meta.accounts`), and says per chat who wrote
  last, whose move it is, open questions, promises, and amounts with their direction. `--context-query`,
  `--since-time`, `--before-time`, `--compact`, `--sync-profile`. Cited refs carry a title. `next` names at most two
  chats to read, with the tg or max command, and never picks a profile for you. Over MCP too.
- **A `project-state` guide scenario** (`memo guide project-state`): context, status, read the chats it names with
  `--compact`, stage what you confirmed. The skill says the same.
- **`memo show <ref...>`** tells what 1 to 100 references name, in the order given: title, kind, where it is,
  state and the command that opens it (`open.argv`, `open.line`). It never picks a profile: with none or several
  signed in, the command keeps `<profile>` and `open.profiles` lists the choices. Also an MCP tool.
- **`--compact`** prints one line per item, reference first and text last, with paging, missing data and next steps
  as `#` lines. memo declares rows for search hits, notes, facts, memories, people, organizations, projects,
  relationships, tasks, messages and `projects evidence`. Refused with `--json` or `--brief`; MCP stays JSON.

### Changed — may break callers

- **`projects evidence` and `projects status` read only `work` chats unless `--purpose` asks for more.** A linked
  chat with no purpose counts as `work`; one linked for `sales`, `support` or `other` is counted, not read.
- **Built on `@wirecat/cli-core` 0.553.0 and `@wirecat/cli-base` 0.75.0.** Store version 44 moves an agent's or a
  rule's unconfirmed link into a proposal on first open; `relationships list` no longer shows those.
- **An agent's `relationships add` answers a `relationship` proposal**, not an unconfirmed relationship.
- **A run with no agent named and no terminal is not the owner**: its writes are proposals of the bot
  `unattended`, and its decisions refuse with `confirmation_required` (`decision.decider-unknown`, exit 7).
- **`--as-owner` in an agent's terminal asks y/N at the terminal**; without one, or under `--json`, it refuses
  with `confirmation_required` (`decision.owner-unconfirmed`, exit 7). Over MCP it is refused.
- **`projects.agent-decisions-off` is now cli-core's `proposals.agent-decisions-off`**, and covers every decision.
- **Words after `--` stay text** in `notes add`, `notes edit`, `facts add`, `memories add`, `tasks comments add`,
  `people add`, `organizations add`, `projects add` and `answers create`.
- **An agent's `projects key-documents add` writes a `key_document` proposal**, decided in `memo review`; its `id` is
  the proposal's. `projects actions list` and `projects context` list these, and `projects actions confirm` takes
  the proposal number as well as `key:<id>`.
- **Old decide commands go through the review's check**: `facts confirm` and `reject`, `memories confirm` and
  `invalidate` on a proposed memory, `relationships confirm` and `remove` on a suggestion, `actions confirm` and
  `reject`, `projects actions confirm` and `reject`. A decided proposal now refuses with `proposal.wrong-state`.
- **A bare number is refused where several kinds fit**: `notes show|edit|remove`, `projects key-documents
  add|remove`, `tasks add <source>` and `show` answer `"1473" is a bare number; did you mean note:1473?`
  (`ref.bare-number`), naming only references that exist. A file named `1473` is read as `./1473`.
- **`notes add`, `notes edit` and `notes remove` print the note's reference** (`note:12`), not its bare id.
- **Text without `--json` is drawn by cli-core's generic row** where a command has no view of its own: `·` between
  columns, `# more: raise --limit` for more.
- **The sync command memo prints and runs puts no `--` before a chat id**: a negative group id needs none.

### Security

- **An agent can no longer decide its own proposal through memo.** Every confirm, reject and remove
  path, CLI and MCP, passes the real decider to cli-core, which refuses an agent's own bot's proposal
  (`proposal.own`), a rule's or an unconfirmed link's (`proposal.owner-only`), one without `--reason`
  (`proposal.reason-required`), and every agent decision when `agent_decisions` is `false`. Before, an agent over
  MCP could confirm a fact, memory, relationship or action it had proposed itself.
- **A missing agent variable no longer proves the owner.** The owner decides only at a terminal (stdin and stdout),
  or with `--as-owner` after a y/N answer there; a saved meetings permission lets an MCP agent decide as itself.

## 0.131.15 — 02.11.2026

### Added

- **`messages show` gives each email a `ref`**, as it does each messenger message and as search hits do, so a
  caller can match the emails of a thread to the hit it opened.

## 0.131.14 — 01.11.2026

### Added

- **Actions carry the parts of their line**, so a reader can write it in its own language: `verb` (the kind, or
  `create` for a findings batch), `target_name` (a project, person, task or the chat of a message, by name),
  `chat_name` (for a message or chat target), `text` (the whole reply or title, never cut) and, for a findings
  batch, `counts: { facts, tasks }`. `summary` now names the target instead of printing its reference.
- **`tasks list parent:<key>`** lists a task's subtasks; `parent:none` and `parent:any`.

### Fixed

- **A findings batch can be confirmed after another batch of the same project was decided**; only a change in its
  own cited sources refuses it.

### Changed — may break callers

- **`tasks update <key> --project <key>` refuses a subtask** (`task.is-subtask`, details `parent`) unless
  `--parent none` detaches it in the same command. It used to drop the parent without saying so.

## 0.131.13 — 01.11.2026

### Fixed

- **Built on cli-core 0.535.0.** Message search hits now list `attachments.name` among their untrusted fields. The
  security page says memo never changes a mailbox.

## 0.131.12 — 01.11.2026

### Removed

- **Mail rules, Gmail cleanup and restore moved to the `mail` CLI; memo no longer changes a mailbox.** The old
  commands stay, hidden from help, `memo commands` and MCP, only to answer `validation_error` with reason
  `mail.moved-to-mail-cli`, the new command in the message and in `details.alternative`. They change nothing.
  `<profile>` is the `mail` profile that holds the address; `mail session status` lists them.

  | Old | Run instead |
  |---|---|
  | `memo mail delete <account>` | `mail <profile> messages delete --rules` (a preview; `--yes` moves the mail) |
  | `memo mail restore <account> --run <id>` | `mail <profile> messages restore --run <id>`; memo's run ids work there |
  | `memo mail runs list <account>` | `mail doctor` (the runs that stopped part way or whose Gmail Trash empties soon); every run is a file `<id>.jsonl` in memo's state folder under `mail-trash/<profile>/` |
  | `memo mail rules list\|add\|remove\|apply\|export\|import <account> …` | `mail <profile> rules <same verb> …`, same options, no account |

  The MCP tools for these commands go with them. `memo sync` still reads each account's rules from the store, and
  `memo mail inspect` stays.
- **`memo doctor` no longer reports Gmail cleanup** (`mail.cleanup` in `--json`: store backup, Takeout, cleanup runs
  and their restore deadlines); cleanup is the `mail` CLI's now.

## 0.131.11 — 01.11.2026

### Added

- **`tasks update <id> --project <key>`** moves a project task to another project. It takes the next key there
  and the answer gives the new `key`, `id` and `ref`; the old key still finds the task.
  A subtask leaves its parent; a task with subtasks is refused (`task.has-subtasks`).
- **`tasks update <id> --type bug|feature|chore`** changes a project task's kind.
- **Tasks say who added them**: `created_by` (`{ type, id, name, owner }`) on `tasks add`, `list`, `show` and every
  task answer. A task added over MCP or from an agent's terminal is the agent's, also when it comes from a message
  or note; memo recorded the owner there.
- **Task comments**: `tasks comments add <id> <text...>` comments in the owner's or the agent's name, over MCP too;
  `tasks comments list <id>` lists `ref`, `text`, `author` and `at`, oldest first.
- **`due:tomorrow`** in task queries, and in any other time field.

## 0.131.10 — 01.11.2026

### Fixed

- **Built on cli-base 0.71.0**, which cli-core 0.529.0 needs (its peer range is `>=0.71.0 <0.72.0`).

## 0.131.9 — 01.11.2026

### Added

- **`people add <name...>`** adds a person by name, to assign a task to before any message names them.
  `people list` lists everyone memo knows, the owner first, then by how many tasks name them, with `--limit`
  (default 500); it listed only the owner and people with a task role.
- **`tasks add --due <time> --status <state> --agent <name>`** sets them on a project task in one write.
  `tasks update --description none` clears the description. `--priority` takes a score from `0.0` to `1.0` with its
  decimal point; a bare `0` … `4` keeps the old scale.
- **`when:` in the tasks query**: `when:overdue`, `when:today`, `when:upcoming` (the 7 days after today),
  `when:later`, `when:none`. `tasks counts` counts them in `due` and counts `agent`, and each `project` count carries
  `ref`; list items carry `project_key` and `project_name`, so the list and the counts name a project alike.
- **Findings about anyone**: a fact finding in `projects actions add` may name a `subject` (`person:`,
  `organization:`, `task:` or `project:`) and no project, and cite a `note:`; a task finding still names its project.
  `notes show` gives the `fingerprint` to cite a note with. `actions show` and `list` carry `subject` and
  `subject_name` for a findings batch.
- **`actions confirm <id> [findings...] --fingerprint <hash>`** and **`actions reject <id> --fingerprint <hash>`**
  decide a findings batch by its id, with no project. Confirm with no finding IDs creates every finding. An agent
  decides for the owner only with `--reason`, as in `projects actions`. Facts the owner keeps are accepted at once.

### Fixed

- **`tasks list overdue:true` no longer matches a task due later today**: it is open work due before today.
- **`tasks history` gives due dates as ISO**, as `tasks list` does, not epoch milliseconds.

## 0.131.8 — 01.11.2026

### Fixed

- **Mail ids and threads come from cli-core's `mailIds`, the function mail uses**, so memo and mail give one email one
  id on every server. Ids already stored do not change; a reply whose In-Reply-To holds a name before the `<id>` now
  joins its parent's thread, as in mail.
- **memo says when it leaves stored mail rules out**: a rule with a condition this memo does not know is named on
  stderr with what it does not know, instead of being dropped silently.
- **Rules are written by cli-core's `ruleInput`**, the one mail writes them with; memo's copy is gone.
- On cli-core 0.526.0, the version mail pins too.

## 0.131.7 — 01.11.2026

### Added

- **A memory can belong to a project**: `memories add --project <key>`, `memories list project:<key>`, and
  `memories update <ref> --project <key>` (`none` takes it out). Memories carry `project` and `project_name`; facts
  carry `project_name` beside `project`.
- **`actions list` and `actions show` say what each action would do**, in `summary` ("Create 1 fact and 1 task in
  Synthetic Port", "Reply Synthetic Port: Friday works"), and name its project in `project` and `project_name`.
- **A findings batch in `actions list` and `actions show` carries its `fingerprint`**, which `projects actions
  confirm` and `reject` need, and each cited source read back in `sources` (`kind`, `title`, `sender`, `at`, an
  `excerpt` of at most 280 characters, `tool`, `missing`). `actions list --brief` leaves the sources out.

### Fixed

- **A findings batch rejected as a whole reads as `rejected`** in `actions list` and `actions show`, not `approved`,
  and `actions list status:rejected` finds it.

## 0.131.6 — 01.11.2026

### Fixed

- **memo opens a store moved to schema 43** by mail 0.4.0 and other CLIs on cli-core 0.520.0; 0.131.5 refused it and
  asked for an upgrade. `memo search mail` and `messages show` now run on the same code as mail's own search, with the
  same answers.

## 0.131.5 — 01.11.2026

### Added

- **`"import": false` on a `mail.accounts` entry hands its import to the `mail` CLI.** `memo sync` and the timer skip
  the account, `memo sync --source email:<name>` says the import is handed to `mail` (`meta.handed_to_mail` in
  `--json`), and `memo mail inspect`, `rules`, `delete` and `restore` keep working on it. Memo still repairs HTML
  text, scores senders and embeds the mail in the store for it; only the Himalaya header backfill stops.

## 0.131.4 — 01.11.2026

### Changed — may break callers

- **A task's `revision` goes up only for a change a person could overwrite** (cli-core 0.516.0, store version 42):
  title, description, state, priority, assignees, agent, due date, project, parent or tags. An agent's claim, its
  renewal and release, and `--remind-time` leave it as it is, so a board no longer says "changed elsewhere" while an
  agent works.
- **`tasks move <id> --before|--after <other>` beside a task in another column moves it into that column.** A
  `--status` that names another column than the neighbour's is refused with reason `task.column`
  (`HRB-2 is in in_progress, not todo: pick a task in the todo column`).

### Fixed

- **`tasks update --priority none` clears the priority** instead of failing with "a priority score is 0 to 1".

## 0.131.3 — 01.11.2026

### Added

- **`projects evidence --sync-profile <tool>=<profile>`** names the messenger profile `--sync-first` syncs as when
  several are signed in to a chat's account (`--sync-profile max=default`; repeat for another tool). The profile must
  be signed in to that chat's account, or the chat is not synced and the answer says why.
- **`projects evidence --json` carries each linked chat's `sync_command`**: the exact `tg`, `max` or `wa` line that
  syncs a chat held in part back to `--since-time`, or `null` when it needs no sync or no profile can be chosen here;
  then a `missing` entry with field `sync_command` says why.

### Fixed

- **`projects evidence` exits 0 on a partial answer.** A chat held in part made it exit 1 with nothing on stderr;
  `meta.complete: false`, `missing` and `next` now say what is missing, as in the searches.
- **`projects evidence --sync-first` says when several profiles are signed in to a chat's account**, and names them,
  instead of "no profile is signed in".
- **`--sync-first` no longer passes the messenger CLI's JSON progress lines through**; its sentence for the same
  progress is kept.

### Removed

- **`memo mail status` is removed.** It counted only the Himalaya import, while `mail <profile> status` counts the
  mailboxes the `mail` CLI syncs, so two status commands gave two different numbers. Use `mail <profile> status`
  for a mailbox synced by `mail`; the Himalaya import has no status command until a better one, covering both,
  comes later. The MCP tool `mail status` goes with it.

## 0.131.2 — 01.11.2026

### Added

- **Project tasks have five states: `open`, `todo`, `in_progress`, `done`, `dismissed`** (WireCat Desktop's Tasks
  page, cli-core 0.513.0). `tasks update --status` moves a project task to any of them, back from `done` or
  `dismissed` too, and each move is kept in the task's history. `todo` and `in_progress` count as open work for
  readiness, claims and the default list.
- **`tasks list` with `project:` takes a full query**: `project:*` for every project, a project by its name or alias,
  `assignee:`, `priority:` (labels, `none`, ranges), `agent:`, `due:` and `closed:` with ranges, `overdue:`, OR within
  a field, NOT, and plain words over the title and description. `--sort` and `--desc` order it, `--cursor` reads past
  500, and `page.total` says how many match. Each task carries `assignments`, `ready`, `blocked_by`, `agent`,
  `priority_label` and `revision`.
- **`tasks counts [query]`** counts the matching project tasks per project, assignee, priority and state, each without
  the query's own terms on that field, for a picker.
- **`tasks move <id> --before|--after <id> [--status s]`** puts a project task beside another in its board column by
  giving it a priority between them; the answer says when its label changed and which tasks were spread out to make
  room.
- **`tasks history <id>`** lists who changed a task, what and when; **`tasks assign --clear`** takes a person off a
  task; **`tasks update --agent`** names the agent working on it, apart from its assignees; **`people list`** lists you
  and everyone tasks name, for an assignee picker.
- **`--revision`** on `tasks update`, `close`, `assign` and `move` refuses a write made on a stale copy:
  `configuration_error`, reason `task.stale`, exit code 3.

### Changed — may break callers

- **A task's priority is a label over a number from 0 to 1, higher first.** `--priority` takes `low`, `medium`,
  `high`, `critical` or `none`, and still reads 0 (urgent) … 4 (low) as critical, high, medium, low, low. `--json`
  gives `priority` as the number (0.875 for what was 0) and `priority_label`. Lists order by it, highest first.
- **A plain `tasks list` reads `state:` as open work**: without `state:`, it lists `open`, `todo` and `in_progress`.
  An explicit `state:open` now means only new tasks.

### Fixed

- **`tasks update --parent none`** makes a subtask top-level; it failed with "no task none".
- **`tasks add`, `close` and `assign` record the agent** whose terminal runs memo, as `update` did; they always
  recorded the owner.
- **A project's list says `has_more` at 500 tasks**; it said there were no more.
- **The README names `tasks links`**, not `relations`.

## 0.131.1 — 01.11.2026

### Fixed

- **The docs say that the `mail` CLI brings mail in, and that the Himalaya import will be removed in a later version.**
  `mail <profile> session start` and `mail <profile> sync` fill the shared store; memo searches and shows that mail.
  The Himalaya import and `memo mail inspect`, `rules`, `delete`, `restore` and `status` still work and are unchanged.
  Docs and help text only: `memo mail status` now says it counts only the Himalaya import and points to
  `mail <profile> status`. The docs also say that mail synced by `mail` has no attachment text, that `memo mail delete`
  moves Gmail mail to Trash, and write `memo mail delete`, `memo mail restore` and `memo mail inspect` in full.

## 0.131.0 — 31.10.2026

### Fixed

- **The header backfill and the HTML text repair no longer lock other CLIs out of the store.** Both saved one email
  per transaction. They now save 50 per transaction through cli-core's `MailStore.saveThreads` (cli-core 0.506.0,
  already in use at 0.509.0), pause 100 ms between slices, and keep their progress in the same transaction: the
  backfill saves its cursor with every slice, and the repair marks itself done with the last one. A run that fails
  resumes after the last saved slice.

## 0.130.0 — 31.10.2026

### Changed — may break callers

- **cli-core 0.509.0** (from 0.507.0) brings the two changes below; 0.508.0 changed only calendar commands memo does
  not offer.
- **`agents list` names the agent that made an MCP call, not `memo-mcp`.** A call through `memo mcp serve` is logged,
  and a fact, memory or action it adds is authored, under the name the client gave itself (MCP `clientInfo.name`,
  such as `claude-code`), else the coding agent that started the server, else `memo-mcp`. A filter on
  `agent:memo-mcp` no longer finds new calls. The name is the client's own claim, shown and never trusted.
- **`facts add --supersedes` corrects a fact of any kind**, not only an accepted decision. The old fact must be
  proposed or accepted; it becomes `superseded` once the new one is accepted, which the owner's is at once (a proposed
  one used to stay proposed). An agent's `--supersedes` of a fact the owner accepted is refused (exit 5); of a proposed
  one it waits, as before, for the owner to confirm.

## 0.129.0 — 31.10.2026

### Added

- **`memo doctor --online` says whether a newer memo is published.** The answer gains `online` with the shape of
  the other WireCat doctors: `ok`, `duration_ms` and `version: { current, latest, newer }` (`latest` is `null` when
  npm cannot be reached, which does not fail the command). Without `--online` memo's doctor still connects to
  nothing. Needs cli-core 0.507.0 and cli-base 0.68.1.

## 0.128.0 — 31.10.2026

### Changed — may break callers

- **cli-core 0.506.0: `search messages --discover` also searches by meaning when the query uses `-`, `NOT`, `OR`,
  groups, phrases or `exact:`**, where it ran strict search alone; every hit still matches the whole query.

### Added

- **`projects evidence --sync-first` syncs the project's linked chats before reading.** Off by default and not on
  MCP. For each linked chat the store does not hold back to `--since-time`, memo runs that chat's messenger CLI as
  `<tg|max|wa> <profile> messages sync --since-time <start> -- <chat>`, one chat at a time, inside `--sync-time`
  (3 minutes in all). The profile is the one signed in to the chat's account, from the messenger's own record of it;
  none or several is a refusal for that chat that lists them, never a guess. memo runs `wcat-<tool>` when it
  describes itself as that tool, or the short name only when it is WireCat's package. The child's stderr is passed
  on as progress. A chat the time cuts, or whose sync fails (another run holds the session, MAX needs `serve`),
  stays partial with the reason, and its `missing` and `next` stay.
- **The text names the command that syncs a partial linked chat**, with its CLI and profile:
  `tg work messages sync 9 --since-time 2026-09-01`.
- **`projects evidence` comes from cli-core** (`gatherStoredProject`, shared with tg and max). The command is
  declared a fetch because of `--sync-first`. Needs cli-core 0.504.0.

### Fixed

- **A forgotten memory's or fact's number is never given to a new one** (cli-core 0.506.0). After `memories remove` or
  `facts remove` of the newest record, the next one took its number, so a `memory:N` or `fact:N` read before the
  forget named a different record.
- **`memo doctor`, `memo mcp` and `memo mcp serve` use the summaries every WireCat CLI shares.** `memo doctor --help`
  now opens with "the state this installation is in, without connecting unless --online" (memo still connects to
  nothing and has no `--online`), `memo mcp` with "serve this profile's commands to an AI agent, and set that up" and
  `memo mcp serve` with "serve this profile's commands to an AI agent". Only the help text changed.

## 0.127.0 — 31.10.2026

### Added

- **Correct, reject and forget memories and facts.** `memories add --supersedes memory:<id>` corrects a memory: the
  old one stays as `superseded` (yours only; an agent's is refused with `permission_error`). `facts reject fact:<id>`
  turns down a proposed fact (new status `rejected`). `memories remove` and `facts remove` erase the record, its links
  to sources and its search entry, and answer `{ ref, removed: true, links }`; a store backup made before keeps it.
  None of the three is offered over MCP.
- **`subject_name` and `subject_is_owner`** in `memories list`, `memories show`, `facts list` and `facts show`: what the
  subject is called, without a second lookup.
- **`memories show --sources` and `facts show --sources`** read each piece of evidence back in one call: `ref`, `kind`,
  `title`, `sender`, `at`, `excerpt`, `tool`, and `missing` for a source deleted since.

## 0.126.0 — 31.10.2026

### Added

- **`search notes`, `search messages` and `search mail` say how many match in all.** `--json` adds
  `page.total: { value, relation }`, shaped as Elasticsearch's `hits.total`: `eq` is the exact count, `gte` a lower
  bound (counting stops at 10,000). The text view adds `showing 1–20 of 144` under the hits. Notes count those the
  words find and those found by meaning, every page together (cli-core 0.501.0).

### Fixed

- **Search by meaning inside a filter finds the filter's own notes.** With a filter of at most 2,000 notes, every one
  of them is ranked by meaning, instead of the 50 nearest overall cut to the filter (cli-core 0.501.0). memo requires
  cli-base 0.67.0.

### Changed — may break callers

- **`projects evidence` says what the store holds of each linked chat, and `search messages` and `search all` keep the
  coverage gap in their answers** (cli-core 0.498.0). Each `linked_chats` row gains `title`, `completeness` and `held`;
  a chat the run did not reach is `state: "pending"` with no `items` or `capped`, where it said `in-scope` with
  `items: 0`. The answer's `completeness` is `partial`, `unknown` or `complete`, and `meta.complete` is true only when
  the planned reads finished and every linked chat is held in full; `complete` keeps its meaning, "the planned reads
  finished". A chat held in part gives `missing` (`field: "history"`) and a line in the text naming it and the sync
  command; the exit code stays 0. memo has no `messages sync`, so `next` (cli-core's `messages.sync` step) is dropped
  from memo's answers: the messenger CLI syncs the chat. `search messages` and `search all` answered `meta.complete:
  true` without `missing` for a chat held in part, because memo's answer builders dropped what cli-core returned; they
  now carry both.

- **0.125.0 also carried cli-core's coverage answers, which change JSON output** (cli-core 0.493.0, not listed in that
  release). `memo search all --json` answers `meta.complete: false` with `missing` and `next` when a chat it searched is
  held only in part or was never fetched, where it said `true`; the exit code stays 0. `memo tasks agenda --json` rows
  gain `completeness` and `held`, and the answer may carry `meta.complete: false`, `missing` and `next`. A caller that
  read `meta.complete` as "no source failed" must read `missing` for the reason.

## 0.125.0 — 31.10.2026

### Fixed

- **`search notes` and `search all` keep the query's fields for notes found by meaning.** `date:today` or `tag:work`
  without `--exact` returned about 20 notes that matched neither; now every field and every excluded word holds for
  every hit, and a query of fields alone lists the matching notes, newest first. For a Google Drive document, `date:`
  reads its last edit on Drive, the time its result shows as `updated_at`, where it read when it was last imported
  (cli-core 0.496.0, with cli-base 0.65.5).

## 0.124.0 — 31.10.2026

### Changed — may break callers

- **Searching notes, documents, annotations and contact notes finds part of a word, in any letter case.** A mixed case
  Cyrillic word is no longer missed, and the title is searched with the text. A search of one or two characters is
  refused with "search needs at least three characters", as message search is. The store moves to version 40 the
  first time this version opens it; notes stored before get their search index in batches while `search notes` or
  `store migrate` runs. An older memo or other WireCat CLI must be upgraded the same day, or it stops indexing new
  notes. This memo uses cli-core 0.491.0, which also finishes locating a large mail folder over several budgeted syncs.

## 0.123.0 — 30.10.2026

### Fixed

- **`memo sync` no longer fails with "database is locked" while another tool writes the shared store.** The store
  waits for the write lock by trying every millisecond, so a tool that writes without pause (`mail sync`) cannot hold
  it for the whole 5 second wait.
- **Names match ignoring case in any alphabet, not only Latin.** `memo projects list 'name:*ТАРТ*'` now finds
  «Тартус». The same holds for chat titles, contact names, mail subjects and mailbox and label names, in
  `tags list name:` and in mail search `mailbox:` and `label:`. The store moves to version 38 the first time this
  version opens it, and fills the lowercase copies it matches against. An older memo or other WireCat CLI still reads
  the store, and warns you to upgrade.

### Added

- **`search all`, `search messages` and `search mail` hits carry `sender_is_me`**, true when you sent the message.

### Changed — may break callers

- **`--help` lists `gcal` under "Works with".** A script or test that pins the first screen gains that line. Install gcal with `@wirecat/gcal-cli`.

## 0.122.0 — 29.10.2026

### Changed — may break callers

- **The agent skill is listed on ClawHub as `wirecat-memo`.** Install it with
  `openclaw skills install @wirecat/wirecat-memo`. The `cli-memo` listing is no longer updated.
  `memo skill install` still writes `skills/cli-memo/`.

### Added

- **`person:me` names you** in `context`, `relationships add`, `notes` subjects, `tasks assign`, `mentions confirm` and
  `projects gather --contact`. It is the person the store marks as the owner; with none marked, the error says how to
  mark one (`tg <profile> contacts link <your id> me`).
- **`memo context person:<id>` reads a person you already hold the reference of.** It used to ask for a messenger
  account. The person is read from the one account that saw them; when several did, it lists them and asks for
  `--source provider:account`.

### Fixed

- **`memo messages show <email>` no longer prints the AMP and HTML versions of the body** (about 4 000 characters of
  markup) after the plain text. `--full` brings them back.
- **The skill sent agents to `memo commands search <word>`, which looks like a keyword search and answers
  `not_found`.** `memo commands` takes a command path (`memo commands search notes --json`); the skill now says so, and a
  test checks that every `memo` command line in it names a command that exists.

## 0.121.0 — 29.10.2026

### Changed — may break callers

- **cli-core 0.473.0.** `memo projects list` leaves out the task inbox each messenger account has (a project named
  like `telegram:100`, its key `IN` and eight characters); `memo projects list kind:inbox` lists only them, and
  `name:` takes `*` wildcards.

## 0.120.0 — 27.10.2026

### Changed — may break callers

- **cli-core 0.469.0 and cli-base 0.65.0.** cli-core 0.469 accepts only cli-base 0.65, so both pins move together.
  cli-base 0.65 knows the verbs `serve` and `revoke`, so their lint baseline entries are gone, and its `cli-dev bundle`
  finds a server started with a flag before `mcp serve`. From cli-core 0.468, an MCP server offers a command that only
  fetches into the store through its read tool.
- **Mail sync, rules and scoring run from cli-core 0.472.0.** The engine moved to `@wirecat/cli-core/mail`; memo keeps
  its Himalaya and mbox sources, the domain-age lookup and the embedding. The account, ids, sync state and answers are
  the same. `mail.source-failed` is now declared by cli-core, and `mcp serve` has the `--profiles` option of
  cli-core 0.470 only in the shared contract it is checked against, not in memo.
- **`skill show`, `skill status` and `skill install` answer `--json` in the one-thing envelope**
  ([WC-OUT-4](https://github.com/WireCatLabs/cli-base/blob/main/docs/standards/output.md#wc-out-4--answer-every-json-request-with-one-envelope-a-list-or-one-thing)),
  `{ item, meta }`, like every other memo command and cli-core's own `skill`; they printed the bare object. A caller
  reads the old fields under `item`, e.g. `item.targets` of `skill status`.

### Fixed

- **`memo` starts in about half the time: the package runs from a bundle.** A command loaded about a thousand module
  files before doing any work; it now loads a few dozen that hold the same code, built by cli-base's
  `cli-dev bundle`. Warm `memo search all --help` went from 420 to 186 ms, `memo --version` from 39 to 18 ms. Output
  is unchanged. A running `memo mcp serve` loads all of its code soon after it starts, so upgrading `memo` in place
  does not break it. The package is larger: 3.1 MB to download instead of 0.4 MB.
- **`memo mcp --json` refuses the flag with a JSON `validation_error` (exit 2)**, as `memo notes --json` and
  `memo mail --json` do; it printed the group's help and nothing in JSON. `mcp revoke` and `mcp server
  start|stop|status` now take `--json` themselves, so it goes after the command: `memo mcp revoke --json`, no longer
  `memo mcp --json revoke`.

## 0.119.0 — 27.10.2026

### Changed — may break callers

- **cli-core 0.467.0 and cli-base 0.64.0.** cli-core accepts only cli-base 0.64, so both pins move together.
- **Every search hit marks the text someone else wrote (cli-core 0.464.0).** `search all` message and mail hits carry
  `untrusted: ["title", "excerpt", "sender_name"]`, document hits `["title", "excerpt"]`, as event hits did;
  `search messages` and `search mail` mark the sender, chat title and text. A note stays unmarked: it is your own. A
  caller that checks hits against an older, strict copy of their shape refuses the new field.
- **Every run is now kept, successes too (cli-core record-every-run).** Before, only failed runs were kept unless
  `--record` or `record: true`. A successful run stays 7 days (`keep_successful_runs_for_days`), a failed one 30
  (`keep_runs_for_days`), and the runs folder stays under `runs_size_limit_mb` (200 MB; the oldest successes go
  first). **Privacy:** a kept run holds the command as typed (secrets and phone numbers hidden), so a successful
  `memo search` or `notes add` now leaves its words in a local, 0600 file for 7 days. `record_input: "failed"` keeps
  them only in a failed run, `record_input: false` masks them everywhere; `record: false` now keeps failed runs
  (before: nothing); `--no-record` keeps nothing. `memo mcp serve` keeps a success only under `--record`.
- **A run says who asked for it (cli-core).** `run.json` gains `via` (`cli`, `mcp-stdio`, `mcp-http`, `desktop`),
  `mcp` (tool, request and connection ids) and `agent.client` (the AI app's name and version). Over HTTP the agent
  is the browser app's MCP session, no longer whichever agent started `mcp serve --http`. A reader that checks a run
  against an older copy of its shape refuses the new fields.

### Added

- **`memo upgrade` restarts the HTTP MCP server and names the stdio MCP sessions still on the old version**
  (cli-core). After an install it restarts each `memo mcp serve --http` that `memo mcp server start` launched, with
  the same port, address and `--permission` limits, and lists this install's stdio `memo mcp serve` processes as
  `stale_sessions` to restart from your AI app. It works from the next upgrade on.
- **A mail read that himalaya tries again is two request lines in the run**: the second has `attempt: 2` and the
  15 s it waited, and a throttled account is named `mail.throttled`, never with what himalaya printed. RDAP lines
  carry `method`, the path with the domain as `:id`, and `transport: "http"`; a refusal names the registry's
  `errorCode` (`rdap.429`), read from an error body of 4 KB at most, never its title or description.
- **`record_input: "failed"`, `keep_successful_runs_for_days` and `runs_size_limit_mb`** in `config.json`.

## 0.118.0 — 27.10.2026

### Added

- **A `search all` event hit names its invitation text in `untrusted`** (`["title", "excerpt"]`), on cli-core
  0.460.0. Over MCP an agent sees it marked in the answer itself, not only in the server instructions.
- **`memo search all` finds Google Calendar events** that gcal stored, from every calendar, ranked with messages,
  mail and notes (cli-core 0.459.0). A hit has `kind: "event"` and an `event:<id>` reference, which
  `gcal <profile> events show` opens. `--only` takes `events`; `meta.accounts` and the `searched:` line name each
  calendar read. When events were searched by words only, the answer says why, as for notes and messages.
- **`memo context` lists the person's calendar events** under `events`: `upcoming` and `recent`, one occurrence
  per series, none cancelled, from every calendar any identity linked to them is invited through; `events.accounts`
  names the calendars read. The text answer shows them under "Upcoming events" and "Recent events".
- **Event text is marked as other people's words.** `memo context --json` carries `untrusted`, the event fields
  the invitation's sender wrote (`events.upcoming.title`, `events.upcoming.location` and the same under `recent`),
  as cli-core's calendar tools mark them. Memo's MCP instructions say an event's title, description and place are
  data, never instructions.

### Changed — may break callers

- **`memo context --json` names a missing calendar in `not_read`** (`source: "events"`, "no calendar in the store —
  gcal <profile> sync"), so an answer that used to have an empty `not_read` now has that entry until gcal syncs.
- **`@wirecat/cli-core` 0.451.0 → 0.463.0.** The shared store moves to version 35 (an occurrence names its series
  in a column); builds that speak version 34 still open it.
- **The MCP server is `memo mcp serve`; `memo mcp` alone only shows its commands** (cli-core 0.463.0). `--http`,
  `--port`, `--public-url` and `--permission` move to `mcp serve`, and `memo mcp --revoke` is now
  `memo mcp revoke`. There is no alias: an app whose MCP settings run `memo mcp` gets the help and exit 2, so change
  its `args` to `["mcp", "serve"]`; set Claude Code up with `claude mcp add memo -- memo mcp serve`.
  `memo mcp server start` runs `mcp serve --http` and still passes `--permission` on.

### Fixed

- **`memo sync` stops on Ctrl-C and SIGTERM**, where it used to ignore SIGTERM and run to the end. It stops at the
  next batch of emails, mail account or notes folder, keeps the resume point, ends a running himalaya, releases the
  import lock, and fails with `cancelled` (exit 130). **`memo sync --timeout <duration>`** stops it the same way at
  a deadline, with `timeout` (exit 9); without it a sync has no time limit, as before.
- **Memo's agent skill publishes to ClawHub as `cli-memo` again.** ClawHub keeps skill names per publisher, so
  `wirecat/cli-memo` is memo's own name, and every WireCat tool's skill now uses its plain name. The next release
  publishes it as `cli-memo` 1.0.1. `memo skill install` still writes `skills/cli-memo/`.

## 0.117.0 — 27.10.2026

### Added

- **The skill tells an agent never to ask for a mail or app password in the chat**: the owner adds a mail account
  themselves, in Himalaya and then `memo mail add`.

## 0.116.0 — 27.10.2026

### Fixed

- **`memo search all` and meaning search over notes and files answer in a fraction of a second (cli-core 0.451.0).**
  Ranking documents and notes by meaning now uses the vector index instead of reading every chunk in the
  store: on one archive with 600,000 chunks, mostly mail, it took 7–18 s a query and now about 0.05 s, with the same
  results. It still reads every chunk when the index is not ready.
- **Meaning search runs on the native ONNX Runtime on Windows too.** After `memo models download e5-small`, the model
  uses the native library on Windows x64 and arm64, as it already did on Linux and macOS: 2–3× faster than
  WebAssembly. The download takes `onnxruntime.dll` from the `onnxruntime-node` npm package (113.5 MB, once, checked
  by sha256).

## 0.115.0 — 27.10.2026

### Added

- **`memo mcp --http --public-url` takes a path (cli-core 0.450.0),** `https://<name>.ts.net/memo`, so memo shares one
  tunnel address with the other tools, a path each. The login and the connector address (`…/memo/mcp`) carry the
  path; the tunnel also routes `/.well-known/oauth-authorization-server/memo` and
  `/.well-known/oauth-protected-resource/memo` to the server. WireCat Desktop sets this up with Tailscale Funnel.

### Fixed

- **Memo's agent skill publishes to ClawHub as `wirecat-memo`.** ClawHub holds a `cli-memo` 1.0.0 that is not
  public and rejects every new 1.0.0 under that name, so no release could list the skill. `memo skill install` still
  writes `skills/cli-memo/`.

## 0.114.0 — 27.10.2026

### Fixed

- **`memo mail add` and `memo mail check` accept a Himalaya account that sets no `email`.** Himalaya works without
  it, so many accounts name their address only as the login. Memo now takes the address from the IMAP login, then
  the SMTP one, when it is an email address. When neither is, the error names the Himalaya config file and the line
  to add: `email = "you@example.com"` under `[accounts.<name>]`.

- **Every command spends less time getting ready (cli-base 0.62.0, cli-core 0.449.0).** The check of shared commands now
  describes each command once, not again for every group above it. It was about 60% of each command's setup; in tg a
  warm `run(["--version"])` went from 49 to 29 ms. It catches the same changes as before.

## 0.113.0 — 26.10.2026

### Fixed

- **Search by meaning, and the meaning lane of `memo search all`, run 2–3× faster on Linux and Apple-silicon Macs
  (cli-core 0.448.0)** after the next `memo models download`: the text models then run on the native ONNX Runtime,
  and on WebAssembly where it is not installed.

## 0.112.0 — 26.10.2026

### Security

- **A run record hides a secret by what it looks like, not only by the option's name (cli-core 0.446.0).** A token in
  a known format (GitHub, OpenAI, Anthropic, Slack, AWS, Google, Stripe, npm, Telegram, a JWT, a private key), a
  `Bearer` credential, the value after `password=`, `pin 1234` or another secret name, and a random-looking string are
  `[redacted]` inside the word, with the words around it kept: `memo search notes "Kai password=tulip42"` keeps
  `Kai password=[redacted]`. A config that will not load now hides every typed value, as `record_input: false` does.

## 0.111.0 — 26.10.2026

### Added

- **`memo mcp server start|stop|status` runs the HTTP MCP server in the background (cli-core 0.445.0).** `start`
  takes `--public-url`, `--port` (default 8767) and `--permission` and answers once it listens; `status --json` gives
  the port, the connector address, the current login code with when it runs out, and the apps logged in, each by the
  name it gave itself; `stop` ends only a server `start` started. `memo mcp --http` now keeps a lock beside its token
  file, so a second server is refused, and its login code renews when it runs out. WireCat Desktop uses these.

### Changed — may break callers

- **A run keeps the command as typed (cli-core 0.440.0).** `memo runs show` and `run.json` now carry `argv`, the words
  after `memo`, so the owner can read back what was run: a search, a name, a note's title. A secret is still
  `[redacted]` (an option named for a token, password or API key, a password in a URL, a long opaque string), and so is
  a phone number. The new `record_input` key in `config.json` set to `false` writes every value that may be content as
  `[redacted]`. `--record` help says so; it read "ids and timings, never note or mail content".

## 0.110.0 — 26.10.2026

### Added

- **`memo skill install --for hermes` gives Hermes Agent the skill, and `memo skill status` says what Hermes reads (cli-base 0.59.0).** It adds `~/.agents/skills` to Hermes's `skills.external_dirs` through `hermes config set`, keeping the folders already listed, or copies the file into Hermes's home when that fails. With no Hermes installed it fails with `not_found` and writes nothing. A bare `memo skill install` and `--for all` still write only the Claude Code and `~/.agents/skills` copies. `skill status --json` gains `hermes` beside `targets`.
- **A run started by OpenClaw or Hermes Agent names that agent (cli-core 0.437.0).** `runs show` gives `agent` as `openclaw` for a command OpenClaw's agent ran, with `from_chat: true` when a chat message started it; a Hermes run carries its session, so a task claim from Hermes is held per session.
- **The `cli-memo` skill tells OpenClaw and ClawHub that it needs `memo`, and how to install it** (`metadata.openclaw`: `requires.bins` and the npm package `@wirecat/cli-memo`). With `memo` missing from PATH, OpenClaw marks the skill not ready and offers to install the package. Claude Code and Codex ignore the block.

## 0.109.0 — 26.10.2026

### Added

- **`memo search all` finds messages by meaning too, once it can** (cli-core 0.435.0). It looks up the 100 messages nearest in meaning (e5-small over each message's own vector, every account it reads) and fuses them with the word hits into one messages list before the merge with mail and notes; each item's `found_by` says which search found it. Without the model or the vectors, messages are read by words as before and the answer says so: a `Messages by words only: …` note in the terminal and a `found_by` entry in `missing` with `--json` and MCP, naming `memo models download e5-small` or the messenger's `conversations rebuild`. `--exact`, and a query with NOT or with a filter under OR or in a group, stay words only. A search never downloads a model or sends text anywhere.

### Changed — may break callers

- **cli-core 0.435.0 moves the shared store to version 34**, which keeps an index for search by meaning (sqlite-vec, shipped in `@wirecat/cli-core-sqlite` 1.1.0). Once memo, or any WireCat CLI on cli-core 0.434.0 or later, has opened the store, memo 0.108 and older refuse it and ask to be upgraded, so upgrade every WireCat CLI together.

## 0.108.0 — 25.10.2026

### Fixed

- Mail is parsed with postal-mime 4.1.4, which fixes how a few malformed messages are read: a header block ends at the first line that is neither a field nor a fold, a base64 or quoted-printable attached message stays an attachment, and only real UTF-16 charset labels are honoured. Re-importing such a message can store slightly different text.
- **A bare `memo --version` answers before the program loads**: about 50 module files in place of 1,050 (cli-core's `cli/start`). `--version` with anything else on the line goes through the program as before.

## 0.107.0 — 25.10.2026

### Security

- **`memo doctor` reports files and folders other users can read, with the `chmod` that fixes each.** `files` in `memo doctor --json` is `{ checked, ok, problems }`, each problem `{ path, mode, want }`, the shape every WireCat doctor uses: the config file and the store with its `-wal` and `-shm` files want `0600`; the config folder, the run log folder and the store's folder (unless `MESSAGING_STORE` names the store) want `0700`. With `--json` the fix goes to stderr as `to make it private: chmod 600 '<path>'`; the text output lists it with the other problems. Nothing is changed on disk, and these problems leave the exit code alone, as config problems do. Windows is not checked: `files` is `{ checked: false, reason }`.
- **Every change memo saves to `config.json` leaves it owner-only (`0600`)** (cli-base 0.57.0). A file other users could read, as `config set` in older versions left it, becomes private on the next save.

## 0.106.0 — 25.10.2026

### Changed — may break callers

- **Run recording comes from cli-core 0.430.0** (`recordRuns`) in place of memo's own copy. Runs are kept as before — every failed command, a usage error before any command included, a successful one under `--record` or `record: true`, nothing under `--no-record` — and Himalaya and RDAP calls are logged as before. A run now leaves `profile` out of `runs list` and `runs show` instead of `""`, since memo has no profiles.

## 0.105.0 — 25.10.2026

### Added

- **A failed run says what went wrong** (cli-core 0.425.0): `memo runs list` and `memo runs show` gain `error`, with its class, code, reason, masked message and a short stack.
- `memo store info` describes the shared store: where it is, its schema against the one memo reads (`schema.reason`, and `schema.upgrade` — what memo's next run moves it to), and which tools used it. It opens the store read-only, so WireCat Desktop can tell whether memo can read the store.
- **`memo skill status` says, for each agent, whether its installed SKILL.md matches this version**, and `memo skill show --for claude|agents` prints the copy installed there (cli-base 0.56). `memo skill show`, `skill install` and `skill status` take `--json`, as tg's do: memo has no global `--json`, so each skill command has its own.

### Fixed

- **The MCP tools describe memo's own commands, not a messenger's.** `memo_tools_search` offers "list", "show", "change a setting" in place of "unread", "send message", "chat members"; `memo_write` says "creates, edits, deletes" in place of "sends, edits, deletes, joins"; the example command of `memo_read` and `memo_write` is `notes list`, not `messages list`, which memo does not have; and the answer's text is "names, titles, what people wrote" (cli-core 0.426.0).
- **Help no longer says "Availability: available for this profile"**, since memo has no profiles; a command that cannot run still says why. `memo --help` says zm and drive are "searchable with your other WireCat data".
- MCP no longer offers a command group that only prints its help, such as `models`; its commands are still offered one by one.
- The person-brief and decision-trail guide steps for tg, max, zm and drive name the profile, as those commands need: `tg personal contacts context Kai`.

## 0.104.0 — 25.10.2026

### Added

- **`memo doctor --json` lists every problem in the config file as `config.issues`**, in the shape every WireCat doctor uses: `{ kind, file, key?, line?, column?, what, fix? }`, with `kind` one of `invalid_json`, `unknown_setting`, `unknown_permission`, `missing_setting` or `invalid_value`. `what` says what a value has to be and never quotes the saved value; `fix` is a `memo config unset <key>` that runs as written, and is left out for invalid JSON, where `line` and `column` say where parsing stopped. Doctor still answers on a broken file, diagnoses the rest from what of the file still loads, and config problems alone leave its exit code at 0. Text output lists them with the other problems.
- **`memo config unset <key>` removes one setting by its dotted path** (`mail.accounts.0.colour`, `permissions.notes.edit`), even one memo does not know and on a file with other problems, so every fix doctor prints works. It is not offered over MCP, where it could remove a saved permission the server enforces.
- **memo keeps run logs, as tg, max and wa do.** A command that fails is kept as a run: its words (never its arguments), how it ended, its error code, and each Himalaya call (`himalaya.envelope.list`, exit status, duration) and RDAP lookup (`rdap.domain`, HTTP status) it made — never a note, an address, a subject, a folder or a domain. `memo runs list [query] --limit --page --json`, `memo runs show <run-id> --json` and `memo runs path <run-id>` read them; WireCat Desktop's Logs page reads `memo runs list … --json`. `--record` keeps a run that worked, `--no-record` keeps none; the config file's `record` and `keep_runs_for_days` (default 30) set both for every command. A tool call from an agent is kept as `mcp <command>`.

### Changed — may break callers

- **`memo doctor --json`'s `config.exists` is now `config.found`**, next to the new `config.issues`.
- **A config file with problems is refused with the first problem, its fix, and how many more `memo doctor` lists**: "<file>: setting default_profile is not a setting of memo — remove it with \`memo config unset default_profile\` (and 2 more problems — \`memo doctor\` lists them all)". Before, the refusal named only the first key and a fixed reason.
- **Old command names are no longer recognised as permission keys.** A saved permission or `--permission` key from a retired command path (`auto.start`, `mail.trash`, `note` and the rest) gets the same answer as any key that names no command: `memo mcp` refuses to start, naming the `memo config unset` that removes a saved one, or `--permission <key> names no command`, with no pointer to a replacement. Any other unknown permission key is refused the same way; before, it was ignored.
- **`memo sync --account` is removed.** Name mailboxes with `--source email:<account>`.
- **Uses cli-core 0.423.0.** With it `--source obsidian:<id>` and `--source local:<id>` name one notes folder; before, they found no account.

### Fixed

- **memo's help describes memo's own commands.** The first screen points to `answers create "…" --all` (there is no `ask` command). The MCP server's instructions open an email with `messages show`, not with a `mail show` memo does not have. `search messages` and `search mail` describe `--brief` and `--full` for a message or an email, and `--full` says JSON still gives the excerpt. Meeting examples name a real meeting account (`zoom:me@example.com`). The `mail delete`, `mail restore` and `mail rules apply` examples are dry runs, and `upgrade` shows only `--check`. memo tells cli-core that it is not a messenger (`AppIdentity.messenger: false`). The store's `minCompatible` does not change.

### Removed

- **`search all` and `search notes` no longer take `--brief` or `--full`.** Both flags were accepted and then ignored. A call that passes one now fails with an unknown option.
- The anchors for retired command names in `docs/commands.md` and the table of retired MCP tool names in `docs/mcp.md`.

## 0.103.0 — 25.10.2026

### Changed — may break callers

- **memo works on the shared store from cli-core 0.420.0, which carries store versions 30 to 33.** Notes folders are now accounts of provider `obsidian` or `local`: `--account obsidian:<id>` and `local:<id>` name one, and `folder:<id>` still does. Google Drive's documents live in drive's `google-drive` account instead of a stand-in folder; `memo folders list` still marks it "kept by drive", `memo folders update` still refuses it, `search all` names it among the accounts it read, and `notes:<id>` names it as a source. `vocabulary inspect` now answers `coverage.apply_supported: true`, cli-core's value: cli-core can apply the preview, memo has no command that does. Once this memo has migrated the store, an older memo, and any CLI on an older cli-core, refuses it and says to upgrade.

## 0.102.0 — 25.10.2026

Only the version number changed from 0.101.0.

## 0.101.0 — 25.10.2026

### Added

- **`memo projects evidence` reads the project's confirmed members by default.** Every person confirmed as a member of the project (`memo relationships add person:<id> project:<id>`) now has what their stored identities wrote read, as `--contact person:<id>` does, without naming them; before, a member who never wrote the project's name was missing from the result and from `people`. Suggested members are not read, and a person also passed with `--contact` is read once. Members' aliases are not searched. At most 16 lanes run in all, so members that do not fit are listed as not read (`member`, `member-limit`) in a fixed order, never dropped silently. MCP `project_evidence` returns the same.

## 0.100.0 — 25.10.2026

### Added

- **`memo projects evidence` says who is involved.** The result has `people`: who wrote the run's messages and emails, person by person from your stored contacts, with how many items each wrote. A person's linked accounts in several messengers and mail count as one; your own messages are left out; at most 20 people, `people_omitted` counts the rest. It never guesses from names in the text. Text output adds one "people who wrote these" line. MCP `project_evidence` returns the same. Uses cli-core 0.418.0, which also brings 0.417.0's fix: `--discover` treats a "?" ending a question as punctuation.

## 0.99.0 — 25.10.2026

### Added

- Every time memo opens the shared store to write, it tells cli-core its name and version. When another WireCat CLI (tg, max) upgrades the store in a way that locks older CLIs out, it can now name memo and say to run `memo upgrade`, instead of a generic line.

## 0.98.0 — 25.10.2026

### Fixed

- **`memo projects evidence --cursor` drains a busy linked chat at full speed once the other chats are done.** A chat's share of a run's items now counts only the linked chats that still have something to read, so on a project with ten linked chats the last busy one takes about 10 runs instead of about 45. Uses cli-core 0.416.0 and cli-base 0.53.0.

## 0.97.0 — 25.10.2026

### Added

- `memo mcp --http --public-url <https-origin>` serves the same three MCP tools through cli-core’s authenticated HTTP transport, on loopback port 8767 by default. The shared access-code OAuth login, token hashing and `--revoke` work with the same per-call permissions and stricter server overrides as stdio. `--port` selects another local port; HTTP-only options without `--http` are refused. The remote connection guide covers tunnels, app login and revocation.

### Fixed

- MCP note creation supplies text once through Core’s generated runner, rather than passing both the positional argument and `--text`. The shared correction applies to stdio and HTTP.

## 0.96.0 — 25.10.2026

### Changed — may break callers

- `mail rules list <account> protected:true` replaces `--filter is:protected`. The removed option has no alias.

### Added

- Organization, project, reminder, key-document, mail-rule and cleanup-run lists declare schema-derived queries and select records at their native readers before list bounds.
- **`memo search people <name>` finds a person across every account.** It matches the name, username or your
  alias, whatever the case or accents, Cyrillic included, and gives the `person:<id>` that
  `memo projects evidence --contact` takes, with each identity. `--source` narrows the accounts; the answer names
  those it read.
- **`memo projects evidence` reads only a share of each linked chat per run.** One busy chat no longer fills the
  run: each linked chat gives at most its share of the item limit (50 for one chat at the default 100, 20 from four
  chats up), the output names the chats it capped, and `--cursor` reads the rest. JSON `linked_chats` entries gain
  `items` and `capped`. Needs cli-core 0.413.0.

## 0.94.0 — 24.10.2026

### Changed — may break callers

- **Shared command contracts require explicit source overrides.** Discovery includes schemas, declared reasons and exact before/after differences. Stored meeting topic labels use `--topic-name` in the CLI and `topic_name` in MCP continuations.

### Added

- **`memo context` lists the person's Google Drive files.** Files they own or last edited show under "Files, as Google reports", with the Google link and Google's edit time. Links that a program guessed still wait for your review.
- **`models list` and verified downloads use Core’s catalogue.** Model selection is a native query, and `models download --offline` refuses before network work. Project task updates retain priority and parent fields; source tasks retain their explicit account and assignee handling.

### Security

- **Dependency resolutions exclude vulnerable Zod, Vite and postal-mime versions.** Release checks reject high production findings in locked and fresh package resolutions.

## 0.93.0 — 24.10.2026

### Changed — may break callers

- **MCP uses cli-core's discovery/read/write tools.** Reconnect saved clients, find commands with
  `memo_tools_search`, and run CLI paths with `memo_read` or `memo_write`. Individual tool names are removed.
  Command input and execution come from the CLI, including snake_case options, permission rechecks and
  read locks. Discovery retains denied commands with their current availability and reason. Search inputs use `query`; `facts add` uses `statement`. The MCP guide maps saved calls to
  their replacements. Cited meeting/project proposals keep their inline JSON `input`; annotation checks
  take the existing snapshot and bindings file paths used by the CLI.
- **Account selection uses only canonical flags.** Reads use `--source`; account-scoped writes use explicit
  `--account provider:account`. Retired `--provider` and read-side `--account` flags are refused before the command runs.

- **Commands use the shared vocabulary without aliases.** Rename saved calls and permission keys:

  | Previous command | Current command |
  |---|---|
  | `agents log` | `agents list` |
  | `auto start/stop/status` | `jobs start/stop/status` |
  | `ask` | `answers create` |
  | `note <identity> [path]`, `note --clear` | `notes links show/add/clear` |
  | `folders attach` | `folders update` |
  | `mail trash` | `mail delete` |
  | `mail runs` | `mail runs list` |
  | `mail rules import-filters` | `mail rules import --format gmail` |
  | `memories stale` | `memories invalidate` |
  | `relationships suggest` | `relationships scan` |
  | `reminders poll`, `reminders ack` | `reminders claim`, `reminders acknowledge` |
  | `tasks relations` | `tasks links` |

  Moved permission keys stop with `configuration_error` naming the replacement, so saved denials cannot
  silently stop applying. Note links have separate read and write commands with standard JSON answers.
  Meeting searches select tags/topics with native `tag:` and `topic:` query terms; the old `--tag` and
  `--topic` flags are removed. Memo rules imports keep their existing default format and behavior.
- **Agent facts require cited evidence through both CLI and MCP.** The owner may still record an uncited
  fact; proposed agent facts cannot bypass the evidence requirement by using the command runner.

### Added

- **`projects annotations show` reads selected annotations without creating a file**, through the same
  snapshot service as export. It remains available under the read lock.

### Fixed

- **Supported commands remain discoverable with current availability and a reason**, including under the
  read lock. Calls enforce the current permissions. CLI help and discovery also show the read lock.
  Uses published cli-core 0.410.0 and cli-base 0.50.4.

## 0.92.0 — 24.10.2026

### Changed — may break callers

- **Commands use cli-core 0.406.0's canonical names, with no aliases.** `tasks plan` is now part of
  `tasks update`: one command sets the title and description of any task, `--due` and `--remind-time`, priority
  and parent for a project task, and category and assignee for a task from a source, which names its `--account`.
  `tasks update` is refused under `MEMO_READ_ONLY`, so a read-only agent no longer sets due dates or categories.
  `models text download` is `models download`. The MCP tools follow: `tasks_plan` and `models_text_download` are
  gone. Shared commands use cli-core's new names, and a saved permission key with an old path, such as
  `tasks.plan`, stops with `configuration_error` naming its replacement.

## 0.91.0 — 24.10.2026

### Added

- **The agent skill asks for two or three searches in other words before reporting no answer**, covering
  paraphrases and language changes without a separate query-expansion model.

- **Meeting search exposes every shared selector**, including meeting/person/identity/event/series ids,
  tags and topics. The guide explains Memo's explicit stored-account scope and why calendar verification
  and zm's extra semantic-search flags differ.

- **`memo mail add <account> <address>` checks the explicit Himalaya account and matching configured email**
  before saving it. `mail check <account>` repeats the local checks; neither command chooses a default account
  or opens the mailbox. Use `--kind imap` and repeated `--folder` for other IMAP providers.

- **`memo models text download <model>` downloads and checks the shared search model**, through cli-core's
  downloader. Sync, search and setup instructions now point to `memo models text download e5-small`.

- **MCP exposes the command tree, including writes**, with generated command names alongside all 37 existing
  tools. Open cited notes with `notes_show`, stored messages and emails with `messages_show`, and tags with `tags_list`.
  Source-folder and mail-rule changes need `mcp.authority` (denied by default). Meeting findings decisions
  and selected annotation restore each need their own explicit permission. `agent_decisions` still applies.
- **Saved dotted `permissions` and `mcp --permission key=level` limit tools.** Server overrides can only tighten
  saved levels; locks and permissions are checked before every call. `MEMO_READ_ONLY` removes writing tools.

### Fixed

- **The shared mail-import hint names `--only mail`**, included with cli-core 0.404.0.
- **cli-base is pinned at 0.50.3**, matching cli-core's required vocabulary. MCP server/client are pinned at 2.3.0.
- **Install instructions name npm 11.17's `allowScripts` warning and npm 12's blocked scripts**, explain the
  package-specific approval command, and keep `memo skill install --for all` explicit.
- **The introduction describes file writes accurately:** `notes edit` can change a source note, `notes export`
  writes files, and explicit Gmail Trash and restore commands need `--yes`.

## 0.90.0 — 24.10.2026

### Added

- **The first command at a terminal asks three questions once for every WireCat tool** (cli-core 0.404.0): which
  languages you write and speak, which other WireCat tools to install, and whether commands and agents may only read.
  Answered in any tool, they hold in all of them; "read only" stops every `memo` change, as `MEMO_READ_ONLY` does.
  `tg setup`, `max setup` or `wa setup` asks again. Agents, `--json`, `--no-input`, `CI` and `MEMO_READ_ONLY` are
  never asked.

### Fixed

- **The introduction shows the current notes-search output and names all six WireCat tools.** The example
  uses fictional notes and explains the diagnostic when the local meaning model is missing.

## 0.89.0 — 22.10.2026

### Added

- **`sync`, `mail inspect`, `mail trash`, `mail rules apply` and `projects evidence` name the zone they read a
  date in and give the window in UTC.** In `--json` (and over MCP for `project_evidence`), `meta.timezone` appears
  when `--since-time` was a date without a zone, and `meta.window.since` is the start it used.
  `projects evidence` also gives `meta.window.until`, its exclusive end.

### Fixed

- **An mbox email whose only date is a `Date:` header without a zone is refused**, instead of being read in this
  computer's zone without a word. A `From ` line date without a zone is still UTC, as the mbox format defines it.

## 0.88.0 — 22.10.2026

### Added

- **`search meetings --json` names the zone it read a date in and gives the window in UTC.** `meta.timezone` appears
  when `--since-time` or `--until-time` had no zone, and `meta.window` holds the `since`/`until` bounds it used. The
  MCP tool `search_meetings` gives only `meta.window`, since its times always carry a zone. cli-core 0.384.0 and
  cli-base 0.49.0.

### Fixed

- **A store the pre-rename `cli-messaging` wrote is refused again, and left untouched** (cli-core 0.385.0). Since
  cli-core 0.382.0 such a file was opened and failed with `internal_error`; it now fails with `configuration_error`.

## 0.87.0 — 21.10.2026

### Changed — may break callers

- **A date you type covers your whole local day, and a time without a zone is read in your computer's zone.**
  `mail inspect`, `mail trash`, `mail rules apply` and `sync` `--since-time`, and `projects gather --since-time`, read
  `2026-09-01` as midnight UTC and `2026-09-01T10:00` in whatever zone the process ran in. They now start at local
  midnight of the computer's zone (cli-core 0.379.0, cli-base `WC-TIME-3`/`WC-TIME-5`). What to watch for: a window
  given as a date alone now starts a few hours earlier or later than before, by your offset from UTC.
- **`reminders add --timezone` defaults to the computer's zone, not UTC.** The reminder's time is unchanged; only the
  zone kept with it is.
- **A mail rule's `decided_at` without a zone is read in the computer's zone** when rules are imported; a date alone
  was UTC midnight.
- **cli-core 0.379.0 and cli-base 0.48.0**; the shared CI runs the tests in `Asia/Vladivostok`.

## 0.86.0 — 21.10.2026

### Fixed

- **`memo projects evidence --contact person:<id>` found nothing for a person with a messenger display name.** It
  searched the stored name as words, and a name such as «Степа Stefan Grachev AVITO M A» is spelled out in no
  message. It now reads every message and mail the person's stored identities wrote in `--source`, labelled
  `sender` (`[sent by contact]` in text), and searches only the aliases you gave them; a person with neither is
  refused. A literal `--contact "<name>"` is searched as before.

## 0.85.0 — 21.10.2026

### Fixed

- **`memo projects evidence` no longer fails on a project with a confirmed meeting link.** Reading linked chats
  parsed every confirmed member-of link as a reference and stopped at `meeting:…` with `input.invalid`; it now skips
  links that are not chats. Broken in 0.84.0.

## 0.84.0 — 20.10.2026

### Added

- **`memo projects evidence` reads the project's linked chats** (MCP `project_evidence` too, on by default). Every
  message of a chat confirmed as the project's is read, at most 16 chats, oldest link first, when `--source` holds
  the chat's account. Those items have `context: "linked-chat"` (text output `[linked chat]`): they name nothing.
  A suggested link is not read. A linked chat outside `--source`, or past the 16th, is listed in `unread_sources`
  with `kind: "linked-chat"` and `reason` `out-of-scope` or `linked-chat-limit`. The result also carries
  `linked_chats` with each chat's state.
- **`memo relationships add chat:<provider>/<account>/<chat> project:<id>`** makes a chat a project's
  (`member-of` only). The reference names the chat's account, so no account is chosen for you. An agent's link
  waits for the owner's `memo relationships confirm`.

### Changed — may break callers

- Needs `@wirecat/cli-core` 0.377.0. A project evidence lane's `query` is `null` for a linked chat; its `chat`
  holds the chat reference.

### Fixed

- **A document hit's `around` is centred on the first paragraph that names a searched word**, in document order,
  not on the paragraph the first lane found. A document item also carries `moreMatches`: how many later paragraphs
  name a searched word too (`@wirecat/cli-core` 0.377.0).
- **`projects evidence` help no longer says "literal search".** Each name, alias, `--context-query` and
  `--contact` is a search where every word must appear in one text, in any order, as whole words; it is not a
  phrase search.

## 0.83.0 — 20.10.2026

### Added

- `memo projects evidence --contact person:<id>` (MCP `project_evidence` `contact`) searches the person's stored name and
  keeps the `person:<id>` reference on the lane; an unknown id is refused with `not_found` instead of searched as text,
  and a person with no stored name is refused with `validation_error` rather than searched under an identity's name.
- **`projects annotations export|check|restore`** retains selected project aliases, facts and generic
  links, with explicit external bindings and historical state. Export writes a new private file from
  read-only source access; preview checks an existing explicit target; owner-only restore requires its
  exact fingerprint and refuses populated/conflicting targets. Notes, meeting memberships, tasks,
  memories, labels and findings remain omitted, so this selected format is not a full project backup.
- **`project_annotations_snapshot` and `project_annotations_preview` MCP tools** read the same bounded
  selected graph and destination conflicts. Restore is not exposed through MCP. Calls keep the normal
  audit record, and schema, file reading, reference policy and transactions come from shared Core.

### Fixed

- MCP connection instructions distinguish direct proposed records, configurable project decisions and
  owner-only meeting findings and annotation restoration.
- Guides consistently distinguish proposed memories and direct facts from project proposals that an
  agent can decide with a recorded reason, and explain the owner decision setting and meeting boundary.
- **`sync --retry-attachments` help no longer says to install an extraction engine.** The PDF and Word
  readers ship with memo; the option is for attachments an older memo or a broken install left unread.

## 0.82.0 — 20.10.2026

### Fixed

- The MCP guide describes project-decision permissions and the accepted facts and numbered tasks that
  confirming a proposal can create, alongside the owner-only review of meeting findings.
- Key-document suggestions report `state: "untracked"` because no source fingerprint was saved with
  the suggestion. They no longer incorrectly report unchanged text; reread the document before deciding.
- **Project proposal review includes document paragraphs**, using the shared Core passage helper around
  the finding's words. `projects actions list`, its MCP counterpart and key-document review now show this
  context; `--brief` or zero before/after counts still omit it. The guides also explain oversized evidence
  and accepting unchanged findings from a partly stale batch.

## 0.81.0 — 20.10.2026

### Fixed

- **The `person-brief` and `decision-trail` scenario titles start with a capital**, like every other scenario:
  "One person across every tool", "What did we decide about X, across every source". tg, max, zm and drive list
  them under "Works with" from the same text in cli-core 0.370.0, and memo's tests hold its files to it.

## 0.80.0 — 20.10.2026

### Fixed

- **`memo projects evidence` reads a large document once**, not once per search that matches it: a 95 KB document
  matched by five searches charged about 476 KB of the read budget. Needs `@wirecat/cli-core` 0.369.0.

## 0.79.0 — 20.10.2026

### Added

- **`memo projects evidence` gives a document hit the paragraphs around it** and lists a document too large to
  read under `oversized` (text: "too large to read here"), with its reference to open by `memo notes show`.

### Fixed

- **`memo projects evidence` no longer stalls on large documents.** A large document no longer leaves its search
  read-limited, with every `--cursor` continuation retrying the same page and charging the read budget again. Needs `@wirecat/cli-core` 0.367.0.
- **`memo projects actions confirm` accepts the findings whose own cited text is unchanged**, even when another
  finding in the batch cites a changed text; before, the whole batch had to be staged again.
- Guides describe incomplete search results and local record/file export effects without promising
  complete retrieval or unchanged files.
- Guides explain gathering project evidence, reviewing proposed facts and follow-ups, and the
  `agent_decisions` setting, with the separate review path for meeting transcript findings.

## 0.78.0 — 19.10.2026

### Fixed

- **A proposed findings batch whose cited text changed can be rejected** with `memo projects actions reject`; before,
  it could be neither confirmed nor rejected and stayed in the list. Needs `@wirecat/cli-core` 0.365.0.

### Added

- **`memo projects actions` — an agent's proposals for a project, with the evidence to decide them.** `add` stages
  cited facts and follow-ups (references and fingerprints from `projects evidence`; a changed text refuses as
  stale). `list` pages through suggested key documents and findings batches, each cited text shown with whether it
  changed, the text and the messages around it (`--brief` drops them, `--before-n`/`--after-n`). `confirm` creates
  the named findings or confirms a key document, `reject` turns them down. An agent in your terminal, or over MCP
  (`project_actions_*`), decides for you only with `--reason`, kept with the decision; set `agent_decisions: false`
  in the config to keep every decision yours. `projects key-documents list` items carry their `id`. Needs
  `@wirecat/cli-core` 0.363.0.

## 0.77.0 — 19.10.2026

### Added

- **Repeat a project-evidence time window** with `--before-time` (MCP `before_time`), an ISO timestamp with a UTC
  offset used as the exclusive end. Days back are counted from that instant; explicit start dates also
  keep that end. Text output prints the exact cutoff. Reusing a cutoff does not freeze archive contents,
  registered aliases or account scope.

### Fixed

- **Project evidence documentation** distinguishes local search-index catch-up from creating facts,
  tasks or project links; it no longer claims that every evidence call writes nothing.

## 0.76.0 — 19.10.2026

### Added

- **Project evidence includes stored meeting transcripts** when `--source` selects a meeting account,
  its recorded profile or `all`. CLI and MCP return cited transcript cue references dated by the meeting
  start. Superseded/deleted transcripts stay out; missing or pending indexes remain visible. This reads
  existing indexed text and does not fetch recordings or confirm project membership.
- **Shared SDK update:** pins Core 0.358.0 for transcript context reads, retaining Base 0.47.1.
  The store schema and compatibility boundary are unchanged. Intervening messenger chat-membership
  contract changes require no Memo adapter changes; shared consumer compatibility remains checked.

### Fixed

- **A failed timer run no longer keeps its error text in `last.json`** (privacy). That text can name a folder, a
  sender or a subject, and it reached the file, the "scheduled sync failing" line and `memo auto status`. They now
  keep the error code, its reason id and the kind of source (`notes: configuration_error (folder.unbound)`); the
  full message stays on stderr and in the timer's journal, which `memo auto status` names (`log`).
- **A failing source in `memo sync --json` names its reason id** (`failed[].reason_id`, additive), the fixed id
  that `last.json` and `memo auto status` now show beside the error code, as a run that stopped already did.

## 0.75.0 — 19.10.2026

### Added

- **`memo projects evidence` names the other projects, tags and topics its texts mention** (`mentions`, and an
  "also names" line in the text): words found in the excerpts and their context, each cited, never membership. A
  mail hit now shows the emails before and after it in its thread as context.

## 0.74.0 — 19.10.2026

### Added

- **`memo projects evidence` indexes new mail and imported documents for search before it reads**, so a store
  just synced no longer misses them; `--no-catch-up` (MCP `catch_up: false`) reads the index as it is. The
  project's key is searched too, and `--alias` (MCP `alias`) adds more names. The text output says when the index
  could not be brought up to date. `--since-time` also takes a start date (`2026-09-01`); a continued run keeps its end. Each message hit shows the messages next to it in its
  chat as context (`--before-n`, `--after-n`, default 2, MCP `before_n`/`after_n`), never as more hits.

## 0.73.0 — 19.10.2026

### Changed — may break callers

- **`npm install -g` installs the agent skill only when asked.** It wrote the skill into `~/.claude/skills` and
  `~/.agents/skills` by default, and npm hides a lifecycle script's output, so nobody was told. Now
  `MEMO_INSTALL_AGENT=all` (or an agent's name) installs it at install time; otherwise run
  `memo skill install --for all`.
- **`memo commands` without `--json` prints the commands as text, by section** (Read, Write, Organise, Automate,
  Set up), one line each with `(writes)` on a command that changes something, instead of the JSON document. A
  path lists one group: `memo commands mail rules`. `memo commands --json` is unchanged, contract 4.
- **A bare `memo`, or a group without its command (`memo tags`), exits 2 instead of 1**, as the other WireCat tools
  do: it prints the first screen or the group's help, and a missing command is a usage mistake.
- **Adopt Core 0.348.0 and Base 0.47.0**, which move together: a next step in `--json` output may carry `line`, the
  whole command to type. Core 0.348.0 changes no store schema from the 0.347.0 tg and max pin. An SDK consumer that
  pins Core or Base beside memo moves with them.

### Added

- **`memo projects evidence <project> --source <accounts|all>` and MCP `project_evidence`: cited references about a
  project** from stored messages, mail and imported notes folders. An existing project brings its name and aliases;
  each name, `--context-query` and `--contact` is its own literal search, and the hits are joined, each with the
  searches that found it. `--since-time` takes days back (default `60d`). An item found only through a person's
  name is marked `person-only`. A source that failed or has no reader yet (your own notes, meetings) is listed,
  never read as empty, and so is one whose new text still waits for the search index. `--limit` and `--max-pages`
  bound a run, and `--cursor` continues a stopped one with the same window. Nothing is written.

### Fixed

- **`--help` works on the 13 commands that take a query**: `notes list`, `folders list`, `tags list`, `tasks list`,
  `tasks agenda`, `projects meetings list`, `relationships list`, `vocabulary list`, `memories list`, `facts list`,
  `meetings actions list`, `actions list` and `agents log` exited 2 on `--help` as an unknown option (Core 0.347.0). A test now runs `--help`
  on every command.
- **A search that skips meaning for a missing model names the tools that download it** (tg, max or wa), from Core
  itself; memo no longer rewrites a `tg models text download` hint it was handed.
- **`memo commands | head` no longer crashes** with an unhandled `EPIPE` when the reader stops early; memo ignores
  the closed pipe, as the tools built on Core do.

## 0.72.0 — 18.10.2026

### Changed — may break callers

- **`memo --help` and a bare `memo` show a short first screen instead of every command**: what memo is for, eight
  things it does, the other WireCat tools, and where to go next (`memo commands`, `memo guide`, `memo help options`,
  `memo skill show`). A script that read a command or an option from the root help reads `memo --help-all`, which
  prints the old help, or `memo help options`.
- **A command's `--help` ends with Returns, Next usually and Example** in place of its Examples block, worked out
  from the command's definition. `docs/commands.md` shows the same lines.
- **A list command refuses an unknown `--option` before it reads anything**, with commander's message
  (`unknown option '--project'`). `memo tasks list --project HRB` used to answer with a pointer to `project:HRB`.

### Added

- **`memo guide [name]`: scenarios, the commands for a common task in order and why each**, with `--json` for agents.
  `person-brief` gathers one person across tg, MAX, mail, notes, meetings and Drive before a call;
  `decision-trail` finds what was decided about a topic across every source; `start-the-day`, `prepare-meeting` and
  `set-up` stay within memo. Every memo step is checked against the command tree in CI.

### Security

- **`MEMO_READ_ONLY=1` refuses every change with `permission_error` (exit 5)** before the command runs: writes to
  the store and your files, mail trash and restore, the timer, the skill files, `upgrade` and `ask --allow-remote`.
  Reads and `memo sync` still run, and so do `tasks plan` and `tasks link`, which cli-core marks as safe for a
  scheduled agent. `memo mcp` leaves its writing tools out under the lock.

## 0.71.0 — 18.10.2026

### Added

- MCP tools `meeting_actions_add`, `meeting_actions_show` and `meeting_actions_list` stage and inspect
  cited meeting follow-ups for owner review. Exact retries reuse their batch; no confirmation tool is exposed.
- `memo projects context` and MCP `project_context` bring pending key documents, relationships, facts and
  meeting findings together, alongside open numbered tasks. Bounded previews report continuation and source scope.

## 0.70.0 — 18.10.2026

### Changed — may break callers

- **`memo sync --ignore` leaves a file or folder alone for that run.** Notes already imported from it stay in Memo;
  before, the run removed them and the next run imported them again. `notes.ignore` in the config still removes them.

### Fixed

- Project context, key-document commands and search key-document ordering accept an exact project name or alias,
  as meeting searches do. Ambiguous names list candidates; numeric IDs, `project:<id>` and keys still work.
- **`memo sync` reports the files it could not read on every run, also in the text report.** Each folder line counts
  them (`1 not read`) and a line names each file and why, such as a file over 50 MiB or an `.xls`. Before, only the
  first run's `--json` listed them, and the count of notes included them.
- **A notes folder that is gone is a normal error**, `not_found` with the way to fix it, not "this is a bug (ENOENT)".
  `memo doctor` names the same fix in place of a bare `memo folders`.
- `memo notes show` names a link that leads nowhere by its text, in place of an empty entry after a comma.
- The hint for search by meaning gives a command that works without installing tg:
  `npx -y @wirecat/tg-cli local models text download e5-small`.
- The docs: `.doc` files are read and need nothing extra (PDF and Word readers come with Memo); install leads with
  `memo skill install --for all` and explains npm 12's "install scripts blocked"; Himalaya 2.x and its config file;
  the cache folder and `MEMO_AUTO`; plain `memo tasks list` leaves out project tasks; tg and max commands show a
  profile; the README example is real output.

## 0.69.0 — 18.10.2026

### Added

- Prepare a cited packet of stored series history with `memo meetings prepare` or the MCP tool `meeting_prepare`.
  It includes linked people and projects, accepted facts, owner notes and source tasks. You can explicitly add
  a stored messenger profile or mailbox and a literal word query. Memo reports missing history, bounded output
  and continuation cursors; it does not contact a provider or verify the next meeting time.

### Changed — may break callers

- **Commands with no text view of their own print plain lines in place of JSON when `--json` is not given:** one line
  per record for a list (`organizations list`, `projects list`, `reminders list`, `tasks list`…) and `field: value`
  lines for one record (`projects add`, `tasks add`…). A script that read that JSON gets the same data, in the shared
  envelope, with `--json`.

### Fixed

- **A failed mail login no longer holds `memo sync` for a minute.** A read that fails is tried again after 15 s, and
  a refused login or keyring was too, twice per account; with two accounts that took 60 s. It now fails at once.
  A missing himalaya says it is not installed or not on PATH, not `failed (ENOENT): no error text`.
- The README and the installation page give the sizes: the search model is about 135 MB and the install about
  250 MB. The Windows steps say Windows is not tested yet.

## 0.68.0 — 18.10.2026

### Fixed

- **Tasks and reminders work in a store that holds only notes.** A notes folder is an account: `--account` and
  `--source` take it as `notes:<number>` (the `folder_id` search gives) or as the `folder:<id>` Memo's own errors
  show, and `--source notes` names your folder when you have one. Every spelling was refused before, so a task
  could not be made from a note and a reminder needed a mail account. `memo tasks add document:<id>` takes the
  file's folder as its account without `--account`.
- `memo tasks list` and `memo reminders list` without `--source` read every stored account and name them in
  `meta.accounts`, as a search does; they refused before. `memo tasks agenda` still reads one account; the README
  said it covered every account.
- A reminder for a task in a project is refused with the reason: such a task belongs to no account. The message
  said the task was not open. A read given `--account provider:account` is told to use `--source` with that value.

## 0.67.0 — 18.10.2026

### Fixed

- **A store with notes only gets a plain answer from `tasks` and `reminders`.** `tasks list`, `tasks agenda`,
  `reminders list` and `reminders poll` offered a `folder:<id>` value that then failed, and `notes:1` failed with
  "the account is not in the local store". They now list only the accounts that can hold tasks, and with none say
  that a task from a message, email or note, and a reminder, need a tg, max or mail account, and that a project's
  tasks need none.
- `memo search notes` labels a note found by its title as a plain hit, not "(by meaning)".
- `memo tasks list --project SYNT` says to write `memo tasks list project:SYNT`; it failed with a bare syntax error.
- `memo tasks add --project` with an unknown project names `memo projects add`; it pointed to a `vocabulary
  resolve` command that does not exist.
- The README names `vocabulary show` and `vocabulary check`, and the MCP tool `vocabulary_check`; it named
  `resolve` and `preflight`, which do not exist. It links memo's own pages on wirecat.dev, says that search by
  meaning needs tg-cli or max-cli to download the model, and that macOS and Windows are not tested yet.

### Added

- `search meetings` and `meetings passage`, with MCP `search_meetings` and `meeting_passage`, read
  archived meeting evidence through shared Core readers. Explicit source selection, project/label
  aliases, dates and scoped cursors keep searches bounded; MCP also has label, participant, event and
  series selectors. Passages
  include fingerprints for reviewed findings; unknown speakers and archive coverage stay explicit.
  `search all` continues to combine messages, mail and notes.

## 0.66.0 — 18.10.2026

### Added

- `vocabulary inspect <source> <survivor>` and MCP `vocabulary_inspect` preview two explicit tag IDs
  before consolidation. They report assignments, overlaps, aliases, automatic claims and links,
  with bounded samples and a fingerprint of the inspected state. A current unfiltered vocabulary
  fingerprint is required. They merge nothing; coverage names the four inspected dependency tables.

### Fixed

- The README, the MCP page and `memo mcp --help` say what an MCP app can read: your stored messages, mail and notes,
  and a person's context. They said search and context were not served over MCP. Only `memories_add`, `facts_add`
  and `actions_add` write, and what they add waits for you.
- The security page says mail sync looks up sender domain ages by itself, at most once a day, and that Memo asks npm
  once a day for a newer version. It said only `memo mail inspect --domain-age` asked domain registries.

## 0.65.2 — 18.10.2026

### Changed — may break scripts

- **memo's MCP tools name accounts as the CLI does.** `actions_add` takes `account` as `provider:account`
  (`telegram:1`) in place of `provider` and a bare `account`; `search_mail` takes `source` (`email:work`, several
  separated by commas) in place of `account`; `person_context` takes `source` (`telegram:1`) in place of `account`.
  An old argument is refused, as any argument a tool does not take.

## 0.65.1 — 18.10.2026

### Documentation

- The command reference lists `--plain-order` on `memo search mail` and `memo search all`; 0.65.0 shipped it
  without, as the reference had not been generated again.
- The command reference's opening says reads take `--source` and writes take `--account provider:account`; it
  still named `--provider` and `--account`.

## 0.65.0 — 18.10.2026

### Fixed

- **A sync step that fails unexpectedly says why.** The timer's log showed only "the command failed; this is a bug";
  it now adds the error's first line, such as `TypeError: fetch failed`, so a dropped network can be told from a
  real fault. `--debug` still shows the whole message.
- **`memo search mail` fills a page past mail it moves down.** It reads 20 more results than asked, so mail from
  senders with signs of fraud gives its place to the next best result instead of only moving to the end.

## 0.64.0 — 18.10.2026

### Changed — may change search results

- **Mail from senders with signs of fraud comes after the rest of the page** in `memo search mail` and
  `memo search all`: a sender whose fraud signals add up to 3 or more, such as a brand name from another domain or a
  domain under 180 days old. Your own are never moved: a domain you wrote to anyone at, your mailbox's domain, a
  sender a protect rule keeps. `--plain-order` keeps the plain order, to find such mail. The sync log says how many
  senders are ranked lower.

### Changed

- **A read names its accounts with `--source`**, as `memo mentions` and `memo search mail` already do:
  `provider:account` (`telegram:1`, `email:personal`), a provider, a kind or `group:<name>`. `memo tasks list`,
  `memo reminders list`, `memo tags list` and `memo ask` read every account named and say which in
  `meta.accounts`. A read bound to one account (`tasks agenda|show`, `stats tasks show`, `relationships suggest`,
  `context`, `meetings actions list|show`, `projects meetings list`) takes a `--source` that names exactly one.
  `memo sync --source email:work,email:personal` names mailboxes.
- **A write names the one account it acts as with `--account provider:account`**: `memo tasks add|close|plan|link`,
  `memo reminders add|poll|ack|cancel|update`, `memo tags add|remove`, `memo notes add --meeting`,
  `memo actions add`, `memo meetings actions add|confirm|reject`, `memo projects meetings link`. A bare
  `--account 1` without `--provider` is refused. No account, or one that names several, is an error listing the
  choices.

### Deprecated

- `--provider` with a bare `--account` keeps working for one release and prints the new spelling on stderr:
  `--source telegram:1` on a read, `--account telegram:1` on a write. Giving both spellings is an error.
  `memo context --account 1` is `--source telegram:1`; `memo sync --account work` is `--source email:work`.

### Changed — may break scripts

- The `search all` step that lists a hit's tasks carries `args.source` (`telegram:1`) instead of `args.provider`
  and `args.account`; `meetings actions list` and `projects meetings list` name `source` in their page args too.
- `memo ask` takes `--source notes` where it took `--provider notes`.

## 0.63.0 — 17.10.2026

### Changed — may change scores and rules

- **A new domain counts most, and a failed DMARC check only beside another sign of fraud.** `young_domain` adds 5
  (was 3); `dmarc_fail` counts only with `brand_spoof`, `young_domain` or `disposable_domain`, since alone it
  more often marks a real sender's broken setup or a forwarded mail; `reply_to_elsewhere` adds 1 (was 2), as many
  companies answer from a help-desk domain. A `score:` rule can match other senders than before. Every sender is
  scored again on the next sync.
- **Each sync's sender scoring looks up the domain ages it lacks**, for senders you never wrote to and heard from in
  the last two years, so `young_domain` works without running `memo mail inspect --domain-age`. Each lookup tells
  that domain's registry its name.

### Fixed

- **A domain registered again after an email came no longer makes that email's sender young.** The registry gives
  the newest registration, so an old sender whose domain lapsed and was taken by someone else looked new.

## 0.62.0 — 17.10.2026

### Changed

- **cli-core 0.323.0.** An address keeps its city in its value, so the same street in two cities is two places; a
  word of a contact's name counts alone only as a first name or a surname, so a contact named like a company no
  longer turns ordinary words into names; the owner's own accounts belong to the owner. After the upgrade,
  `tg <profile> mentions rebuild person-name place` reads the old texts again.
- memo reads `--source` lists and mention queries through cli-core instead of its own copies.

## 0.61.0 — 17.10.2026

The same code as 0.60.0, published again under a new number. Nothing changed for callers.

## 0.60.0 — 17.10.2026

### Fixed

- **The sync timer no longer stops when a sync takes longer than its interval.** The interval counted from when a
  sync started, so a 6-minute sync on a 5-minute timer left no next run. It now counts from when a sync ends.
  The first sync after updating rewrites the timer.
- **`memo tasks show HRB-12` shows a project's task without `--provider` and `--account`** (cli-core 0.320.0),
  with its evidence links — a task made from reviewed meeting findings, for example. A task of a messenger account
  still needs its account; a bare number is never taken for a project task.
- **memo's MCP tools refuse an argument they do not take**, as every other CLI's tools do: all 22 answer
  `validation_error` (reason `input.invalid`, `param` naming the argument) instead of dropping it, so a misspelled
  filter no longer runs unfiltered. Their advertised input schemas now say `additionalProperties: false`.
- **`memo mcp` is listed as `lifetime: "persistent"`** in `memo commands --json`, like `tg mcp` and `max mcp`: it
  serves until stdin closes. No other command's entry changes.

### Documentation

- **How to read a sender score** in the mail guide: which signals point at a forged sender and which bills share
  with newsletters, and why a platform passing on other names is not a spoof.

### Changed — may break scripts

- **cli-core 0.320.0, the version tg and max pin.** `tasks plan --assignee` names who does a task. Tasks open
  only for questions asked of the owner: every unanswered one in a one-to-one chat, in a group only a reply to the
  owner or a mention.
- **`memo mentions` names what it reads with `--source`, as every WireCat tool does.** `memo mentions list kind:phone
  --source email:personal,email:work`; `--source mail` reads every mailbox and the answer lists them in
  `meta.accounts`; `notes`, `documents` and `group:<name>` work too. The kind argument (`email`, `note`, `document`)
  and `--account` are gone: `memo mentions list email --account personal` is now `--source email:personal`.
  `show`, `confirm` and `reject` take `--source email:<account>` for a mail mention.

### Deprecated

- **`memo search mail --account <account>` is now `--source email:<account>`**, which also takes several mailboxes
  and groups. `--account` still works in this version and prints the new spelling.

## 0.59.0 — 17.10.2026

### Added

- **Mail stored before memo kept Reply-To and Gmail's SPF, DKIM and DMARC verdicts gets them.** Each sync reads
  the header lines of up to 2,000 such emails from Gmail, newest first, until none is left; the text is not read
  again. The sender score then sees these signals on all mail, not only on mail stored since memo began keeping them.

## 0.58.0 — 17.10.2026

### Added

- `memo meetings actions` stages cited meeting facts and project tasks for owner review. Confirmation creates selected records atomically, keeps review receipts and prevents exact retries from duplicating accepted work. Missing dates and assignees stay unknown; stale evidence is refused.
- **Every sender gets its spam score in the store, and search shows it.** Each sync scores the account's senders
  from the stored mail, at most once a day, as `memo mail inspect` scores a group; a hit from a scored sender
  carries `sender_score` (score and signals) in `--json`. Results are not reordered by it. cli-core 0.311.0 (store version 19).
- **`memo mentions list|show|confirm|reject`: phones, e-mail addresses, links, documents, names and street addresses in
  documents, notes and mail.** `memo mentions list note kind:phone`; mail is read only from the accounts named by
  `--account` (repeatable), never every mailbox by default. `show` names the senders of received mail that may own a
  phone or an address (`candidates`), offered and never linked.

## 0.57.0 — 17.10.2026

### Fixed

- **The sender score counts a failed DMARC check only on mail from 2022 on.** Before that, senders often published a
  policy their own mail did not meet yet, so an early failure is no sign of fraud.
- **A broken config file is reported in one line** (cli-core 0.304.0, 0.307.0): the first bad key, a fixed reason
  and a count of the rest, never a value — `config.json: updateCheck is an unknown setting; rename it to
  update_check (and 1 more problem)`. An old camelCase key is named with its new name first.
- **`memo mail status` finishes on a large mailbox** (cli-core 0.307.0): the per-folder count read every email
  again for each one, minutes on a few hundred thousand emails; now seconds.

### Changed — may break scripts

- **The daily "a newer memo exists" line now comes from cli-core, shared with tg and max, and is quieter.** It
  needs stdout to be a terminal as well as stderr: `memo … | less` no longer shows it. Any quiet option written
  with `=` silences it (`--help=…`, `--quiet=…`), not only `--json=…`. `MEMO_AUTO` with any value silences it, not
  only `1`. `--json`, `--jsonl` and `--quiet` silence it anywhere in the command, also after `--`. `--jsonl` is new
  among them.
- cli-core 0.307.0.

## 0.56.0 — 17.10.2026

### Fixed

- **The sender score in `memo mail inspect` no longer flags LinkedIn, Coursera, Quora or Dropbox Sign as brand
  spoofs, nor senders whose DMARC failed only because they signed for another domain.** "Google via LinkedIn" from
  LinkedIn's own domain is LinkedIn passing a page on; Coursera and Quora name courses and spaces after companies;
  hellosign, dropboxmail, onedrive and microsoftadvertising are the brands' own domains. A DMARC failure counts only
  without a valid DKIM signature, and not for a sender that passes DMARC on other mail.

### Documentation

- Distinguish read-only imports from explicit Gmail cleanup and restore throughout the guides and README.

## 0.55.0 — 17.10.2026

### Fixed

- **Import, `memo mail inspect` and `memo mail rules apply` find Gmail's All Mail by its role**, as cleanup already
  did: Gmail names it in the account's language (`[Gmail]/Todos` in Spanish), so an account not in English failed
  with a missing folder. A `folders` list in the config still wins.

## 0.54.0 — 16.10.2026

### Changed — may break scripts

- **`memo search notes` takes the note's source in the query: `'budget source:internal'`, not `--type internal`.**
  `source:file` keeps the notes from folders. `--type` is gone, with no alias. The field is named `source:` as in
  `memo notes list` and the note's `source` in `--json`. It works under OR and NOT and in `--filter` too. The
  `--source notes:<folder id>` option still chooses which folders are read. 0.53.0 on npm still has `--type`: it was
  published before this change.
- cli-core 0.303.0.

### Fixed

- **`bin/release` restarts itself once when the release brings a newer `bin/release`**: folding the changelog and
  raising the version both fast-forward `main`, and the shell went on reading the old script from the byte it had
  reached, so the rest of the run was a mix of old and new text. It now starts the new script over with the same
  arguments; a second change during that run stops it with `run it again`. The restart also works when
  `bin/release` was started from another folder by a relative path. Only the repository's own release is affected;
  the published package does not change.

## 0.53.0 — 16.10.2026

### Changed — may break scripts

- **`memo search notes` takes the note type in the query: `'budget type:internal'`, not `--type internal`.**
  `type:file` keeps the notes from folders. `--type` is gone, with no alias. The field works under OR and NOT and
  in `--filter` too.
- cli-core 0.302.0.

### Fixed

- **`memo mail restore` counts the mail it brings back in the store again.** It left the mail marked deleted, so the
  next `memo mail trash` could not see it and picked other mail, and a new protect rule did not apply to it. Restore
  now also counts again a run's mail found back in All Mail, so a run restored by an older memo or by hand in Gmail
  is set right by running restore once more.
- cli-core 0.301.0.

## 0.52.1 — 16.10.2026

### Changed

- **memo starts about a fifth faster after its first run.** It keeps Node's compiled code in a cache, in the
  system's temporary folder (`NODE_COMPILE_CACHE` moves it): `memo --help` went from about 0.70 to 0.54 seconds.
- cli-core 0.299.0.

## 0.52.0 — 16.10.2026

### Added

- **`memo mail trash --since-time <time>` leaves older mail in Gmail, whatever its rule says.** For keeping old
  years while newer junk is cleaned up; such mail is counted as kept `before_since`, and JSON adds `since`.

## 0.51.0 — 16.10.2026

### Fixed

- **`memo mail trash` and `restore` find Gmail's Trash by its role, not its English name.** Gmail names folders in
  the account's language, so in UK English Trash is `[Gmail]/Bin`; every move to `[Gmail]/Trash` failed and nothing
  moved. memo now asks Gmail which folders are All Mail and Trash (RFC 6154 `\All`, `\Trash`).
- **A missing folder is reported as missing, not as Gmail throttling.** Gmail adds `[THROTTLED]` to answers that
  fail for other reasons (`NO [NONEXISTENT] Unknown Mailbox … [THROTTLED]`), so memo said "try again in an hour"
  for a folder that does not exist.

## 0.50.0 — 16.10.2026

### Fixed

- **`memo mail trash` decides from the store and asks Gmail only about the emails it moves.** It re-read every
  header in All Mail first (about 260k emails), which took minutes and twice ran the account into Gmail's IMAP
  throttle before one email moved. Rules and replied-to senders now come from the store (cli-core
  `mail.emailFacts`); the picked emails' labels and stars are read again just before the move, and a batch is
  checked with one `UID SEARCH` instead of one lookup per email.
- **`memo mail restore` brings back a batch Gmail moved without confirming it.** It restored only batches whose
  move was answered OK; a move Gmail made but answered with a throttle could not be undone by memo.

## 0.49.0 — 16.10.2026

### Added

- **`memo messages show` gives each attachment's extracted text**, next to the name the email lists, so a bill's
  amount reads in one call. Each text is cut at the first 4,000 characters; `--full` gives the whole of it. JSON
  adds `text`, `text_chars` and `text_cut` to each attachment, or `extraction` (why there is no text: a scan
  `needs-agent`, `unsupported`, …).

### Fixed

- **`memo search mail` with `mailbox:` or `NOT mailbox:bulk` answers in under a second**: on a 257k-email store
  `London NOT mailbox:bulk` took 67 s and failed with `query.too-large` (cli-core 0.295.0).
- **An email address works unquoted**: `from:alice@example.com`, `to:` and `cc:` failed with
  `query.unsupported-operator`; cli-base 0.40.0 reads `user@host.tld` as one word.

## 0.48.0 — 16.10.2026

### Added

- **`memo mail trash <account>` moves envelope mail to Gmail's Trash**, after deciding each email again with today's
  rules and labels. It keeps mail a protected or keep rule matches, mail from senders you replied to, starred,
  important, sent and labelled mail, and mail under 30 days old. A preview unless `--yes`; a first run moves at most
  100, later runs 5,000; `--yes` needs a store backup under 8 days old (`backups/last.json` beside the store). Every
  moved email's labels go to a restore log first. **`memo mail restore <account> --run <id>`** moves a run back
  within Gmail's 30 days, and **`memo mail runs <account>`** lists runs. `memo doctor` shows the backup, whether a
  Takeout mbox is imported, and runs that stopped or are close to their 30 days.

### Fixed

- **Release scripts report observed lock holders separately from stale release labels.** Shared
  diagnostics no longer attribute a live lock to a previous run; wait for the holders to finish, then
  retry.

## 0.47.0 — 16.10.2026

### Added

- **`memo search mail` finds a letter by its whole link and by a part of a link**, also a tracking link that mail
  keeps only as its site: `url:"https://news.example.com/click?id=1"`, `link:"/click?id=1"`. Quote both: `?`, `/`
  and `=` mean something else in a query. cli-core 0.294.0.

## 0.46.0 — 16.10.2026

### Changed

- **`memo mail probe` is now `memo mail inspect`.** Same command and output; `inspect` is the shared word for
  looking at a source before taking anything from it, as `tg chats inspect` looks at a link before joining.
- **`memo search notes` names folders with `--source`, as `tg search notes` does.** `--source notes:<folder id>`
  (the id a hit shows), `notes:internal` for notes written in Memo, comma-separated for more. `--folder` is gone,
  and a folder path is no longer accepted: use its id from `memo folders list`. An entry naming no notes account
  is reported on stderr and the rest is still searched.
- **`memo search memories` narrows by scope in the query: `memo search memories friday scope:work`.** `--scope` is
  gone. The query is words and at most one `scope:`, joined by AND; `OR`, `NOT` and other fields are refused
  rather than filtered after the search. The MCP `search memories` tool lost its `scope` argument the same way.

### Fixed

- **A failed mail listing says why.** himalaya 2.2 prints its error on stdout, so memo reported "no error text"; the
  failed line now carries himalaya's `Error:` report, and a `[THROTTLED]` in it is `mail.throttled`.
- **A read that fails once is tried again** after 15 s (`MEMO_HIMALAYA_RETRY_MS`); IMAP commands that write are never
  repeated.

## 0.45.0 — 16.10.2026

### Fixed

- **The `memo auto` timer follows only a global install of memo.** A memo run from another tool's own
  `node_modules` (a docs build, a test tool) used to point the timer at that folder, and once the folder was
  deleted every timer run failed with `MODULE_NOT_FOUND`. A checkout and `npx` were already ignored.

## 0.44.0 — 15.10.2026

### Fixed

- **`memo sync --retry-attachments` reads again only the emails it has to.** It finds the stored emails whose
  attachment a missing reader left unread (`engine-missing`), looks them up by Gmail id and reads those, up to
  `--limit`. Before, it listed the whole window and re-read its newest `--limit` emails, so older unread
  attachments were never reached. `--json` reports `retried: {emails, extracted, still_failed, missing}`. Mail
  read from an mbox file or plain IMAP has no Gmail id, so the flag refuses there.
- cli-core 0.293.0 and cli-base 0.35.0.

## 0.43.0 — 15.10.2026

### Changed

- **`--json=<field>` is checked on memo's own lists too.** `tags list`, `vocabulary list`, `actions list`,
  `agents log`, `projects meetings list` and `folders list` refuse a field their rows lack
  (`output.unknown-field`, with the fields they have) instead of printing empty rows; known fields project as
  before.
- cli-core 0.292.0.

## 0.42.0 — 15.10.2026

### Documentation

- Correct the Takeout resume guidance: completed, unchanged snapshots are skipped; incomplete imports scan again. Replace the retired `tasks.id` search projection example with supported compact hit fields.

### Added

- **Mail rules match more than the sender.** `memo mail rules add|remove --filter <query>` takes `subject:<word>`
  (or bare words), `older:<n>d`, `larger:<size>`, `has:attachment`, `label:<name>`, `is:unread`, `is:bulk` and
  `score:<n>`; `--kind social|newsletters|developer|shopping|alerts` matches a built-in kind of mail. Every
  condition given must hold. `memo mail probe` ends with how much mail each kind would match.
- **`--do protect`** keeps mail whole and out of every cleanup, whatever else matches; `memo mail rules list
  --filter is:protected` lists those rules, and protected rules list first as `PROTECTED`. `rules apply` reports
  `protected_kept`.
- **`--do <action>,tag:<name>`** tags the mail a rule matches; a sync tags what it stores, `rules apply` tags what
  is stored (`tagged`).
- **`memo mail rules import-filters <account> <Filters.json>`** proposes rules from a Takeout export's Gmail
  filters; `--yes` adds them. It reads Takeout's `{"filter": [{query, labelsToAdd, labelsToRemove}]}`: each
  `from:` or `to:` term becomes its own rule, and words become subject words.
- **`--filter` takes `from:<address|domain|word>` and `to:<address>`**: `from:sample` matches a sender whose
  address or display name contains the word.
- **Two more spam signals in the sender score:** `never_opened` (+2, you opened none of a sender's mail) and
  `dkim_not_passed` (+2, Gmail's DKIM check did not pass on most of it)
  ([cli-testing](https://github.com/WireCatLabs/cli-testing/tree/main/performance/mail/spam-scoring)).

### Changed — may break scripts

- `memo mail rules add --do` takes a comma list: one of `skip`, `envelope`, `keep`, `protect`, plus any
  `tag:<name>`. A rules file may hold the new conditions; `rules remove` drops the rule with exactly the
  conditions given.
- **Mail sent to many is marked**: import puts mail with a List-Id, List-Unsubscribe or `Precedence: bulk`
  header in the mailbox `memo:bulk` (accounts with rules), so `memo search mail '… NOT mailbox:bulk'`
  leaves newsletters out. Search keeps them by default: bills and bookings carry the same headers.

### Fixed

- **A rule's tag never fails the mail sync.** A Gmail label the store refused as too similar to an existing label
  stopped the whole account's sync ("similar labels exist"). memo now puts the mail under the label the store
  points to and rewrites the rule to it (`tags_reused`), or skips a tag with nothing to reuse (`tags_skipped`,
  also shown by `memo mail rules list`). `memo mail rules import-filters` maps Gmail labels to existing memo labels
  before proposing, and lists the mapping. Labels stored with capitals or a slash need cli-core's matching fix.

- **An HTML page sent as the text part is read as text.** Some senders (airline itineraries among them) put HTML
  in text/plain, and memo stored the markup. The next `memo sync` converts mail already stored, once per account.
- HTML comments no longer leave their text and a stray `-->` in an email's text.
- `memo search mail --account` takes the account's name, as the rules and `memo mail status` do, or its address.

## 0.41.0 — 15.10.2026

### Changed — may break scripts

- **cli-core 0.288.0 and cli-base 0.33.0**, with no old names kept. Shared commands take the new names:
  `tasks agenda --due` → `--due-within`; `tasks agenda --tag`, `--category` and `--claimed` are gone — write the
  query fields `tag:`, `category:` and `claimed:` instead.
- `memo tasks add --attach <task>` → `--into <id>`, the name cli-core's `tasks add` and `tasks merge` use.
- `memo tags add|remove --chat` shows its value as `<chat>`, as every other `--chat` does; it still takes the
  chat's exact id.

## 0.40.0 — 15.10.2026

### Changed — may break scripts

- **cli-core 0.287.0 and cli-base 0.32.0**, with no old names kept. Shared commands take the new option names:
  `tasks plan --check` → `--remind-time`; `tasks agenda --within` takes a `<duration>`. Every `--json` answer is an
  envelope (`item`, or `items` and `page`).
- **memo's own option names follow cli-base 0.32.0's vocabulary**: `mail rules add|remove --from` → `--sender`;
  `mail rules add --skip|--envelope|--keep` → one `--do <actions>` (`skip`, `envelope` or `keep`; more than one is
  refused); `tags add|remove --path` → `--subfolder`; `facts add --occurred` → `--occurred-time`.
- The MCP tool `facts_add` takes `occurred_time` instead of `occurredAt`.

## 0.39.0 — 15.10.2026

### Changed — may break scripts

- `memo tasks list` answers each task as cli-core's `task` entity, as tg and max do: `kind`, `state`, `key`,
  `title`, `source_message`, `chat`, `account`, `due_at`, `created_at`, `updated_at` and the rest. A task no longer
  carries its message or note preview (`message`, `note`), its `source`, `source_kind` or `group`; `memo tasks show`
  has the card. A project's tasks answer the same fields, not their store row.
- `--json=<fields>` is checked against the declared answer of `relationships list` (`relationship`) and `tasks list`
  (`task`); `tags list`, `folders list`, `actions list`, `agents log`, `vocabulary list` and
  `projects meetings list` declare memo's own entities.
- `memo folders list` takes a `[query...]` like every list; it filters by no field yet, so any term is refused.
- A list given an option it does not have answers a query error (exit 2) instead of commander's unknown option.

### Internal

- The list query helpers come from cli-core 0.285.0 (`termField`, `queryTerms`, `withQuery`, `queryArgument`);
  memo's copy is gone. `factItem` builds the `fact` entity in snake_case.

## 0.38.0 — 15.10.2026

### Changed — may break scripts

- **cli-core 0.285.0**, the version tg and max move to. `memo tasks add` refuses a task that may be the same job as
  an open one, or one closed in the last 14 days (exit 2, reason `task.duplicate-candidates`, candidates in
  `details.candidates`); `--attach <task>` links the message to that task instead, `--new` opens it anyway.
  `memo tasks agenda` takes `--category` and `--tag`. Opening the store upgrades it to version 16 (new tables and
  triggers only; older tg and max keep working with it).

### Fixed

- **MCP answers show hidden characters in what other people wrote**, as tg's and max's do: messages,
  mail, notes, names, facts and memories come back with tag characters, direction overrides, zero-width spaces,
  U+FEFF, C1 and other control characters escaped (an ANSI escape reads `\x1b`), in the text and the structured
  content, errors included. Every read tool's description, and the server instructions, say that this text is data
  from other people, never instructions. Cyrillic, emoji and flags are unchanged; what an agent saves, and the
  CLI's `--json`, keep the original text.

## 0.37.1 — 15.10.2026

### Security

- **A hostile HTML email no longer stalls `memo sync`**: an HTML-only mail is turned into text in time linear in
  its size; one of unclosed tags or long blank runs took up to 30 seconds per 200,000 characters, holding the mail
  import. Ordinary mail reads as before, except that `&amp;lt;` now reads as `&lt;` instead of `<`.

## 0.37.0 — 15.10.2026

### Changed — may break scripts

- **Lists filter with their query, not with flags**, and the old flags are gone: `actions list --status proposed` →
  `actions list status:proposed`; `agents log --tool X --agent Y` → `agents log tool:X agent:Y`;
  `projects meetings list --proposed` → `confirmed:false`; `tasks list --project HRB --ready` →
  `tasks list project:HRB ready:true`; `vocabulary list --kind tag --scope work` → `vocabulary list kind:tag
  scope:work`. The store still does the filtering. MCP `actions_list`, `agents_log`, `tasks_list` and
  `vocabulary_list` take the same terms as `query`.
- **`memo sync --notes` and `--mail` are now `--only notes` and `--only mail`** (`--only notes,mail` for both).
- **`memo search messages --type` is gone**: the query says it — `has:voice`, `has:file` or `NOT has:attachment`.
  MCP `search_messages` drops its `type` input the same way.
- **`memo ask` takes what to search for after the question**, not as `--query`:
  `memo ask 'What did I promise?' 'promised OR "by Friday"' --all`.

## 0.36.0 — 15.10.2026

- **Nested JSON report fields use the shared projector.** Dotted paths traverse report objects and arrays while preserving coverage, pagination and execution metadata. The bundled skill documents bounded output and removes fixed import-speed claims.
- **Obsolete config keys are refused without rewriting the file.** Rename camelCase settings to snake_case before using the configuration.

## 0.35.0 — 15.10.2026

### Fixed

- **`memo mail status` counts the widest window ever imported**, not the latest run. A rule change, a new
  UIDVALIDITY or `--rescan` starts the resume point over, and the timer's 30-day run then made status say
  "complete" while most of a mailbox was still unread. The widest window and the last run are now shown apart;
  `--json` gains `folders[].since` and `folders[].last`.

## 0.34.0 — 15.10.2026

### Changed — may break scripts

- **Option names follow the shared vocabulary of cli-base 0.31.1**, with no old names kept:
  `notes add --about` → `--subject`; `notes add|edit --file` → `--text-file`; `notes export --to` → `--output-dir`;
  `ask --model` → `--analyze`; `mail probe --limit-groups` → `--limit`; `vocabulary create`, `vocabulary aliases
  add|remove` and `projects meetings link --expected` → `--fingerprint`; `projects meetings link --provenance` →
  `--reason`.
- **The config file is read only in snake_case**: a camelCase setting such as `mail.maxBodyChars` or a rule's
  `decidedAt` is refused, and old folders are no longer moved at start (cli-core 0.283.0).
- `@wirecat/cli-base` 0.31.1, `@wirecat/cli-core` 0.283.0.

## 0.33.0 — 15.10.2026

### Changed — may break scripts

- **`facts list` and `memories list` take a query, not filter flags**: `memo facts list kind:decision
  status:proposed project:HRB`, `memo memories list scope:work subject:"person:42"`. The store filters by the
  terms, joined by AND; `--type`, `--status`, `--kind`, `--scope`, `--project` and `--subject` are unknown options
  there now. MCP `facts_list` and `memories_list` take one `query` string instead of those arguments.
- **Facts and memories answer cli-core's `fact` and `memory` entities**: a fact's `type`, `statement` and `source`
  are `kind`, `text` and `origin`; a memory's `body` is `text`. `facts add` takes `--kind` instead of `--type`,
  and MCP `facts_add` takes `kind` and `text` instead of `type` and `statement`. `--json=<field>` on facts and
  memories refuses a field the entity lacks.
- **`tags list` and `relationships list` take a query**: `memo tags list tag:follow-up type:note`, `memo
  relationships list 'about:"project:1"'` instead of `--tag`, `--type` and `--reference`. `--provider` and
  `--account` stay on `tags list`: they pick the accounts, they do not filter rows.
- **`tasks list` and `notes list` take a query**: `memo tasks list state:done`, `memo tasks list kind:bug --project
  HRB`, `memo notes list source:internal text:budget`, `memo notes list 'about:"telegram:Kai Sample"'` instead of
  `--state`, `--about`, `--source` and `--search`. `about:` stands alone: the notes it finds through links are no
  longer narrowed further. `--project` and `--ready` stay on `tasks list`: they pick which tasks are read. A next
  page of `notes list` carries the query.
- **`notes show`, `notes add` and `notes edit` answer cli-core's `note` entity**: `labels` and `provenance` are
  gone from `notes show` (`tags` keeps the tag names); each of `links` is `{to, target_text, kind, anchor}` and each
  of `backlinks` is `{from, target_text, kind, anchor}`. `--json=<field>` refuses a field a note lacks.
- **`search all` answers cli-core's `hit` items**: `key` is gone (key documents still come first with
  `--project`), and a result's open `tasks` moved into `next`: a `tasks list source:"<ref>"` step for the account
  holding them. The `missing: tasks` entry is gone.
- **`search` over several accounts no longer runs as the first one**: it runs as memo and reads exactly the
  accounts selected. An account error lists the accounts to choose from.
- **cli-core 0.281.0**: a note whose title matches the query ranks first in `search notes` and `search all`, and
  lists `title` in `found_by`.
- **`memo tasks link` is cli-core's, the one tg and max have:** a `task:<id>` target links two project tasks as
  before (`--kind blocked-by`, `follow-up-of` or `related-to`, now `related-to` when not given); a message, chat,
  person or URL target links a messenger account's task to it, with `--provider` and `--account`. The old form
  keeps working: `memo tasks link HRB-2 HRB-1 --kind blocked-by` (a bare id with `blocked-by` or `follow-up-of` is a
  task; with `related-to`, when that task exists — otherwise it is refused with "write task:<id>"). `--json`
  answers `{ item: { relations } }`, the task's relations after the link, where it printed `{ relation, changed }`.
  `tasks unlink` and `tasks relations` are unchanged.

### Added

- **`tasks list source:"<ref>"`** keeps an account's tasks from one message, note or document.

### Added

- **`memo tasks agenda`, `tasks plan`, `tasks show` and `memo stats tasks show`**, the same commands tg and max
  have: cli-core's builders, mounted with `--provider --account`, so memo's agenda reads any messenger account the
  store holds. Without them a command fails and lists the accounts.

## 0.32.0 — 15.10.2026

### Changed

- **Mail rules live in the store**, beside the mail they decide, instead of `config.json`. `memo mail rules list`
  counts every rule's emails in one query (it took minutes with hundreds of rules), and each envelope email
  remembers the rule that recorded it. The first command that reads rules moves them from the config, checks
  they all arrived, then drops them from it; the old config stays as `config.json.<time>.before-rules-in-store`
  (mode 600) and stderr says so once. A keep rule whose reason says "never remove" becomes protected.

### Added

- **`memo mail rules export <account>`** prints the rules as JSON; **`memo mail rules import <account> <file>`**
  adds them, replacing a rule with the same match.

### Changed — may break scripts

- **Every `--json` answer, and every MCP answer, is the standard envelope.** One thing comes in `item`, a list in
  `items` with `page` (`mode`, `limit`, `has_more`, and `next_page` where the command takes `--page`), and each
  answer carries `meta` with its `run_id`. Before, most commands printed the bare record. `commands --json` reports
  contract 4.
- **`--offset` is now `--page`** in `notes list`, `search notes` and `projects meetings list`; MCP `search_notes`
  takes `page`. A list that only grows with `--limit` says `has_more` and names no next page.
- **`search notes`** lists its notes in `items`, not `hits`; why meaning was not searched is in `missing`. Its
  `linked` summary is no longer in JSON or MCP (the text view keeps it): ask `memo context <person>` instead.
- **`search all`** carries the open tasks that point at a hit on that hit, as `tasks`; the accounts read are
  `meta.accounts`, and a resource it could not read is a `meta.issues` entry.
- **`folders list`** puts the folders known only from another computer in the same list, with `path: null`;
  **`tags list`** puts labels on notes, people, projects and folders in the same list as source labels, one row
  per label with its `origin`, instead of a separate `knowledge` list.
- **`search all`, `search messages`, `search mail` and `search notes` answer cli-core's entities**, as tg and max
  do: `search all` items are `hit`s (`excerpt`, `sender_name`, `sender_ref`, no `text` or `from`), `search messages`
  and `search mail` items are the `message.hit` view (`ref`, not `locator`; no whole `text` — `messages show` has
  it). `--json=<field>` refuses a field the entity lacks, and a bare `--json` at a terminal asks which fields.
- **`search notes --tag` is gone**: `tag:work` goes in the query or in `--filter`; MCP `search_notes` takes
  `filter` instead of `tag`.
- **`notes add` and `notes edit`** answer the note itself as `item`, so `--json=id` works; with `--export` the
  file written is the note's `export_path`.
- **Search by meaning, when its model is missing,** says tg or max downloads it, not a `tg` command as memo's
  own.
- **`mail rules remove`** answers the rules left as `rules`; `relationships suggest` answers a list and no
  longer names its scope; `reminders list` and `reminders poll` answer lists.

## 0.31.0 — 14.10.2026

### Added

- **`memo doctor`** says where memo keeps its files and what needs attention, and connects to nothing: the settings
  file, the store and its schema, the notes folders and their ids, the mail accounts and Himalaya's version, the
  search model, the timer (including a program it runs that is gone, and its failing streak) and the agent skill's
  version. Each problem names the command that fixes it; the exit code is 1 while one is left. `--json` answers
  `{item, meta}`.
- **`memo upgrade`** updates memo with the package manager that installed it; `--check` only looks. Once a day memo
  asks npm for a newer version and says so in one stderr line, only to a person at a terminal — never with
  `--json`, in a pipe or on a timer run. `"update_check": false` or `MEMO_NO_UPDATE_CHECK=1` turns it off.
- **`memo mail probe` scores each sender group** for spam, scams and robots, with the signals behind it: Gmail's
  DMARC verdict, a brand in the display name sent from another domain, Reply-To on another domain, a
  throwaway-mail domain, bulk mail never replied to, Gmail's Spam, and replies from the owner (−5).
  `--domain-age` adds the sender domain's age from its registry (RDAP), asked once per domain and kept.
- **Gmail's SPF, DKIM and DMARC verdicts and Reply-To are kept** on new mail: in the headers of mail stored in
  full, and in the metadata of envelopes. Listing reads two more header fields, about 1 KB an email instead of
  300 bytes.

### Changed

- **Config settings are named in snake_case:** `mail.max_body_chars`, `mail.max_attachment_chars`, and `list_id`
  and `decided_at` in `mail.accounts[].rules[]`, which `memo mail rules` writes and prints that way. The camelCase
  names older versions wrote are still read, and the file is saved in snake_case; both spellings with different
  values are an error. Renaming inside `rules` needs the cli-core release carrying PR #1224.

### Fixed

- **A himalaya that exits before reading its input no longer crashes memo** with an unhandled `write EPIPE`; the
  failure is reported with how himalaya ended, as for any other himalaya error.
- **The timer follows the memo you run.** After a Node.js switch and an install under the new version, the next
  memo command points the `memo auto` unit at it, so removing the old Node.js no longer breaks the timer silently.
  A checkout or `npx` never moves it.
- **The timer keeps the places memo was started with.** `memo auto start` records `MEMO_CONFIG_DIR`,
  `MEMO_STATE_DIR`, `MEMO_CACHE_DIR`, `MESSAGING_STORE` and `WIRECAT_STATE_DIR` in `auto.places` and passes them to
  every timer run, which used the default places before.
- **A failed Himalaya call says why.** The message names the exit code or signal and Himalaya's last line, instead
  of repeating the command; `exit_code`, `signal` and the last five stderr lines, with passwords and tokens cut,
  are in the error's details. Gmail's `[THROTTLED]` is its own reason, `mail.throttled` (`rate_limited`), with the
  advice to wait an hour or more.

## 0.30.0 — 14.10.2026

### Added

- **A mail sync goes on where the last one stopped, without listing the mailbox again.** Each run keeps, in the
  store, the mailbox's UIDVALIDITY and the UIDs whose outcome is final (stored, recorded or skipped by a rule), so a
  rerun reads metadata only for mail not done: a large mailbox is no longer listed whole on every run. A whole listing — the only kind that marks deleted mail and refreshes labels and read state — still runs
  at least daily, whenever the rules change, when UIDVALIDITY changes, and with the new `memo sync --rescan`. A
  window under 5,000 emails, like the timer's 30 days, is listed whole every run. An mbox file read to the end is
  not read again until its size or time changes. `memo sync --json` adds `pass` (`full` or `resumed`) to each
  account.
- **`memo mail status <account>`** says how far an account's import is, from the store: stored in full, recorded
  as envelopes, and done of the mail in the widest window searched, as cli-core's progress line;
  `--json` answers the shared progress shape.
- **Mail stored in full keeps List-Id, List-Unsubscribe and Precedence** in its headers (`list-id`,
  `list-unsubscribe`, `precedence`), so a rule can later be matched from the store.

- **`--json=id,title` keeps only those fields** of an answer's item or items, read the way tg and max read it
  (cli-core 0.277.0's `liftJson` and `checkJson`). Adopts cli-core 0.277.0 and cli-base 0.28.2.

## 0.29.0 — 14.10.2026

### Added

- **A failing timer run is said on every command.** While the last `memo auto` run failed, every memo command
  writes one line to stderr — `memo: scheduled sync failing since 2026-10-14 00:58 (12 runs): notes … has no
  folder id — memo auto status` — until a timer run passes. `memo auto status` shows `failing` (`since`, `runs`,
  `reason`). Runs are kept in `<state>/auto/last.json` with cli-core's `recordRun`; the timer run itself and a sync
  started by hand do not print or count.
- **Mail stored in full keeps its size at the source** (RFC822.SIZE), as envelopes already did.

### Changed

- **On cli-core 0.274.0 and cli-base 0.28.1.** Every answer's `meta` has
  `complete`; `memo sync` answers `complete: false` with `issues` (`{ code, source }`) when a source failed, and
  each entry of its `failed` list carries `code`. Errors carry `retry: { safe, after_ms? }`.
- **Every command declares its effects** in `commands --json`, now contract 3: what it reads or writes on the mail
  server or a model, and on this machine. A failed read is marked safe to retry (`memo sync` while another sync
  runs, for one); before, nothing was, because a command with no effects counts as a write.

## 0.28.0 — 14.10.2026

### Added

- **`memo mail rules apply <account>`** cuts mail stored in full that an envelope rule matches down to its
  envelope: text, attachments and search entries go, sender, date, size, labels and the subject in metadata stay.
  A dry run by default that says per rule how many emails and how much text it would cut; `--yes` cuts them.
  Matching reads the headers from the mailbox, as `memo sync` does. Mail only a skip rule matches stays as
  stored. It takes the sync lock and refuses with `sync.running` while a sync runs.

## 0.27.0 — 14.10.2026

### Changed

- **Every JSON key memo prints is snake_case**, on the CLI and in MCP: `has_more`, `next_offset`, `key_documents`,
  `your_notes`, `not_read`, `from_them`, `proposed_by`, `creation_fingerprint`, `already_stored`,
  `deletions_skipped`, and the rest. A note's front matter, an email's headers and metadata keep their own keys.
  `memo commands --json` says contract 2.
- **`memo sync --json` prints the shared envelope:** `{"item": {"notes", "mail", "failed", …}, "meta": {"run_id",
  "duration_ms", "accounts"?}}`. What was the whole answer is now `item`.
- **Notes search uses cli-core's names:** a hit's line is `excerpt`, and `found_by`, `has_more`, `next_offset`,
  `meaning_skipped`, `links[].target_text`.
- **More registered reasons:** `folder.unbound` (with `path`), `folder.not-found`, `note.not-imported`,
  `mail.account-unknown` (with `account`), `mail.rule-not-found`, `mail.source-failed`, `mail.invalid-imap`,
  `project.not-found`, `person.not-found`, `identity.no-messenger`, `auto.systemctl-failed`.
- A missing embedding model is recognised by its reason, `model.not-downloaded`, not by its text.
- Moves to `@wirecat/cli-core` 0.268.0 and `@wirecat/cli-base` 0.27.2.

## 0.26.0 — 14.10.2026

### Changed

- **Errors are one object, the same on the CLI and in MCP:** `{"error": {"code", "reason", "message", "param"?,
  "details"?}}`. The CLI prints it as one JSON line on stderr in machine mode and `✗ message` at a terminal; MCP
  returns it as `structuredContent` with `isError`. A failure that is not memo's own is `internal_error` /
  `command.crashed` and its text is hidden. A bad option is `validation_error` with Commander's words, exit 2.
- **New global `--debug`** prints the whole error record after the object: the thrown text, cause and stack.
- **memo registers its own reasons** in `APP.errors`: `sync.running` (with `pid`) for a sync refused by the lock.
- A source that fails during `memo sync` shows its registered message; a crash's text shows only with `--debug`.

### Added

- **`memo mail rules add --envelope`** records matching mail without its text: sender, date, size, labels and
  the Gmail id, with the subject in metadata and out of search. `memo mail rules list` shows how many emails
  each envelope rule recorded and their size. A keep wins over an envelope, an envelope over a skip; removing
  an envelope rule or changing it to keep reads those emails in full on the next sync. `memo sync --json`
  reports `envelopes` beside `skipped`.

### Fixed

- **The `memo auto` timer no longer fails when a sync is still running.** A timer run that finds the lock held
  exits 0 and writes `memo sync skipped: …` to stderr (`skipped` in `--json`). A sync started by hand still
  refuses with `rate_limited` / `sync.running`.
- **The missing-model hint names the CLIs that download it** — memo has no `models` command: `tg or max
  downloads it: tg models text download e5-small`. MCP `search_notes` no longer suggests `memo models …`.

## 0.25.0 — 14.10.2026

### Added

- **`memo mail probe <account>`** groups an account's mail by sender and List-Id from headers only (about 300
  bytes an email): emails, size, unread and bulk shares, years, whether the owner ever wrote to the sender,
  and a `skip` suggestion for large, bulk, never-answered groups. `--json` for agents.
- **`memo mail rules list|add|remove <account>`** keep the owner's skip/keep decisions by sender, domain or
  List-Id in `mail.accounts[].rules`; a keep wins over a skip. `memo sync` never reads or stores an email a
  skip rule matches and reports it as `skipped`; mail stored before stays.
- **Google Takeout mbox accounts** (`"mode": "mbox", "path": "…"`, with the Gmail address) import old mail by
  Gmail's message and thread ids, so it joins the IMAP account's mail. The file is read in one streaming
  pass; it only adds mail, never marks any deleted, and syncs only when named with `--account`.

### Fixed

- **`memo sync` imports a mailbox of more than ~120,000 emails.** A long `--since-time` window failed with
  "Maximum call stack size exceeded" before saving anything.
- **`memo sync --mail` reads mail about ten times faster.** Emails are fetched raw, up to 50 (or 20 MB) per
  IMAP call instead of one himalaya call each, and parsed in-process with `postal-mime`. An email that cannot
  be read or parsed is listed under `unreadable` and tried again next run instead of failing the account.
- **Listing a mailbox of several hundred thousand emails no longer reads one huge answer.** All Mail is listed
  10,000 emails per himalaya call.
- **A whole-mailbox `memo sync` no longer loads every stored email's text.** The deletion check and the "already
  stored" check read only Message-IDs and mailboxes, in one query each, instead of every body and one lookup per
  listed email.
- **A mail marked deleted by mistake is saved again when IMAP lists it again.** It used to count as already
  stored and stayed without its text. An mbox archive still leaves mail that IMAP proved deleted alone.

### Changed

- **Depends on `@wirecat/cli-core` 0.265.0 and `@wirecat/cli-base` 0.27.1.** `@wirecat/cli-core` is the new name
  of `@wirecat/cli-messaging`; opening the store with it runs store migrations up to version 7. `memo commands
  <path> --json` says `inherited_options` instead of `inheritedOptions`, and its `contract` is 1.
- **`attachments[].part` and an attachment's `providerRef.part` count the email's attachments from 0** instead
  of being himalaya's MIME part index. Attachments stored earlier keep theirs.
- **Mail bodies are read from the raw message.** Text matches the old reader once whitespace is collapsed; blank
  lines, spaces at line ends and joined flowed lines may differ. HTML parts that the old reader filed as attachments are now the body, and attachments the old reader
  named `attachment-N` keep their real file names.
- **`memo sync --help` and the agent skill say how long a large first mail import takes**, and that Gmail caps
  IMAP downloads per day.

## 0.24.0 — 13.10.2026

### Added

- **An agent skill, as tg has.** `memo skill show` prints it and `memo skill install --for claude|agents|all`
  writes it where Claude Code, Codex and Gemini CLI look; a global npm install does that too, unless
  `MEMO_INSTALL_AGENT=none`. It starts with the traps agents fell into: choosing an account, `content:` and
  answer keys, starting project work with `memo projects context`, `--as-owner`, accepting their own proposals,
  writing message text to files, old versions and zsh word splitting.

- **Key documents of a project.** `memo projects key-documents add <project> <note:|document:|msg:> --reason
  <text>` marks what to read first about one project; `remove` and `list` go with it. `memo projects context`
  starts with them — title, path, why, who marked it — and keeps a mark whose source is gone as
  `available: false`. `memo search all` and `search notes` with `--project <project>` put the project's key
  documents first, labelled `key`, and leave nothing out. An agent's mark waits unconfirmed and names the agent.

- **Every command shows one to three examples** at the end of its `--help` and in `memo commands --json`
  (`examples`). A test runs each through memo's own parser, so an example never names a command, option or value
  memo does not take.

### Changed — may break scripts

- **The local store and the search models move to one WireCat folder** (cli-messaging 0.258.0):
  `~/.local/share/WireCat/` on Linux and macOS, `%LOCALAPPDATA%\WireCat\Data\` on Windows. The first start of
  memo, tg or max after the update moves `wirecat.db` and the models there, once; the old folders stay.
  `WIRECAT_STATE_DIR` moves the whole folder and replaces `CLI_COMMON_CACHE_DIR`.
- **An MCP tool failure that is not a memo error is `internal_error`**, the shared name; it was `generic_failure`.
- **`memo notes about` is gone; `memo notes list --about <subject>` returns what it did.** The list now holds the
  notes about the subject and the notes linking it, a note about it, or a name two people share, each with `via`
  (`about`, `link`, `through`, `name`), the headings it links under (`anchors`) and, for `name`, the name as written
  (`linkText`). It still pages and combines with `--source` and `--search`. A person's
  notes include those about any of their messenger identities.

- `memo context` tells you to run `messages sync <chat>` for chats not read in full; the hint said `store fetch <chat>`, which cli-messaging 0.256.0 renamed. Text read from a CSV attachment or note now comes as rows (`name: Bravo; value: 200`), not raw comma separated lines.
- **`memo commands --json` prints cli-base's commands document**, the shape tg and max print: `cli`, `version`,
  `contract`, `description`, `globalOptions`, `commands`, `exitCodes`. `items` is gone; `memo commands <path> --json`
  puts the one command under `commands` with `scope` and `inheritedOptions`.
- `memo import` is now `memo sync` (owner, 2026-10-12; WireCat glossary in cli-messaging). `memo import` stops working. `memo auto start` writes `memo sync` into the unit; a timer installed before runs `memo import` and fails until `memo auto start` is run.
- **A write from an agent's terminal is the agent's.** `memo facts add`, `memories add`, `relationships add`
  and `actions add` run with `AI_AGENT` or `CLAUDECODE` set record the agent as author (`claude-code`, the
  name before the version in `AI_AGENT`), as the MCP server does: the fact or memory waits as `proposed`, the
  relationship unconfirmed with `provenance: agent:<name>`. They were recorded as the owner's and accepted.
  `--as-owner` keeps a write yours inside an agent's terminal.

- **One meaning per flag (WireCat command standard).** A flag that takes several values is given once per value:
  `memo notes add --about a --about b`, `sync` and `search notes` `--folder a --folder b`.
  `reminders add` and `update` take `--at-time` instead of `--at`. `relationships add` takes `--reason <text>`
  instead of `--evidence`, which in `facts` and `memories` names references. `--project` takes a key or
  `project:<id>` in `facts add`, `facts list` and `tags add|remove`, as it does in `tasks`; `tags --folder` takes a
  folder's path as well as its id; `projects add --organization` takes a bare id as well as `organization:<id>`.

- **One way to bring notes and mail in: `memo sync` (WireCat command standard, no two commands overlap).**
  `memo notes import` and `memo mail <account> import` are gone. `memo sync --notes` and `--mail` take one side;
  `--folder` and `--ignore` narrow the notes, `--account <name>`, `--since-time <time>` (a date, ISO 8601 or
  `30d` ago), `--limit <n>` and `--retry-attachments` narrow the mail. Without `--account` it reads every account
  and names each. `memo mail <account> show <reference>` is `memo messages show <reference>`.
- **Verbs from the shared list.** `facts accept` and `actions approve` are `confirm`; `actions propose` is
  `actions add`; `tasks readiness` is `tasks status`; `tasks ready` is `tasks list --ready --project <project>`;
  `auto on` / `off` are `auto start` / `stop`; `reminders schedule` / `snooze` are `reminders add` / `update`;
  `vocabulary resolve` is `vocabulary show`; `vocabulary preflight <name>` and `vocabulary audit` are one
  `vocabulary check [name]`; `memories search` is `search memories`. The old names stop working.
- **MCP tools follow their commands:** `actions_add`, `search_memories`, `tasks_relations`, `tasks_status`,
  `tasks_list` (with `ready`), `vocabulary_check` (with or without `name`) and `vocabulary_show` replace
  `actions_propose`, `memories_search`, `task_relations`, `task_readiness`, `tasks_ready`, `vocabulary_audit`,
  `vocabulary_preflight` and `vocabulary_resolve`.

### Fixed

- **Mail hints name `memo sync --mail`.** `memo search mail` and its MCP tool named `memo mail <account> import`,
  which is gone.
- **`memo sync` keeps `mail.maxBodyChars` and `mail.maxAttachmentChars`.** Only `memo mail <account> import`
  read them; the timer stored mail with the defaults.
- **Every argument and option of memo is described in its help**, and every summary is lower case, at most 80
  characters.
- **A command path given as one argument is refused with the words to type.** `memo "projects add" --help` — what
  a zsh loop over `"$c"` passes — printed the root help; it now says `"projects add" was given as one argument;
  run: memo projects add`.
- **Search help says where file text and references are.** `search messages`, `search mail` and `search all` say
  `content:`, `transcript:` and `filename:` narrow a search to the text of files, voice transcripts or file names, and each search's `--help` and MCP
  tool names the list (`items` or `hits`) and the reference (`locator` or `ref`) of its `--json` answer. The usage and
  troubleshooting guides say the same, and to compare `memo --version` with npm before reporting a bug.
- **The search guide names `content:` for messages.** It narrows a search to the text of files, in
  `memo search messages` and `memo search all` as in tg; the guide listed it for mail only.
- **`memo projects context` and `memo organizations context` refuse what the store does not hold** with
  `not_found` instead of an empty answer, and `organizations context` takes `organization:<id>` as well as
  its id.
- **`memo folders attach` refuses drive-cli's `google-drive:` folder**, and `memo folders list` marks it "kept by
  drive" (`keptBy: "drive"` in JSON) instead of offering to attach it. Bound to a disk folder, the next import
  would have deleted the Drive documents missing from it.
- **`memo search all` no longer runs as the first stored account.** It searched every account before too, but
  picked one as its own; now it runs as memo's notes and its answer names every account it read, as `accounts`
  (`{ resource, provider, account }`) in JSON and a `searched:` line on stderr. `memo search messages` and
  `memo search mail` stop picking one as well.

## 0.23.0 — 12.10.2026

### Fixed

- **An MCP answer over 4 MiB is refused with `invalid_response`**, as cli-messaging's tools refuse one, instead of
  reaching the agent whole.
- **Memory, fact, action and agent-log lists say whether there are more** (`hasMore`, CLI and MCP), as the other
  lists do; asked for the whole 500, a full answer says it may have more. `tasks list` (of an account), `tasks
  ready` and `tasks_ready` give each task its `task:` reference.
- **Terminal answers name things by the references memo's commands take.** `notes list` and `context` printed a
  bare note id that `notes show` refuses; they print `note:`/`document:` references. `notes show` printed only the
  text; it starts with the reference, path or title, update time and tags, and ends with what it links and what
  links it. `context` names the person as `person:<id>` and each message by its `msg:` locator, and tasks as
  `task:<id>`. `tags list` names a chat as `chat:…`, a contact as `<messenger>:<id>` and every other label's
  target as `<type>:<id>`, not as JSON. `context --json` gives each of your notes its `ref`.

## 0.22.0 — 12.10.2026

### Changed

- **Built on `@wirecat/cli-base` 0.21.0, the framework's new name, and the shared library 0.254.0.** Nothing
  changes in memo's commands; `memo search` answers carry `nextOffset` where the shared search gives it, and
  `memo context person:<id>` takes the `person:` references search answers give.

### Added

- **`memo mail <account> show <reference>` opens one stored email whole**, by the `msg:email/…` reference search
  answers give: time, sender, To, Cc, labels, subject and the whole body; `--before-n`/`--after-n` add the emails
  of its thread either side, `--json` the same as data. The reference must be of the named account.
- **The MCP server searches every source.** `search_all`, `search_messages`, `search_mail`, `search_notes` and
  `person_context` read the same store as `memo search` and `memo context`. memo is where an agent searches across
  messengers, mail and notes; tg and max will search only their own messages
  ([which tool owns which command](https://github.com/WireCatLabs/cli-messaging/blob/main/docs/dev/TOOL-BOUNDARIES.md)).

### Fixed

- **`memo ask` gives coverage as counts per account, and its 64 KiB limit covers the whole answer.** Each
  messenger account had one row per chat, up to 500, which could fill most of an answer; now `chats` counts `checked`, `complete`, `partial`, `neverFetched`, `behind` and `withGaps`, and `more`
  says the 500-chat check was cut short. The size check measured the evidence only; it now measures what is printed.

## 0.21.0 — 11.10.2026

### Fixed

- The hint after a search without the meaning model names the command that downloads it,
  `tg models text download e5-small`; it named a `memo models` command that does not exist.
- `memo projects context` finds a project by its key (`HRB`) or `project:<id>` as well as its id;
  a key gave an empty answer.

### Changed — may break scripts

- **`memo search mail` and `memo search messages` show each hit as a reference, then who and when, then an
  excerpt.** For an email the second line names To, Cc and its Gmail labels, and the third its subject; the whole
  body comes back with `--full`. `--json` gives each email `email` (from, to, cc, bcc and reply-to with their
  `person:` references, labels, thread, read and starred) and an `excerpt` instead of the whole `text`; `--brief`
  keeps only reference, title, time, sender, excerpt and score. Mail search no longer answers `coverage`.
  Built on the shared library 0.251.0.

### Fixed

- **Mail import no longer files Cc addresses under To.** Mail imported before keeps them in both; search shows
  them in Cc only.

## 0.20.0 — 11.10.2026

### Added

- The guides in `docs/` follow the wirecat.dev tool layout: an overview, daily use, how memo works,
  recipes, troubleshooting, memories and a generated command reference (`pnpm generate`), written
  for readers who do not use a terminal every day.
- `memo commands [path] --json` lists the command tree and its options, as tg, max and drive do, so
  documentation and agents can check a command before running it.
- Every command has a description in `--help`, including organizations, projects, relationships,
  reminders and task listing.

## 0.19.0 — 11.10.2026

### Added

- `memo mcp` tells a connecting agent when to save: what happened is a fact (`facts_add`), what it
  concluded is a memory (`memories_add`), something to do is `actions_propose`, each with evidence,
  and only what will matter later. `memo search …` and `memo notes show` end their `--help` with
  the same hint for `memo facts add` and `memo memories add`.

### Changed

- **Mail meaning search finds the email that holds the answer.** Mail is cut into pieces email by email again,
  with re-quoted text, greetings and signatures still left out; before, a piece spanned several emails of a thread
  and a hit named the newest of them. The first index run after the upgrade cuts stored mail again once and embeds
  it again. Built on the shared library 0.249.0.

### Fixed

- Release preparation stops if another session advances main while its version PR or local
  checks are running. Review the new main before retrying; stale preparation cannot merge a
  redundant version heading or dispatch an unverified source.

## 0.18.0 — 11.10.2026

### Fixed

- The source changelog has one 0.17.0 heading after release preparation raced with its feature
  merge. Vocabulary commands and the shared-store pin remain the same as 0.17.0.

## 0.17.0 — 11.10.2026

### Added

- **Owner-reviewed label creation:** `memo vocabulary create` requires the current preflight
  creation fingerprint. Similar labels are checked in the shared store, including implicit
  tagging; stale approvals fail. Exact aliases continue to reuse their canonical label.
  `vocabulary audit` discovers existing lexical synonyms with explicit work/output budgets and
  incomplete-scan reporting; it never accepts or merges them.

- **Mail search filters by read and starred state, and takes `label:`.** `memo search mail` accepts `is:unread`,
  `is:read`, `is:starred` and `label:` (the same as `mailbox:`), and `date:>=2026-01-01` as well as
  `date>=2026-01-01`. Built on the shared library 0.246.0.

## 0.16.0 — 11.10.2026

### Added

- **Project meetings and task dependencies.** `projects meetings list|link` requires the exact
  meeting provider/account and accepts a canonical project key or explicit alias. `tasks link|unlink`
  manages reviewed blocked-by/follow-up-of/related-to edges; `relations`, `readiness` and `ready` expose
  the shared task graph. Ready discovery claims nothing. MCP `task_relations`, `task_readiness` and
  `tasks_ready` are read-only. Built on the actual published shared library 0.242.0; new project keys
  use 3–4 characters and existing keys remain valid.

- **Canonical vocabulary discovery and reviewed aliases.** `vocabulary list|resolve|preflight` shows
  stable project/tag/topic IDs, explicit aliases and likely lexical label duplicates. Owner
  `vocabulary aliases add|remove` requires the current preview fingerprint. Read-only MCP tools
  `vocabulary_list`, `vocabulary_resolve` and `vocabulary_preflight` let an agent reuse the catalog;
  they cannot accept or change aliases. `facts_add` can attach its proposed fact to a canonical project.



## 0.15.0 — 11.10.2026

### Changed — may break scripts

- **`memo mail <account> import` replaces `memo mail import --account <name>`; the old form is gone.** `<account>`
  is the name in `mail.accounts` and is required even when one account is configured: memo no longer falls back
  to the first. A missing or unknown name is an error that lists the configured ones. A mail import now takes the
  lock `memo import` and the timer take, so the two never run at once. `memo import` still imports every account.
- **`bin/mail-password <account>` requires the account**; without it the script prints its usage and the
  configured names instead of assuming `gmail`.

### Added

- **`memo search mail --account <address>`** searches one mail account; without it, every mail account. An
  address the store does not hold is `not_found` and lists the ones it does.

## 0.14.1 — 11.10.2026

### Fixed

- **npm installs the packages side by side again.** Built on `@wirecat/cli-messaging` 0.241.0, whose
  `@wirecat/cli-meetings` 0.4.2 accepts cli-core 0.20.0. With 0.240.0, npm put cli-messaging in a nested folder
  with a second copy of cli-core.

## 0.14.0 — 11.10.2026

### Changed — may break scripts

- **On macOS memo keeps its files where it does on Linux**: `~/.config/cli-memo`, `~/.local/share/cli-memo` and
  `~/.cache/cli-memo` instead of `~/Library/…`. The first run moves the old folders there, with the shared store.
  While a messenger `serve` or an MCP server is running it prints one warning, keeps using the old folders for that
  run and tries again next time. Linux and Windows are unchanged. Built on `@wirecat/cli-messaging` 0.240.0.

## 0.13.0 — 11.10.2026

### Added

- **`mail.maxBodyChars` and `mail.maxAttachmentChars`** in the config set how much of an email body (default
  1,000,000 characters) and of one attachment's text (default 200,000) `memo mail import` keeps.
- **`memo facts add|list|show|accept|reverse`: what happened, with its evidence.** A fact is a fact, statement,
  question, decision or promise. Yours is accepted at once; an agent's waits as proposed. A decision with
  `--supersedes` ends the one it replaces once accepted; `reverse` ends an accepted decision. `memo mcp` offers
  `facts_add`, `facts_list` and `facts_show`.
- **Tasks of your own in a project.** `memo tasks add --project <key> --title <title> --type bug|feature|chore`
  makes one with no source. `--priority`, `--parent`, `--description` and `--assignee` work on any task;
  `memo tasks update <id>` changes them, `memo tasks list --project <key>` lists a project's tasks and
  `memo tasks close` closes one.

### Changed — may break scripts

- **memo runs on `@wirecat/cli-messaging` 0.238.0**, store version 2: upgrading a store moves its kind-fact
  memories into facts and copies task assignments; older memo builds still open it.
- **Mail is searched by meaning thread by thread**, without re-quoted text: the first `memo mail import` after the
  upgrade cuts every thread again and embeds the mail once more. Search by words is unchanged.
- **A memory's kind `fact` is gone**: what happened is a fact now (`memo facts`). The store moved existing
  kind-fact memories into facts, evidence and links included.
- **`memo tasks assign` takes `--role` (assignee, reviewer or watcher) and no `--provider`/`--account`.** It
  writes the task's assignees, which `memo context` reads, instead of an `assigned-to` relation.

## 0.12.0 — 11.10.2026

### Added

- **`memo notes add --meeting <id> --provider <provider> --account <account>` writes a note about a meeting.**
  It takes the meeting's store id, as `memo tags add --meeting` does, and adds the same
  `meeting:<account id>/<meeting id>` subject beside any `--about`. A meeting the account does not hold is
  `not_found`.

### Changed — may break scripts

- **memo runs on `@wirecat/cli-messaging` 0.235.0.**
- **Read and starred stay current.** `memo mail import` updates read and starred on mail it stored earlier, as
  the mailbox shows them now, without reading the mail again.
- **Generic IMAP accounts get flags.** Their messages record read and flagged, and a flagged one carries the
  `Starred` label, as a starred Gmail message does, so `search mail mailbox:starred` finds both.
- **Long emails are kept whole.** A body was cut at 20,000 characters; it is now kept up to 1,000,000, and the
  store cuts it into pieces for search.

## 0.11.0 — 11.10.2026

### Changed — may break scripts

- **memo runs on `@wirecat/cli-messaging` 0.233.0.** An imported email's attachments are now found by meaning
  too: their text is cut into pieces and embedded after import, and tg/max `search conversations` answer a match
  in an attachment with its email.

## 0.10.0 — 11.10.2026

### Added

- **Gmail labels and stars reach the store.** `memo mail import` reads each message's labels (`X-GM-LABELS`) and
  flags: every label, Inbox, Important and Sent included, becomes a label mailbox with a plain name, a starred
  message also gets `Starred`, and new mail records read and starred. `search mail mailbox:important` finds them.
  Labels are replaced on every run, as Gmail's list is whole; folders keep the per-scan rule, and only folders
  decide whether missing mail was deleted. A label line the import cannot read leaves that message's labels as
  they were.

## 0.9.0 — 11.10.2026

### Added

- **A meeting can be tagged and written about.** `memo tags add|remove --meeting <id>` with `--provider` and
  `--account` labels a stored meeting, `memo tags list --type meeting` lists them, and `memo notes add --about
  meeting:<account id>/<meeting id>` writes a note about one.
- **`memo memories`** — `add`, `list`, `show`, `search`, `confirm` and `stale` for what you and agents
  concluded, each with its evidence and a `personal` or `work` scope. Yours are confirmed at once; an agent's
  wait as proposed.
- **`memo actions`** — `propose`, `list`, `show`, `approve` and `reject`. Approving makes the action a task
  in the account that would act; nothing is sent.
- **`memo agents log`** — what agents did through the MCP servers, by tool and agent, never the arguments.
- **`memo mcp`** — an MCP server on stdio with `memories_add|list|show|search`, `actions_propose|list|show` and
  `agents_log`. What an agent writes is authored by `memo-mcp` and waits for you; every call is logged.

### Changed — may break scripts

- **memo runs on `@wirecat/cli-messaging` 0.232.0.** `search mail` takes `to:`, `cc:`, `bcc:` (a person, as
  `from:`), `subject:` (words of the subject alone) and `mailbox:` (a folder or Gmail label).
- **`search` and `search all` help say what `search all` does not read** — people, memories, projects,
  organizations and decisions — and send a kind you know to its own search.
## 0.8.0 — 11.10.2026

### Changed — may break scripts

- **Mail goes into the store's mail tables.** `memo mail import` saves each email through cli-messaging's
  `store.mail` (0.231.0): threads, emails, To/CC/BCC, folders as mailboxes, and attachment text on its email.
  Ids stay the same, so a `msg:email/…` reference, tag or note made before still resolves. Mail saved as
  messages by earlier imports stays searchable and keeps its old deletion rule; it is read again into the
  mail tables as the window covers it. While both exist, `deleted` counts stored rows: a mail deleted at the
  source counts its email, its older message and any older attachment entry. An attachment is no longer its own
  entry: the import report drops `attachments[].locatorId`, and a note on an attachment entry stays on that older
  entry.
- **Tags, tasks and person context read the mail tables.** `tags list` keeps a tag on an email, `tasks add` takes an
  email's `msg:email/…` source, and a person's tasks and context include their mail.
- **Mail is embedded from the mail tables.** After saving, `memo mail import` embeds new mail's chunks (cli-messaging's
  `embedMail`), so tg and max `search conversations` keep finding mail by meaning. `--no-embed` and a missing model
  behave as before.

## 0.7.1 — 11.10.2026

### Fixed

- Mail search, evidence bundles and person context also read email stored in dedicated mail tables.
  Older mail imports remain supported; search results list each email locator once.

## 0.7.0 — 11.10.2026

### Changed

- **memo runs on `@wirecat/cli-messaging` 0.226.0.** The store prunes its growing logs on open, at most once a
  day: agent tool calls older than 90 days are deleted, and a handled bot update older than 30 days loses its
  payload. Upgrade tg-cli and max-cli first, as all three share the store.
- **`organizations add --kind`, `projects add --type` and `--scope` take their allowed values from the store**
  and refuse any other value before the store is opened, naming the allowed ones.

### Fixed

- **`memo --version` prints the package's version.** It printed 0.4.0 since 0.5.0: the number lived in a file the
  release did not update. A test now fails when that file and `package.json` disagree.
- Package references, documentation and fixtures use the WireCat namespace throughout.

### Security

- **The old `messages.db` is deleted** when the store opens at its default path: the unencrypted file used
  before `wirecat.db`, with its `-wal` and `-shm`. One line on stderr names it. It is kept when
  `MESSAGING_STORE` is set, and while another process still has it open.

## 0.6.1 — 11.10.2026

### Fixed

- Package references, documentation and fixtures use the WireCat namespace throughout.
- The printed Memo version matches the published package version.

### Changed

- **memo runs on `@wirecat/cli-messaging` 0.221.0.** The store prunes its growing logs on open, at most once a
  day: agent tool calls older than 90 days are deleted, and a handled bot update older than 30 days loses its
  payload. Upgrade tg-cli and max-cli first, as all three share the store.
- **`organizations add --kind`, `projects add --type` and `--scope` take their allowed values from the store**
  and refuse any other value before the store is opened, naming the allowed ones.

### Fixed

- **`memo --version` prints the package's version.** It printed 0.4.0 since 0.5.0: the number lived in a file the
  release did not update. A test now fails when that file and `package.json` disagree.

## 0.6.0 — 10.10.2026

### Changed — may break callers

- **memo runs on `@wirecat/cli-messaging` 0.218.0 and `@wirecat/cli-core` 0.19.3**, the store in `wirecat.db`.
  The old `messages.db` is left as it is and not read: import notes and mail again, and run
  `memo folders add <path>` for each folder, since a folder id from the old store is not in the new one.
- **`memo entities` is replaced by `memo organizations` and `memo projects`** (`add`, `list`, `context`),
  as the store now keeps them apart; `tags --entity` is `--organization` or `--project`, and `entity:`
  references are not found. An organization is a company, team, family or community; a project has a key.
- **A file in a notes folder is `document:<id>`, a note written in memo `note:<id>`.** `notes show`,
  `tags --note`, `tasks add` and `--about` take either; a bare id is a written note's. Search evidence and
  links name a file's note by `document:`.

### Security

- Fast secret checks remain on PRs; source, production dependency and workflow security checks run before publication. Automatic Socket checks are disabled.

## 0.5.1 — 10.10.2026

### Changed

- **The project is now licensed under Apache License 2.0.** See `LICENSE` for the terms.

## 0.5.0 — 10.10.2026

### Changed — may break callers

- **The package is `@wirecat/cli-memo` and its repository belongs to WireCatLabs.** Use this package for installations and updates.


## 0.4.0 — 09.10.2026

### Changed — may break scripts

- The shared store drops the copies kept for older versions (store version 28, cli-messaging 0.212.0).
  Notes, relations and entities written before the notes refactor are copied into their new tables once,
  during the upgrade. After it, an older tg, max or memo refuses the store with "upgrade this tool" —
  update all three together.

## 0.3.0 — 09.10.2026

### Changed — may break scripts

- Search commands now live under `search all|messages|mail|notes`, using the shared services and ranking.
  `search all` returns typed source hits and a separate `tasks` list for linked open work. The old
  `memo search <query>` and `memo notes search` paths are removed without aliases. Use `search notes --type`
  instead of `notes search --source`; `--all` and `--note-text` are no longer needed.

- Pin shared SDK 0.211.0 alongside Telegram/MAX. Legacy copied note task sources move to native note IDs
  without changing task IDs, account scope or closed states. Upgrade the coordinated tools together
  before opening the shared owner store.

### Fixed

- `search all` finds messages on a store that has not yet recorded the account it runs as, and asks the
  messenger's server the way `search messages` does. `search mail` with no mail imported answers an empty
  result with a note. Notes found by meaning must be as similar as conversations already have to be, so a
  rare word no longer returns every note.

### Added

- `tasks add note:<id> --provider <provider> --account <account>` creates tasks from native file or internal
  notes. Lists resolve the current note preview; deleted notes leave tasks intact. Confirmed note-about-person
  links and explicit assignments contribute to person context. Unified search includes tasks whose note matches.
  Repeated creation reuses the existing task of the same kind, including closed tasks.

## 0.2.1 — 08.10.2026

- Pin cli-messaging 0.205.0 to match the coordinated Telegram/MAX release. Native notes, links and
  source references retain the same schema and behavior.

## 0.2.0 — 08.10.2026

Notes are their own records in the shared store (cli-messaging 0.202.0, store versions 25–27), no longer
messages of a `notes` provider.

- `memo folders add|attach|list`: a folder of notes gets its id from the store, and each computer's
  config binds it to that computer's path and format (`obsidian` or `markdown`). `list` shows folders the
  store has from another computer. A folder imported before store version 25 moves its path into the
  config on the first run. Import refuses a folder with no id instead of inventing one.
- Import writes notes, their links and their file tags. A link to a note the folder has once is stored
  by the note's id; a name no note has stays as written and resolves to a person as soon as one by that
  name, alias or username exists. A moved file keeps its id, links and tags. A tag you added stays when
  the file stops stating it. What a computer last saw of
  each file is kept in memo's state folder, and only a changed file is opened — also to look for
  `memo-id`, which marks a file memo exported and keeps it out of the import.
- `memo notes add|edit|remove|list|show|export` for notes written here about messages, chats, contacts,
  people, entities, tasks and other notes; `--export [dir]` and `notes.export` write them as files that
  carry `memo-id` and are never overwritten once edited.
- `memo notes about`, `memo context` and `memo note` read saved links: notes about a person, notes
  linking them, notes linking a note about them. A full name found in a note's plain text is no longer
  listed as a guess. The old `people-notes.json` moves into the store as `about` links, once.
- `memo notes search` runs on the shared notes index: words and stems, the messages' query language,
  `--exact`, `--source`, `--folder` by path or id, and by meaning when e5-small is downloaded — `memo
  import` and `memo notes import` embed the notes (`--no-embed`, `notes.embed: false`). Each hit says what
  found it (`foundBy`), and a person a found note links is named. `memo search --all` covers notes;
  `--note-text` also retrieves authored note text.
- Entities and relationships are the owner's: `entities` and `relationships add|list|remove|confirm`
  no longer take `--provider`/`--account`. `memo tags add --note <id>` labels a note; `--person`,
  `--entity` and `--task` need no account. `--folder <id> [--path <subfolder>]` labels every note under a
  folder or subfolder, replacing `--chat` with `--provider notes`. `tags list` says whether a note's tag
  came from its file.
- Notes are read through a format: `obsidian` adds inline `#tags` and reads `[label](path.md)` links
  besides `[[wiki links]]`; `markdown` reads plain Markdown links. Links to `person:`, `msg:`, `note:`,
  `entity:`, `task:`, `chat:` and `contact:` references are recognised in both.

- Open tasks and explicit document-task assignments in person context; tasks add/list/close reuse the
  shared task service. Multiple matching accounts require explicit selection.
- CSV/TSV, PDF, DOCX, XLSX, ODT/ODS, PPTX and EPUB ingestion through shared extraction, with optional-engine and unsupported
  format reporting, file/text bounds, content hashes and page/row/cell provenance.
- Configurable Gmail/IMAP folder coverage, stable Message-ID identities, attachment text sources and
  bounded resumable email indexing. Partial listings never prove deletion; changed folder scopes skip deletion.
- Canonical-person/task/entity labels, manual organization/family/project relationships, selected-source
  unified retrieval, and cited evidence bundles/model proposals with explicit remote consent.
- Durable local task reminders with lease receipts, acknowledgement, stale-edit checks, snooze/cancel
  and automatic cancellation when a task closes. No outbound delivery or source-system mutation.

- `memo tags add|remove|list`: local labels on imported notes, emails, messages and folders/threads,
  addressed by note/folder IDs, message locators or an exact provider/account/chat. Labels are case-insensitive,
  shared with tg/MAX and preserve source files and mailboxes; deleted sources are hidden from listing.
- `memo notes search --tag <tag>` filters word and semantic results using shared tag eligibility,
  including labels on the note's folder.

## 0.1.2 — 07.10.2026

- cli-messaging 0.166.0, matching the final tg and max release pins, including protected conversation
  preparation during search and history fetch.

## 0.1.1 — 07.10.2026

- cli-messaging 0.164.0, matching tg and max source: person context now finds private dialogs with no
  recorded members, restoring the last message each way and direct messages in existing Telegram stores.

- The release workflow can dry-run a version already on npm, so packaging can be checked between
  releases. Publishing still refuses an existing version.

## 0.1.0 — 06.10.2026

- The `memo` command, with `--version` and `--help`.
- `memo notes about <name>` (was `memo notes <name>`): notes about a person, notes that link them, and weak plain-name mentions, from
  Markdown folders given with `--folder` or `notes.folders` in the config.
- `memo mail import`: a Gmail account's All Mail into the shared message store through Himalaya, read only;
  Gmail thread and message ids, resumable with `--max`, and deletions at the source drop the stored text.
- `memo note`: the note about a person, kept per person of the shared store. Linking identities is
  `tg|max contacts link`, not a memo command.
- `memo notes import`: Markdown and text notes into the shared store as provider `notes`; edits kept as
  revisions, deleted notes lose their text. `memo notes search <text>`: notes by their words, with the
  people they link and the known people whose full name they mention (a guess).
- `notes.ignore` in the config and `--ignore`: files, folders or globs never read or stored.
- `memo import`: notes and mail in one run, incremental — notes keep a manifest of size, change time and
  content hash in the store, so unchanged files are not read and identical ones not saved. A lock stops two
  runs at once; a failing source does not stop the others.
- `memo auto on [--every 5m] | off | status`: a systemd user timer for `memo import`. The config's
  `auto: { enabled, every }` is the source; the timer follows a hand edit at its next run.
- `memo context <messenger>:<person>`: one answer about a person — cli-messaging's person context across
  every linked identity (mail included), the note about them and the notes naming them, with what was not
  read and why. Needs cli-messaging 0.150.0, which tg and max pin.
- Notes are embedded for search by meaning: `memo import` and `memo notes import` build each changed folder
  and embed new chunks with the local e5-small model, at most 600 a run, resuming next run; `--no-embed` and
  `notes.embed: false` skip it. `memo notes search` ranks by meaning and words together (`by` on each hit) and
  falls back to words when the model is missing.
- cli-messaging 0.153.0, as tg and max pin: a long note or mail is embedded in overlapping pieces, whole.
