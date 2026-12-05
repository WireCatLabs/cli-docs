# How a tool's docs are laid out

Every tool in the portal has the same pages, at the same addresses, in the same sidebar groups. A
reader who knows where something is for `max` knows where it is for `tg`, and so does an agent.
A tool without a page leaves it out; it does not invent a near-synonym.

The pages live in the tool's own repository, in `docs/`. The portal copies them at the tool's
reviewed release tag pinned in `tools.json` ([plan](https://github.com/WireCatLabs/cli-private/blob/main/archive/public-repo-workfiles/cli-docs/docs/plans/2026-10-01-portal-v1.md), private).
Read [AUTHORING.md](AUTHORING.md) before drafting: every guide begins with its use case and reader result.
A reviewed documentation-only `guideRefs` override imports one page from a full immutable commit;
its runtime facts must remain compatible with the pinned release. Its GitHub source link uses that commit.

When a released guide contains incorrect command syntax, a reviewed correction in
`scripts/docs-corrections.json` can use `phase: "before-translation"`. Translation checks then preserve
the corrected source and locale syntax. Source fingerprints still identify the untouched released
page. Every correction must match exactly once; stale or ambiguous corrections fail. Corrections
without this phase retain their existing presentation-after-validation behavior.

A tool explicitly marked `distribution: "source"` is installed from its repository, not npm.
It pins a full reviewed commit in `docsRef`; source sync and offline command capture use that same
commit. The overview and installation disclose the source/client prerequisites. This mode does not
certify an npm release and does not change release gates for published tools. Source tools can omit
changelog from their sidebar until there is a release to document.

A tool's `name` is its docs address (`/docs/<name>`) and, by default, its command. When the command differs,
`command` names it: linear-cli's command is `lnr`, and its pages stay at `/docs/linear`. The command contract and the
example checks use `command`.

Some pages are written on this site, not in a tool's release: the comparison (`compare`, every tool)
and the guides that cross tools (`email` in Mail, `meetings` in Zoom). `siteOwnedPages` in
`scripts/localize.ts` lists them, with the sidebar page each follows. Their sources are
`translations/pages/<tool>/<slug>.<lang>.md`; sync copies them into the tool's section and its sidebar.
Add a page there, not in the tool's repository.

## The pages

One file per page, `docs/<name>.md`. Each page answers one question, and it is opened for a task,
not read in order.

### Start

- `index.md` — what the tool is, who it is for, one minute from install to the first useful
  result, and where to go next. Short: a reader decides here whether to go on.
- `installation.md` — requirements, install, where files go, shell completion, update, removal.

### Guides

- `usage.md` — the tool in daily use: profiles, reading, writing, output for scripts and agents.
- `sessions.md` — login, profiles, where the credentials live, how to forget them.
- `archive.md` — the local copy: what is kept, keeping it current (`serve`, `watch`), search,
  export, how long it lives.
- `mcp.md` — the MCP server for clients without a terminal: connecting, what it can do, what is
  off until turned on.
- `attachments.md` — sending, downloading and reading file content; format support, agent OCR,
  explicit API extraction and searching the indexed result. Voice transcription has its own row.
- `search.md` — everyday message search: words, people, chats, dates, files, links, tags, saved
  searches and counts. No internals.
- `topic-search.md` — conversations for a non-technical reader: building, embedding, searching by
  meaning, freshness, and what a remote model sends.
- `query-language.md` — the search reference: fields, operators, presets, limits, the JSON answer.
  The technical page on how search works is shared: `content/docs/search-architecture.mdx`.
- `recipes.md` — whole tasks for an agent, each one copyable.
- Pages only one tool has, named after what they cover — today `bot.md`, `groups.md`, `remote.md`
  (max); `how-it-works.md`, `notes.md`, `tags.md`, `people.md`, `mail.md`, `tasks.md` and
  `memories.md` (memo).

### Reference

- `commands.md` — every command, option and exit code. **Generated** from the program, never
  edited by hand.
- `configuration.md` — every setting and environment variable, and the order they are resolved in.

### When something goes wrong

- `diagnostics.md` — what a command did: tracing, recorded runs, and what a record never holds.
- `troubleshooting.md` — by symptom: what is on the screen, and what to do.
- `security.md` — what reaches the disk and the network, and what never does.

### Project

- `changelog` — from `CHANGELOG.md` at the repository root; not a file in `docs/`. The portal publishes an
  npm tool's changelog under Project even when `meta.json` leaves it out, because the release-note gate reads it.
- `roadmap.md` — what is planned, what is not.

## `docs/meta.json` — the sidebar

The tool owns its sidebar. `docs/meta.json` lists its pages in order, grouped as above:

```json
{
  "title": "max",
  "pages": [
    "---Start---", "index", "installation",
    "---Guides---", "usage", "sessions", "archive", "bot", "groups", "mcp", "remote", "recipes",
    "---Reference---", "commands", "configuration",
    "---When something goes wrong---", "diagnostics", "troubleshooting", "security",
    "---Project---", "changelog", "roadmap"
  ]
}
```

The format is Fumadocs' own ([page tree](https://fumadocs.dev/docs/page-conventions)), so the
portal reads it as it is. Adding a page is one pull request in the tool's repository; the portal
does not change.

## Rules a check enforces

- Every page in `meta.json` exists, and every `docs/*.md` is in `meta.json` — nothing is lost or
  orphaned.
- The required pages are present: `index`, `installation`, `usage`, `commands`, `configuration`,
  `troubleshooting`, `security`.
- A page outside the list above is one only that tool has, and is named for its subject.
- `commands.md` is generated and unchanged by hand.
- Each page starts with a single `# heading`, which becomes its title.
- `docs/README.md` stays the index for contributors, and `docs/dev/` stays out of the portal.

## Language

Each tool writes its pages in one language. The portal records which in its own `tools.json`, not
in `meta.json`, whose keys are Fumadocs' and none of ours. The portal shows the pages in every
interface language using reviewed files in its own `translations/{tool}/` directory. They are
installed after sync, with per-locale source fingerprints and checks that preserve command examples,
inline literals, heading structure and link destinations. Released originals stay in ignored
`content/upstream/`. Portal start pages and reviewed source corrections are kept separately.


## Portal command presentation

The release-owned `commands.md` remains the complete source and Markdown reference. After
localization the portal derives `commands-personal`, `commands-bot`, `commands-admin` and `commands-setup` pages
from those same sections. The `/commands` HTML route is a lightweight choice of references;
existing command hashes redirect to their partition. Edit native commands at the source, not
these derived files. Shared global options and exit codes appear in every part.
In the sidebar, Commands is a folder holding these parts. Every tool's Commands page opens with a short
"How commands work" section owned by `lib/command-rules.ts`; keep its facts in line with the released reference.

## Task presentation beside released references

The usage, bot, groups and rankings routes have a portal-owned task layer in `lib/reader-guides.ts`, rendered
by `components/reader-guide.tsx`. Personal account, bots and administration are separate existing
page homes, linked through a role navigation. `lib/role-guides.ts` owns role tasks;
`lib/report-tasks.ts` owns report requests, example tables and checked commands.
The full reviewed native guide is visible below the reader tasks, without a closed disclosure.
Existing native anchors remain available. Markdown prepends the same task data and keeps all
native reference text; source imports and release fingerprints remain unchanged.

Title, description and sidebar labels use the task layer where supplied. To edit a reader task,
change that layer; to change command behavior or native syntax, use the owning repository and
reviewed source workflow. Explicit editorial errata remain in `scripts/docs-corrections.json`.
