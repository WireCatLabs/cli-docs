# Content map: what goes on the home page, and where the rest goes (2026-12-08)

Base: the owner picked [h1-hub](c-blocks/h1-hub/index.html). Claims follow [FACTS.md](c-blocks/FACTS.md).
Tags: **[v]** checked in a file, a live page or a screenshot · **[i]** inferred (judgement).
Two "live" sources differ: the live home `https://wirecat.dev/` (long page: logo wall, Personal/Bots/Admins,
"Why it works", calculator) and the newer snapshot [lib/editorial/en.json](../../lib/editorial/en.json)
(How it starts, Works with, What people ask it). Rows below say which one.

## 1. One job, one promise, three objections

- **Job:** "Find what we agreed, across my chats, mail and calls, months back, and show me the message." [v]
  [JTBD.md](research/JTBD.md) ranks it first (J1): high pain, and existing Telegram MCPs and exports fail it
  (recent dialogs only, stale snapshots). The weekly hook is "what is still open" (J4), shown cross-source only.
- **Promise:** your agent answers from your whole history, with links to the messages. The slogan stays
  (owner, 2026-11-19); this is what every block under it proves. [i]
- **Objections to answer before download** (one block each, nothing else on home repeats them):
  1. "Do I need another AI or subscription?" JTBD objection 6, and the one real tester stopped here
     ([AUDIT.md](research/AUDIT.md) problem 1). Answered by the hero needs line. [v]
  2. "Where do my messages, and other people's messages, go?" JTBD objection 2. Answered by the data flow block. [v]
  3. "Will the agent send something wrong in my name?" JTBD objection 3. Answered by one control line inside the
     data flow block; the full controls block moves to Features. [i]
- Account bans are the most common fear (JTBD objection 1) but PRODUCT.md forbids ban talk on the site.
  **Proposal for the owner:** a plain-fact docs page (read-mostly, rate limits). Not home copy.

[COMPETITORS.md](research/COMPETITORS.md): clear rivals (Screenpipe, Granola MCP) show user questions, one privacy
clause, one download button. [v]

## 2. Inventory

H = Home, F = Features page, D = Download / first steps, Docs = docs, X = drop.

| # | Message or proof | Source | Goes to | Why |
|---|---|---|---|---|
| 1 | Slogan "Memory for your agent…" | hero | H hero | Owner decision |
| 2 | Subhead: ask Claude Code/Codex/Cursor what you agreed, answer links messages | hero | H hero | States the job |
| 3 | Works with your agent, no new AI subscription | hero | H hero | Objection 1 |
| 4 | Lock line (copy local, agent sees what it reads) | hero | H data flow (first line) | Only exact privacy sentence; must survive |
| 5 | Trust strip: Open source / Your data stays yours / MCP & CLI | live home | H hero, headings only | Live body says "stay on your computer", banned by FACTS |
| 6 | Agent tiles + source groups visual | h1-hub | H hero | Shows "any agent, many sources" |
| 7 | Anna price answer (3 sources) | hero / week Thu | H week col 1 | The J1 proof |
| 8 | Who waits for my reply, per messenger | week Mon | F | No cross-source command; looks like a Telegram MCP |
| 9 | Before a call (calendar + chats + mail) | week Tue | H week col 2 | Most "not a Telegram MCP" |
| 10 | Voice note to text, on your computer | week Wed | F | Nice, not the job |
| 11 | What is still open: tasks + mail waiting | week Fri | H week col 3 | Weekly hook |
| 12 | Data flow, 5 steps | h1-hub | H | Owner: "definitely on home"; objection 2 |
| 13 | Other people's messages | data flow | H data flow, folded | Objection 2 |
| 14 | Someone with your computer | data flow | F + Docs security | Secondary |
| 15 | Reading never sends; writing is separate | controls | H data flow, one line | Objection 3 |
| 16 | Read-only, allowed chats, send limit, confirm delete | controls | F controls | Detail for the decided |
| 17 | Prompt injection | controls | F controls | Needs room to be honest |
| 18 | 21 tools grouped, `<details>` | h1-hub | H (collapsed) | Owner liked; answers "does it cover my app" |
| 19 | Logo wall of 20 | live home | X | Repeats #18, CRMs first-screen noise |
| 20 | Setup per agent (app / manual / Tailscale) | h1-hub, en.json | H try-it + D | Answers "fits my agent" |
| 21 | Start with one chat or one month; first sync takes time | h1-hub | H try-it | Sets expectation |
| 22 | `npm i -g @wirecat/tg-cli` | hero | H try-it (secondary) | Developer path |
| 23 | Copy a request for your agent | live dropdown | D | Good path, too long for home |
| 24 | FAQ (subscription, sync, offline, local model, storage) | h1-hub | F bottom | Each home objection already has a block |
| 25 | Three-way comparison (Telegram search / agent without / with) | v1, features | F top | Owner: "not on the main page" |
| 26 | Rivals: search, exports, MCP servers each cover part | v3, features | F | Comparison belongs on Features |
| 27 | Roles: team lead, freelancer, founder, admin | v2, features | F | Second-level choice |
| 28 | Personal / Bots / Group admins (9 + 9 lists) | live home | F (bots, groups sections) | Secondary audiences (PRODUCT.md) |
| 29 | 100% Bot API (185 TG, 33 MAX) | live home | F bots + Docs | Builder fact |
| 30 | People join across accounts on same mail, phone or first+last name; unmerge | FACTS | F | Strong but needs explaining. Docs `features.mdx:70` is outdated: fix it |
| 31 | Decision or promise with its evidence (`wcat facts`) | FACTS | F | Depth |
| 32 | Photos found by surrounding chat | FACTS | F | Depth |
| 33 | Result says what was not searched | v1, features | F | Trust detail |
| 34 | Meetings next to chats; CRM deals next to chats | features.mdx | F | Depth |
| 35 | Obsidian / folders in the same search | features.mdx | F | Depth |
| 36 | Desktop: installs tools, sets up agents | live home | H try-it + D | First step |
| 37 | Desktop: tasks, memory, digests, contacts, analytics | live home, download | F Desktop section + D gallery | Product depth |
| 38 | ChatGPT via remote MCP + Tailscale | download | D + Docs | Needs one-time setup; "a few clicks" overstated (AUDIT U3) |
| 39 | "Why it works this well", 9 items | live home | split, see §4 | — |
| 40 | Search, connect and remember (3 columns) | live home | H week, as format | Owner wants its compact form |
| 41 | Time-saving calculator | live home | X (proposal) | Invented estimate (AUDIT U8) |
| 42 | Search playground | live home | Docs search | Separate idea |
| 43 | For developers: one CLI per service, MCP, skill, llms.txt | en.json | F last section + footer | Owner's audience, but not the hook |
| 44 | Free, Apache 2.0 | many | H hero strip + try-it | One line |
| 45 | macOS, Windows, Linux | many | D | Download fact |
| 46 | Worked conversations (Atlas, SQL, Tom) | live hero, /examples | Examples page | Too long for home |

## 3. Home page blocks (after hero)

Hero: h1-hub text, agent/source visual, trust strip of three headings, no lock line. Mobile ≤ 1,100 px.

| # | Block | Visitor question | Heading EN / RU | Format | Mobile |
|---|---|---|---|---|---|
| 1 | Three questions | "What would I actually ask?" | **Ask it what you'd ask a colleague** / **Спросите, как спросили бы коллегу** | 3 columns (stack on mobile): icon + 2–3 word label, bold quoted question, one line, one link. Thu Anna, Tue before a call, Fri what is open. One answer card (Anna) under the row, opened by default. | 1,300 px |
| 2 | Data flow | "Where do my messages go?" | **Where your messages go** / **Куда попадают сообщения** | 5 steps, folded detail; first line = old lock line; last line = "Reading never sends. Writing is a separate command." | 1,500 px |
| 3 | Desktop | "What do I install, what does it look like?" | **One app sets it all up** / **Одно приложение всё настроит** | 2 screenshots (§4), 3 short lines | 1,000 px |
| 4 | Sources | "Does it cover my apps?" | **21 tools, one search** / **21 инструмент, один поиск** | Grouped `<details>`, closed | 700 px |
| 5 | Try it | "What do I do first, with my agent?" | **Start with one chat** / **Начните с одного чата** | Download button, npm line, works-with list, sync note | 900 px |
| 6 | Link out | "Where's the rest?" | **More on the features page** / **Подробнее о возможностях** | One row: features, examples, security, FAQ | 200 px |

Plus footer (~900 px). **Total mobile target ≈ 7,600 px (~9 screens at 844)**, against h1-hub EN 12,424 px and RU
13,324 px [v, preview PNGs] and live ~15 screens [v, AUDIT]. Block 1 labels per column: "What we agreed",
"Before a call", "What's still open". Never "who is waiting" as one cross-source search (FACTS). [i]

## 4. "Why it works" and the Desktop screenshots

| Item | Goes to | Note |
|---|---|---|
| Fast | H data flow step 3, rewritten | No measurement: say "searches the local copy, no refetch", not "fast" |
| Powerful search | F search section | Words, people, dates, attachments, context |
| Local storage | H data flow step 2 | Already there |
| Flexible permissions | F controls (+ H one line) | |
| Secure (keyring sign-in) | F controls + Docs security | |
| Action history | F controls | Docs describe it in `tg/cli-contract.md` [v, not run] |
| Multiple accounts and bots | F "accounts and profiles" | |
| Always up to date (background service) | D first steps | Docs describe it in `tg/installation.md` [v, not run] |
| Runs everywhere | D (OS buttons) | Not a home message |

No 9-tile grid survives; on Features they feed "Search" and "Control". [i]

Screenshots [v, looked at 5 of 8]:
- **Home block 3:** `search-hit` (result with messages around it = the promise) and `agents` (skills current for
  Claude Code, Codex, Cursor, Gemini CLI = "works with your agent"). Light/dark and locale variants exist.
- **Features:** `tasks` (Fri column), `memory` (agents suggest, you approve), `digests`, `analytics`, `connect`
  (ChatGPT section, with the Tailscale caveat).
- **Download:** the existing "Inside the app" gallery stays.
- **Stale, keep off home:** `tools` shows app v0.7.5 and "Memo", the current release is 0.12.15 and the catalogue
  says "Files". Re-shoot. `agents` also shows "Memo"; acceptable but re-shoot with it. [v]

## 5. Heading rules

- Max 6 words EN (RU may run to 7). One idea. Details go to the subhead.
- Proof blocks get a short claim; navigation blocks (tools, FAQ, links) get a plain label.
- No commas joining two clauses; no "and you can…" tails.

| h1-hub h2 now | After EN | After RU |
|---|---|---|
| Your agent answers the questions your week already asks | Ask it what you'd ask a colleague | Спросите, как спросили бы коллегу |
| Your history is searched on your computer, and your agent gets only what it reads | Where your messages go | Куда попадают сообщения |
| Nothing is sent unless you ask, and you can narrow what your agent may do | Nothing goes out unasked (Features) | Без команды ничего не уходит |
| 21 tools: one for each place your history lives, and wcat to search them all at once | 21 tools, one search | 21 инструмент, один поиск |
| When you want to try it, start with one chat or one month | Start with one chat | Начните с одного чата |
| WireCat is free and open source, and you can run it with a local model | Questions before you start (Features) | Вопросы перед началом |

## 6. Features page, briefly

1. Three-way comparison (Telegram search / agent without access / with WireCat). 2. By role (v2 tabs).
3. Search: meaning, context, "what was not searched", photos, voice notes. 4. Memory: people across accounts,
decisions with evidence, tasks. 5. Meetings, documents, CRM next to chats. 6. Control: permissions, keyring, action
history, prompt injection. 7. Bots and groups. 8. Desktop screens. 9. Compared with exports and MCP servers.
10. FAQ, For developers, download.
