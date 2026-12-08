# Competitor home pages vs wirecat.dev (2026-12-07)

Method: each page opened in headless Chromium (Playwright) at 1440x900, cookie banner declined where one
covered the hero, first screen saved as PNG and looked at. Visible text and links of the first screen were
extracted by script (`_firstscreen*.json` beside this file). Deeper sections (FAQ, privacy, demos) were read
with a page fetch, so they are as the page describes them; not verified by using the products.
Script: (session scratch) compscripts/shoot.py

Picked set:

| Role | Product | Why it is here |
|---|---|---|
| Do nothing (chats) | Telegram built-in search + Telegram AI | What a Telegram user already has |
| Direct rival, chats | Beeper Desktop API + MCP | Local MCP over WhatsApp, Telegram, Signal and 13 more; names Claude Code, Cursor |
| Direct rival, "your history to any AI" | Screenpipe | Local-first, open to any agent, open source-ish, strong landing |
| Direct rival, meetings | Granola (+ its MCP page) | Meeting memory that now feeds Claude/ChatGPT/Cursor |
| Same words, other job | Mem0, Supermemory | Own the phrase "memory for your agent" as developer infrastructure |
| Off-target but found by the same search | DialogBrain | "AI for WhatsApp, Telegram and calls", business bot + hosted MCP |
| Open-source near-twin, no site | traul (GitHub only) | Same idea as WireCat: messengers + mail to local SQLite, agent searches |

Not included: Limitless (Meta bought it on 2025-12-05; pendant sales stopped, Rewind desktop app being phased out -
https://www.techcrunch.com/2025/12/05/meta-acquires-ai-device-startup-limitless/), Khoj (khoj.dev now sells other products, no longer a
second-brain landing), Supermemory's consumer app (retired: "The personal app, Company Brain and the browser
extension are retired" - https://supermemory.ai/changelog/2026-09-14-improvements-and-fixes/).

## 1. Telegram - the do-nothing option

- URL: https://telegram.org/ - screenshot `telegram.png`; AI post: `telegram-ai-summaries.png`
- First screen: "Telegram" / "a new era of messaging". CTAs: "Telegram for Android", "Telegram for iPhone / iPad".
  No demo. Nothing about search or AI on the home page.
- What Telegram itself gives for "find it in my chats" (2026):
  - Keyword search in one chat and across chats (global search, filters by message type, chat type, folder -
    https://core.telegram.org/api/search). No question answering over history.
  - AI Summaries (Jan 3, 2026): only long channel posts and Instant View pages, on open models on Cocoon,
    "built to maximize privacy and protect user data" - https://telegram.org/blog/new-design-ai-summaries
  - Guest AI bots (May 7, 2026): a bot mentioned in a chat sees only "the specific message they are tagged in
    and any replies to that message", cannot "access other messages" -
    https://telegram.org/blog/ai-bot-revolution-11-new-features
  - Chat Automation (same post): a bot can answer on your behalf in chats you pick; the post does not say what
    it can read.
  - Users ask on the bug tracker for global-search filters by chat type and date (signal, not proof):
    https://bugs.telegram.org/c/8565
- Takeaway: Telegram deliberately gives AI no access to your history. "Ask your agent about a year of your
  chats" is not something Telegram does today (per the bot rule above). That is WireCat's
  plainest "why not just use Telegram search" answer.

## 2. Beeper Desktop API + MCP - closest direct rival for chats

- Home https://www.beeper.com/ (`beeper.png`): H1 "One inbox for all your chats". Sub: "Beeper is a free chat
  app for WhatsApp, Instagram, Telegram, Signal and more, all in one inbox." CTA "Download for free"
  (-> /download/now). Animated avatar cloud with network badges. Nothing about AI or MCP on the first screen.
- Developer page https://www.beeper.com/desktop-api (`/mcp` redirects here; `beeper-mcp.png`):
  - Badge "Public beta". H1 "One API for all your chats". Sub-label "Beeper Desktop API + MCP".
  - Subhead verbatim: "An experimental, locally hosted API and MCP server for every chat app you connect in
    Beeper, including WhatsApp, Instagram, Telegram, Signal, Messenger, Tumblr, X, Google Messages, Google Chat,
    Google Voice, LinkedIn, Discord, Slack, LINE, Viber and WeChat. Runs entirely on your device."
  - Primary CTA: "Read the docs" -> https://developers.beeper.com/desktop-api/
  - Demo: none (no video, screenshot or code on the page).
  - First step: install Beeper, connect networks, Settings -> Developers -> enable API, then MCP steps.
  - Privacy: one line in the subhead ("Runs entirely on your device") + FAQ "Aren't my chats encrypted?" ->
    "runs entirely on your device and is only available when the app is running."
  - Developers: the whole page is for them. FAQ names Claude Desktop, Claude Code, Cursor. Docs list SDKs
    (JS, Python, Go, PHP) and recommend the API for personal use only
    (https://developers.beeper.com/desktop-api/).
- Honest gap vs WireCat: chats only (no mail, meetings, Drive, calendar), no MAX, the Beeper app must be
  running, "experimental"/beta, and the AI feature is invisible from beeper.com. Beeper has the bigger chat
  network list.

## 3. Screenpipe - best at "your data, any AI"

- URL: https://screenpi.pe/ -> https://screenpipe.com/ (`screenpipe.png`)
- H1 verbatim: "Your computer history. / Open to any AI."
- Subhead verbatim: "Search what you've seen or heard. Use meetings and daily work to draft summaries,
  follow-ups, and automations. Raw history stays local by default."
- CTAs: primary "Download for free" (-> /how-to-install?download=1, Linux icon shown on Linux, so OS-aware);
  secondary "Star us on GitHub 22,697 stars"; "Backed by Y Combinator"; logo wall under the fold line.
- Demo: static. "Ask AI about your work" is a side-by-side chat **with and without screenpipe**; plus
  timestamped screenshots "Back to that moment", a masked password/API-key mockup. No video in the hero.
- First step: download the app (it records screen and audio).
- Privacy: in the hero subhead (one line), then section "Keep sensitive work out" ("Exclude apps, windows, and
  URLs, then redact sensitive fields on your device"), FAQ in user words: "Do my screen recordings and audio
  leave my computer?" -> "By default, capture, transcripts, and the search index stay on your device."
  Compliance badges in the footer. Source is "source-available under the Screenpipe Commercial License"
  (not open source in the OSI sense).
- Developers: secondary but visible. Section "Keep your history portable" lists local database, REST API, MCP
  server, inspectable source. FAQ: "Can Claude, Codex, or my own agent use this history?"
- Has a pricing page and paid tiers.

## 4. Granola (and its MCP page) - meetings memory that feeds your AI apps

- Home https://www.granola.ai/ (`granola.png`): H1 "The AI notepad for back-to-back meetings". Sub "Notes,
  actions and memory. / Without a meeting bot." CTA "Download for free" (-> notes.granola.ai/download);
  under it "Available for macOS, Windows, iOS, Android". Demo: product window that types and "Enhancing notes"
  (animated) next to a video-call tile.
- MCP page https://www.granola.ai/mcp (`granola-mcp.png`): H1 "Connect Granola to your AI apps". Sub "Granola
  captures your team's ideas, decisions and history. Then it makes that context useful in the tools you use
  every day." CTA "Download for Mac".
  - Next heading: "Imagine if AI / ChatGPT / Cursor / Claude / Figma / Lovable actually knew your work"
    (rotating app names).
  - Demo: static Q->A in the user's own words: "why did Northwind push back on pricing?", "what should I focus
    on this week?", "what exactly did Sam say about the renewal date?", "please summarise what happened during
    the Meridia deal between April and August".
  - Setup in three steps: "Open the Connect tab in Granola" / "Choose your AI app and sign in" / "Ask anything,
    or put your agent to work".
  - Privacy: home page "Private by default, ready to share" + SOC 2 + GDPR; MCP FAQ "Is this just sending
    transcripts to an LLM?", "Can my agent change my notes?" ("Your transcripts are never edited").
  - Developers: footer link "API / Developers"; MCP shown as a feature for users, not as a dev tool.
- Data is in Granola's cloud (inferred from SOC 2 / enterprise admin framing; not checked). Bundles its own AI.
- Calmest, clearest first screen of the set.

## 5. Mem0 - owns "memory for your agent" as dev infrastructure

- URL https://mem0.ai/ (`mem0.png`)
- H1 "Give your AI agent a memory for every user." Sub "Mem0 is the context layer for AI agents. It remembers
  each user across sessions and returns only what the next response needs."
- CTAs "Start for free" (-> app.mem0.ai sign-up), "Talk to us". Bullets: "Free to start", "Volume pricing and
  bring-your-own-keys at scale", "SOC 2 · HIPAA · GDPR". "Backed by Y Combinator", "Used by 200,000+ developers".
- Demo: animated pipeline (a remembered preference "Window seat only" is extracted, scoped, retrieved).
- First step: sign up for the cloud console. Open-source engine (Apache 2.0) mentioned lower.
- Privacy: compliance list in hero + section "Isolated by default and ready for your security review."
- Audience: developers building apps for their own users. Not about the visitor's own data.

## 6. Supermemory - same category, abstract pitch

- URL https://supermemory.ai/ (`supermemory.png`)
- H1 "Superintelligence requires supermemory". Sub "supermemory is a frontier lab building memory and continual
  learning systems for agents." + "We build the best, fastest, and most affordable way for agents to turn raw
  context into long-horizon knowledge for personalization and self-improvement."
- CTAs "Start building for free" (-> console), "Talk to sales", and a **copyable prompt for your agent**:
  "Set up supermemory in this project. Read https://supermemory.ai/docs/agents-and-mcp and follow it."
- Demo: abstract 3D diagram input -> learner -> memory -> context. Logo wall.
- Privacy: lower: "Runs in your data center, your VPC, or on your laptop. Even air-gapped."
- Consumer app retired in Sept 2026 (link above). Inferred: a personal memory app did not hold for them.

## 7. DialogBrain - off-target, but what a non-dev finds

- URL https://dialogbrain.com/ (`dialogbrain.png`). H1 "DialogBrain. Answers your customers while you work."
  Sub "Every enquiry answered, in chat and by voice, on your rules, with the hard ones handed to you. Start with
  one channel, no developers needed." CTAs "Start free", "Talk to our AI", "Call", app store badges,
  "no card · cancel anytime".
- Demo: a static "TODAY · 4 CONVERSATIONS" card (WhatsApp, missed call, Instagram, Telegram), each a one-line
  outcome, "1 AWAITING APPROVAL". Outcome-first, readable in 3 seconds.
- Developers: separate page https://dialogbrain.com/platform: hosted MCP (244 tools), names Claude, Codex,
  Cursor, Gemini CLI, ChatGPT; per-tenant Postgres in their cloud; $20/channel/month.
- Relevance: shows the "business inbox bot" market that a semi-technical visitor may confuse WireCat with.

## 8. traul - open-source near-twin without a site

- https://github.com/dandaka/traul (`traul.png`; 111 stars, last push 2026-05-06, via `gh api`). README H1 line: "Give your
  AI agent memory across all your communications." Sources: Slack, Discord, Telegram, Gmail, Linear, WhatsApp,
  Claude Code sessions, Markdown. "All data stays on your machine." AGPL-3.0. Founder-voice use cases ("Prep for
  a call in seconds", "Find that one message you vaguely remember", "Stop being the search engine yourself").
- Shows the idea is being built by individuals; none has a polished landing or a desktop app.

## Comparison table

Words = hand count of the hero column in the screenshot (headline, subhead, buttons, microcopy), without nav,
cookie banner, logo walls and the demo panel. Approximate.

| Product | Headline (verbatim) | Primary CTA -> target | Demo | First step | Privacy, where | Developers | Words |
|---|---|---|---|---|---|---|---|
| Telegram | "Telegram" / "a new era of messaging" | "Telegram for Android/iPhone" -> apps | none | install app | not on home | "API" in nav | ~15 |
| Beeper API | "One API for all your chats" | "Read the docs" -> developers.beeper.com | none | install Beeper, enable in Settings | subhead: "Runs entirely on your device." + FAQ | the whole page | ~66 |
| Screenpipe | "Your computer history. Open to any AI." | "Download for free" -> /how-to-install | static with/without chat, screenshots | download app | subhead + section + FAQ | 2nd button GitHub; section "portable": MCP, REST, SQLite | ~42 |
| Granola MCP | "Connect Granola to your AI apps" | "Download for Mac" | static Q->A in user words; 3-step setup | download app | FAQ; home "Private by default" | footer "API / Developers" | ~28 |
| Granola home | "The AI notepad for back-to-back meetings" | "Download for free" | animated product window | download app | section "Private by default" + SOC 2 | MCP in nav | ~23 |
| Mem0 | "Give your AI agent a memory for every user." | "Start for free" -> app.mem0.ai | animated pipeline | sign up | hero bullets SOC 2/HIPAA/GDPR | the whole page | ~54 |
| Supermemory | "Superintelligence requires supermemory" | "Start building for free" -> console | abstract diagram + copyable agent prompt | sign up | lower section "even air-gapped" | the whole page | ~64 |
| DialogBrain | "DialogBrain. Answers your customers while you work." | "Start free" -> sign-up | static "today, 4 conversations" outcome card | sign up | not above the fold | separate /platform page, hosted MCP | ~55 |
| traul | README: "Give your AI agent memory across all your communications." | none (GitHub) | none | clone + build | README "Privacy" section | GitHub only | n/a |
| WireCat | "Memory for your agent. Connect all your chats, mail and meetings, then find anything." | "Connect your agent" (dropdown) | interactive conversation, 4 tabs, tool call shown | download app or copy request for agent | subhead: "Everything stays on your computer." | dropdown with npm + agent request | ~97 |

## WireCat now (for comparison)

- https://wirecat.dev/ (`wirecat.png`): H1 "Memory for your agent." + "Connect all your chats, mail and meetings,
  then find anything." (4 lines at 1440). Subhead names Claude, ChatGPT, Codex, Telegram, WhatsApp, mail,
  meetings, documents, calendar, notes; "Everything stays on your computer." CTAs "Connect your agent"
  (dropdown) + "Download the desktop app". 21 source names with logos. "Free, open-source tools that run on
  your computer." Right side: interactive conversation with tabs (Before a call / Recommendations / Draft a
  reply / Morning briefing) and a tool call shown (`tg personal chats list title:Atlas`).
- Hero column is the densest of the set (word counts in the table below).

## Patterns among the clear ones (Screenpipe, Granola MCP, Beeper API, Granola home)

1. Headline = one noun the visitor owns + one move. "Your computer history. Open to any AI." "Connect Granola to
   your AI apps." "One API for all your chats." 4-7 words. No source list in the headline.
2. Privacy is one plain clause in the subhead ("Raw history stays local by default.", "Runs entirely on your
   device."), then answered again in the FAQ as the user's own question.
3. One primary button, almost always "Download for free", with a platform line under it. Developer paths
   (GitHub, docs, API) are a secondary button or a later section.
4. Demo = questions in the user's words with the answer, or a with/without contrast. Nobody shows a terminal
   command above the fold.
5. AI apps are named by brand (Claude, ChatGPT, Cursor, Codex) as places your data shows up, not as
   requirements. "Any AI" is presented as freedom, not as "bring your own model".

Best at "your agent + your data": **Screenpipe** ("Your computer history. Open to any AI." + "stays local by
default" + with/without demo). Runner-up: Granola's MCP page (three-step setup, real questions).

## What WireCat could borrow

Checked against past design rounds in ~/Projects/AI/cli-docs-wt-landing (grep for without, FAQ,
step, logo, subscription, model). Tag: new / tried.

- B1. A with/without contrast in the demo: the same question asked to Claude without WireCat ("I can't see your
  Telegram") and with it (answer + source messages). Directly answers the user-test failure "could not tell the
  benefit". Fits PRODUCT.md (no "example" label needed). **New**: no with/without demo found in the design notes.
- B2. FAQ in the visitor's words near the top-level page: "Do my messages leave my computer?", "Do I need to pay
  for another AI?" ("No: it uses the Claude or ChatGPT you already have"), "Can my agent send messages?".
  The second one answers the "no bundled model" objection head-on. **Tried in part**: a FAQ section was in the
  "Direct" and "Audiences" variants (design/homepage-variants/DIRECTION.md:9,
  :12) and is not in the selected editorial (no "FAQ" in lib/editorial/en.json). The "Open source / Your data / Your
  agent" strip exists (design/homepage-chat-treatments/ITERATION-5.md:13). No line on the live page tells the visitor
  they need no new AI subscription (the only "subscription" hits in lib/editorial/en.json are Telegram channel
  subscriptions) - that line is **new**.
- B3. Three-step setup strip like Granola's: Download -> connect Telegram/WhatsApp -> ask your agent. The variants had a
  "setup" section (homepage-variants/DIRECTION.md:9); the live page has "WireCat Desktop sets it all up." Low novelty.
- B4. Frame "bring your own agent" as freedom ("open to any AI", list of brands) instead of a missing piece.
- B5. Fewer words above the fold. Move the 21-logo grid below the first screen or cut it to the messengers +
  "and 19 more" (proposal for the owner: PRODUCT.md says messengers first, which this keeps). Not found in the
  design notes as tried or rejected.

## What to avoid

- A1. Category words that belong to dev infrastructure. "Memory for your agent" is how Mem0 ("Give your AI
  agent a memory for every user") and Supermemory sell SDKs to developers. A developer may file WireCat under
  that category; a non-developer may not see that it is about *their* chats. **Proposal for the owner**, not a
  change: test a subhead or eyebrow that says "your" data plainly (e.g. Screenpipe's pattern "Your chats, mail
  and meetings. Open to your AI."). The 2026-11-19 slogan stands until the owner decides.
- A2. Abstract or lab language (Supermemory "Superintelligence requires supermemory").
- A3. Hiding the AI/agent feature on a sub-page (Beeper home never mentions it).
- A4. Logo walls, star counts, user counts - not allowed for WireCat anyway (PRODUCT.md "Evidence on Hand").
- A5. Cookie banners over the hero (Beeper, Granola, Screenpipe each covered part of the first screen until
  declined; Beeper's still shows in `beeper.png`, the script's decline click did not match it).

## WireCat's honest difference

- Reaches what agents normally cannot: Telegram, WhatsApp, MAX personal accounts, plus mail, Zoom, Drive,
  calendar, Slack, Linear, GitHub in one search. Beeper covers more chat networks but chats only, no MAX;
  Granola meetings only; Screenpipe only what was on screen.
- A local copy on your computer, searchable offline. Beeper and Screenpipe are also local; Granola, Mem0,
  Supermemory, DialogBrain are cloud by default (Granola inferred).
- Bring your own agent, no subscription bundled. Beeper's API and traul are also model-free (traul uses local
  Ollama embeddings); Mem0 and Supermemory work with any model but are SDKs for builders. Granola and Screenpipe sell
  their own AI and paid plans.
- Open source (Apache 2.0, PRODUCT.md). Screenpipe is source-available under a commercial license; Beeper's
  site calls Beeper "an open-source company" (cookie banner), but whether the Desktop API itself is open source
  was not checked; traul is AGPL but a GitHub repo only.
- Telegram itself refuses AI access to history (guest bots see only the tagged message), so "just use
  Telegram" never covers "ask my agent about last year's chats".

## Screenshots

- (session scratch) competitors/telegram.png
- (session scratch) competitors/telegram-ai-summaries.png
- (session scratch) competitors/beeper.png
- (session scratch) competitors/beeper-mcp.png
- (session scratch) competitors/screenpipe.png
- (session scratch) competitors/granola.png
- (session scratch) competitors/granola-mcp.png
- (session scratch) competitors/mem0.png
- (session scratch) competitors/supermemory.png
- (session scratch) competitors/dialogbrain.png
- (session scratch) competitors/traul.png
- (session scratch) competitors/wirecat.png
