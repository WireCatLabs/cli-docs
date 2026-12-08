# What the page may say (fact sheet, 2026-12-07)

Every claim on a variant page comes from this list, or from the doc it cites. A claim that is not here is left out.
Paths are relative to the repository root. Sample people and numbers are invented and shown without an "example"
label (owner, 2026-10-02).

## Product

- WireCat connects the agent you already use (Claude Code, Codex, Cursor, Gemini CLI, OpenCode, OpenClaw, Claude
  Desktop, ChatGPT) to your sources. No model or AI subscription is bundled. `content/docs/features.mdx:9`,
  `content/docs/desktop/index.mdx:64-66`
- One tool per source, 21 tools (`tools.json`): Telegram (tg), WhatsApp (wa), MAX (max, Russian page only at the
  top), Slack (slk), Google Drive (drive), Yandex Disk (ydisk), Notion (notion), Google Calendar and Google Meet
  (gcal), mail over IMAP (mail), Zoom (zm), local files and folders (files), Bitrix24 (b24), amoCRM / Kommo (amo),
  Attio (attio), HubSpot (hubspot), Asterisk / FreePBX calls (pbx), WordPress (wordpress), Linear (linear), GitHub
  (gthb, beta), LinkedIn (lnkd, beta, EEA and Switzerland), and wcat, which searches all of them at once.
  What each reads: `content/docs/index.mdx:40-70`
- WireCat Desktop for macOS, Windows and Linux installs the tools and gives each agent it finds a skill.
  `content/docs/desktop/index.mdx:55-66`
- Open source, Apache 2.0. Free.

## Data and models

- History is copied to a local store on your computer. `content/docs/security.mdx:58`
- The tools send nothing to a WireCat server ("Local copy, no WireCat server" on the home).
  `content/docs/overview.mdx:135`, `content/docs/overview.ru.mdx:135`
- `wcat search all` searches that copy. Word search in `tg` and `max` also asks the messenger's server by default.
  `content/docs/what-is-indexed.md:23`
- Search by words needs no model. Search by meaning uses a small model on your computer. A cloud model only if you
  choose one with your own key. `content/docs/compare-memory.mdx:168`
- Voice notes become text with a speech model on your computer, the recording does not leave it. The model is
  downloaded once, on request. `content/docs/what-is-indexed.md:96`
- Your agent receives the messages it reads for your question. If its model is online, that provider sees them.
  A locally run model keeps that work on your computer. `content/docs/security.mdx:61-63`
- Answers point back to the messages they came from, and the agent can read the messages around them.
  `content/docs/search.mdx:86`, `:131`
- When something was not searched (a chat not downloaded yet), the result says so and names the step that fixes it.
  `content/docs/search.mdx:135`
- The first sync of a large account takes time. Signing in does not download all history. `content/docs/search.mdx:37`

## What the agent can do

- Find what was said, an agreement or a file, even from part of a phrase or what it was about. `search.mdx:7`
- Who is waiting for your reply: per messenger (`tg … review --unanswered`, `max …`). There is no single
  cross-source command for this yet, so do not show one. `content/docs/group-analytics.mdx:227-228`
- Questions you have not answered and promises others made you kept as tasks, today's agenda. `features.mdx:98`
- A decision or a promise with its evidence: `wcat facts list`. `search.mdx:223`
- Recall a decision from a call next to the chats and mail on the same subject. `features.mdx:78`
- One person's accounts join without asking on the same personal mail, the same phone, or the same first and last name;
  a doubtful match is proposed; `people unmerge` undoes a join. Code: cli-core `src/store/sqlite/person-match-scan.ts`
  (`sameNameMerge`, owner's ruling 2026-12-03), `src/store/identity-links.ts:204-211`; docs `wcat/people.md:100-106`.
  `features.mdx:70` ("Matching names alone do not merge people") is out of date.
- Photos found by the chat around them. `what-is-indexed.md:116-126`
- Bots and group moderation through the official Bot API (Telegram, MAX). `content/docs/bot-api.mdx:12`

## Control

- Profiles can be read-only, with allowed chats and a limit on sends per hour. Deleting asks for confirmation.
  Nothing is sent, marked read or deleted unless the command asked for it. `PRODUCT.md`, Capabilities
- Messages can carry instructions meant to trick an agent (prompt injection). `content/docs/security.mdx:73`

## Setup per agent

- Set up by the app: Claude Code, Codex, Cursor, Gemini CLI, OpenCode, OpenClaw. `desktop/index.mdx:64-66`
- Any other agent with command-line access, such as Antigravity, uses a tool through its skill or Markdown docs; an
  app with MCP settings connects over MCP. `content/docs/agents.mdx:222`, `content/docs/agents.mdx:353`
- Claude Desktop: add the MCP server to its settings file. `content/docs/agents.mdx` (#cursor-and-claude-desktop)
- ChatGPT and other browser apps: remote MCP, a Tailscale account with Funnel, the computer kept awake.
  `content/docs/browser-apps.mdx:7, 32-38`

## Alternatives (only with the source URL from research/COMPETITORS.md and research/JTBD.md)

- Telegram search: keywords only. Telegram AI summaries cover long channel posts. Guest AI bots see only the message
  they are tagged in.
- Export to NotebookLM: a snapshot on the export date, Telegram Desktop only.
- Existing Telegram MCP tools: see recent dialogs only (Habr 1071576).
- Beeper Desktop API: chats only, needs Beeper running.
- Mem0 over MCP (features comparison, 2026-12-08): the agent saves text or conversations with `add_memory` and
  finds them with `search_memories`, a semantic search
  ([mem0-mcp](https://github.com/mem0ai/mem0/blob/main/docs/platform/mem0-mcp.mdx)). By default it stores memories
  extracted from the messages, not the messages
  ([client add](https://github.com/mem0ai/mem0/blob/main/skills/mem0/client/node.md)). The hosted server needs a
  `MEM0_API_KEY` ([Cursor setup](https://github.com/mem0ai/mem0/blob/main/docs/integrations/cursor.mdx)). It does not
  read chats by itself. No numbers about it.

## Do not say

- "Everything stays on your computer" (the agent's model sees what it reads).
- Anything about account bans, "unofficial", "at your own risk" (PRODUCT.md).
- OCR of pictures or screenshots (not in the docs).
- Time saved, user counts, stars, downloads, customers, testimonials.
- "ChatGPT in a few clicks" (needs a one-time Tailscale setup).
- A cross-source "who is waiting for my reply" command.
- WhatsApp business bots under Bot API coverage.
