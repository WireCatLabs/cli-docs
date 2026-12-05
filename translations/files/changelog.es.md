---
title: "Historial de cambios"
---

Cambios destacados de `@wirecat/files-cli`, con una sección por versión, de la más reciente a la más antigua.

Las notas técnicas exactas de las versiones se conservan en inglés. Las instrucciones de uso están traducidas en sus guías.

## 0.6.10 — 05.12.2026

### Fixed

- **A busy store is reported as `store.busy`, not as a bug.** When another tool held the store past the 5 s wait, a
  step of `files sync` (such as "notes by meaning") failed as `command.crashed`, "this is a bug". It now fails as
  `store.busy`, so `wcat sync` can leave the step for its next timer run.

## 0.6.9 — 05.12.2026

### Fixed

- **`files sync` no longer fails on a tag too close to one you have.** A note tagged `#budgets` beside notes tagged
  `#budget` made the whole sync fail with `tag-review.required` and exit 1, on every later sync too, though the notes
  were stored; the tags of the notes after it were not stored at all. Now the note is stored with its other tags,
  the close tag is not created, and the sync succeeds. The report names it (`tag not added: budgets in … — too close to
  the tag budget`; `tags_held` with `--json`) on each sync until the file changes it. Tags that differ only by case,
  `#Budget` and `#budget`, were already one tag (cli-core 3.13.0, cli-base 3.2.8).

## 0.6.8 — 04.12.2026

### Fixed

- **`files sync` says how to read a PDF it skipped offline.** The PDF reader installs on first use; on a computer
  that could not reach npm, `files sync` listed each PDF as "needs the `unpdf` reader" and named no fix. It now says
  the reader could not be installed now and to run the same command once the computer can reach
  registry.npmjs.org, as the other WireCat tools do.
- **An `.xlsx` written by openpyxl is read** (cli-core 3.12.10): its worksheets, named from the package root, were
  refused as outside parts, so `files sync` and `files sources add` skipped the workbook.

## 0.6.7 — 04.12.2026

### Added

- **`files import --transcribe` follows WireCat's shared transcription setting.** With nothing set, recordings are
  still heard on this computer. If you already chose a service for every WireCat tool with
  `wcat models speech set openai`, files now sends recordings' audio there too, and the run says where on stderr
  before the first piece leaves. A refused key, no credit left or a service out of reach stops the import and names
  the fix, keeping the recordings already heard. `--dry-run` never calls the service; `--offline` is refused with the
  way back, `wcat models speech set local`. See
  [A transcription service you chose](./import.md#a-transcription-service-you-chose).

## 0.6.6 — 03.12.2026

### Fixed

- **Uses `@wirecat/cli-core` 3.12.0 and `@wirecat/cli-base` 3.2.5.** The store moves to version 89, which adds
  notifications, so `files` keeps reading a store that another WireCat tool on 3.12.0 has already moved. A sync run by
  WireCat Desktop prints its progress, which Desktop shows. A note has one more field.

## 0.6.5 — 03.12.2026

### Fixed

- **`files sync` no longer fails after 30 s on a fresh store.** Its default limit is now 5 minutes, and embedding stops
  before the limit (or before `--timeout`), keeps what it did and leaves the rest for the next sync.

## 0.6.4 — 03.12.2026

### Fixed

- **The agent skill's description sends reads to wcat.** It keeps adding, syncing and importing folders and writing
  the owner's notes for `files`, and says to find or read what a note or document says with `wcat search all` first;
  `files search` is the fallback when wcat is not installed.

## 0.6.3 — 02.12.2026

### Fixed

- **Times show in your own time zone, with the offset** (cli-core 3.9.0, cli-base 3.2.1). Text lines print a time as
  `2026-01-15 00:30 +01:00` instead of UTC with no mark, and `--compact` rows give the whole date with its year. A
  `--json` answer keeps every UTC field and adds `<field>_local` beside it, with the zone in `meta.timezone`. The first
  `--help` screen is shorter and points agents to `files skill show` first.

## 0.6.2 — 02.12.2026

### Added

- **`files import <folder> --subject <ref>`** ties a folder of documents to you (`person:me`) or to a company
  (`organization:<id>`): it shows in `wcat owner show` with its path and document count, the account keeps the
  folder's path so it can be read again, and a company's folder becomes a work account of that company. An agent's
  `--subject` is a proposal. See [A folder about you or your company](./import.md#a-folder-about-you-or-your-company).

### Fixed

- **The agent skill starts with `wcat search all`** and follows the typical flow, boundaries and common mistakes.
  Agents search with wcat first and use `files search notes` when wcat is not installed. It no longer sends agents
  to the whole `files commands --json` tree.

## 0.6.1 — 01.12.2026

### Added

- **`files import` names the command that reads a known export.** A Telegram Desktop `result.json`, an `.ics`
  calendar, a `.vcf` and LinkedIn's `Connections.csv` are skipped with `tg <profile> import <file>` or `wcat records
  import … --account import:<name>` as the reason, in place of "no reader" or a records file's refusal. files knows
  them by the start of the file, read on this computer. Other CSVs and a WhatsApp `.txt` are still documents.
  [Exports of other apps](./import.md#exports-of-other-apps).

### Fixed

- **Built on @wirecat/cli-core 3.8.10** (was 3.8.7).
- **`bin/release` follows a published version with a patch.** It stepped a published `x.y.0` to the next minor, so
  after one minor every release was a minor even with only `Added` and `Fixed` entries. Now `0.2.0` on npm is followed
  by `0.2.1`; a break still raises the minor. `bin/release --minor` raises the minor on purpose.

### Security

- **Built on @wirecat/cli-core 3.8.7 and @wirecat/cli-base 3.1.7** (were 3.6.3 and 3.1.4). cli-base 3.1.7's
  cross-spawn 7.1.0 is past GHSA-ghv9-86vm-4v8m (critical). The release audit installs the packed package with npm,
  where a pnpm override does not reach. `files --help` now lists HubSpot among the tools it works with.

## 0.6.0 — 30.11.2026

### Added

- **`files store migrate`, `files store info` and `files store recover`.** A search that finds the local store behind
  this build says to run `files store migrate`, and this CLI had no such command. A damaged store now names `files
  store recover`.

### Fixed

- **Built on @wirecat/cli-core 3.6.3 and @wirecat/cli-base 3.1.4** (were 3.5.1 and 2.1.0).
- **A search never writes to the local store**, so a store this CLI may not write is searched too. A command that
  writes indexes what it stored when it closes the store.
- **The release checks keep passing after 2026-12-11.** cli-base 2.x's audit named shared differences due on
  2026-11-27, which cli-base 3.1.4 has reviewed.
- **Built on @wirecat/cli-core 3.6.3** (was 3.6.0). A read-only open no longer builds indexes, so the first search
  after an upgrade reads the store as it is.

## 0.5.0 — 30.11.2026

### Fixed

- **An agent can open a note by the `ref` a search hit gave it.** Over MCP, `notes show` now takes `ref` in place of
  `note`, as the show commands of cli-core already do. The command line keeps its plain argument. Built on
  @wirecat/cli-core 3.5.1 (was 3.4.0), whose `takesRef` makes this possible.

## 0.4.0 — 29.11.2026

### Fixed

- **Built on cli-core 3.3.0** (was 3.2.0). files' commands, help and answers are the same; the changes in 3.3.0 are
  in messengers, meetings and `search all`, which files does not have. Details in
  [cli-core's changelog](https://github.com/WireCatLabs/cli-core/blob/main/CHANGELOG.md).

### Security

- **Search by meaning no longer lets ONNX Runtime report to Microsoft** (cli-core 3.4.0, was 3.3.0). Microsoft's ONNX
  Runtime runs the meaning models once a meaning model is downloaded (`wcat models download`, for example). Its usage
  telemetry is on by default: on Linux and macOS it kept a device id and an event queue in
  `~/.cache/Microsoft/DeveloperTools/.onnxruntime/` (macOS: `~/Library/Application
  Support/Microsoft/DeveloperTools/.onnxruntime/`) and sent usage events to Microsoft. files now turns it off before
  the runtime loads. A folder written before this release stays until you delete it. Measured before and after in
  [cli-testing](https://github.com/WireCatLabs/cli-testing/blob/main/performance/search/onnx-telemetry/README.md).

## 0.3.0 — 29.11.2026

### Added

- **`notes show --max-chars <n>` reads only the start of a long note.** Without it the whole text comes, as before.
  A cut answer says so in `missing` and `meta.complete: false`, and gets a `show.whole` next step that reads the whole
  note. Over MCP it is `max_chars`.

### Changed — may break callers

- **cli-core 3.2.0.** `files_tools_search` gives at most 5 matches, with full arguments for the first 2 and no
  `output` schema (`schema: true` with an exact name gives it). A match shows `availability` only when the command is
  refused or asks first. An agent's read of notes over MCP leaves out empty fields.

## 0.2.0 — 29.11.2026

### Added

- `files sync` reads scans and pictures by OCR: JPEG, PNG and WebP pictures in a notes folder, and a PDF with no text
  in it once the optional package `@napi-rs/canvas` is installed next to files. The new setting `read_scans` chooses who reads them: `local` (the default, the `tesseract` program on this
  computer), `anthropic`, `openai` or `off`. A picture becomes a note only when OCR finds text in it. A scan kept as
  not read is read once tesseract is installed or another engine is chosen. The sync's report counts what OCR read,
  and `--json` adds `ocr` to each folder and `scans` to the sync
  ([Scans and pictures](./notes.md#scans-and-pictures)).
- Notes folders read `.rtf` and `.odp` files.
- `files import <folder>` reads the same documents as a notes folder: `.doc`, `.rtf`, `.odt`, `.odp`, `.pptx`,
  `.epub`, `.csv`, `.tsv`, `.xlsx`, `.ods`, `.html` and `.htm` besides `.pdf` and `.docx`.
- `notes links show|add|clear`: which imported note file is about a person, as memo had it. `wcat`'s person context
  shows that note.
- `doctor` checks the notes folders again, as memo's did: folders that overlap, a folder that is missing, and a folder
  with no ID. Each is listed under `problems` with the command that fixes it, and `doctor` exits 1.

### Fixed

- A link to a notes folder's sheet, slide deck, web page or picture by its name (`[[budget]]`) finds it, as a link to
  a Markdown note does.
- [Files it can read](./notes.md#files-it-can-read) no longer says search shows PDF page numbers: a hit shows its
  path and the line that holds the words.
- On Windows, `notes show`, `notes links` and the move of the old people-notes map found no note file: a path was
  compared with `/`, so every file was "in no configured folder of notes".
- `doctor` sees that two notes folders overlap also when one of them is missing from the disk and its path runs
  through a link, as `/var` does on macOS.

## 0.1.0 — 28.11.2026

### Added

- Started from `@wirecat/cli-template` 0.38.0.
- `notes`, `folders`, `sources`, `import`, `sync` and `search notes`, moved from memo (`@wirecat/cli-memo` 0.156.0).
- First start copies memo's notes and sources settings, its notes folder state, `people-notes.json` and the OpenAI or
  Anthropic key its sync enriched notes with, from `wcat` or else `cli-memo`, once.

### Changed — may break callers

- The readers `openai` and `anthropic` of `sources suggest` read the shared `models ai` key (service `WireCat`), not
  memo's own `embeddings:<provider>` entry.
- The reader's bot is `files-reader`, and a records import's batch id starts with `files-import-`.

### Fixed

- files no longer carries its own copy of cli-core: built on @wirecat/cli-core 3.0.0 and @wirecat/cli-base 2.1.0,
  needed for WireCat store version 79.
