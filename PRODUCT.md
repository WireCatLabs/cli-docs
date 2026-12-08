# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary (owner, 2026-10-02): developers who already work with AI agents — Claude Code, Codex,
Gemini CLI, Cursor, Claude Desktop — and want the agent to read, sort and answer their messages for them, then work across their mail,
meetings, documents, calendar and notes too. They are drowning in chats they cannot keep up with.
Since 2026-11 they need no terminal: WireCat Desktop installs the tools and connects the agent.

Secondary: people who look up a command in the docs; MAX bot and group owners (Russian-speaking);
agents that read the docs as Markdown.

## Product Purpose

WireCat's mission is to help people and AI agents work with conversations, remember agreements
and turn messages into useful actions. Released tools: Telegram (`tg`), WhatsApp (`wa`), MAX
(`max`), Zoom (`zm`), Google Drive (`drive`), Google Calendar (`gcal`), Mail (`mail`, IMAP mailboxes) and
Memo (`memo`), plus WireCat Desktop, the app for macOS, Windows and Linux that installs and connects them.
The user's existing agent can also read or update Markdown notes in Obsidian or another editor.
More sources and Notion remain planned. About describes an open-source project building and connecting tools for knowledge
and conversations; personal project enquiries go to the configured maintainer Telegram.


WireCat (`wirecat.dev`) is the home of these command-line tools and the desktop app. Each tool puts
the owner's own account on their computer: for the owner, their scripts and their AI agents. Success on the landing page: a visitor understands in seconds that their agent can
now handle their messages safely, and installs a tool or connects their agent.

## Positioning

Owner, 2026-11-19. Slogan: **"Memory for your agent. Connect all your chats, mail and meetings, then find
anything."** (RU «Память для вашего агента. Подключите все чаты, почту, встречи и найдите всё.», ES «Memoria
para tu agente. Conecta todos tus chats, correo y reuniones y encuéntralo todo.»). WireCat does two things: it
copies the user's data out of private sources, and it gives the agent one memory with search over all of it.
Running the agent and its tasks is the harness's job (Claude Code, Codex, OpenClaw, pi), not WireCat's. WireCat
connects the AI agent the user already uses (Claude, ChatGPT, Codex…) to their chats, mail,
meetings, documents, calendar and notes, and keeps them on the user's computer. Messengers lead: they
are the obvious first use, because nothing else gives an agent easy access to them. Name the
concrete messengers first (Telegram, WhatsApp), then the other sources. MAX appears only on Russian pages
(home, features, tool lists and pickers); English and Spanish pages show no MAX name, logo or `max`
command (owner, 2026-12-08). The MAX docs stay in every language. "Personal context" may explain what WireCat
does, but is never a headline or the category name: it is too vague to be understood at a glance.

Your own messenger account, handed to your AI agent with one command: it clears the inbox, tells
you who is still waiting for an answer, searches years of history offline, turns voice notes into
text and sends on schedule. It runs on the user's own computer, on the user's own account — not a
bot framework, not a cloud service. Built for agents first: one operation per call, one JSON value
on stdout, a fixed exit code per failure, an MCP server and an agent skill in each tool. The user
sets limits (allowed chats, sends per hour, read-only profiles) — a fact, stated once, not a pitch.

## Operating Context

- Install: `npm install -g @wirecat/tg-cli` / `@wirecat/max-cli`. Node 22.16+ (22.x) or 24+ with npm, and 22.19+ on 22.x for tg; Bun is also supported. Windows, macOS, Linux.
- Connect an agent: `tg skill install` (Claude Code, Codex, Gemini CLI), `tg personal mcp config` (MCP
  clients), `https://wirecat.dev/llms.txt` (any model).
- Daily use: `tg inbox`, `tg review --unanswered`, `tg search messages`, `tg watch`, `tg export
  --format markdown`, `tg messages transcribe --local`, `tg messages send --at 2h`.
- Both add bots through each messenger's official Bot API (every method: 185 Telegram, 33 MAX) and
  group moderation by the owner's rules. Differences per tool: `content/docs/features.mdx`.

## Capabilities and Constraints

- Real capabilities: unread inbox across chats; a review of who owes whom an answer; a local
  searchable archive of chats (works offline); export to JSONL or Markdown; voice notes to text,
  on Telegram or a model on the user's machine; scheduled sends that go out with the computer off;
  live watch of new messages; CLI and MCP share profile permissions; most writes are allowed by default, while deletion asks for confirmation. Read-only permissions and confirmation forms can restrict access.
- Safety by design: nothing is sent, marked read or deleted unless the command asked for it.
- Site languages: English, Russian, Spanish. Tool guides are localized from reviewed releases; the generated Telegram Bot API method appendix retains its English descriptions with an explicit locale-specific notice.
- Hero headline (implemented, 2026-11-19): "Memory for your agent. Connect all your chats, mail and meetings, then
  find anything." From 2026-11-02 it was "Everything you've said. Ready for your agent.", before that "Memory for
  your messages. Context for your agent." The home (owner-approved h1-hub design, 2026-12-08; the previous home is kept in
  `design/homepage-archive/2026-12-live/`) is released in English, Russian and Spanish: hero with the agent and
  source hub (MAX only in Russian), Download before the terminal link, a trust strip, three
  questions with one worked answer that plays once as a live dialog (static with reduced motion), the data flow, two
  Desktop screenshots, the tools in five groups, a start block, and a link-out to features and first tasks. The start
  block numbers the stages in the order of the installation guide (install with the tool picker and copy command,
  connect a source, connect the agent, the MCP server for chat apps only, ask your agent with four first requests to copy,
  counted as `first_prompt_copy`), and shows the two ways in (CLI for agents with a terminal, MCP for chat apps) with the
  hub's agents. Each hub card lights its own line by `data-line`, never by position. The header carries Docs,
  Features, About, Blog, GitHub, the language menu, the theme switch and Download (owner, 2026-12-08). Source:
  `design/homepage-first-job/c-blocks/h1-hub`. Behind the hero runs a particle network (tsParticles), static with
  reduced motion. Blocks below the first screen rise in once on scroll (script only, never with reduced motion). The
  features page (`design/homepage-first-job/c-blocks/features`) uses the same header, footer,
  width and blocks: a one-question comparison, six jobs as tabs with links to each tool's scenarios, what an answer
  carries, controls, Desktop screens, a comparison table, bots and groups, and a FAQ. The examples page was removed
  (owner, 2026-12-08); `/examples` redirects to features.

## Brand Commitments

- Name **WireCat**; tagline **AI Messaging with CLI tools for agents** (owner, 2026-10-02).
- tg is described as "a Telegram client" — never "unofficial", "at your own risk", or ban talk.
- Logo: the purple WireCat monogram and word mark. max's own logo appears only on max's docs pages and on Russian
  site pages.

## Evidence on Hand

- Real: Apache 2.0 licence, both tools on npm, CI, MCP server and agent skill, `/llms.txt`.
- Allowed (owner, 2026-10-02): sample conversations and terminal sessions with invented names,
  shown plainly with no "example" label (owner, 2026-10-02: "don't mark chats as examples"). The
  output shape comes from a real `tg inbox --json`.
- Absent and never to be invented: testimonials, user or download counts, customers, benchmarks,
  stars, press.

## Product Principles

1. Lead with what the user gets — their agent handles their messages — before how it works.
2. Confident, not protective (owner, 2026-10-02): lead with what the agent does for you; limits get
   one plain line, never a headline.
3. Agents are readers too: every page has a Markdown twin.
4. One home per fact: tool facts come from the tools' repositories.
