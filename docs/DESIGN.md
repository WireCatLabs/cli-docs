# WireCat — how the site is laid out

**WireCat — AI Messaging with CLI tools for agents.** One site, `wirecat.dev`, for the owner's
command line tools: today `max` (MAX Messenger) and `tg` (Telegram). It is read by two kinds of
reader, and every page serves both:

- **people** — developers who install a tool and look up a command;
- **agents** — models that read the docs as Markdown, and MCP clients that use the tools.

This page is the design: what pages exist, what each one shows, and the rules behind them. How each
part gets built is in the private plans ([portal v1](https://github.com/WireCatLabs/cli-private/blob/main/archive/public-repo-workfiles/cli-docs/docs/plans/2026-10-01-portal-v1.md),
[landing page](https://github.com/WireCatLabs/cli-private/blob/main/archive/public-repo-workfiles/cli-docs/docs/plans/2026-10-02-landing.md)). The pages inside a tool's section are laid out by
[STRUCTURE.md](STRUCTURE.md).

Status marks: ✅ live · 🟡 planned · ⚪ later.

## The rules behind every page

1. **One home per fact.** A tool's pages live in that tool's repository, `docs/`. The site copies
   them; it never edits them. The site writes the landing page, interface words, and shared guides
   for installation, agent connections and MCP. Tool-specific details stay in the tool's pages.
2. **The site shows what is released.** Pages are copied at each tool's newest release tag, so the
   site never describes a command that is not on npm yet.
3. **Every tool looks the same.** The same pages at the same addresses, in the same sidebar groups
   (STRUCTURE.md). A reader who knows `max` knows where to look in `tg`.
4. **Agents get plain Markdown.** Every page has a Markdown copy, and `/llms.txt` lists them all.
5. **Three languages, including the guides.** Interface and tool documentation are available in
   English, Russian and Spanish. Reviewed translations survive release sync; changes in the source
   require a new review before publishing.

## The map

```text
wirecat.dev/
├── /                              → the reader's language, from the browser                  ✅
├── /{lang}                        the landing page                                            ✅ → 🟡 redesign
├── /{lang}/docs                   getting started: what it is, what it covers, two first steps ✅
├── /{lang}/docs/installation      install and log in: OS and messenger tabs, three steps, access ✅
├── /{lang}/docs/first-tasks       first read-only requests, then longer worked examples        ✅
├── /{lang}/docs/features          feature tables per area, Telegram vs MAX                     🟡 en only
├── /{lang}/docs/agents            Codex, Cursor, Claude Code, Gemini CLI, Hermes                ✅
├── /{lang}/docs/architecture     packages, layers, adapters, store, patterns, limits         ✅
├── /{lang}/docs/security         shared security: store, send guard, MCP, reporting          ✅
├── /{lang}/docs/search-architecture  message/graph/embedding architecture, shared guide       🟡
├── /{lang}/docs/search            search, with an interactive playground on a fictional archive 🟡
├── /{lang}/docs/agents            agent connections: skills, MCP, web and mobile apps           ✅
├── /{lang}/docs/build-create-cli  build a CLI from cli-template: questions, reference tools, upgrade ✅
├── /{lang}/docs/{tool}            the tool's start page (its docs/index.md)                   ✅
├── /{lang}/docs/{tool}/{page}     one page of STRUCTURE.md                                    ✅
├── /{lang}/docs/{tool}/changelog  the tool's CHANGELOG.md                                     ✅
├── /{lang}/blog                   posts, newest first, with a topic filter                    🟡 no post yet
├── /{lang}/blog/{slug}            one post; /{lang}/blog/tags/{id} one topic                  🟡
├── /{lang}/blog/rss.xml           the language's feed                                          🟡
├── /llms.mdx/blog/{lang}/…        the post list and each post as Markdown                     🟡
├── /{lang}/compare                max and tg side by side, from parity.json                   ⚪ IDEA-107
├── /llms.txt                      every page once, as links to its Markdown                   ✅
├── /llms-full.txt                 every page in one file                                      ✅
└── /llms.mdx/docs/{tool}/{page}/content.md   one page as Markdown                            ✅
```

`{lang}` is `en`, `ru` or `es`. `{tool}` is `max` or `tg`; a new tool is one line in `tools.json`.
A line with `"community": true` is an outside tool: the sidebar and `/llms.txt` show it under "Community tools", a
group that appears only while one is listed ([review list](REVIEWING.md#community-tools)). `/llms.txt` gives install
requests for our tools only.
`www.wirecat.dev` answers 301 to `wirecat.dev`.

## The landing page — `/{lang}`

The reviewed `design/landing/g-home*.html` prototypes define the English, Russian and Spanish
landing. The page keeps the purple WireCat mark and pill navigation, dark patterned background,
large condensed headline, install command and documentation CTA, interactive agent demo with
five sessions and replay, a day with an agent, Telegram/MAX tool cards,
all three feature groups, advantages, closing CTA and footer. About is a separate translated
`/{lang}/about` page with project details, custom chatbot/integration information and
the configured maintainer Telegram for enquiries. Header and footer links lead there.

About retains its two-column editorial composition: purpose and services use a heading column
and a prose column; the current tools have documentation links alongside; open-source information
and future plans sit side by side. Columns stack below 48rem. Spacing follows a 48–72px section rhythm.
The introduction describes the broader project; Telegram and MAX are today's tools, with other
messengers, email and knowledge-base integrations (Obsidian and Notion) planned. The tools block aligns
with the page left edge. About enquiries link to `contacts.maintainerTelegram`; public footer contacts
remain configured separately in `site.config.json`. Copy
is maintained in `lib/about.ts` for all three languages. About and landing headings use the selected,
self-hosted Unbounded face; About keeps title case and a compact 28–44px title.

The hero has a connection dropdown for Telegram and MAX. Each option displays its installation
command and copies it on click, with inline confirmation and a link to the matching installation
guide. The standalone agent connection section is omitted. Five-agent and MCP guides remain in
the documentation. Skills installation commands and detailed setup live in the docs.
Landing buttons stay fixed on hover and press, with 180 ms surface-color and shadow feedback.
The connection menu fades in over 140 ms and its chevron rotates to indicate the open state.
Reduced motion removes the menu fade and chevron transition, retaining brief color feedback.
After the interactive scenarios, sections appear in this order: benefits, Telegram/MAX,
why it works, the daily habit, and the closing CTA. The daily habit is four short moments at
08:00, 11:00, 15:00 and 19:00, with one action and result each; it has no duplicate command demos.
The interactive search playground follows the closing CTA. Its multiline query editor offers value suggestions and reversible filters; invalid edits retain the last valid results. Matches and All let visitors filter or browse the sample archive; editing or submitting a query returns to Matches. Suggestions show fields first, then sample values inside a field. Context and cited summaries open from a message. The same component appears in the shared documentation.
Only feature variant 6 is published, with its groups
always open; prototype design switches and hidden experiments are removed.

Each feature group has six cards describing user benefits, without command snippets. Personal
accounts cover unread messages, agreements, search, news, transcription and scheduled sends.
Bots cover broadcasts, personalisation, contextual replies, team notifications, buttons and send
controls; the introduction identifies MAX as the platform supporting these messaging workflows.
Groups cover unanswered questions, membership analytics, discussion review, moderation, summaries
and administration. Semantic discussion review is performed by the agent, rather than described
as a built-in automatic profanity filter. The Russian hero uses a smaller size and an explicit
break before its second phrase to stay on two lines on mobile and desktop.

`node scripts/export-landing.mjs` exports the repository-owned prototypes into `lib/landing/`.
`components/landing.tsx` handles demo sessions, replay, results and clipboard, with event/timer
cleanup on navigation. The first demo renders in static HTML without waiting for JavaScript.
The home layout owns the shared `SiteHeader` and `SiteFooter` for landing and About. The exporter
removes the prototype header and footer from the page body. Both pages share the logo, navigation,
theme switch and language menu; changing language keeps the current page. The shared footer shell
adds 48–72px of space above the footer on landing and About, and 80–128px on documentation pages.
Landing CSS is scoped to `.wirecat-landing`; it cannot restyle documentation after navigation.
Fonts are local source assets with OFL licences in `public/fonts/`; Unbounded supplies display headings in all three languages, at compact responsive sizes. The documentation header uses an animated SVG logo in a quieter purple,
with motion disabled when the reader requests reduced motion.

## A tool's pages — `/{lang}/docs/{tool}/…`

```text
┌────────────────────┬──────────────────────────────────────────┬──────────────┐
│ WireCat     [Telegram / MAX]       [Search] [Language] [Theme]             │
├────────────────────┬──────────────────────────────────────────┬──────────────┤
│ Getting started    │ Using tg                                 │ On this page │
│ Installation       │ [Copy Markdown] [Open ▾]                 │ The first…   │
│ Connect your agent │ ─────────────────────────────────────── │ Reading      │
│ MCP and docs       │                                          │              │
│ v0.21.0 · Changes  │ This page is in English.  (when the      │ Sending      │
│                    │  interface is another language)          │ …            │
│ Start              │                                          │              │
│   tg               │ the page's own text, from tg-cli's       │              │
│   Installation     │ docs/usage.md at the release tag         │              │
│ Guides             │                                          │              │
│   Usage  ●         │                                          │              │
│   …                │                                          │              │
│ Reference          │                                          │              │
│ When something…    │                                          │              │
│ Project            │                                          │              │
│ [Language ▾] ☀/☾   │                                          │              │
└────────────────────┴──────────────────────────────────────────┴──────────────┘
```

- **Top bar** ✅ — Telegram / MAX, search and a language button next to it, at desktop and mobile
  widths. Switching messengers keeps the current section if it exists in both; otherwise it opens
  the target's overview. Changing language keeps the current page. Getting started remains selected throughout the
  shared installation, agent and MCP guides, including in the sidebar.
- **Sidebar** ✅ — the current section title (Telegram, MAX or localized Getting started),
  shared getting-started links, then the tool's own `docs/meta.json` groups. Tool folders carry line
  icons; WhatsApp alone uses its official green mark, because Meta's rules forbid a recoloured one.
  `root: true` from sync still scopes the sidebar to the active tool; the old tabs dropdown is off.
- **The version line** 🟡 — under the switch: the release the pages come from, and its changelog.
- **Page header** ✅ — title; **Copy Markdown**; **Open** (in ChatGPT, Claude, GitHub); the note
  "This page is in Russian/English" in the interface language when the page's language differs.
- **Body** ✅ — the released guide in the selected language, with reviewed corrections. Entry pages
  explain the tool, the current section and the first steps before linking to detailed reference.
  Links to other pages stay on the site; repository links go to GitHub at the release tag.
- **On this page** ✅ — the headings.

Which pages a tool has, and what each answers, is [STRUCTURE.md](STRUCTURE.md): Start (index,
installation), Guides (usage, sessions, archive, mcp, recipes, and pages only one tool has), Reference
(commands — generated, configuration), When something goes wrong (diagnostics, troubleshooting,
security), Project (changelog, roadmap).

## The blog — `/{lang}/blog`

Index: the masthead (title, intro, search), topic pills with counts, then one list of posts — the newest as a
lead story when there are three or more — and the series shelf; widgets on the right. Post: breadcrumb, title,
intro and one meta line (author, date, reading time, languages), the series switcher, "At a glance", the
cover at text width and the text, which fill the main column up to the sidebar; sidebar on the right; share, author, previous/next at the end. "On this page"
folds above the text, and sits in the page margin only on screens at least 110rem wide, so it never narrows the
text. Both pages use the editorial header and footer; the blog adds nothing to them.

**Content.** One folder per post, `content/blog/<slug>/index.md` (`index.ru.md`, `index.es.md`). Three registries
beside the posts own every id a post may name, and the build fails on an unknown one:

| File | Holds | A post names it as |
|---|---|---|
| `tags.json` | topics, with labels per language and aliases (`skills/blog-tags/SKILL.md`) | `tags: [search, cli]` |
| `series.json` | a series' title per language and its parts in order | `series: laptop-search` |
| `authors.json` | name per language, initials, links; role and bio only once the author approves them | `author: <id>` |

Front matter: `title`, `description`, `date`, `tags` (required); `cover` + `coverAlt` (one image per post, shared by
its languages; alt text quoted when it holds a colon), `updated` (only for a real update — the post then shows
it), `author`, `series`, `glance`, `canonical`, `draft`. `glance` is a list of `{ value, label, href }`: the post's
key numbers, `href` the heading they come from (`#act-two-…`, the ids `github-slugger` gives). A post whose `date` is
still ahead stays out of production like a draft (`isPublished` in `lib/blog-schema.ts`). The daily Deploy run (05:17
UTC) publishes it on its date, so a post can be merged days early.

**Components** — `components/blog/`, one job each; reuse them, and add a new one here when you add it.

| Component | File | Shows |
|---|---|---|
| `BlogLayout`, `BlogWidget` | `blog-layout.tsx` | the page frame (main, sidebar, wide-screen margin) and one sidebar block |
| `PostCard` | `blog-card.tsx` | a post as `lead`, `default` or `compact` card; a tag-tinted pattern when there is no cover |
| `BlogMeta`, `BlogTags`, `formatDate` | `blog-meta.tsx` | date, reading time, "Updated" when set, draft badge; topic links |
| `AuthorByline`, `AuthorCard` | `blog-author.tsx` | the author in the meta line; the author box (links to About) |
| `SeriesSwitcher`, `SeriesBox`, `SeriesShelf` | `blog-series.tsx` | a series as dropdown, sidebar box, index shelf — only with two or more parts |
| `Glance` | `blog-glance.tsx` | "At a glance", only when the post has `glance` |
| `BlogToc` | `blog-toc.tsx` | "On this page" (`top` or `margin`), from three headings; Fumadocs' `AnchorProvider` marks the current one |
| `TopicNav`, `TopicCloud` | `blog-topics.tsx` | the eight most used topics and an "All topics" panel; the sidebar cloud |
| `BlogListSearch`, `BlogSearchForm` | `blog-search.tsx` | filters the index list in place (`/` focuses it, `?q=` fills it); the sidebar form that opens it |
| `ShareLinks` | `blog-share.tsx` | copy link, X, LinkedIn, Telegram |
| `FollowLinks`, `ArchiveList`, `NewsletterBlock` | `blog-widgets.tsx` | RSS, Markdown, GitHub, Telegram; months (from two); the newsletter once configured |
| `GitHubIcon`, `TelegramIcon`, `LinkedInIcon`, `XIcon`, `WhatsAppIcon` | `components/brand-icons.tsx` | brand marks Lucide lacks — use these, never a generic icon; WhatsApp keeps its green |

Data helpers live in `lib/blog.ts` (`relatedPosts`, `adjacentPosts`, `blogSeriesOf`, `blogTagCounts`,
`blogArchive`); words in `lib/blog-words.ts`, all three languages at once. Styles: `components/blog/blog.css`,
in the sections its first line lists. A widget with nothing real to show hides; nothing is filled with made-up
data (no "popular posts" until there are view counts).

## For agents

| What | Where | Status |
|---|---|---|
| Index of every page, sidebar order, once each | `/llms.txt` | ✅ |
| Every page in one file | `/llms-full.txt` | ✅ |
| One page as Markdown | `/llms.mdx/docs/{tool}/{page}/content.md` | ✅ |
| Copy / open a page in a chat | page header buttons | ✅ |
| The agent skill | `<tool> skill install` — in the shared agent guide; the CLI already hints at it in agent environments | ✅ |
| An MCP server over the docs themselves | — | ⚪ step 2 of the portal plan |

## Languages

- Interface: English (default), Russian, Spanish — menus, landing page, notes. Written in
  `lib/words.ts` and `tools.json`, not by the translation agent.
- First visit: `/` picks the language from the browser (`public/language.js`); after that the
  language switch decides.
- Tool pages: source MAX guides are Russian and Telegram guides English; all three locales have
  full reviewed guides. Durable translations live in `translations/`, with per-locale source
  fingerprints and checks for commands, literals, links and heading structure. Original section
  anchors remain usable. Translation review findings live in `docs/reviews/`.
- Shared getting-started, installation, agent and MCP guides: English, Russian and Spanish,
  owned by the portal. They are in search and the default-language Markdown index. Copy Markdown
  on any translated guide keeps that language at `/llms.mdx/docs/{lang}/…/content.md`.
- Search finds a page in any interface language; Russian words are found from the English one too.

## Look

- Documentation: Fumadocs' neutral theme, Inter (Latin and Cyrillic), light and dark with a switch.
- The documentation sidebar is one persistent menu: six shared getting-started links with icons
  remain visible above the scrolling Telegram and MAX folders. Tool folders expand without becoming
  separate navigation roots. The title stays “Documentation”; only the active link and expanded
  guide change with the current page. `lib/docs-sidebar-tree.tsx` adapts the source tree without
  changing the tree used for search, Markdown or release metadata.
- Landing: the reviewed dark design, Unbounded headings (800 weight, 40px maximum hero and 34px maximum section headings), Onest body, JetBrains Mono commands. Search shares the section-heading face, weight and width. For font review, `?fonts=1` enables an eight-face previous/next/picker panel with Cyrillic support; `font=<id>` retains a choice in the URL. Unbounded is loaded with the page; other self-hosted candidate faces load on selection, with the same Latin/Cyrillic shortlist in all languages. Reset returns to Unbounded.
- Landing uses the purple WireCat monogram and word mark. max's own logo appears on max's pages.
- Code blocks: Shiki highlighting, a copy button; an unknown language shows as plain text.
- Documentation uses the owner-selected **Quiet** treatment (2026-10-03): headings retain their
  ordinary text color; links have a muted blue tone and no underline; prompts use a nearly neutral
  surface with a small labelled header and copy icon. `lib/docs-usability.css` owns these styles,
  and `components/text-snippet.tsx` renders the prompt and command blocks. The selection is recorded
  in `design/docs/options.json`; the comparison gallery is excluded from the shipped site.
- Works at phone width: the sidebar folds into the menu button.

## Later

Open ideas for the site are in [the later backlog](dev/BACKLOG_LATER.md); this cycle's work is in
[the backlog](dev/BACKLOG.md).

The benefits section is followed by an interactive, localized time estimate. `components/time-savings.tsx` uses `lib/time-savings.ts`: messages, active chats and replies per day plus six editable timing assumptions. Monthly estimates use 22 days; negative savings are shown honestly. It makes no measured speed or accuracy claim.

Scenario order: context, cross-messenger recommendations, group management, inbox, commitments, scheduling, files, bot. The window’s Telegram/MAX selector preserves the scenario, and shareable URLs use `scenario=<id>&messenger=<tg|max>`. Each request can be copied; each illustrated source has its chat/date/excerpt. Group management previews first, then performs only specifically approved deletions. Time-calculator defaults remain editable assumptions by the owner’s choice; no measured calibration is claimed.

Sources inside scenarios use native disclosures rather than anchor links. Summaries identify sender/message ID and chat/date; opening a source never navigates or scrolls the document. The shared landing footer also follows the docs layout, with its theme/locale controls. Tool-card links show a stationary hover underline and external-tab icon.

Source disclosures remain compact single-line rows (12px type and 3px vertical padding), with full message text appearing only when expanded. Prompt-copy controls sit at the bottom-right of each request bubble; there is no adjacent setup link.

Prompt copying now uses an icon-only button at the bubble’s bottom-right, with a localized tooltip/accessibility label and checkmark feedback. Spanish hero: “Deja de buscar. Solo pregunta.”

Feature category titles (“Personal account”, “Bots”, “Your groups”) use Onest 700 at 18–20px. Their icon tiles are 31px with 16px SVGs; these are styled spans, not semantic heading tags.

Unbounded applies only to actual h1–h6 elements (and their inline contents). Bold card titles, spans, dt labels and time labels use Onest. Remove sentence periods from section/card titles; only the hero heading retains them.

Primary landing headings (hero and major h2.big sections) retain Unbounded. Ordinary subheadings,
scenario answers, feature labels, timeline and footer headings use Onest. Heading periods are
removed except in the hero. Agent installation prompts use npm, explicitly install/load the
skill, and verify persistent/current-shell PATH on Windows and npm's bin directory on Unix.
The manual PowerShell entry point remains available.

## Selected editorial landing — 2026-10-09

The selected production composition is Memory → personal/bot/admin lists → outcomes on white
paper → tools → nine reasons → open-source/data/agent trust → editable estimate → connection CTA.
The Memory heading, purple/green palette and compact Unbounded/Onest typography are preserved.
Conversation content stays complete with visible checked calls, source evidence and two follow-ups.
The middle outcomes section is a full-width paper band; remaining-call badges stay on one line,
letting command text wrap at narrow widths. English, Russian and Spanish use the same composition.

Features and examples are public localized pages. Design variants and the library stay outside
the published build. [Detailed design rules](../design/homepage-chat-treatments/DESIGN.md),
[all preserved URLs and index links](../design/homepage-chat-treatments/DESIGN-LINKS.md),
and the source snapshots are committed with this release. Restore local previews with
`pnpm design:serve`; regenerate production snapshots with `pnpm landing:export`.
