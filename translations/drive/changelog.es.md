---
title: "Historial de cambios"
---

Los detalles técnicos de las versiones se conservan en el idioma del proyecto original. Las guías traducidas explican las tareas habituales.

## 0.81.6 — 06.12.2026

### Fixed

- **Built on @wirecat/cli-core 3.15.5 and @wirecat/cli-base 3.2.10** (were 3.12.0 and 3.2.5). Every sync indexes what
  it saved for search by meaning, and this CLI keeps reading the store beside the newest WireCat tools.
- **Every `sync` indexes what it saved for search by meaning, until its time limit, not 600 passages a run.**
  `--embed` is no longer needed and stays accepted. Without the meaning model the sync still saves the documents and
  names `drive models download <model>` instead of failing.

## 0.81.5 — 04.12.2026

### Fixed

- **Built on @wirecat/cli-core 3.12.0 and @wirecat/cli-base 3.2.5** (were 3.9.0 and 3.2.4). A sync run by WireCat
  Desktop shows its progress there, and this CLI reads the store after the newest WireCat tools have moved it to
  version 89, so it keeps working beside them.

## 0.81.4 — 03.12.2026

### Fixed

- **Built on @wirecat/cli-core 3.9.0 and @wirecat/cli-base 3.2.1** (were 3.6.2 and 3.1.4).
- **Times show in your own time zone, with the offset**, such as `2026-01-15 00:30 +01:00`, from cli-core. A `--json`
  answer keeps every UTC field and adds `<field>_local` beside it, such as `remote_modified_at_local` in
  `drive documents check`, with the zone in `meta.timezone`.
- **`drive commands` lists the groups by section** with how many commands each holds, since drive has too many
  commands for one list.
- **Built on @wirecat/cli-core 3.6.2** (was 3.6.0).
- **`drive memories search DOC_ID` finds a memory by some words of a question**, ranked by bm25, with `OR`, `-word`
  and phrases, as every other source searches (cli-core #3516, #3521).
- **A search reads a store an older drive left as it is.** It no longer builds the version 82 indexes first;
  `drive store migrate` or the next sync builds them (cli-core #3519).
- **The skill's description sends every read and search to `wcat search all`**, even when the question names Google
  Drive; `drive`'s own search and reads are the fallback when wcat is not installed. The typical flow starts with
  `wcat search all`. In a test, an agent picked a skill by its description and never tried wcat.
- **The agent skill starts with `wcat search all`** and follows the typical flow, boundaries and common mistakes.
  Editing Google files and MCP moved to `drive skill show changing`. Agents search with wcat first and use `drive`'s
  own search when wcat is not installed.
- **`drive --help` lists eight tasks**, without the `--read-only` line, which was not a task.

## 0.81.3 — 30.11.2026

### Added

- **`drive store migrate`**, cli-core's, builds the search indexes after an upgrade. A search no longer builds them,
  so documents an older drive stored are found by their words once it runs.

### Fixed

- **Built on @wirecat/cli-core 3.6.0 and @wirecat/cli-base 3.1.4** (were 3.4.1 and 2.1.0).
- **A search never writes to the local store**, so a store this CLI may not write is searched too. A command that
  writes indexes what it stored when it closes the store.
- **`drive sync` ends by building the search indexes of what it saved**, for up to 2 s, as cli-core's own syncs do,
  so a search right after it finds the new documents by their words. `store migrate` builds the rest.
- **`session end` after `session start --credential-storage file` deletes `credentials.json`** when it held the last
  sign-in. It was left behind as `{}`. A file that still holds another profile's sign-in is kept.
- **The release checks keep passing after 2026-12-11.** cli-base 2.x's audit named shared differences due on
  2026-11-27, which cli-base 3.1.4 has reviewed.

## 0.81.2 — 30.11.2026

### Security

- **Search by meaning no longer lets ONNX Runtime report to Microsoft** (cli-core 3.4.1, was 3.2.0). Microsoft's ONNX
  Runtime runs the meaning models once `drive models download` placed it. Its usage telemetry is on by default: on Linux
  and macOS it kept a device id and an event queue in `~/.cache/Microsoft/DeveloperTools/.onnxruntime/` (macOS:
  `~/Library/Application Support/Microsoft/DeveloperTools/.onnxruntime/`) and sent usage events to Microsoft. drive
  now turns it off before the runtime loads. A folder written before this release stays until you delete it. Measured
  before and after in
  [cli-testing](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/onnx-telemetry/README.md).

## 0.81.1 — 29.11.2026

### Fixed

- **An AI agent's MCP search of drive commands answers shorter.** Built on @wirecat/cli-core 3.2.0 (was 3.0.0).
  `drive_tools_search` gives at most 5 matches with the arguments of the first 2, and says a command's availability
  only when it is refused or asks first. A command whose Google grant is missing still shows why. A read of files and
  documents over MCP leaves out empty fields. The command line, `--json` and `--full` answer as before.

## 0.81.0 — 28.11.2026

### Added

- **WireCat Desktop reads the MCP port and the sign-in from this tool.** The manifest names the MCP server's port,
  8769, and one sign-in method, `Browser`: `{profile} session start --json`, with `--client-file` for the person's own
  Google client file. Desktop keeps its own list only as a fallback.
- **Built on cli-base 2.1.0** (was 1.1.0), which writes the port and the sign-in methods into the manifest.

### Fixed

- **drive's package is smaller: it no longer carries its own copy of cli-core.** Built on @wirecat/cli-core 3.0.0
  and @wirecat/cli-base 2.1.0. Needed for the WireCat store version 79 (memo became wcat). Picture search now
  downloads images up to 250 MB (was 25 MB), cli-core 3.0's limit.
- **A sync and `files read` read a file up to 10 GiB, not 50 MB and 64 MiB.** A larger PDF, Word or Excel file was
  kept by name only ("file exceeds the ingestion bound"). The limit is cli-core's shared file budget:
  `MESSAGING_ATTACHMENT_MAX_MIB` sets another one, in MiB ([usage](./usage.md)). A file kept by name for its
  size is checked again on the next sync. Google's own 10 MB limit on exporting a native Doc or Sheet stays. A file
  is read whole into memory, so a large one needs that much free memory.

## 0.80.0 — 27.11.2026

### Changed — may break callers

- **`files download` and `files export` take `--replace` instead of `--overwrite`** to write over an existing output
  file. `--replace` is the shared WireCat name for this, as in mail-cli. A script that passes `--overwrite`
  now fails with an unknown option and must pass `--replace`. The refusal without it names `--replace`.
- **drive runs on cli-core 2.0** (cli-core 2.0.0, was 1.2.0, and cli-base 1.1.0, was 1.0.0). cli-core 2.0 moves the
  message store to version 78 the first time it opens it: an agent is `agent` and `agent:<id>`, and a sender bot is
  `bot:<id>` (it was `sender-bot:<id>`). In the JSON, an author or actor that is an agent says `"agent"` where it said
  `"bot"`. After the move, tools on cli-core 1.x refuse the store, so upgrade every WireCat CLI and WireCat Desktop the
  same day, with `serve`, `mcp` and syncs stopped. See
  [cli-core's changelog](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md).

## 0.79.0 — 26.11.2026

### Changed — may break callers

- **drive runs on cli-core 1.2** (cli-core 1.2.0, was 1.0.0). cli-core 1.2 moves the message store to version 77 the
  first time it opens it: sender bots are kept apart from people, each email has a type, and the owner's mail
  sorting rules have their own table. Tools on cli-core 1.0 or later still open the store. See
  [cli-core's changelog](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md).
- **`drive <profile> session` is cli-core's shared sign-in command** (`oauthSessionCommand`), the same as every
  WireCat CLI that signs in in the browser. Nobody signs in again: the first read copies a sign-in kept by an older
  drive, under the bare profile name, to `oauth:google:<profile>`, and `session end` removes both. A run with moved
  folders only reads the owner's sign-in. `--grant`, `--client-file`, `--client-id` and `--credential-storage` work
  as before. What changes for a caller of the JSON:
  - `session list` answers a list, `{"items":[{"profile","signed_in","state"}],"page":{…}}`, in place of
    `{"item":{"scope":"all-configured-profiles","items":[…]}}`. A row loses `selected_folders` and `storage`, and
    the list takes no `profile:` or `storage:` terms. WireCat Desktop reads this shape, so it shows drive's profiles
    again.
  - `session status` answers `profile`, `state` (`saved` or `missing`), `scopes`, `expires_at` and `verified`, and
    loses `signed_in`, `account` and `storage`. `session status --check` asks Google whose the sign-in is and adds
    `account`, so the command is now declared a remote read. When the keyring cannot be reached, `session list` rows
    say `signed_in: null` and `state: "unknown"`.
  - `session end` answers `profile`, `ended` and `removed`, with `why` when a run with moved folders keeps the
    owner's sign-in, in place of `signed_out`, `kept` and `cached_data`. Imported documents stay, as before.
  - `session start` answers `profile`, `signed_in`, `account` and `scopes`, and loses `storage`. It takes
    `--answer-stdin`.
  - The JavaScript API no longer exports `login` and `LoginOptions`. Sign in with `drive <profile> session start`.

### Fixed

- **`drive commands --json` marks the commands cli-core builds** (`doctor`, `mcp`, `complete`, `session` and the rest) with
  `origin: "cli-core"`, as cli-core's own `commands` does. drive builds its own `commands` and left the mark out.

## 0.78.0 — 25.11.2026

### Changed — may break callers

- **drive runs on cli-core 1.0 and cli-base 1.0** (cli-core 1.0.0, was 0.750.0; cli-base 1.0.0, was 0.132.0).
  cli-core 1.0 moves the message store to version 74 the first time it opens it: an id is never handed out twice,
  and a JSON column holds valid JSON. After that, only tools on cli-core 1.0 open the store. Watch for: upgrade every
  installed WireCat CLI to its 1.0 release first, and stop `serve`, `mcp` and every sync while the store migrates;
  the migration writes a rollback copy first and refuses to run without one. See
  [cli-core's changelog](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md).

### Fixed

- **A read-only run can read a stored file's text** ([#402](https://github.com/WireCatLabs/drive-cli/issues/402)).
  `drive <profile> files download FILE_ID` without `--output` writes nothing on this computer, so `DRIVE_READ_ONLY=1`
  and `--read-only` now let it answer the text, marked as untrusted in a scheduled agent's run.
  Saving the file with `--output` is still refused there. As in ydisk, `--output` and `--overwrite` are now the
  owner's alone: an agent over MCP reads the text with `drive_read` and can no longer save a download into the
  profile's export folder. `files export` always writes a file and is unchanged
  ([usage](./usage.md#download-or-convert-a-file-from-google)).
- **Over MCP, a Drive file or folder is passed as the agent wrote it.** The file id or URL of `drive files get`,
  `copy`, `move`, `trash`, `download` and `export`, of `drive comments`, `permissions`, `revisions` and
  `activities`, the folder of `drive catalog tree`, and the command path of `drive commands` were made absolute
  against the client's folder, as if they named a file on this computer.

### Security

- **An MCP call cannot name a credential folder, a WireCat tool's folder or the message store.** Every option and
  argument that takes a local file or folder (`drive files upload <path>`, `drive files download --output`,
  `--body-file` and the rest) is checked by its real path before the call runs, so neither a link nor `..` gets
  past. A refused call answers `permission_error` (`access.denied`) with the option in `param`. A run in a terminal
  is unchanged.

## 0.77.0 — 25.11.2026

### Added

- **`drive <profile> folders list` names each chosen folder**, as the shared folders row of the documents CLIs
  allows. The name comes from `folders add` and is refreshed by each sync, so a rename shows after the next sync.
  A folder chosen with an older drive shows only its id until then. No `path` is given: Google Drive keeps none,
  and building one would cost a request per parent folder, often ending at a parent shared with you that you
  cannot see ([usage](./usage.md)).

## 0.76.1 — 25.11.2026

### Fixed

- **A scan of a page lying on its side is now read** (cli-core 0.750.0, was 0.742.0). Local OCR
  (`read_scans: local`) turns the page first, so its text is found by search instead of coming out garbled. Scans
  read before are read again once, at the next sync. Without tesseract's orientation data
  (`apt install tesseract-ocr-osd`) a scan reads as before, and the sync warns with `document.scan-unturned`
  ([scans and pictures](./usage.md#scans-and-pictures)).

## 0.76.0 — 24.11.2026

### Added

- **`drive <profile> session status` says whether the profile is signed in to Google here**, as which account (the
  Google account's permission id) and with which grants, without asking Google. drive now has all four session
  commands ([WC-ACCT-12](https://github.com/WireCatLabs/cli-base/blob/main/docs/standards/accounts.md#wc-acct-12--sign-in-is-session-start-status-and-end-and-session-list-names-the-profiles)).

## 0.75.1 — 24.11.2026

### Fixed

- **A picture OCR finds no text in keeps its picture search** (cli-core 0.742.0, was 0.740.0). With `picture_search`
  on and `tesseract` installed, a photo without text was kept by name only: it lost its picture vector, so it was not
  found by what it shows, and each sync downloaded it and ran OCR on it again. It now gets its vector, and the same
  reader does not read it again until the file or the reader changes.

## 0.75.0 — 24.11.2026

### Added

- **A sync reads the text of scans and pictures.** A PDF with no text layer and a JPEG, PNG or WebP picture are read
  by OCR, chosen by the profile's `read_scans`: `local` by default (the `tesseract` program on this computer, Russian
  and English, nothing downloaded), `anthropic` or `openai` (the `ai set` model at that provider's own address, with
  pictures allowed, each page sent to it and paid per page), or `off`. At most 20 pages a file and 100 a sync. A scan
  an older drive kept by name is read on the next sync, and a sync with no `tesseract` says how to install it
  ([scans and pictures](./usage.md#scans-and-pictures)). Built on cli-core 0.740.0.

### Fixed

- **drive marks other people's text in its own Google reads for a scheduled agent.** In a run locked read-only
  with a mark (`DRIVE_READ_ONLY=1`, `DRIVE_UNTRUSTED_MARK`), `files list|get`, `documents get`, `comments`,
  `permissions` and `revisions list|get`, `activities list`, `shared-drives`, `sheets info|show`, `transcripts list`,
  `folders browse`, `api call` and every `api <operation>` answer names, titles, descriptions, text, comments, cells and people's names between the run's markers, as
  cli-core's shared `documents`, `search` and `catalog` reads already do. Outside such a run no answer changes.
- **A `sync --rescan` removes a document Google put in the trash as deleted.** The walk of the chosen folders now
  lists trashed files and folders too, so a full walk removes such a document and its text with the reason
  `deleted`, where it used to keep it as `unavailable`. A file the walk does not find still stays `unavailable` with
  its text kept, and so does a transcript kept by `transcripts: include`. A walk stopped midway remembers the files
  it found in the trash, so the sync that resumes it removes them as deleted too.

## 0.74.0 — 24.11.2026

### Added

- **Search reads more uploaded formats** (cli-core 0.739.0, was 0.735.0). A sync now reads the text of Word 97–2003
  (`.doc`), PowerPoint (`.pptx`), OpenDocument (`.odt`, `.ods`, `.odp`), RTF, HTML and EPUB files, through
  cli-core's readers in place of drive's own list. A file kept by name as an unsupported type is read on the next
  sync ([usage](./usage.md)).

### Fixed

- **`files sheets create` and `files documents create` are not offered.** cli-core 0.739.0 adds them for CLIs that
  name a file by its path; Google Drive names a file by an id it gives, so they could not work here
  ([#393](https://github.com/WireCatLabs/drive-cli/issues/393)).

## 0.73.0 — 24.11.2026

### Added

- **Edit Word, Excel and text files stored in Google Drive in place** (cli-core 0.735.0, was 0.724.0, and cli-base
  0.132.0, was 0.130.0). `files sheets show|update` reads and writes cells of an uploaded `.xlsx`, `files documents
  show|update` paragraphs of a `.docx`, and `files update FILE_ID --text` the whole text of a Markdown, text or CSV
  file. Each write needs `--expected-fingerprint`, the `sha256` the file was read at, checks the `files.delete`
  permission, and keeps the replaced content on this computer. `files history` lists those versions and `files restore FILE_ID
  <version>` puts one back. Google Drive has no conditional upload, so the file is checked just before the write; a
  change in that moment is not caught, but what the write replaced is kept. A Google Doc or Sheet is refused with
  the command that changes it ([usage](./usage.md#edit-a-file-stored-in-google-drive),
  [recipe](./recipes.md#edit-a-file-stored-in-drive-with-your-agent)).
- **`files download FILE_ID` without `--output` answers the file's text and its `sha256`**, to edit it with
  `files update`. A text cut at 200,000 characters, or one extracted from a PDF, `.docx` or `.xlsx`, has no `sha256`.

### Changed — may break callers

- **`files update` writes a file's text now; its metadata change moved to `api drive-files-update`.** `files update
  FILE_ID --body '{"name":"Renamed"}'` is now `api drive-files-update --file-id FILE_ID --body '{"name":"Renamed"}'`,
  with the same permission keys (`api.drive.files.update`, `files.update`). `files restore FILE_ID` with no version
  still takes a file out of the trash.

## 0.72.1 — 23.11.2026

### Fixed

- **`changes --since <time>` and `--until <time>` in help** (cli-core 0.724.0, was 0.722.0, and cli-base 0.130.0, was
  0.128.0). `--until` said `<when>`. The flags take the same values as before. The vocabulary now knows `changes`,
  `--since` and `--event`, so the command lint needs no exceptions for them.

## 0.72.0 — 23.11.2026

### Added

- **Earlier versions of every synced document, and a change log** (cli-core 0.722.0, was 0.707.0, and cli-base
  0.128.0, was 0.124.0). Sync keeps a document's text, title and front matter before each change and before it
  leaves the copy. `documents history <document>` lists the versions and `--revision <n>` shows one.
  `changes --since 1d` lists what was added, changed, deleted, no longer visible or came back. Both read the local
  copy, so agents get them over MCP too ([recipes](./recipes.md#see-earlier-versions-and-what-changed)).
- **`keep_versions_for_days`, 365 by default**, for a profile or `defaults`. A sync that finishes its pass drops older
  versions and change log rows ([configuration](./configuration.md#saved-settings)).

### Changed — may break callers

- **`documents history` reads the local versions now, and Google's own history moved.** Google's revisions are
  `revisions list <file>`, as before. Who did what is `activities list <file>`, which was `documents history --activity`.
  The permission key of that Google read is `activities.list`, which was `documents.history`. A config that set
  `permissions.documents.history` for the Google read sets `permissions.activities.list` instead.
- **The MCP Registry entry asks which profiles to serve.** It started `mcp serve --profiles all`, so a client that
  installed the server from the registry reached every account on the computer without the owner choosing. Now
  `--profiles` is a required argument with the example `personal`: the client asks for one profile, a
  comma-separated list or `all`. Why: a CLI never picks an account for the owner
  ([WC-MCP-9](https://github.com/WireCatLabs/cli-base/blob/main/docs/standards/mcp.md#wc-mcp-9--a-server-serves-the-profiles-it-is-told-with-one-connection-for-each)). Watch for: a client set up from the old entry keeps `--profiles all` until it is set up again; a
  server added by hand or with `mcp config` does not change.

### Fixed

- **The usage guide no longer says a catalog holds at most 10,000 entries** and asks for narrower folders. A scope of
  any size reaches it over several syncs, and the guide and README now say a sync also stops after 15 minutes in a
  terminal or 45 seconds over MCP and the next one goes on (cli-core 0.676.0, was 0.673.0; cli-base 0.104.0, was
  0.102.1).
- **A listing past 10,000 entries names the listing that is too large**: one folder (choose smaller folders) or the
  transcript search (set more specific `transcript_words`). It said the chosen folders together held too many, the
  ceiling a sync no longer has. The change-feed error says to run `sync --rescan` once and then plain `sync`, instead
  of saying it works only while the folders hold at most 10,000 entries.
- **A sync stops in time at its deadline and says to sync again** (15 minutes in a terminal, 45 seconds over MCP, or
  `--timeout`). drive did not pass the run's budget and deadline to the sync, so a long sync was cut off with
  `command.timed-out` instead.
- **`sync --embed` no longer turns a sync's own stop into a timeout.** After a sync that stopped early, or with no
  time left before the deadline, it skips embedding and says so in `embeddings` (`skipped`, `next`); the next
  `sync --embed` goes on.
- **A file Google stops showing keeps its text.** A removal in Google's change feed, a 404 or lost access marks the
  document no longer visible: it leaves lists and search, keeps its text, and comes back as it was. Only a file in the
  trash counts as deleted. Before, sync blanked the text in both cases.
- **`drive mcp serve --profiles all` starts on a computer with no profile yet** (cli-core 0.707.0, was 0.687.0;
  cli-base 0.124.0, was 0.109.0). It answers the handshake and lists its tools, and each tool call says how to set up
  the first profile. Directories such as Glama start a server in an empty container only to read its tools, and
  marked drive as one that cannot be deployed.
- **An agent that runs drive itself writes its relationships as suggestions.** drive took only a call over its own MCP
  server for an agent's, so an agent running `drive relationships add` in a terminal (Claude Code, Codex and others,
  by `CLAUDECODE` or `AI_AGENT`) wrote a confirmed link as the owner. drive now asks cli-core's shared check, as
  notion does: the link waits unconfirmed until the owner adds the same relationship or removes it. Memories and facts
  an agent writes follow the same check.
- **cli-core 0.687.0 and cli-base 0.109.0.** The profile's account is now recorded by cli-core's documents engine
  instead of drive's own copy, and a Drive folder no longer shows up in search (a hit with
  `not_read: "folder metadata only"` is gone). The start token and the root folder's read now count toward a sync's
  request budget.

## 0.71.0 — 16.11.2026

### Changed — may break callers

- **A sync no longer fails because the chosen folders hold more than 10,000 entries.** It reads 10,000, saves where it
  stopped, answers `complete: false` and the next sync goes on from there (cli-core 0.673.0, was 0.666.0; cli-base 0.102.1, was 0.101.0). One folder
  that alone holds more than 10,000 entries still stops the sync and says to choose smaller ones. The built-in
  `transcript_words` now come from cli-core, the same list its meetings use; the words are unchanged.

### Fixed

- **A Meet transcript or Gemini notes shared with two Drive profiles link to their meeting** (cli-core 0.673.0).
  `search all` showed the meeting and the document apart, and the meetings filter "only with transcript" missed it.

## 0.70.0 — 15.11.2026

### Changed — may break callers

- **cli-core 0.666.0**, which carries the shared documents commands, and **cli-base 0.101.0**, which it is built on.
  `runs list` help no longer prints the defaults of `--limit` and `--page`.
- **The document commands come from cli-core and use the shared entity names.** `folders`, `sync`, `status`,
  `documents list|show|export|context`, `search`, `catalog`, `tags`, `relationships`, `notes`, `memories`, `facts`,
  `identities` and `mirrors` are cli-core's shared documents commands, the same in every documents CLI. Their
  commands, options and arguments are unchanged. The entity names `commands --json` declares change: `drive_document`
  → `document` (view `imported`), `document` view `drive_catalog` → `catalog`, `drive_document_tag` → `document_tag`,
  `drive_document_relationship` → `document_relationship`, `drive_document_identity` → `document_identity`,
  `drive_selected_folder` → `selected_folder`, `drive_mirror` → `mirror`. A caller that matched on the old names
  matches on the new ones.
- **`identities list` answers `remote_id` and `provider` instead of `google_id`.** The query term is `remote_id:<id>`,
  and `provider` is `google-drive`. Every documents CLI answers the same fields.
- **`catalog tree` reads only the folder it shows.** It still fails with `catalog.tree-limit` over 10 000 entries, and
  the error now says to name a smaller folder or lower `--depth`. An entry in two folders is shown in full once and
  marked `repeated: true` at its other place, where it used to be shown in full each time.
- **The catalog, mirror, `export.exists` and `listing.too-large` reasons are cli-core's**, and their messages name no
  provider.
- **`commands info --json` loses the `notes` and `search` override entries**: those commands are cli-core's shared
  ones now, not drive's customized messenger commands.

## 0.69.0 — 14.11.2026

### Changed — may break callers

- **A `readonly` level no longer stops `drive sync`** (cli-core 0.662.0, was 0.656.0). A command that only fetches
  from Google Drive into the local store runs at `readonly`: the profile's own key, a group key or setup's "read
  only" answer. `deny` still refuses it. Commands that write the owner's files or change Google data stay blocked by
  `readonly`. A profile that used `readonly` to stop syncing sets the key to `deny`. See the
  [cli-core changelog](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md).

### Fixed

- **A shared config with a small slip is mended when it is read.** `~/.config/WireCat/config.json` with a
  byte-order mark, a comment, a trailing comma or a missing comma between two lines is fixed in place, the old file
  kept beside it as `config.json.bak-<time>`. Other damage names its line, column and the likely fix.

## 0.68.0 — 13.11.2026

### Changed — may break callers

- **Built on cli-core 0.656.0** (was 0.652.0). See the
  [cli-core changelog](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md).

### Fixed

- **Sync runs on a fresh install.** A shared WireCat config (`~/.config/WireCat/config.json`) that could not be
  read (a byte-order mark, broken JSON, a folder in its place, an older `setup` shape) made every WireCat tool
  read-only and refused `sync`. Now only the owner's own "read only" answer limits a tool, and even then a sync runs:
  it only reads Google into the local store. drive's own policy check lets it through too (cli-core 0.656.0).

## 0.67.0 — 13.11.2026

### Added

- **Google Meet transcripts and Gemini notes, wherever they sit.** `drive <profile> transcripts list` lists the
  Google Docs named like a Meet transcript or Gemini notes in your Drive and among the files shared with you (most
  live in the organizer's Drive), and imports nothing. The profile setting `transcripts` decides what sync does:
  `include` imports them like a chosen folder and keeps them up to date, `exclude` leaves them out even inside a
  chosen folder, and `skip` or unset leaves them alone. `transcript_words` replaces the words that find them.

### Changed — may break callers

- **Built on cli-core 0.652.0** (was 0.650.0) and cli-base 0.99.0. No store change. A stale meeting project
  fingerprint is now `conflict` (reason `meeting-project.stale`), not `configuration_error`. A mistyped profile in
  `DRIVE_PROFILE` lists the profiles here, and `session start` keeps the provider's refusal for a new profile.
  `doctor reports create` gives a pre-filled issue link. The first screen lists `pbx`, the Asterisk tool. Sync takes a
  saved query beside the chosen folders, and a Meet transcript that Drive also imported is one search hit. What
  changed is in [cli-core's changelog](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md).

### Security

- **`contracts/wirecat.json` lists the hosts the shared packages reach**: `registry.npmjs.org` (the update check),
  Hugging Face (`huggingface.co`, `*.huggingface.co`, `*.hf.co`) and GitHub (`github.com`,
  `*.githubusercontent.com`) for the local models. WireCat Desktop shows them before install.

## 0.66.0 — 13.11.2026

### Changed — may break callers

- **Built on cli-core 0.650.0** (was 0.634.0). The store moves to version 66 on first open (a person's kind and
  name order are worked out again; additive). Model calls follow memo's "local only" switch (`models local-only set
  on`), send to a plain `http` model address only on this computer, and reach only their own host. A profile with no
  saved sign-in fails with `session.missing` (was `oauth.missing`), and a profile name that is not on this computer
  with `not_found` (exit 6, `profile.unknown`; was `validation_error`). `doctor reports` writes a problem report to
  send; `store reset` is no longer offered to an agent over MCP. What changed is in
  [cli-core's changelog](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md).
- **`meta.run_id` names the run that `drive runs show` finds** (`20261112T121302Z-documents-list-7dfb77`), as in
  every other WireCat CLI. It was a random UUID that matched no saved run.
- **`drive complete` is the shared WireCat completion command.** The same shells (zsh, bash, fish, PowerShell) and
  the same Tab answers; its help text is the shared one, and it now reads the configured profile names.

### Fixed

- **`doctor --help` shows its Returns and Example again**, and `doctor reports` says what it returns.
- **The docs say where tokens go when the keyring fails.** drive saves them in `credentials.json` (mode 600) in the
  configuration folder and warns once; the configuration and security pages said there was no such fallback.

### Security

- **drive reaches only the Google hosts it declares.** Every request of the Google SDK, the sign-in and the token
  refresh goes through cli-base's `hostFetch`, which refuses any other host before anything is sent and checks each
  redirect. The package now ships `contracts/wirecat.json`, so WireCat Desktop shows these hosts before install.

## 0.65.0 — 10.11.2026

### Added

- **`drive documents add <url> --profiles <a,b|all>`** keeps one Drive document's text in the shared store as a
  source added by hand, for memo's "Add to memory". It tries the named profiles in order, at most five (the
  `max_add_profiles` setting changes that), and says which one opened the document and what refused the others;
  `drive <profile> documents add <url>` reads with that profile only. `--title` and `--subject` name it and what it
  is about. A file a sync already imported is answered as `duplicate_of`. Not available over MCP.
  - Known limit: adding the same file again after it changed keeps a second copy; the first is not replaced yet.
- **A pull request adds its changelog entries as a fragment, `changes/<branch>.md`.** Open pull requests no longer
  conflict under `## Unreleased`. `pnpm docs:check` checks each fragment, and `bin/release` collects them into the
  version's section. An entry under `## Unreleased` still works during the move.

### Changed — may break callers

- **Built on cli-core 0.634.0** (was 0.614.0). The store moves to version 64 on first open (people ties, stored
  person kinds, faster deal-link triggers; additive). With it, a document owner's link is filed as Drive's report.
  What changed in between is in [cli-core's changelog](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md).
- **`schedule pause <name>` and `schedule resume <name>`** take a schedule off its timer and keep it; `schedule run`
  still runs it. `--at` repeats: `--at 08:30 --at 18:00` runs twice a day.

### Fixed

- **A document's owner and last editor no longer land in your memory or its review.** `sync` links a document to the
  owner Drive names as Drive's report (`reported`, the way a CRM's links are), not as a proposal and not as your own
  confirmed memory, with the reason in words ("Google Drive lists this person as the document's owner, version 68,
  changed 2026-11-02") instead of the raw Drive record. The last editor gets no link and stays in the document's
  metadata. Each import replaces every owner and last-editor link the document had, proposed or confirmed, so the next
  `sync` (or `drive <profile> catalog import --offline`) clears the ones already stored. `relationships list
  confirmed:true` no longer lists a document's owner.
- **A spent Google quota (`dailyLimitExceeded`, `quotaExceeded`) is a rate limit, not a permission refusal.**
  `sync` and every other command now answer it as `rate_limited`, which says to retry, instead of
  `permission_error`.

## 0.64.0 — 08.11.2026

### Added

- **`drive <profile> account remove --keep-data|--delete-data`** removes a profile from this computer: it revokes the
  Google sign-in at Google, deletes the saved sign-in, forgets the profile in the settings and, with `--delete-data`,
  deletes its document snapshots and exports. `--keep-data` leaves them searchable. Your mirror folders are never
  touched, and other profiles stay as they are. `session end` still only forgets the local sign-in.

### Fixed

- Updated cli-base to 0.82.0, which names `browse` as a verb, so `folders browse` needs no naming exception.

## 0.63.0 — 08.11.2026

### Changed — may break callers

- **drive now writes the shared store at version 57, and an older WireCat CLI refuses it until it is upgraded.**
  A memo, mail or other WireCat CLI on the same store reads it again once it is updated too: run `<cli> upgrade`
  for each. The other way round matters more: a memo already on the new store version stopped this drive from
  opening it, and this release reads it again.
- **`memories add --supersedes` retires the old memory only once the owner confirms the correction.** drive writes
  every memory `proposed`, so the old memory stays in effect until then.

### Fixed

- Updated cli-core to 0.608.0.

## 0.62.0 — 08.11.2026

### Added

- **`folders browse [--parent <id>]` lists your Google Drive folders one level at a time**, so you can pick one for
  `folders add` without copying its URL. With no `--parent` it lists My Drive, Shared with me and every shared drive;
  with one it lists the folders directly inside. Each folder says where it lives, how many folders it holds and
  whether sync already imports it. It only reads Drive, with the read-only sign-in you already have.

### Changed — may break callers

- **A profile with no saved sign-in now fails with `oauth.missing`** instead of `oauth.expired`, so a caller can tell
  "sign in" from "sign in again". Both still say to run `session start`.

### Fixed

- Updated cli-core to 0.604.0.

## 0.61.0 — 06.11.2026

### Added

- **`session start --client-id <id>` and the `google_client_id` setting choose your own Google app** (WC-SECR-25):
  `--client-file` or `--client-id`, then `DRIVE_GOOGLE_CLIENT_ID`, then the profile's or the defaults'
  `google_client_id`, then WireCat's app. The secret comes from `DRIVE_GOOGLE_CLIENT_SECRET`, never the settings file,
  and `session start` warns before the browser opens when your app has none. `doctor` reports `"source": "config"`
  for the defaults' setting. An agent over MCP cannot change `google_client_id`.

### Fixed

- **`files download` and `files export` stream to disk, so large files download.** Files over 50 MB failed with
  `provider_unavailable` because the whole file was read into memory. The bytes now go to a temporary file next to
  `--output`, which replaces the target only when the download is complete. There is no size limit; a download stops
  only after a minute with no data.
- **The Google sign-in notes no longer describe WireCat's review status.** They say that making a shared Google app
  public for Drive is complex, so Google may refuse the sign-in, and point to your own Google app. No behaviour changes.
- **Signing a profile in again keeps its settings:** mirrors, `max_text_chars`, `picture_search` and the rest stayed
  only as the principal, folders and storage before.

### Changed — may break callers

- **`doctor`'s `oauth_client` says where the Google app comes from:** `{ "client": "wirecat", "source": "constants" }`,
  or `"own"` with `"flag"` (`--client-file`) or `"env"` (`DRIVE_GOOGLE_CLIENT_ID`). WireCat's app now comes from
  cli-core's `constants.json` instead of drive's source; the order is unchanged.
- **`DRIVE_GOOGLE_CLIENT_SECRET` without `DRIVE_GOOGLE_CLIENT_ID` fails with reason `sign-in.secret-without-id`.**
- **drive runs on cli-base 0.77.1 and cli-core 0.566.0.** A failure can now be `conflict` (exit 15); the MCP tools'
  error codes list it.

## 0.60.0 — 05.11.2026

### Changed — may break callers

- **Error reasons use the names cli-core and gcal share.** `sign-in.expired` is now `oauth.expired`,
  `sign-in.scope-missing` is `oauth.scope-missing`, `sign-in.declined` is `oauth.declined`, `sign-in.not-saved` is
  `oauth.not-saved`, `google-api.disabled` is `api.disabled`, `oauth-client.rejected` is `sign-in.client-rejected`,
  `file.not-file` is `file.not-a-file` and `profile.lock-refused` is `profile.locked`. A sign-in that fails keeps the
  shared sign-in's own reason (`oauth.failed`, `oauth.unavailable`, …) and its code, in place of one `sign-in.failed`;
  the message still names no credential detail.
- **cli-core 0.565.0.** The store stays at schema 48.

### Added

- **`drive config migrate` writes each setting the file lacks at its default, and every write drive makes to the
  file adds them too.** You then find and edit `max_text_chars`, `limit`, `record` and the rest in `config.json`
  without the docs. Your values, their order and keys drive does not know stay. `config unset` does not put back what
  it removed; a plain read never rewrites the file (cli-core 0.563.0).
- **`drive config show` lists each setting under `settings`** with its value, its default, whether the file sets it
  and what it does.

### Fixed

- **`session start` opens no browser under `--json`, `--no-input` or `CI`.** It prints the address to open instead.
- **A config file that is not valid JSON no longer suggests `drive config repair`**, which drive does not have
  ([cli-core#2461](https://github.com/WireCatLabs/cli-core/issues/2461)).

## 0.59.0 — 03.11.2026

### Added

- **Every command that takes a document takes its `document:<n>` ref too**: `documents context`, `tags`,
  `relationships`, `notes`, `memories` and `facts`, as `documents show` and `documents export` already did. The ref is
  looked up in the selected profile's local copy, so it works with `--offline`.
- **`--compact` prints one line per document**: `documents list` gives `ref · name · modified`, plus how many days
  since the last sync when the copy is old; `catalog` answers give `ref · name · kind · modified`. 200 documents fit
  in a few KiB instead of a JSON answer over a megabyte.
- **drive writes its entry into the shared store on every run**, so other WireCat tools (`memo show`, a search hit)
  can print `drive <profile> documents show document:<n>` for a document ref.

### Changed — may break callers

- **A bare number that is one of this profile's document refs is refused** with `ref.bare-number` and names the ref
  (`413` → `document:413`), instead of being read as a Google file ID and answering "not imported".
- **An agent over MCP no longer writes or decides as the owner.** Its relationships stay suggestions, its facts and
  memories stay proposed, and its confirm, stale, reverse and relationship remove are refused unless the owner turned
  agent decisions on. At a terminal nothing changes.
- **cli-core 0.561.0 and cli-base 0.75.2.** drive now opens the shared store at schema 48. `doctor` on a settings file
  with broken JSON suggests `drive config repair`, which drive does not have yet
  ([cli-core#2461](https://github.com/WireCatLabs/cli-core/issues/2461)).

## 0.58.0 — 03.11.2026

### Added

- **`wcat drive` runs drive, and `wcat --help` lists it.** The package installs `wcat-drive` beside `drive`, and
  `wcat-drive --wcat-describe` prints the tool's name, version and description for `wcat`. `drive` keeps working.

## 0.57.0 — 02.11.2026

### Changed — may break callers

- **drive 0.56.0 moved the shared store to schema 43 (from 40): an older tg, max, memo or wa refuses it until it is
  upgraded.** After drive 0.56.0 has opened a profile's store, run `<cli> upgrade` for every other WireCat CLI that
  shares it, as drive's own message says ("the store moved to schema 43; every other WireCat CLI that uses it needs a
  version that speaks it"). Until then those CLIs fail on that store instead of reading it.

### Fixed

- **`docs/remote.md` says what five wrong login codes do.** It said they lock the login page until the server
  restarts; the page refuses for 30 seconds and then takes a new code, so a restart is not needed.
- **A bad `--client-file` now carries the reason `sign-in.client-file-invalid`**, as gcal and mail already report, so a
  caller can tell it from other configuration errors. The message and the code (`configuration_error`) are unchanged.

## 0.56.0 — 02.11.2026

### Changed — may break callers

- **`--client-file` refuses a file that other users of the computer can read**, as gcal and mail already do. Run
  `chmod 600` on the file and sign in again. The file shapes and the error for a file that is not a Desktop client JSON
  are unchanged. The reader now comes from `@wirecat/cli-core` 0.546.0, which needs `@wirecat/cli-base` 0.73.0.
- **A busy profile lock now reports the reason `profile.busy`**, not `profile.locked`: cli-core uses `profile.locked`
  for a profile lock that pins a process to its own account. The code (`provider_unavailable`) is the same.
- **`notes add` and `notes edit` keep every word after `--` as note text**, as cli-core 0.545.0 now lifts an option
  that stands after `--` in other commands.
- **A fact of any type can correct an ordinary fact** (it supersedes it), as cli-core now allows; drive used to refuse.

### Fixed

- **Moved from cli-core 0.507.0 to 0.546.0 and cli-base 0.68.1 to 0.73.0**, with the command reference and the MCP tool
  snapshot regenerated.

## 0.55.0 — 01.11.2026

### Added

- **`documents show` and `documents export` take a search hit's `ref`** (`document:42`), as well as a Google ID or Docs
  URL. The ref is looked up in the selected profile's local copy, so it works with `--offline`; a ref the profile has
  not imported is `not_found`.

## 0.54.3 — 01.11.2026

### Changed — may break callers

- **`documents check` exits 0 when the document changed in Google since the last download.** The change shows only in
  the answer: `changed: true`, `remote_modified_at`, `local_modified_at`, `missing`, `next` and `meta.complete: false`.
  Before, it exited 1, so a script took a valid answer for a failure. Real failures (not found, not signed in, network
  error) still exit non-zero.

## 0.54.2 — 01.11.2026

### Fixed

- **`documents show`, `list` and `export` exit 0 on a copy older than a day.** The answer is still the stored copy,
  with `meta.complete: false`, `missing` and the `sync` step saying it may be stale; before, it also exited 1, so a
  script or an agent chaining commands took a valid answer for a failure.

## 0.54.1 — 31.10.2026

### Added

- **`drive doctor --online`**, from cli-core 0.507.0: also connects once, sending nothing, and says whether npm has a
  newer drive (`online.version`). Without the flag `doctor` is as before and connects to nothing. Its summary is now
  the one every WireCat CLI shares.

## 0.54.0 — 31.10.2026

### Added

- **`drive doctor --online`**, from cli-core 0.507.0: also connects once and reads the account, sending nothing.
  Without the flag `doctor` is as before and connects to nothing.

### Fixed

- **The keyring's file fallback now comes from cli-base 0.68.0 and cli-core 0.507.0**, with no glue of drive's own. A
  sign-in in the private file is read from there and its refreshes stay there; the next `session start` that reaches
  the keyring moves it back and removes the file copy. Answers and the profile's `storage` are as in 0.53.0, and the
  keyring warning still comes once per run.

## 0.53.0 — 31.10.2026

### Changed — may break callers

- **drive runs on cli-core's shared program, with its `mcp`, `doctor` and `skill` commands**, as gcal, zoom and the
  messengers do (cli-base#390). The command tree, help, failures and run records now come from cli-core 0.501.0.
- **`mcp serve --tools` is gone.** `drive <profile> commands --json` lists every command with its availability for
  the profile, and `drive <profile> mcp check` starts the server once and counts the tools it offers. `mcp` gains
  `config`, `add` and `check`; `mcp serve` keeps `--profiles`, `--permission`, `--http`, `--port` and `--public-url`.
- **Browser logins of `mcp serve --http` are kept in a new place** (`<state>/mcp-http/<profile>.json`), so a browser
  app logs in again once. Stop a server started with `mcp server start` before upgrading: the new `mcp server stop`
  does not find it.
- **`doctor --json`** says `oauth_client` where it said `oauth_application`, lists `profiles` as names, and drops
  `login`; each profile's selected folders and sign-in storage are in `drive session list`.
- **Failures and parse errors are cli-core's**: `--profile` is refused as an unknown option, an unknown command says
  `validation_error` with Commander's suggestion, and an expired sign-in no longer carries the `owner.sign-in` step.
- **`--json id,name` with a space no longer picks catalog and document fields**; write `--json=id,name`.
- **New global options from cli-core**: `-v`, `--trace`, `--no-input`, `--max-input-bytes`, `--brief`, `--full`.
  Once a day an agent may see `agents: drive skill install installs this tool's guide`;
  `drive <profile> config set --defaults skill_hint false` turns it off.
- `mcp serve --read-only` makes every tool call read-only, as `DRIVE_READ_ONLY=1` does. An agent's `documents export`,
  `files download` and `files export` still take only a file name, written in the profile's export folder.

Settings files and keyring entries written by drive 0.51 load unchanged (checked by `contracts:upgrade`).

## 0.52.1 — 31.10.2026

### Fixed

- **`session start` falls back to a private file when the keyring fails, and never asks** (WC-SECR-4). It used to
  stop with `sign-in.not-saved`. Now it signs in, says once on stderr that it used the private file, records
  `storage: "file"` for the profile and answers it. `--credential-storage file` still chooses the file outright;
  the keyring is still the default and the safer choice. `sign-in.not-saved` now means the file cannot be read.

## 0.52.0 — 31.10.2026

### Added

- **`search` says how many documents match in all: `total`.** The answer carries `total: { value, relation }`, shaped
  as Elasticsearch's `hits.total`: `eq` is the exact count, `gte` a lower bound (counting stops at 10,000). It counts
  the documents the words find and those found by meaning, every page together.

### Fixed

- **Search by meaning inside a filter finds the filter's own documents.** With a filter of at most 2,000 documents,
  every one of them is ranked by meaning, instead of the 50 nearest overall cut to the filter: `budget date>=30d`
  went from 7 hits to a full page on the owner's store (cli-core 0.501.0). drive requires cli-base 0.67.0.

## 0.51.0 — 31.10.2026

### Fixed

- **`search` keeps the query's fields for documents found by meaning.** `tag:work` or `date>=30d` without `--exact`
  returned about 20 documents that matched neither; now every field and every excluded word holds for every hit, and
  a query of fields alone lists the matching documents, newest first. `date:` reads a document's last edit on Google
  Drive, the time its hit shows as `updated_at`, where it read when drive last imported it (cli-core 0.496.0).

## 0.50.0 — 31.10.2026

### Security

- **A run with moved folders never removes the owner's Google sign-in.** A run with a different `HOME` or XDG folder
  now counts as moved, as one with `DRIVE_*_DIR` overrides already did (cli-base 0.65.5, WC-SECR-24): it reads the
  owner's keyring entry, saves a new sign-in only to a temporary entry, and keeps a refreshed token in memory instead
  of writing it (cli-core 0.494.0). drive requires cli-base 0.65.5 and cli-core 0.494.0.

### Changed — may break callers

- **`session end` in a run with moved folders says when it kept the owner's sign-in.** It removes only the run's
  temporary entry; when the owner's sign-in is still there it answers `signed_out: false` and
  `kept: "owners-sign-in"`, where it said `signed_out: true`.

## 0.49.0 — 31.10.2026

### Changed — may break callers

- **The first screen (`drive --help`) lists `gcal` under "Works with"**, and `setup` offers to install
  `@wirecat/gcal-cli`. This comes with cli-core 0.481.0.
- **Searching a document's notes (`notes list <document> text:review`) finds part of a word, in any letter case, and
  looks in the title too.** A mixed-case Cyrillic word is no longer missed, and the answer comes in milliseconds. A
  search of one or two characters is refused with "search needs at least three characters"; an empty one still
  filters nothing. This comes with cli-core 0.491.0 (store version 40). Notes already saved are indexed in batches,
  and matched as before until then. Every WireCat CLI that shares the store must run cli-core 0.490.0 or later, or it
  does not index the notes it writes: update them together. A caller that searched notes by one or two characters
  must send three or more.

### Added

- **`drive <profile> documents check <document>` asks Google whether one stored document changed.** It makes one
  live read of the document's `modifiedTime` and compares it with the modified time the store kept when the document
  was synced. The answer has `changed`, `remote_modified_at` and `local_modified_at` (`null` when the copy kept none,
  which counts as changed). When `changed` is `true` it also has `missing` (`modified_at`), `next`
  (`drive <profile> sync`) and `meta.complete: false`; exit code stays 0. Unlike `synced_at` on `documents show`, this
  is per document, not the profile's last sync. It needs the network, so `--offline` refuses it, and a document that
  is not imported fails with `document.not-imported`.

### Fixed

- **Every `next[].line` starts with the profile the command ran with.** `drive personal documents list --limit 1`
  gave `drive documents list --page 2 --limit 1` and `drive sync`, and running such a line failed with
  `profile.required`. Now the lines read `drive personal documents list --page 2 --limit 1` and `drive personal sync`,
  for every step, in answers and in errors.

## 0.47.0 — 31.10.2026

### Changed — may break callers

- **`documents show`, `list` and `export` say when the local copy was made, and warn when it is old.** Each answer
  now carries `synced_at` (the profile's last sync, `null` if it has none) and `age_days`: on `show` and `export`
  inside `item`, on `list` on every row. When the copy is older than a day, or has no sync time, the answer also has
  `missing` (`synced_at`, with the age), `next` (`drive <profile> sync`) and `meta.complete: false`; exit code stays 0.
  A caller that treated `meta.complete` as always `true` here must read `missing` and `next`. Drive still reads only
  the local store; it does not ask Google whether the document changed.

### Fixed

- **`drive mcp revoke`, `mcp server stop` and `mcp server status` with no profile say what the profile is for.** They
  refused with "name the profiles to serve", the words of `mcp serve`. Now: "name the profiles whose browser logins
  to forget", "… whose server to stop", "… whose server to check". Same exit 2 and `details.profiles`.

## 0.46.0 — 29.10.2026

### Changed — may break callers

- **The agent skill is listed on ClawHub as `wirecat-drive`.** Install it with
  `openclaw skills install @wirecat/wirecat-drive`. The `drive-cli` listing is no longer updated.
  `drive skill install` still writes `skills/drive-cli/`.

## 0.45.1 — 29.10.2026

### Fixed

- **An error about a server of several profiles repeats its `--profiles`.** When `mcp server start` or `stop` tells
  you to run `mcp server status` or `start` again, the command it shows now keeps `--profiles all` (or the list),
  so it runs as written. This comes with cli-core 0.473.0 (cli-base stays 0.65.0), which now provides `--profiles`
  for `mcp server start|stop|status`; its help reads "the server of several profiles that `mcp serve --profiles`
  serves". Answers are unchanged, and a server of several profiles that drive 0.45.0 started is still stopped by
  `mcp server stop --profiles`. `drive --help` lists `mail` under "Works with".

## 0.45.0 — 27.10.2026

### Changed — may break callers

- **`drive mcp serve` no longer serves every profile by default.** A server serves one named
  profile (`drive personal mcp serve`), a list (`drive mcp serve --profiles work,personal`) or every profile
  (`--profiles all`). With neither it exits 2 (`validation_error`) and lists the profiles; a profile word together
  with `--profiles`, an unknown name, or `all` inside a list is refused the same way, and under `DRIVE_PROFILE_LOCK`
  `--profiles` may name only the locked profile (exit 5). `mcp revoke` and `mcp server start|stop|status` take the
  same `--profiles`. Update a client set up with plain `drive mcp serve` to add `--profiles all`; the MCP registry
  entry (`server.json`) now passes it. `--profiles all` keeps the browser login it had, so connected apps stay logged
  in; a list gets a login of its own. The startup line names the profiles served. The Glama image runs
  `drive glama mcp serve` again, not the help-only `mcp`.
- **cli-core 0.469.0 and cli-base 0.65.0.** cli-core 0.469 accepts only cli-base 0.65, so both pins move together.
  cli-base 0.65 knows the verbs `serve` and `revoke`, so their lint baseline entries are gone, and its `cli-dev bundle`
  finds a server started with a flag before `mcp serve`. From cli-core 0.468, an MCP server offers a command that only
  fetches into the store through its read tool.

### Fixed

- **`drive` starts in about half the time: the package runs from a bundle.** A command loaded about a thousand module
  files before doing any work; it now loads a few dozen that hold the same code, built by cli-base's
  `cli-dev bundle`. Warm `drive search --help` went from 453 to 219 ms, `drive --version` from 44 to 20 ms. Output is
  unchanged; the Google client libraries still load from the package's own dependencies. A running `drive mcp serve`
  loads all of its code soon after it starts, so upgrading `drive` in place does not break it. The package is larger:
  3.3 MB to download instead of 0.57 MB.

## 0.44.0 — 27.10.2026

### Changed — may break callers

- **cli-core 0.467.0 and cli-base 0.64.0.** cli-core accepts only cli-base 0.64, so both pins move together.
- **A `drive search` hit marks the text someone else wrote (cli-core 0.464.0).** A document's title and excerpt come
  from a shared drive, so each hit carries `untrusted: ["title", "excerpt"]` and an agent reads them as data. A caller
  that checks hits against an older, strict copy of their shape refuses the new field.
- **The MCP server is `drive <profile> mcp serve`; `drive mcp` only shows help (cli-core 0.463.0).** `mcp` is now a
  group, like `session` and `skill`: `mcp serve` starts the server (stdio, or `--http`), `mcp serve --tools` lists
  the commands it offers, and `mcp revoke` replaces `mcp --revoke`. With no profile, `drive mcp serve` and
  `drive mcp revoke` still act on the server of every profile. No old spelling is kept: update a client set up with
  `claude mcp add drive -- drive personal mcp` to end in `mcp serve`. `mcp server start` runs `mcp serve --http`,
  and the MCP registry entry (`server.json`) passes `mcp serve`. `mcp revoke` is refused under `--read-only`.
- **The shared store moves to schema 35 (cli-core 0.463.0).** The first run upgrades it and says so; every other
  WireCat CLI that uses the same store then needs a version that speaks schema 35 — run `<cli> upgrade` for each.
- **Every run is now kept, successes too (cli-core record-every-run).** Before, only failed runs were kept unless
  `--record` or `record: true`. A successful run stays 7 days (`keep_successful_runs_for_days`), a failed one 30
  (`keep_runs_for_days`), and the run log stays under `runs_size_limit_mb` (200 MB; the oldest successes go first).
  **Privacy:** a kept run holds the command as typed (secrets and phone numbers hidden), so a successful `search` now
  leaves its words in a local, 0600 file for 7 days. `record_input: "failed"` keeps them only in a failed run,
  `record_input: false` everywhere masks them; `record: false` now keeps failed runs (before: nothing); `--no-record`
  keeps nothing. `mcp serve` keeps a success only under `--record`.
- **Re-run `drive <profile> mcp add` or `drive <profile> mcp config`** after this upgrade, so your AI app starts
  `mcp serve`.
- **`drive skill show`, `skill status` and `skill install` answer `--json` as `{ item, meta }` (cli-core
  0.462.0).** What was the whole answer is now under `item`, like every other single-thing answer.
- **A run says who asked for it (cli-core).** `run.json` gains `via` (`cli`, `mcp-stdio`, `mcp-http`, `desktop`),
  `mcp` (tool, request and connection ids) and `agent.client` (the AI app's name and version). Over HTTP the agent
  is the browser app's MCP session, no longer whichever agent started `mcp serve --http`. A reader that checks a run
  against an older copy of its shape refuses the new fields.

### Security

- **The secret scan catches Google OAuth tokens.** gitleaks' own rules know Google API keys only, so an access token
  (`ya29.…`) or a refresh token (`1//…`) with no keyword beside it reached a commit unnoticed. `.gitleaks.toml` now
  has a rule for each; the pre-commit hook and CI use it.

### Added

- **Each Google request in a run is one line per attempt.** A request line now carries the method, the path with
  every id as `:id`, `transport: "http"`, `attempt` (2 and up when the Google client retried) and `wait_ms`, the time
  waited before the retry; a refused answer names Google's reason (`rateLimitExceeded`). A 429 shows as an error
  answer, then the retry. Never the URL as sent, its query, or a body.
- **`config set keep_successful_runs_for_days`, `runs_size_limit_mb` and `record_input "failed"`** (`--defaults`).
- **`drive upgrade` restarts the HTTP MCP server and names the stdio MCP sessions still on the old version**
  (cli-core). After an install it restarts each `mcp serve --http` that `mcp server start` launched, with the same
  port, address and limits, and lists this install's stdio `mcp serve` processes as `stale_sessions` to restart from
  your AI app. It works from the next upgrade on.
- **A Drive file attached to a calendar event is linked to that event (cli-core 0.453.0).** When gcal and drive keep
  one local store, the event's attachment points to the document drive saved for that file. The two can sync in either
  order: the link is made when the second one stores its side.

## 0.43.0 — 27.10.2026

### Added

- **Not signed in, the MCP answer and instructions also offer WireCat Desktop.** An expired or missing Google
  sign-in tells the agent the owner runs `drive <profile> session start` or signs in from WireCat Desktop, and never to
  ask for codes or passwords. The skill says the same.

### Fixed

- **Search by meaning answers in a fraction of a second on a large store (cli-core 0.451.0).** Ranking files by meaning
  now uses the vector index instead of reading every chunk in the store: on one archive with 600,000 chunks it took
  7–18 s a query and now about 0.05 s, with the same results. It still reads every chunk when the index is not ready.
- **Meaning search runs on the native ONNX Runtime on Windows too.** After `drive models download e5-small`, the model
  uses the native library on Windows x64 and arm64, as it already did on Linux and macOS: 2–3× faster than
  WebAssembly. The download takes `onnxruntime.dll` from the `onnxruntime-node` npm package (113.5 MB, once, checked
  by sha256). Picture models (`drive images models download`) use the native library as well.

## 0.42.0 — 27.10.2026

### Added

- **`drive mcp` with no profile serves every profile, on stdio and with `--http` (cli-core 0.450).** An AI app needs
  one connector for Drive, not one per profile. Each tool takes a required `profile` (every profile here, no default)
  and the agent is told to ask when you did not name the account; the call runs in that profile's own
  `drive <profile> mcp`, so its permissions and Google grant apply as before. `drive mcp --revoke` and
  `drive mcp server start|stop|status` work without a profile too, with their own login. `--public-url` takes a path,
  `https://<name>.ts.net/drive`, so several tools share one tunnel address. The MCP Registry entry starts
  `drive mcp` with no profile.

### Fixed

- **`drive skill install` names every agent it installs for.** Its Returns line said only Claude Code, Codex and
  Gemini CLI; it now also names OpenClaw, and Hermes, which `--for hermes` adds.

- **Every command spends less time getting ready (cli-base 0.62.0, cli-core 0.449.0).** The check of shared commands now
  describes each command once, not again for every group above it. It was about 60% of each command's setup; in tg a
  warm `run(["--version"])` went from 49 to 29 ms. It catches the same changes as before.

## 0.41.1 — 26.10.2026

### Fixed

- **Search by meaning runs 2–3× faster on Linux and Apple-silicon Macs (cli-core 0.448.0).** After the next
  `drive models download`, the text and reranking models run on the native ONNX Runtime; where it is not
  installed, they still run on WebAssembly.

## 0.41.0 — 26.10.2026

### Security

- **A run record hides a secret by what it looks like, not only by the option's name (cli-core 0.446.0).** A token in
  a known format (GitHub, OpenAI, Anthropic, Slack, AWS, Google, Stripe, npm, Telegram, a JWT, a private key), a
  `Bearer` credential, the value after `password=`, `pin 1234` or another secret name, and a random-looking string are
  `[redacted]` inside the word, with the words around it kept: `drive work search documents "Kai password=tulip42"`
  keeps `Kai password=[redacted]`. A config that will not load now hides every typed value, as `record_input` false
  does.

### Added

- **`drive <profile> session start --json` also gives the Google sign-in page as one `open_url` line on stderr
  (cli-core 0.443.0)**, before the plain `Open Google sign-in:` line, so WireCat Desktop can show it as a button.
- **`drive <profile> mcp server start|stop|status` runs the HTTP MCP server in the background (cli-core 0.446.0).**
  `start` takes `--public-url`, `--port` and `--permission` and answers once it listens; `status --json` gives the
  port, the connector address, the current login code with when it runs out, and the apps logged in, each by the
  name it gave itself; `stop` ends only a server `start` started. `mcp --http` now keeps a lock beside the profile's
  token file, so a second server for the profile is refused, and its login code renews when it runs out. WireCat
  Desktop uses these.

### Changed — may break callers

- **A run keeps the command as typed (cli-core 0.440.0).** `drive runs show` and `run.json` now carry `argv`, the
  words after `drive`, so the owner can read back what was run: a search, a file's name. A secret is still
  `[redacted]` (an option named for a token, password or API key, a password in a URL, a long opaque string), and so is
  a phone number. `drive config set record_input false --defaults` writes every value that may be content as
  `[redacted]`. `--record` help says so; it read "ids and timings, never document content".

## 0.40.0 — 26.10.2026

### Added

- **`drive skill install --for hermes` gives Hermes Agent the skill, and `drive skill status` says what Hermes reads (cli-base 0.59.0).** It adds `~/.agents/skills` to Hermes's `skills.external_dirs` through `hermes config set`, keeping the folders already listed, or copies the file into Hermes's home when that fails. With no Hermes installed it fails with `not_found` and writes nothing. A bare `drive skill install` and `--for all` still write only the Claude Code and `~/.agents/skills` copies. `skill status --json` gains `hermes` beside `targets`.
- **A run started by OpenClaw or Hermes Agent names that agent (cli-core 0.437.0).** `runs show` gives `agent` as `openclaw` for a command OpenClaw's agent ran, with `from_chat: true` when a chat message started it; a Hermes run carries its session, so a task claim from Hermes is held per session.
- **The `drive-cli` skill tells OpenClaw and ClawHub that it needs `drive`, and how to install it** (`metadata.openclaw`: `requires.bins` and the npm package `@wirecat/drive-cli`). With `drive` missing from PATH, OpenClaw marks the skill not ready and offers to install the package. Claude Code and Codex ignore the block.

### Fixed

- **`drive runs --help` shows no profile**, as `drive runs list` already did: every command under `runs` reads the run log without one. A group shows the profile word only when a command under it needs a profile (`drive <profile> store`, for `store import`).

## 0.39.0 — 26.10.2026

### Changed — may break callers

- **cli-core 0.435.0 moves the shared store to version 34**, which keeps an index for search by meaning (sqlite-vec, shipped in `@wirecat/cli-core-sqlite` 1.1.0). Once drive, or any WireCat CLI on cli-core 0.434.0 or later, has opened the store, drive 0.38 and older refuse it and ask to be upgraded, so upgrade every WireCat CLI together.
- **`drive upgrade`'s help shows only `drive upgrade --check` as its example.** Copied and run, the bare `drive upgrade` example upgraded drive.

## 0.38.0 — 25.10.2026

### Changed — may break callers

- cli-core 0.432.0 and cli-base 0.57.1.

### Fixed

- **A bare `drive --version` answers before the program loads**: about 50 module files in place of 1,150 (cli-core's `cli/start`). `--version` with anything else on the line goes through the program as before.

## 0.37.0 — 25.10.2026

### Added

- `drive store info --json` describes the shared store: where it is, its schema against the one drive reads (`schema.reason`, and `schema.upgrade` — what drive's next run moves it to), and which tools used it. It opens the store read-only and needs no profile, so WireCat Desktop can tell whether drive can read the store. The `store` group's help now says it covers the shared store too.

### Changed — may break callers

- **Run recording comes from cli-core 0.430.0** (`recordRuns`) in place of drive's own copy. Runs are kept as before — every failed command, a usage error before any command included, a successful one under `--record` or `defaults.record: true`, nothing under `--no-record` — and Google requests are logged as before. A run with no profile now leaves `profile` out of `runs list` and `runs show` instead of `""`.

## 0.36.0 — 25.10.2026

### Security

- `doctor` reports a `config.json` or config folder that other users of the computer can read. `doctor --json` gains `files: { checked, ok, problems: [{ path, mode, want }] }` (the file wants `0600`, the folder `0700`), the shape the other WireCat tools use, and stderr prints `to make it private: chmod 600 '<path>'` for each; nothing is changed on disk. drive 0.35 and older saved the file as `0644` on every `config set`; it is now saved `0600` (cli-base 0.57.0). Windows is not checked.

### Changed — may break callers

- A command that refuses the config file counts every problem `doctor` lists in its "(and N more problems)", saved permissions that name no command included. `session list` and a command run with no profile now refuse a file whose only problem is such a permission, as every other command already did.
- `skill show`'s effects say it reads local files (`local: read`): `skill show --for claude|agents` prints the copy installed for that agent. `skill status` and `skill show --for` come from cli-base 0.56.0.
- cli-core 0.428.0 and cli-base 0.57.0.

### Fixed

- Every command starts faster: Google's client libraries load only when a command reaches Google. `drive --version`, `--help`, `config show` and `runs list` loaded about 1,380 module files; now about 1,180. `src/startup.test.ts` keeps them out of what the program imports at start.

## 0.35.0 — 25.10.2026

### Changed — may break callers

- `doctor --json` reports the config file as `config: { path, found, issues }`, the shape the other WireCat tools use. Each issue is `{ kind, file, profile?, key?, line?, column?, what, fix? }`: `kind` is `invalid_json`, `unknown_setting`, `unknown_permission`, `missing_setting` or `invalid_value`, `what` says what the value has to be and never quotes it, and `fix` is a `drive … config unset …` command that runs as written. `config.readable` and `config.error` are removed, and `profiles` is always a list: the profiles that load. Doctor lists every problem in every profile and still exits 0.
- drive reads setting names only as written. A camelCase key, `default_profile` or `read_only` is an unknown setting like any other: the file is refused with the first problem and its `config unset`, and drive no longer rewrites the file. `config set` takes the key as written too.
- A permission key that names no command is refused wherever it is saved, in any profile or the defaults, not only in the profile a command runs as. The refusal names the `config unset` that removes it.
- A profile's `roots` may be left out (no folders), and so may `profiles` (no profiles yet). `principal` and `storage` are still required; doctor reports either one missing.
- `commands --json` gives `config show` and `session list` a usage line without `<profile>` (`drive config show`), like `doctor` and `api list`; they read every profile or none.
- Every drive `--dry-run` preview says `action_invoked: false`, beside `dry_run: true`, so a caller can check that nothing ran.
- `runs list`, `runs show` and `run.json` gain `cli_command`, `argv` (values that may be content written `[redacted]`), `unknown_command`, `agent` and, for a failed run, `error`; `profile` is left out when the command named none. From cli-core 0.426.0.
- cli-core 0.426.0.

### Added

- `config unset <key>` removes one setting from a profile, from the defaults (`--defaults`), or a key the file should not have at its top (`drive config unset <key>`, with no profile, as doctor's `fix` says).
- `config show`, `config set` and `config unset` work on a file that is valid JSON but has problems (`show` also on one that is not). `show` prints what loads and names each problem with its fix; `set` is refused only when the change adds a problem or leaves the setting it writes invalid. Every other command still refuses the file.

### Fixed

- A global `--dry-run` no longer lets a command write. `drive personal --dry-run config set …`, `config unset`, `drive --dry-run skill install`, `upgrade`, `models download` and `images models download` saved the setting, wrote both SKILL.md files, upgraded or downloaded; they now print the preview (`dry_run: true`, `action_invoked: false`) and change nothing. `config set` and `config unset` still refuse under `DRIVE_READ_ONLY` first.
- Help shows drive's housekeeping commands without a profile: `drive doctor`, `drive api list`, `drive models list`, `drive config show`, `drive session list`, `drive runs list`, not `drive personal doctor`. The guide's steps name the profile where the command takes one (`drive personal sync`). MCP tool text says "what people wrote", not "messages". Needs cli-core 0.426.0.

## 0.34.0 — 25.10.2026

### Added

- drive keeps a log of its runs, as tg, max and wa do: a failed command always, every command with `--record` or `record: true` in the defaults (`drive personal config set record true --defaults`), each for `keep_runs_for_days` (30 by default). `drive runs list`, `drive runs show <run-id>` and `drive runs path <run-id>` read them without a profile. A run holds the command's words, its profile, its outcome and every Google request as method, path shape with ids masked, status and duration, never a document id, name or text. `--no-record` keeps nothing.

### Fixed

- Help and MCP text describe drive, not a messenger: the `command` argument of `drive_read` and `drive_write` gives `"session list"` as its example instead of `"messages list"`. The examples of `session list` and `config show` name a profile, and `mcp`'s examples start with `drive personal mcp --tools`, which lists the tools without starting a server, and use `https://laptop.example.ts.net` instead of a `<name>` placeholder. Needs cli-core 0.422.0.

## 0.33.0 — 25.10.2026

### Changed — may break callers

- `search --json` hits carry the Google link as `url` and say `kind: "document"`, the same fields and values as `memo search notes` and `search all` for the same document. `source_url` is removed, with no alias, from hits and from `pictures`; a folder hit is told apart by `not_read: "folder metadata only"` instead of `kind: "folder"`. `tabs`, `content` and `not_read` stay.

### Added

- When the Google sign-in has expired, the error's `next` says it is the owner's step: run `drive <profile> session start` on the computer running drive. An agent over MCP can't sign in, so it now knows to stop and ask instead of retrying.

## 0.32.0 — 25.10.2026

### Changed — may break callers

- Drive documents live in the store's Google Drive account (`google-drive` / your Google principal) instead of a notes folder named `google-drive:<principal>`, and the `drive` profile names that account. This needs cli-core 0.420.0, which carries store versions 30 to 33: it moves existing documents on first open, keeping every `document:<id>` reference, and an older CLI then refuses the store until upgraded. Opening the store records drive's version, so an upgrade can name the CLIs it locks out.

### Fixed

- Two drive processes using the same profile, such as `mirrors watch` and `drive mcp`, refresh its Google sign-in one at a time and share the result, instead of each refreshing on its own. Your saved sign-in stays as it is: nobody signs in again, and older drive versions still read it. `DRV-29`

## 0.31.0 — 25.10.2026

### Changed — may break callers

- `files list` uses the shared field query language, such as `name:"Example plan"` and `modified_time>=2026-01-01`, instead of Google query syntax. Timestamp values require an offset; `--timezone` controls date bounds. File-list fields use snake_case. Raw Google queries remain available through `api`.
- Tag lists return `items` containing `{ "tag": "budget" }` rows. Removed spellings have no aliases.

### Added

- Lists declare schema-derived native queries for configured folders, mirrors, profiles, document tags, notes, relationships, contributors and remote files. Provider lists without predicates advertise their fields and reject filters before requests.
- A file's owner or editor is the same person as your mail contact with that exact email address, so `memo context` joins their files and mail. A name alone never joins anyone, and a person you unlink stays unlinked.

## 0.30.0 — 25.10.2026

### Removed

- `mirrors sync --public-url` and `mirrors watch --public-url`, added in 0.29.0: Google Docs did not download images through a Tailscale Funnel or an ngrok tunnel, so local images stayed as text anyway. Local images stay as Markdown text in the Doc, as `docs/mirrors.md` explains. `DRV-11`

## 0.29.0 — 24.10.2026

### Added

- `drive <profile> mirrors sync --public-url <https origin>` (and `mirrors watch`) inserts local PNG, JPEG and GIF images into mirrored Docs: drive serves each one through your tunnel at a random address that lives only while Google copies it, so nothing in Drive is shared. Without the option, local images stay as Markdown text, as before. `DRV-11`
- **Shared contracts, model catalogues and complete contract evidence come from Core.** Source and transport differences are explicit; a later silent edit fails before execution. Model lists accept native `kind:`, `id:` and `downloaded:` terms.

### Fixed

- Correct the read-only agent scenario to keep denied commands discoverable.

- Document remote MCP as available, retire its duplicate backlog entry, and update browser connection guidance.

### Changed — may break callers

- **File download and export destinations use `--output <file>`.** Replace `--out` in scripts. Document-note lists use `text:review` or a quoted `text:` phrase; list rows, reads and writes declare the shared note schema.

## 0.28.1 — 24.10.2026

### Added

- `drive <profile> mcp --http --public-url <https origin>` serves the MCP tools to ChatGPT and Claude on the web and phone, behind your tunnel and a one-time access code; saved permissions and `--permission` apply to every call. `--revoke` logs every browser app out. Guide: `docs/remote.md`.

### Fixed

- Permission-denied commands stay discoverable in CLI help and MCP with current availability, reasons and required permission keys. Execution still refuses denied calls and missing write grants.
- Correct shared alignment guidance for discovery contract 4, foreground watches and current command-lint debt.

## 0.28.0 — 24.10.2026

### Changed — may break callers

- **`models download <model>` replaces `models text download`** (cli-core 0.405.0 → 0.406.0). The old spelling is
  refused, with no alias; the hint cli-core prints for a missing search model already names `models download`.
  `images models download` keeps its name. Shared command paths and flags now accept only their canonical
  spelling, and a saved permission key with a renamed path stops with `configuration_error` naming its replacement.

## 0.27.0 — 24.10.2026

### Added

- **`mirrors watch` keeps mirrored folders in sync while it runs**, until Ctrl-C or `--timeout`, both a normal end. A
  saved file is synced a couple of seconds after the last save, and only if it differs from the last sync; Google's
  change feed is read every minute (`--every`) and only the mirrors whose files it names are synced. Every mirror is
  also compared every 5 minutes and synced every 30, for changes no event reported. A part changed on both sides is
  reported and left for `mirrors sync --keep`. With `--jsonl`, one line per sync and an end line; it is not an MCP
  tool, and `DRIVE_READ_ONLY` refuses it.

- **A mirroring guide** covers setup, both directions, conflicts, choosing a side and deletion limits.
  The documentation check now enforces standard changelog headings for new releases.

- **`files download FILE_ID --out PATH` and `files export DOC_ID --format pdf|docx|xlsx|csv --out PATH`** save
  Google content locally. Existing outputs require `--overwrite`; results report byte counts. The existing
  `documents export --output PATH` still writes imported Markdown offline.

- **`comments reply`, `comments resolve` and `comments reopen`** change Google comment threads through the
  same method permissions and Google write grant as generated commands.

- **MCP offers profile listings, settings reads, agent instructions, guides and imported Markdown export.**
  Exports use a filename within the profile cache export folder. `config set` and `models set` require the
  owner to allow `mcp.authority`; agents cannot alter their own authority settings.

### Changed — may break callers

- **Status output omits document names.** `status` reports skipped IDs and reasons without file metadata;
  `mirrors status` reports counts for `create`, `update` and `orphans`, without filenames or the local root.
  `documents show` and `mirrors list` still provide explicitly requested details. The discovery contract is 4.

- **The retired `read_only` setting is refused**, including its old camelCase spelling. Remove it from config;
  use command permissions, `--read-only` or `DRIVE_READ_ONLY`. A terminal now asks before a write at level `ask`.

- **Google write results include `operation_id`**, matching the write journal for both friendly and generated commands.
  Read-only file commands appear under Read in command discovery, and mirrors under Automate.

- **MCP argument names use snake_case**, such as `file_id` instead of `file-id`; CLI flags keep their spelling.
  Command declarations control the MCP surface. Model downloads and skill installation are discoverable,
  with skill installation requiring the owner’s authority permission.

### Security

- **Development tooling uses patched fast-uri and markdown-it.** Overrides resolve fast-uri 3.1.9 and
  markdown-it 15.0.3, body-parser 2.4.0 and ip-address 10.7.4; production dependencies and the historical upgrade fixture stay unchanged.

## 0.26.0 — 24.10.2026

### Added

- **The first command at a terminal asks three questions once for every WireCat tool** (cli-core 0.404.0): which
  languages you write and speak, which other WireCat tools to install, and whether commands and agents may only read.
  Answered in any tool, they hold in all of them; "read only" makes every `drive` profile read-only. `tg setup`,
  `max setup` or `wa setup` asks again. Agents, `--json`, `--no-input`, `CI` and `DRIVE_READ_ONLY` are never asked.

## 0.25.0 — 24.10.2026

### Added

- **`drive doctor`**: the state of this installation (version, Node, whether the settings file reads, the profiles
  here, the OAuth client, the store path, read-only and profile locks) without a profile, a login, the keyring or the
  database. A settings file that does not read is a field in the answer, not a failure.
- **`drive upgrade`** installs a newer drive with the package manager that installed it; `--check` only looks. It is
  refused under `DRIVE_READ_ONLY` unless it only checks, and is not offered as an MCP tool.

### Changed — may break callers

- **`doctor` and `upgrade` are commands, so they can no longer be profile names.** `drive doctor` used to be read as
  a profile called "doctor". A profile already named `doctor` or `upgrade` is reached only through `DRIVE_PROFILE`.

### Security

- **`pnpm audit --prod` is clean.** The MCP server library is 2.3.0 (advisories on 2.0–2.2) and its `zod` 4.6.7
  (memory exhaustion on oversized input before 4.6.6).

## 0.24.0 — 23.10.2026

### Added

- **[Compared with other tools](./compare.md)**: drive next to gog, Workspace MCP and rclone, with where each
  fits better, and when Google Docs' own Markdown editing is enough.
- **[Roadmap](./roadmap.md)**: what is planned for drive and is not in it yet.

### Changed — may break callers

- **The profile is only the first word, or `DRIVE_PROFILE`; `--profile` is gone.** `drive --profile work …` now fails
  with a pointer to `drive work …`. `DRIVE_PROFILE` names the profile when the command line does not.
- **A profile that does not exist is `validation_error` (exit 2) with the profiles here** (`profile.unknown`,
  `details.profiles`), not `authentication_error` (exit 4) with a hint to sign in under the misspelled name.

### Fixed

- **A partial `sync` or `mirrors sync` says so in its answer.** `meta.complete` is `false` with one `issues` entry per
  failed source, where it used to say `true` before the command failed.
- **`DRIVE_READ_ONLY` refuses `config set`.** A setting changes what later runs may do; it was the one local write the
  lock let through.
- **Output piped into a reader that stops early ends quietly.** `drive commands --json | head` exits 0 instead of
  printing a stack trace.
- **`DRIVE_PROFILE_LOCK` pins the process.** A first word or `DRIVE_PROFILE` naming another profile is refused with
  `permission_error`; with no profile named, the locked one is used. Before, the variable was ignored.
- **`session list` and `config show` run without a profile**, as they read every profile. A missing profile's error
  names a leftover `default_profile` instead of ignoring it silently.

### Security

- **`--permission` can no longer loosen a profile's settings.** A level looser than the profile's, its defaults or a
  built-in default (such as `ask` before a deletion) is refused with `validation_error`; before, `--permission
  api=allow` lifted a `deny`, also for the MCP server it started. A flag still tightens. A permission in the config
  or on the command line that names no drive command is refused, not ignored, so a misspelling cannot silently
  allow more.

## 0.23.0 — 22.10.2026

### Added

- **`mirrors sync` works both ways.** Edits and ticks made in Google come back into the local files: a Markdown
  file changes only on the lines of changed paragraphs, so its own markers, spacing and code languages stay; a CSV
  or TSV file takes Google's cells and keeps how it spelled unchanged values (`1.50` stays `1.50`). The same
  paragraph or cells changed on both sides is a conflict: that file is left alone, the rest sync, and the report
  shows each side's text, when the file changed and Google's last revision time and editor. `--keep local`,
  `--keep google` or `--keep both` settles it. Every mirrored file is now read from Google on each sync. XLSX files
  do not take changes back; a Google edit to one stays a conflict until `--keep local`.

### Changed

- **`--replace` keeps Google's edits that do not collide.** It now means `--keep local` plus creating deleted
  files again, so only conflicting parts are overwritten, and Google's other edits come back into the file. A Doc
  with pending suggestions is refused whatever side is kept: suggested text would read as accepted.

## 0.22.0 — 22.10.2026

### Changed

- **cli-core 0.383.0 → 0.384.0, with no change to drive's commands**: the new `meta.timezone` and `meta.window`
  in JSON answers cover messenger commands with date filters (`search conversations`, `inbox` and others), and
  drive has none of them. `files list` already names its zone in `meta.timezone` since 0.20.0.

### Fixed

- **A store the pre-rename `cli-messaging` wrote is refused again, and left untouched** (cli-core 0.385.0). Since
  cli-core 0.382.0 such a file was opened and failed with `internal_error`; it now fails with `configuration_error`.

## 0.21.0 — 22.10.2026

### Added

- **`mirrors`: keep local folders mirrored into native Google Docs and Sheets.** `mirrors add <path> --parent
  <folder>` saves a mirror; `mirrors sync` writes changed files: Markdown becomes a Google Doc with native headings,
  bulleted, numbered and checklist items, tables, code, quotes, links and images; CSV, TSV and XLSX become a
  Google Sheet with typed cells, one tab per worksheet. An update edits in place: a Doc changes only the
  paragraphs that changed, so comments on the rest stay, and a Sheet rewrites only the mirrored range, so other
  tabs, columns and formatting stay. A change made in Google since the last sync stops that file unless
  `--replace`; a checklist tick may change on either side. `- [x]` items are written struck through, since Google
  lets no app tick a box. Nothing is ever deleted in Google. `mirrors status` shows what the next sync would do
  without asking Google; `mirrors list` and `mirrors remove` change local settings only. Needs the write grant
  (`session start --grant write`). DOCX files are not mirrored yet (cli-core 0.379.0 → 0.383.0, cli-base
  0.48.0 → 0.49.0).

## 0.20.0 — 21.10.2026

### Changed — may break callers

- **`files list` reads a query time without a zone in this computer's zone**: Google reads
  `modifiedTime > '2026-09-01T09:00:00'` as UTC, so drive now converts such a time (and a date alone, as the whole
  local day) to UTC before it sends the query, and names the zone in `meta.timezone`. `api call drive.files.list`
  and `api drive-files-list` do the same for `q`. A time that names its zone is sent as typed. What to watch for: a
  script that typed UTC times without a zone gets other files on a computer outside UTC; add `Z` to keep UTC.

### Fixed
- **Text output shows times in this computer's zone and says which**: a stored UTC time such as `modified_time`
  prints as local wall-clock time, followed by a `times in <zone>` line. JSON, JSONL and MCP output stay UTC.
- **`facts add --occurred-time` help says how a time without a zone is read**: in this computer's zone, and a date
  alone as its local midnight (cli-core 0.370.0 → 0.379.0, cli-base 0.47.0 → 0.48.0).

## 0.19.0 — 20.10.2026

### Added

- **The shared store moves to version 25 when first opened** (cli-core 0.366.0): it adds a history of chat
  changes for the messengers that share it. Nothing is sent.

### Fixed

- **`drive guide` lists memo's `decision-trail` under "Works with"**, the memo scenario whose steps run
  `drive search`, next to `person-brief`, whose title is now capitalised as in memo and the other tools. Both titles
  come from cli-core (0.348.0 → 0.370.0), whose scenario check also catches shell characters left outside
  quotes in a step.

- **Project context with Memo**: the guides now explain selected-folder sync, the shared-store source,
  source dates and coverage limits, and why a connected-app read alone does not import a document.

- **`--json` help names a real field**: it said `--json=id,title`, which is refused; Drive results use `name`, so it
  now says `--json=id,name`.

## 0.18.0 — 19.10.2026

### Added

- **`drive guide [name]`: scenarios**, the commands for a common task in order — `set-up`, `find-decision`,
  `brief-document`, `agent-access` — and memo's `person-brief` under "Works with". `--json` gives the same as data.
- **`drive skill show` and `drive skill install`**: the agent skill, which says when to pick drive and points at
  `guide` and `commands`. Neither needs a profile.
- **`drive models text download <model>` and `drive images models download <model>`** download the search and
  picture models into the folder every WireCat CLI shares, checked against their sha256. No profile or sign-in is
  needed; `--offline` refuses them.
- **`drive help options`** prints the options for every command and `drive help <command>` one command's help;
  neither needs a profile.

### Changed — may break callers

- **`drive commands` without `--json` prints a text list by section, even when piped**: every command on one line,
  its usage and description, `(writes)` when it changes something, under Read, Write, Organise, Automate or Set up.
  It printed the whole JSON tree. A script that parsed a bare `drive commands` must pass `--json`, which prints the
  same document as before.
- **`drive mcp` serves three tools in place of one per command (161 before)**: `drive_tools_search` finds a command
  and shows its arguments, `drive_read` and `drive_write` run it as `{ command, arguments }` — the model tg and max
  use. Commands, arguments, permissions and the audit record are unchanged; `drive_write` is not offered when the
  profile allows no writes. `mcp --tools` lists commands by `command` instead of tool `name`.
- **`drive --help` and a bare `drive` show a short first screen** instead of every command and option: what drive
  is for, eight things it does, the other WireCat tools, and where to go next. The full help moved to `--help-all`,
  the options for every command to `drive help options`. A leaf command's `--help` ends with Returns, Next usually
  and Example, and its old "Examples:" block is gone.
- **A list query refuses a word that starts with `--`** as an unknown option, with a suggestion
  (`documents list --tag budget` → "unknown option '--tag' (Did you mean --page?)"), instead of reading it as query
  text. It comes with cli-core 0.345.0.

### Fixed

- `--help` on a list that takes a query (`documents list`, `memories list`, `facts list`, `api list`) prints the
  help again; since cli-core 0.343.0 it was refused as an unknown option (exit 2). Every leaf command's `--help` is
  now checked in the tests.
- The profile may follow a global option that takes a value: `drive --timeout 30s personal status` reads `personal`
  as the profile, not `30s`.
- A search that finds nothing before anything is imported says so in `not_imported`: no folder is selected, or no
  sync has run yet. An empty answer read as "no such document".
- `session start` checks that the keyring can be used before it shows the Google sign-in, so a computer without one
  fails at once instead of after consent.
- `drive complete --help` prints the help instead of "choose a supported shell".
- The advice for a missing search or picture model names drive's own download (`drive models text download
  e5-small`, `drive images models download clip-b32`) instead of tg's, which needed a profile and a second tool.
- `drive mcp` no longer offers tools the Google sign-in cannot run: changing Google files needs `--grant write`,
  Drive Activity needs `activity`, Drive apps need `apps`. They used to be listed and fail when called. `memories
  extract`, which sends a document to the model and changes no Google file, stays offered without `--grant write`.
- README, search and configuration pages download the text and picture models with drive itself; the
  `npx @wirecat/tg-cli` workaround is gone. The configuration page lists `DRIVE_READ_ONLY`.

### Security

- **`DRIVE_READ_ONLY=1` locks the process as `--read-only` does**: every command that changes local
  or Google data is refused with exit 5 before anything is touched, and the MCP server offers no write.
  Any value but empty or `0` turns it on.

## 0.17.3 — 18.10.2026

### Fixed

- A mistyped command, a missing argument or a missing required option now says which one it is, with Commander's
  suggestion where it has one, instead of "invalid command arguments".
- `drive --version` no longer prints a blank line after the version.
- A command for a profile that is not signed in fails before the shared database is created.

### Documentation

- The README names a working command for listing profiles (`drive personal session list`), and the contributor
  sections moved to `docs/dev/`.

## 0.17.2 — 18.10.2026

### Changed

- Uses `@wirecat/cli-core` 0.342.0 with matching `@wirecat/cli-base` 0.45.0.

### Fixed

- Sign-in error hints name a command that runs: `drive <profile> session start`, or the profile itself when drive
  knows it. They said `drive session start`, which fails without a profile.

### Documentation

- The README and the installation guide explain Google's "unverified app" warning: Google's review of the Drive
  permissions is not finished, how to continue or use your own Google application, and that Google limits an
  unverified application to 100 new users in total.

## 0.17.1 — 2026-10-18

### Fixed

- Sync links document URLs introduced by edits to previously stored messages, including text edits
  saved by older messaging SDKs. Unchanged documents do not need another download; repeated sync
  keeps one link per message. The messenger must have saved the edit locally first.
- The first sync with the new linker repairs earlier missed message links, even if an older sync
  already advanced its checkpoint. The local pass is retried on failure and does not redownload
  unchanged document content.

## 0.17.0 — 2026-10-17

### Added

- `store check SOURCE_DB` previews copying this profile's document context to the selected shared
  database; `store import SOURCE_DB --fingerprint HASH` applies it and rewrites cached references.
  Tags and aliases, notes/revisions, memories, decisions, editor identities and links are retained.
  Copies use Core's bounded, read-only-source transfer and durable receipts; unresolved references
  refuse, interrupted unchanged copies can be retried, and the original file is never removed.
- `status` shows the selected database and checkpoint database so store-recovery steps can name the
  right source and destination without opening either database.

## 0.16.0 — 2026-10-17

### Added

- Native Sheets structure commands create/rename tabs, insert bounded rows/columns and format
  at most 10,000 cells. Formatting masks only supplied leaf properties and preserves cell values.
  Equivalent raw/generated batch requests check the same profile permission keys.

- Live Sheets commands inspect tabs, read ranges or formulas, update finite ranges, append rows
  and clear values. Writes require the explicit Drive write grant and reuse profile policy guards.
  Values default to literals; formula parsing is opt-in. Enable Sheets API for these commands.
- Generated commands now cover the committed Sheets v4 Discovery contract, including batch
  operations and spreadsheet structure. POST-based lookup methods retain read-only effects;
  some of those Google endpoints require the broader Drive grant even when they only read.

### Changed

- Uses exact `@wirecat/cli-base` 0.40.3 with the existing compatible Core pin. All Sheets naming
  exceptions are removed; the command lint baseline does not grow.

- Uses `@wirecat/cli-core` 0.307.0.

- **Over MCP, a write whose permission level is `ask` now goes ahead** instead of failing with
  `confirmation_required`, as in tg and max: no one is at a terminal to answer, and MCP shows no approval
  forms. This includes deletions, whose built-in level is `ask`. The read-only lock, `deny` and the send journal still
  apply. If you relied on `ask` to keep an agent from writing, set that permission to `deny` or `readonly`.

### Fixed

- A disabled Google API reports `google-api.disabled` with an application-setup remedy instead
  of a generic permissions error. No provider messages, activation links or project identifiers
  are included; troubleshooting separates API enablement from account grants and file access.

- `commands --json` now lists `mcp` as a persistent command that writes to Google and on this machine
  (`effects: { remote: "write", local: "write" }`, `lifetime: "persistent"`), instead of a local read: the
  server it starts runs drive's writing commands. No other command changes.

## 0.15.1 — 2026-10-17

### Fixed

- Documentation lint uses patched TOML and math-rendering dependencies; runtime dependency pins are unchanged.
- Import recovery messages now include the required profile and use the `max_text_chars` setting name.
  The overview clarifies Sheets import versus editing and optional image search.
- Google listings and MCP argument construction append values without spreading unbounded arrays into calls.

- **`bin/release` restarts itself once when the release brings a newer `bin/release`**: folding the changelog
  fast-forwards `main`, and the shell went on reading the old script from the byte it had reached, so the rest of the
  run was a mix of old and new text. It now starts the new script over; a second change during that run stops it
  with `run it again`. Only the repository's own release is affected; the published package does not change.
- **A broken config file now says which key is wrong.** Instead of only "drive configuration is invalid",
  drive names the first bad key and why: `profiles.work.principal is missing`, `colour is not a known setting`,
  `profiles.work.read_only has the wrong type or is out of range`. An old camelCase key set beside its new
  snake_case name says which one to keep. The message never shows a value from the file.

## 0.15.0 — 2026-10-16

### Changed

- Documents now use the shared WireCat database. `MESSAGING_STORE` replaces `DRIVE_STORE`. Existing document references rebuild offline from snapshots; legacy annotations stop the switch rather than being stranded.

### Added

- Shared search uses cli-core 0.301.0 with cli-base 0.40.0: imported documents keep their Google URL, Google edit time and recorded Drive profile.
- Sync connects imported documents to stored messages containing their Google links, including later messages about unchanged documents. Interrupted linking retries before its watermark advances.

## 0.14.1 — 2026-10-16

### Changed

- **drive starts about a fifth faster after its first run.** It keeps Node's compiled code in a cache, in the
  system's temporary folder (`NODE_COMPILE_CACHE` moves it): `drive --help` went from about 0.54 to 0.43 seconds.
- Uses `@wirecat/cli-core` 0.299.0.

## 0.14.0 — 2026-10-16

### Changed

- Document tree planning, resumable sync, ingestion, scoped knowledge and evidence-backed memory
  extraction use Core’s provider-neutral document module. Drive retains Google adapters, settings,
  account locks and snapshot/checkpoint I/O. Existing account data and file formats are unchanged.
  Uses `@wirecat/cli-core` 0.295.0 with matching `@wirecat/cli-base` 0.40.0.

### Fixed

- Preserve saved/oversized picture markers when reading a sync checkpoint, so unchanged images
  are not downloaded again on the next incremental sync.

- **Release scripts report observed lock holders separately from stale release labels.** Shared
  diagnostics no longer attribute a live lock to a previous run; wait for the holders to finish, then
  retry.

- Recipes now explain the existing resumable `files upload` command instead of claiming that
  arbitrary local file uploads are unsupported. Uploads preserve the original file format.

## 0.13.0 — 2026-10-16

### Added

- Track changing decisions with `facts add --supersedes fact:ID` and `facts reverse`.
  Replacements supersede the earlier decision on acceptance; reversals keep its history.
  Both require the same imported document and account, use shared Core fact transitions,
  and respect offline, read-only and dry-run controls. `facts add --occurred-time` records
  the evidence’s event time.

## 0.12.2 — 2026-10-16

### Fixed

- AI memory extraction explicitly allows supporting source quotes in the shared model gateway.
  Its mandatory exact-evidence request no longer conflicts with the gateway’s ordinary no-copy
  instruction. Preview, proposal review and exact-quote validation retain their existing behavior.
  Uses `@wirecat/cli-core` 0.294.0 with matching `@wirecat/cli-base` 0.35.0.

## 0.12.1 — 2026-10-15

### Changed

- `catalog show`, `catalog list`, `catalog search` and `documents list` declare the rows they answer
  (`document.drive_catalog`, `drive_document`) in `commands --json`, and `--json=<field>` is checked against those
  declarations through cli-core's `entityFields` rather than by command name. A field the rows lack is still
  refused with `output.unknown-field`.
- drive runs on `@wirecat/cli-core` 0.292.0.

## 0.12.0 — 2026-10-15

### Added

- `files upload <path> [--parent ID] [--name NAME]` uploads a local file of any size with Google's resumable
  upload, in 8 MiB chunks. An interrupted upload continues from the byte Google holds on the next run; the session
  waits in the profile's state folder (`uploads/`, mode 600) for up to a week. The answer carries the file id, size
  and MD5, and drive refuses the upload when Google's MD5 differs from the local file's. It is a write: profile
  policy, `--dry-run` and `--read-only` apply.

## 0.11.2 — 2026-10-15

### Fixed

- `memories search <document>` finds the document's memories however many other documents match. The store now
  searches only that document's memories; before, drive took the best 200 matches across every memory and kept
  the document's own, so one whose matches ranked lower answered nothing. `meta.truncated` now means the document
  itself has 200 matches or more.

### Changed

- drive runs on `@wirecat/cli-core` 0.289.0.

## 0.11.1 — 2026-10-15

### Fixed

- `documents list --json=reference,tabs` selects the fields the list answers again. 0.11.0 refused them, because
  the list's query named the shared `document` entity, whose fields drive's list does not use.

## 0.11.0 — 2026-10-15

### Changed — may break callers

- **`documents list` takes a query the store applies, not `--tag` and `--person`.** The shared store narrows the
  imported documents; drive no longer checks each one after reading.
  - `documents list --tag budget` → `documents list tag:budget`; the tag is an owner tag, by name or alias.
  - `documents list --person person:PERSON_UID` → `documents list person:PERSON_UID`.
  - The list is paged: `--limit` (default 50) and `--page`. Documents come in import order, also without a query.
  - The MCP tool takes `query`, `limit` and `page` instead of `tag` and `person`.
- Built on `@wirecat/cli-base` 0.33.0 and `@wirecat/cli-core` 0.288.0.

## 0.10.0 — 2026-10-15

### Changed — may break callers

- **Lists take a query, not filter flags.** The store or the method table applies it; nothing is filtered after
  reading. The old flags are refused.
  - `facts list DOC_ID --type decision --status proposed` → `facts list DOC_ID kind:decision status:proposed`
  - `memories list DOC_ID --scope work --kind preference` → `memories list DOC_ID scope:work kind:preference`;
    `status:` is new.
  - `memories search DOC_ID budget --scope work` → `memories search DOC_ID budget scope:work`. The scope is now
    optional: without it both personal and work memories are searched.
  - `api list --service docs` → `api list service:docs`.
  - The MCP tools take the same terms as one `query` string; `catalog list` and `catalog search` too, which took
    a list of words.
- Facts and memories answer with the shared `fact` and `memory` fields, in every command that returns them and
  in `documents context`: a fact's `type` is `kind`, its `statement` is `text`, its `source` is `origin`; a
  memory's `body` is `text`. `--json=kind,text` selects them.

## 0.9.0 — 2026-10-15

### Changed

- **Breaking:** `session start --write`, `--activity` and `--apps` are one `--grant <scopes>`, comma-separated:
  `drive personal session start --grant write,activity`. An unknown scope is refused before the browser opens.
- **Breaking:** `memories extract --save` is `--yes`, on the CLI and as the MCP tool's `yes` argument. Without it
  the command only proposes. `--yes` also answers the profile policy's confirmation, as it does for every command.
- Built on `@wirecat/cli-base` 0.32.0 and `@wirecat/cli-core` 0.287.0; a clean install still holds one cli-base.

### Fixed

- A document whose name has Cyrillic or other non-Latin capitals comes first for a search by its name, and
  `title:` finds it in any case (cli-core 0.285.0).

## 0.8.1 — 2026-10-15

- Maintainers can set `WIRECAT_RELEASE_WAIT_SECONDS` when using `bin/release` to wait for the
  existing machine-wide lock; the default remains immediate refusal when busy.

- The create-document recipe names the CLI response field `document_id`; Google request bodies
  keep their provider field names.

- **Nested JSON selection uses the shared projector.** Dotted paths traverse arrays and report objects; coverage, pagination and execution metadata stay available.
- Fresh npm installs preserve generated API operation names and remote effects. Aligns Base 0.31.1
  with Core 0.283.0, avoiding separate framework instances; installed Node/Bun smoke checks both
  generated reads and writes before publication. Legacy camelCase settings still migrate once,
  retaining their file mode and refusing conflicting aliases.
- A clean install holds one copy of `@wirecat/cli-base` (0.8.0 installed two: 0.31.0 for drive, 0.28.2 for
  cli-core); the installed-package smoke check now fails when `npm ls @wirecat/cli-base` lists more than one.
- Security: the MCP client used by the MCP tests is `@modelcontextprotocol/client` 2.3.1; below 2.2.0 it could send
  OAuth credentials to an authorization server chosen by the MCP server.

- **Search puts a file whose title matches the query first.** A plain-words query ranks a title equal to the query,
  then a title containing it as a phrase, then a title holding all its words, ahead of text matches; a field, `OR`,
  `NOT`, wildcard or regular expression query keeps its order. A hit's `found_by` may now say `title`.

## 0.8.0 — 2026-10-15

- **Flag names follow the shared vocabulary of cli-base 0.31.0 (breaking, no aliases).** `documents export
  --out` is now `--output`; `api call --allow-write` is now `--allow-writes`; `relationships add --evidence` is now
  `--reason`. `files list` takes its Google Drive query as words after the command instead of `--query`. Value names
  in help read `--max-output-bytes <bytes>`, `--parent <id>`, `--old-parent <id>`, `--person <uid>` and
  `--supersedes <ref>`; `documents list --person` accepts a bare uid as well as `person:<uid>`.
- A missing text or picture model now says that tg or max downloads it, with both commands, instead of naming only
  `tg`: drive has no download command of its own.
- Uses `@wirecat/cli-base` 0.31.0 and `@wirecat/cli-core` 0.281.0.

- `status` names the supported Google Sheets and uploaded PDF, Word, Excel, CSV and TSV readers,
  alongside Docs and Markdown/TXT, while retaining the native-export fidelity limitation.

- The MCP contract snapshot reflects the positional `notes list` query, so full validation checks
  the current tool arguments instead of the removed `--search` option.

- Maintainer OAuth guidance reflects the released shared app, keeps user-owned clients optional,
  and links the isolated Google acceptance workflow instead of duplicating source-build instructions.

- **`notes list` takes its search as words after the document (breaking).** `drive personal notes list DOC_ID
  review` replaces `--search review`, which now fails as an unknown option; the answer's `page.args` names it
  `query`.
- A store that fails to migrate no longer advises `tg store reset`: drive keeps its own store and has no such command.

- **Cursor lists page.** `files list`, `comments list`, `permissions list`, `revisions list`, `shared-drives` and
  `documents history` answer a list of Google's rows with `page.mode: "cursor"`, `page.next_cursor` set from
  Google's `nextPageToken`, and a `page.next` step; before, the whole Google response came back as one item and the
  token was never reported. An unfinished Google search is named in `missing`.
- Every command builds its answer with cli-core's `itemOf`/`listOf` instead of drive guessing the shape, and prints
  through `renderAnswer`. `memories search` is a list (hitting its 200-candidate cap sets `meta.truncated`).
  `documents history` drops its `file_id`, `source` and `coverage` wrapper. `catalog list`, `catalog search` and
  `notes list` add a `page.next` step when more remain. In a terminal, a command prints its item or items, not the
  whole envelope, and a next-page hint goes to stderr.

## 0.7.0 — 2026-10-14

- Command effects distinguish Google-only reads from cached reads. Handwritten Google reads now
  agree with generated methods (`remote: read`, `local: none`); account-free discovery/completion
  declares no data access. Sync, cached reads and local writes retain their effects and guards.
- JSON selection uses the catalog view's own fields, including `name` and `parents`, and checks
  returned provider fields before printing. Writes without declared output fields refuse selection
  before acting. The shared SDK owns parsing and validation; provider adapters declare their view.
- **`--json=id,title` keeps only those fields** of the answer's item or items, in JSON and JSONL, as tg and max do.
  A field the answer does not have is refused with the fields it has. Adopts cli-core 0.278.0.
- Clarify contract-3 output, page/JSONL metadata and interrupted-sync recovery in the import
  guide; refresh developer alignment and testing notes to distinguish current pins, previous-store
  fixtures and published-package acceptance.

## 0.6.0 — 2026-10-14

- **An interrupted first folder walk resumes.** `sync` saves the walk as it goes (`walk.json` beside the sync
  state); the next run lists only the folders it had not reached, with the change token taken before the walk.
  `sync --rescan` starts the walk over.
- **Sync state is saved every 25 files or 2 seconds**, not after every file, so a large profile no longer rewrites
  its whole state per file. A cancelled or failed sync still saves what it finished; a killed one redoes at most
  one batch. The 10,000-entry limit stays: the plan still holds every entry in memory and in one state file.
- **Commands say what they touch (breaking).** `commands --json` (contract 3) replaces `mutates`, `local` and
  `operation_id` with `effects: {remote, local}` (`none`, `read` or `write`) and `api_operation`. `--dry-run` previews
  and `mcp --tools` show `effects` too. MCP tools that read only local data no longer claim to reach the network.
- **Errors say whether a retry is safe.** `retry: {safe}` is judged from the failed command's effects: a transient
  failure of `documents get` is safe to retry, the same failure of `files copy` is not.
- **`search` and `notes list` page with `--page` (breaking).** `--offset` is gone; a list's `page` says
  `mode: "page"` and gives `next_page` when there is more. Every answer carries `meta.complete`. `--jsonl` prints one
  `{"type":"item","data":…}` line per item, then a `{"type":"end",…}` line.
- **`--agent-json` is gone (breaking).** MCP answers always show control and direction characters visibly; `--json`
  keeps text as it is.
- `folders remove` no longer returns a `next` sentence; its help says the next sync drops the folder's documents.
- Adopt cli-core 0.275.0 and cli-base 0.28.2.

## 0.5.0 — 2026-10-14

- **JSON contract 2 (breaking).** Command answers use `item` or `items`/`page` plus `meta`, with snake_case keys. Search passages are under `item.hits`; sync/status results are under `item`. Discovery retains the shared `commands --json` format and advertises contract 2. Provider metadata, JSON Schemas and user dictionary keys retain their vocabulary. MCP returns the same envelope without an extra `result` wrapper.
- **Existing settings migrate safely.** Read configuration through cli-core's shared loader. Old camelCase settings, including AI model URLs and Drive controls, move to snake_case once, retaining file permissions, profile names, permission paths and model-purpose names. Conflicting aliases are refused without rewriting. Existing camelCase `config set` spellings remain accepted as aliases.
- **MCP arguments are validated and audited by Drive.** Bad types, missing fields and unknown arguments return field-specific `validation_error` replies instead of SDK text. Calls are logged through the shared store without argument/response bodies. A failed audit write cannot hide a completed operation's result.
- Adopt cli-core 0.268.0 and cli-base 0.27.2, preserve shared error reasons/details through `failureContext`, and update the search adapter to the shared snake_case result fields.

## 0.4.0 — 2026-10-14

- **Drive images found by what they show.** With `drive <profile> config set pictureSearch true`, sync downloads each
  image file (up to 25 MB, only where Google allows downloads), gives it a picture vector with the local model and
  keeps no copy of the file. Sync counts them in `pictures`. `search` adds a `pictures` list (`ref`, `score`, `title`,
  `source_url`) next to `hits`; queries must be in English. A missing model is reported once as `pictures_skipped` and
  does not fail the sync. Off by default. Runs on cli-core 0.265.0 and cli-base 0.27.1.

- **`drive sync` states its 10,000-entry cap, and its errors say what works.** The help, README and usage guide now
  say one sync reads at most 10,000 entries under the chosen folders and 10,000 changes. Past the change-feed cap the
  error no longer just says "retry with --rescan": it says a rescan works only while the folders hold at most 10,000
  entries. Past the folder cap it says to choose fewer or smaller folders.

- **Offline file and folder catalog.** Sync stores metadata and parent relationships in the shared database for every selected file/folder, including unreadable formats and pending content. `catalog import` backfills the saved checkpoint without Google; `catalog list`, `show`, `search` and `tree` browse it offline. Filter names, MIME types, observed owners/editors and local tags. Folder tags, notes and relationships reuse existing knowledge APIs; metadata refresh preserves indexed text and stable references.

- **One error handler, cli-base's.** A failure prints one error object on stderr,
  `{"error": {"code", "reason", "message", "param"?, "details"?}}`, or a `✗ message` line at a terminal. A crash
  that is not a known failure is `internal_error` with reason `command.crashed` and exit code 1, in place of
  `provider_error`; its own text is never printed. The new `--debug` flag adds the whole record, with the cause and
  the stack. Each failure drive raises names a registered `reason` (`policy.denied`, `sign-in.expired`,
  `document.not-imported`, …), and `details` keeps only the keys registered for it: they are now under
  `error.details`, not beside `code`. MCP tools return the same object as `structuredContent`.
- **drive's own JSON keys are snake_case.** `session list` `selected_folders`; `session end` `signed_out`,
  `cached_data`; `session start` `signed_in`; `status` `selected_folders`, `last_sync`, `remote_checked`;
  `documents list` and `documents show` file fields `modified_at`, `can_download`, `created_at`, `drive_id`,
  `last_modified_by`; `--dry-run` `dry_run` and `body_provided`; `api show` `request_schema`; `documents history`
  `file_id`; `memories search` `candidate_limit_reached`; `identities list` `google_id`; `memories extract`
  provenance `file_id`; `mcp --tools` `input_schema`; `commands --json` `global_options`, `inherited_options`,
  `exit_codes`, `operation_id` and `takes_value`, with its `contract` raised to 1. Google's own answers (`api`,
  `files`, `comments` and the rest) keep Google's names.
- **drive runs on `@wirecat/cli-base` 0.27.1 and `@wirecat/cli-core` 0.265.0**, the renamed `@wirecat/cli-messaging`.

- **Files drive cannot read are found by their name.** A scanned PDF, an image, a Slides deck, a file Google
  restricts for download or a file over the text limit is now saved with its name, type, size, owners and link, and
  no text, instead of being left out of the index. `search` matches the words in its name; the hit has `not_read` with
  the reason (`null` for a file drive read), so an agent opens `source_url` instead of quoting text that is not there.
  `drive sync` reports a `names_only` count beside `saved`, `documents show` shows `not_read`, and the `skipped` list
  still says why. Trashed or removed files leave the index as before, and the next sync replaces an entry with the
  full text once drive can read the file. Files skipped by an older version are saved by name when they change or on
  `sync --rescan`.

## 0.3.0 — 2026-10-13

- **The local search models live in the WireCat folder.** drive now runs on `@wirecat/cli-messaging` 0.258.0 and
  `@wirecat/cli-base` 0.24.0, which keep the shared models in `~/.local/share/WireCat/models/` (Windows:
  `%LOCALAPPDATA%\WireCat\Data\models\`). `WIRECAT_STATE_DIR` moves that folder and replaces
  `CLI_COMMON_CACHE_DIR`, which is no longer read. drive does not move models from `~/.cache/cli-common/models`
  itself; tg, max and memo do on their first start after their upgrade. drive's own database, `drive.db`, does not
  move.
- **`commands --json` names exit code 1 `internal_error`**, in place of `generic_failure`.
- **The write journal (`sends/<profile>.jsonl`) writes cli-base's log record**, naming drive and its version.
  Lines written before are still read.
- **Command names follow the shared WireCat standard; the old names are gone.** `links` is `relationships`,
  `people` is `identities`, `facts accept` is `facts confirm`, `models configure` is `models set`, `api methods` is
  `api list` and `schema` is `api show`; the `memos` alias of `notes` is removed. Paging flags are `--cursor`
  (was `--page-token`), `sync --limit` (was `--max`), and `files move --parent` / `--old-parent` (were `--to` /
  `--from`). Arguments have one name per thing: `<document>`, `<folder>`, `<note>`, `<memory>`, `<fact>`,
  `<person>`, `<comment-id>`. MCP tool names follow (`drive_relationships_list`, `drive_api_show`, …). Every
  command, argument and option has help text, and every command lists examples in `--help` and `commands --json`.
- **Sheets, PDFs and Office files are searchable.** `drive sync` exports native Google Sheets as `.xlsx` and reads
  every sheet, and reads uploaded PDF, Word `.docx`, Excel `.xlsx`, CSV and TSV files with the shared document
  readers. `documents show` lists each sheet as a heading; a row reads as `Row 2: Column: value`. A scanned PDF without a
  text layer, a Sheet over Google's 10 MB export cap and a file over 50 MB are skipped with that reason. Files
  that an older version skipped only for their type are read on the next sync. Adds `unpdf` and `mammoth`.
- **Longer files are imported, and the limit is a setting.** A file's text may now be up to 2 000 000
  characters (was 200 000), the most the document readers return; text that reaches the limit is skipped, never
  stored cut off. `drive <profile> config set maxTextChars <n>` lowers it for a profile or, with `--defaults`, for
  all. A file skipped for its length, including by 0.2.0, is read again on the next sync once the limit allows it.
- **`drive commands --json` prints the shared document shape.** The answer is `{ cli, version, contract,
  description, globalOptions, commands, exitCodes }`, the same as tg and max; `commands <path>` adds `scope` and
  `inheritedOptions` and puts the one command under `commands`. The old `items` field is gone.
- **Files the local store refused are retried after an upgrade.** When the shared store rejects a file's text, the
  skip says so and the file is read again on the first sync after drive is upgraded, without `--rescan`.

## 0.2.0 — 2026-10-12

- **Facts are their own thing, as in the shared store.** `drive facts add|list|show|accept` keep what happened —
  a fact, statement, question, decision or promise — on a document; yours is accepted at once. `memories
  extract --save` saves the facts it finds as proposed facts and the rest as memories. A memory's kind is
  summary, digest or preference (default summary): `--kind fact` is gone, and memories of kind fact saved by
  0.1.0 show under `facts list` after the shared store upgrades. `documents context` lists the facts too.
  Agents over MCP can list and read facts, not add or accept them.
- Built on the shared framework under its new name, `@wirecat/cli-base` 0.21.0, and `@wirecat/cli-messaging`
  0.253.0 (from 0.231.0); an install holds one framework copy.

## 0.1.0 — 2026-10-11

- Import selected Google folders recursively, including native Docs across tabs and uploaded Markdown/TXT.
- Keep searchable text, source identity, selected metadata, Markdown/JSON snapshots and resumable sync checkpoints locally.
- Search by words and local tags, optionally prepare local embeddings, and read imported sources without Google access.
- Attach local tags, notes, editor identities, person/project links and evidence-backed memories to documents.
- Preview optional AI memory extraction through the shared provider setup, validate supporting quotes and mark memories stale after source changes.
- Read and manage Drive files, folders and native Docs through the official clients, with 68 generated API methods and optional activity history.
- Require explicit account profiles, separate OAuth grants from command permissions, and provide structured output, offline/dry-run modes, completion and local MCP.
- Install compiled JavaScript through npm; use the shared WireCat validation, package acceptance and MAX release workflow conventions.
- Sign in with WireCat's included Google Desktop application, or select your own OAuth client with a file or environment settings; keep private user tokens in local credential storage.
