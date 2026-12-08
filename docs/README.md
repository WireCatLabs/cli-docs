# Documentation index and ownership

The active page-by-page content plan is [reader documentation refresh](https://github.com/WireCatLabs/cli-private/blob/main/archive/public-repo-workfiles/cli-docs/docs/plans/2026-10-08-reader-documentation-refresh.md) (private).

Start with [authoring rules](AUTHORING.md), the [approved terminology](TERMINOLOGY.md) and
the [PR and release review workflow](REVIEWING.md) before writing or reviewing a page. The
[documentation system plan](https://github.com/WireCatLabs/cli-private/blob/main/archive/public-repo-workfiles/cli-docs/docs/plans/2026-10-07-documentation-system.md) (private) records the manual baseline,
implementation order and validation gaps. [STRUCTURE.md](STRUCTURE.md) defines tool page files
and sidebar rules; [DESIGN.md](DESIGN.md) covers presentation.

[TOOLING.md](TOOLING.md) explains source packs, strict command/reference coverage, spelling,
Mermaid diagrams and the isolated CodeWiki comparison. Task mappings live in `tasks.json`.
Open work is in [the backlog](dev/BACKLOG.md).
Site analytics (PostHog setup and reading traffic, search and conversion data) are in
[POSTHOG.md](POSTHOG.md) and [ANALYTICS.md](ANALYTICS.md).

This is the maintainer index, not another public user guide. It identifies existing homes for
reader questions so authors can improve them instead of creating overlapping pages.

## Reader path

Start here → install and connect → first useful task → the next task or relevant help.
Readers can enter through search at any point; every page must orient them independently.
Keep references and technical explanations reachable without placing them ahead of first use.

## Shared pages

Paths below are relative to `content/docs/`; each has English, Russian and Spanish variants.
These pages and shared interface/Markdown behavior belong to this repository.

| Reader question | Current home | Page job | Next editorial action |
| --- | --- | --- | --- |
| Where do I start? | `index.mdx` (Getting started) | Getting started | Check claims and scope against both reviewed releases |
| What is WireCat, how do its parts fit and where is it going? | `overview.mdx` | Explanation | Keep each layer's "works today" in step with wcat, Desktop and the roadmap; link details, do not repeat features |
| Where do the tools run and what does setup involve? | `installation.mdx` | Setup explanation and tool-guide hub | Explain runtime, source connection, data preparation and agent access; keep exact installation in tool guides |
| Why does my agent not see the tool? | `agents.mdx` | Setup/recovery | Preserve the “usually already connected” distinction |
| What should I ask first? | `first-tasks.mdx` | Tutorial/task hub | Pilot catch-up, older-history search and draft workflows here |
| What do my accounts know about a person? | `people.md` | Task guide | Review source and data boundaries |
| How do I tell agents who I am and which company is mine? | `your-data.mdx` | Task guide | Keep Desktop labels and the `wcat owner` and `files` commands in step with their releases |
| How should I connect documents, people and work? | `organize.md` | Explanation and worked task | Distinguish tags, notes, memories, projects/tasks and source-folder scope |
| How do I find a message or agreement? | `search.mdx` | Task guide | Lead with an agent request; keep terminal syntax optional |
| How do I keep track of what waits on me in my chats? | `tasks.md` | Task guide and explanation | Keep planned sections marked until cli-core ships them |
| How do I recover a meeting decision and connect it to other sources? | `zm/meetings.md` (Meetings, written on this site) | Task guide | Keep participant identity, project links and cited findings explicit |
| How do I make Yandex Telemost's emailed meeting notes searchable as meetings? | `telemost.mdx` | Task guide | Keep in step with mail-cli's `meeting-notes` rule and Yandex's notes conditions |
| How do I keep my Google Meet calls and transcripts so my agent can search them? | `google-meet.mdx` | Task guide | Keep in step with gcal's `meetings` commands and Google's 30-day and transcript limits |
| How do I make my Markdown notes or Obsidian vault searchable by my agent? | `markdown.mdx` | Task guide | Keep in step with memo's `folders` and `notes` commands and its readable file types |
| How do I connect a browser AI app? | `agents.mdx` (Use from web or mobile) | Connection guide | Preserve current web setup instructions |
| How do I ask for a useful result? | `prompting.mdx` | Task guidance | Cross-link to worked examples instead of duplicating dialogues |
| How do I review a reply in my messaging app or use an auto-reply template? | `drafts-and-templates.mdx` | Task guide and explanation | Keep template facts in step with the tools' auto-reply guides |
| What does WireCat enable with my agent and sources? | `features.mdx` | Project capability orientation | Lead with messages and source-backed context, then people, notes/files, bots, groups and control; link tool-specific operations |
| Where else can I get a tool's skill? | `agents.mdx` (Where to get WireCat skills) | Reference | Mark directories "coming soon" until each one lists the skills |
| Which connection does my AI app need? | `agents.mdx` (MCP and skills) | Explanation/setup | Explain the decision before client configuration |
| How do I discover a bot method? | `bot-api.mdx` | Reference orientation | Link messenger-specific bot prerequisites and use cases |
| What can read or change my data? | `security.mdx` | Explanation | Lead with user decisions, then verified detail |
| Can I try search without connecting? | `search.mdx` (Try it with sample messages) | Interactive explanation | Keep sample behavior and limitations accurate |
| How do the tools work internally? | `architecture.mdx` | Technical explanation | Trial beautiful-mermaid on one existing diagram |
| What do tests prove and how can I repeat them? | `testing.mdx` | Technical explanation | Keep evidence and reproduction paths aligned with cli-testing and owning repositories |
| How do search and conversation processing work? | `search-architecture.mdx` | Technical explanation | Reconcile playground description; keep source/release boundary |
| How are tasks stored and how are duplicates found? | `tasks-architecture.mdx` | Technical explanation | Move planned sections to current behaviour as cli-core ships them |
| What sources and integrations come next? | `roadmap.md` | Planned work | Keep planned items separate from available features; update when a source ships |
| How do I check questions and activity in my group? | `group-analytics.mdx` (Group admins) | Task guide | Start with a request and sources; inspect coverage before changes |
| How do I get a full report on a Telegram channel? | `group-analytics.mdx` | Task guide | Recipe with an example report; privacy of readers before publishing |
| What does a channel report look like? | `group-analytics.mdx` (Example channel report) | Example | The full example report, rendered inside the docs layout; readers counted, never named |
| How do I set up Beeline Cloud PBX? | `beeline.mdx` | Task guide, in Russian only (`contentLanguage: "ru"`, no `.ru`/`.es` files: every locale shows it with a note) | Check facts against the beeline-cli repository; add a translation only if the owner asks |
| How do I save or override settings? | `configuration.mdx` | Configuration guide | Explain when settings matter and how to verify the effective value |
| What may the agent change? | `configuration.mdx` (Permissions) | Access guide | Distinguish terminal confirmation, MCP permissions and app approval |
| Which account or bot will run the task? | `configuration.mdx` (Profiles and bots) | Account selection | Explain named profiles before configuration syntax |

## Messenger pages

WhatsApp uses the same release-owned page structure as Telegram and MAX. The portal owns its reader overview and
installation path, with EN/RU/ES guides and the same partitioned command reference. Personal device linking and
Cloud API business-number bots have separate setup paths; the shared command catalog also includes unsupported
WhatsApp paths, which are explained in its guides.

Google Drive uses the same source-owned structure under `drive/`, pinned to its reviewed npm
release. The portal owns its overview (`translations/overviews/drive.*.md`), as for Notion. Its compact reader path
is overview → installation → usage/search/recipes; configuration, security, troubleshooting and generated commands
remain discoverable references.

Google Drive, Notion, Yandex Disk (`ydisk`, from its repository) and the site-owned `markdown.mdx` (Markdown
folders and Obsidian vaults, read by `memo`) sit in the Documents & files group of the sidebar (`toolGroups` in
`lib/docs-sidebar-tree.tsx`). Their URLs do not change.

Zoom uses the source-owned structure under `zm/`, pinned to its reviewed npm release. It is listed
immediately after Google Drive under Tools. The shared Meetings guide is written on this site and lives in the Zoom tab at
`zm/meetings` (it was `/docs/zoom`; a stub redirects). It covers source-backed context across tools. Setup, Zoom permissions, archive behavior
and exact commands belong to the Zoom guides.

Memo uses the same structure under `memo/`, pinned to its npm release in `tools.json`. It replaced
the single shared "Notes and files" page at the same address; the shared sidebar keeps a "Notes and
files" link to it. Memo is not a messenger (`isMessenger` in `lib/shared.ts`), so its installation
page gets no messenger login guide and the shared installation page shows it as a link.

Each row applies to `tg` and `max` where supported. Public addresses remain
`/{lang}/docs/{tool}/{page}`. The owning source is `docs/{page}.md` in `tg-cli` or `max-cli`,
except changelog, which comes from the root `CHANGELOG.md`. Translations live here under
`translations/{tool}/`; concise tool entry pages live under `translations/overviews/`.

| Reader question | Page | Job |
| --- | --- | --- |
| Where should I start with this messenger? | `index` | Messenger entry point |
| What are the install/update options? | `installation` | Tool installation details |
| How do I log in, switch accounts or log out? | `sessions` | Account/session guide |
| How do I read, send and work with my account? | `usage` | Daily-use guide and task sections |
| What history exists locally and how do I get more? | `archive` | Storage, coverage, fetch/export guide |
| How do I search messages? | `search` | Search guide and language-reference entry |
| How do I run a bot? | `bot` | Bot setup and operations |
| How do I manage a group? | `groups` | Group tasks and capabilities |
| How do I connect this messenger through MCP? | `mcp` | Tool-specific MCP contracts/settings |
| How do I connect an AI app to another computer? | `remote` | Remote connection guide |
| How do I repeat or schedule a whole task? | `recipes` | Automation/task recipes |
| What is the exact command or option? | `commands` | Generated command reference |
| How do I inspect or change a setting? | `configuration` | Settings guide/reference |
| What did a failed command do? | `diagnostics` | Diagnostic evidence guide |
| How do I recover from this error? | `troubleshooting` | Symptom-based recovery |
| What is specific to this messenger's data/access? | `security` | Messenger-specific security |
| What changed in a release? | `changelog` | Release reference |
| What is planned? | `roadmap` | Planned work, distinct from supported behavior |

The exact inventory is resolved from the reviewed releases and `meta.json`, not this table.
Required page and sidebar validation already exist in cli-base and sync. New page types must
retain one owning source and corresponding locale/Markdown behavior.

## Manual task coverage baseline

“Present” means a task has a current home, not that every step has been executed or certified.
This baseline comes from local page inspection on 7 October 2026, before generator runs.

| User task | Current homes | Coverage judgment | Planned improvement |
| --- | --- | --- | --- |
| Connect an account and get a first answer | Installation, agents, first tasks | Present | Reader task and first-success checks |
| Catch up and see who needs an answer | First tasks, usage, recipes | Present across several pages | Clarify hub versus walkthrough versus automation |
| Find a decision in older messages | First tasks, archive, search | Present | Check data coverage/recovery before grammar detail |
| Prepare for a meeting | First tasks, prompting | Present | Keep one worked example; link shorter prompt guidance |
| Draft and send replies | First tasks, prompting, usage, configuration | Present | Check draft/approval/send result and permission boundaries |
| Voice notes, files, export, reminders | Prompting, usage, archive, recipes | Present as sections | Rank by task usefulness; split only if navigation needs it |
| Bot/group management | Bot API, tool bot/groups pages | Present | Keep bot and personal-account prerequisites explicit |
| Fix setup, missing history or command errors | Installation, troubleshooting, diagnostics | Present | Review incoming task links and recovery success checks |

Command-reference completeness, valid examples and useful task coverage are separate measures.
A command can have exact reference coverage without needing its own tutorial. The next phase
will compare the release command trees to references and authored examples, then map important
command families to these task homes. Do not infer coverage percentages from prose mentions.

## Before adding a page

Identify the distinct user question, existing closest home, evidence, source owner, inbound link,
expected result and next destination. If these do not justify a standalone page, improve the
existing section. Record a gap as “needs a clearer example/link/explanation” when that is the
actual problem; “no separate page” is not itself a gap.
