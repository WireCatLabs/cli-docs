# wirecat.dev landing: current user path audit (2026-12-07)

Scope: live https://wirecat.dev (EN `/`, RU `/ru`), desktop 1440x900 and mobile 390x844, plus `/en/download`.
Source checked: ~/Projects/AI/cli-docs-wt-landing (worktree from origin/main). Read-only, no CLI run, no sign-in.
Screenshots taken with Playwright 1.57 + local chromium-1255 (the worktree has no node_modules), scripts in
(session scratch) pw/.

## Top 5 problems (ranked against PRODUCT.md:31-32: understand in seconds, then install or connect)

1. **The page never says what you need first.** You need an agent (Claude Code, Codex, ...) and maybe a paid plan
   for it. The only line on cost is in the last block ("Free tools. Your existing agent or model may have its own
   costs."). The hero says "Claude" without saying which of three Claude products. This is exactly where the one
   real user stopped.
2. **Nothing leads from download to a first answer.** /en/download ends at install, updates and uninstall. There is
   no "open the app, pick Telegram, sign in, then ask your agent X". The first useful result exists only as a
   simulated demo.
3. **The shortest path for the target audience is hidden.** "Copy request for your agent" (3 clicks to a working
   setup in Claude Code/Codex) sits second, inside a 5-action dropdown that is shown twice above the fold. MCP and
   browser chats (ChatGPT) are not offered as paths at all.
4. **Too long and diluted.** ~6 screens on desktop, ~15 on mobile; 20-21 logos in the hero plus a 22-row
   catalogue, 9 reasons, 9 role capabilities and a calculator. On mobile the demo (the only result) sits below the
   fold under a logo wall. CRMs, WordPress and Asterisk pull against "messengers first".
5. **No fix can be measured.** The main CTA (Desktop download) fires no event; "Copy request" and "Copy command" fire
   the same event; zm/drive/wcat picks are dropped.

Lesser: EN hero "Everything stays on your computer." is absolute (RU/ES already say "stored"); bare `/download` and
`/en` return 404; phone visitors are offered a desktop download with no "send me the link".

## Measurements

Verified (DOM, Playwright):

| | EN desktop | RU desktop | EN mobile | RU mobile |
|---|---|---|---|---|
| Page height | 5,664 px (~6.3 screens) | 5,966 px | 12,673 px (~15 screens, iPhone UA) | 13,428 px |
| Words in `main` | 1,395 | 1,291 | not measured (same markup) | not measured |
| Top-level sections | 9 (the demo is nested in the hero) + cookie banner + footer | 9 | 9 | 9 |
| DOM "words above fold" (raw script) | 606 | 507 | 197 | 156 |

The raw above-fold counts are inflated: they include the closed "Connect your agent" panel text twice (header and
hero). Hand count from the screenshots (inferred): EN desktop ~200 (hero ~80 incl. 20 logo names, demo ~110,
nav), RU desktop ~210 (21 logos incl. MAX, Telemost, Beeline), EN mobile ~65, RU mobile ~70, cookie banner excluded.

Raw data: walk-report.json, dom-report.json in this folder.

Above the fold on desktop: 3 conversion CTAs (header "Connect your agent" dropdown, hero "Connect your agent"
dropdown — the same panel twice — and "Download the desktop app"), ~9 demo controls (Telegram/WhatsApp, 4 scenario
tabs, copy prompt, Continue, More examples), 4 nav links. The "Connect your agent" dropdown itself holds 5 actions:
Download for <OS>, a tool picker (tg, wa, max, zm, drive, wcat), Copy request for your agent, Show the full
request, Copy terminal command, Setup guide. On mobile the fold holds headline, subline, the dropdown, "Download the
desktop app" and the logo wall; the demo starts just below the fold (~760 px), Desktop showcase at ~3,200 px.

## Path walk

1. **First screen.** Headline "Memory for your agent. Connect all your chats, mail and meetings, then find
   anything." Subline names Claude, ChatGPT, Codex and Telegram/WhatsApp (RU adds MAX). A wall of 20 (RU 21) service
   names sits under the CTAs. Right column (desktop only): the chat demo.
2. **Demo.** 4 scenarios (Before a call, Recommendations, Draft a reply, Morning briefing) x 2 messengers (RU 3);
   each shows one prompt + answer (~110 words) and "Continue" reveals two follow-ups (~257 words). The DOM carries
   2,187 words of demo text in total. This is the only place the visitor sees a useful result — a simulated one.
3. **Choice Desktop vs CLI vs MCP.** Made inside the "Connect your agent" dropdown: Desktop first, "Or connect
   from the command line" second. MCP is never offered as a path on the landing; it appears only as a label
   ("MCP & CLI for your Agent", trust strip) and in the page title. ChatGPT / Claude-in-browser setup (needs a
   public tunnel) is not mentioned anywhere on the landing.
4. **Download** (`/en/download`). Big OS button, other systems, 8 app screenshots, 47 earlier versions, first-open
   steps (Linux: FUSE, apt repo, fingerprint), updates, uninstall. **No "after installing" step**: nothing says
   "open the app, pick Telegram, sign in, then ask your agent X". It ends with "What WireCat Desktop does" and
   "Prefer the terminal?" links.
5. **Connect instructions / first source.** Live only in the app (docs: content/docs/desktop/index.mdx:35-75):
   Welcome → Your computer (Node/npm check) → Choose tools → Install (~1-2 min each) → Agents (skill copied to
   Claude Code, Codex, Cursor, Gemini CLI, OpenCode, Hermes, OpenClaw) → Sign in (phone + code for Telegram) → Done
   → Start a sync. Then the visitor must open their own agent and ask.

**Clicks to a first useful answer (inferred from the docs, not timed):**
- Desktop path: 2 clicks on the site + OS install + ~8-10 clicks in the onboarding + sign-in typing + a history
  sync + switching to the agent and typing a question ≈ 12-15 interactions and several waits.
- CLI path: 2 clicks (open dropdown, Copy request) + paste into Claude Code/Codex + answer the agent's sign-in
  questions + ask ≈ 3 clicks plus agent turns. This is the shortest path for the stated audience, but it is
  the second option inside a dropdown.
- No agent at all (the ex-manager case): dead end. The only hint that you need an agent and may pay for it is
  "Free tools. Your existing agent or model may have its own costs." in the last block.

**Private data explanation:** hero "Everything stays on your computer."; trust strip "WireCat has no servers to
send them to. Only your AI agent receives your data, and only for your task. You choose where its model runs.";
dropdown "Signing in adds a device to your account." The trust strip is accurate; the hero line is absolute (see
unbacked promises U1).

## 10-second test (first screen only, written honestly)

| Question | EN desktop | RU desktop | EN/RU mobile |
|---|---|---|---|
| (a) What WireCat does | Mostly yes for an agent user: "your agent + your chats + find anything", and the demo shows an agent answering from chats. A non-agent visitor reads "memory for your agent" as abstract. | Same; RU headline wraps to 5 lines and is long. | Partly: text only, the demo is below the fold, a logo wall takes the rest. |
| (b) Fits my agent | Partly: Claude, ChatGPT, Codex named; Cursor, Gemini CLI, Claude Desktop not on the first screen; no hint that ChatGPT needs a tunnel or that Codex/Claude Code is the easy case. | Same | Same |
| (c) What result I get | Yes on desktop, via the demo (a call brief with sources). | Yes | No: no result visible above the fold. |
| (d) Where to click | "Connect your agent", but it opens a 5-action panel, and "connect" presumes you have an agent. | Same | Same; plus a phone user is offered "Download the desktop app" they cannot use on the phone (no "send me the link"). |

Verdict: desktop passes (a)(c)(d) for a Claude Code/Codex user, fails (b) partly; mobile fails (c) and is weak on
(a). For a visitor without an agent, the first screen does not say what they need first.

## Block inventory (EN order; RU same order; the demo is nested in the hero, listed apart)

| # | Block | Words | Verdict | Why |
|---|---|---|---|---|
| 1 | Hero (headline, subline, 2 CTAs, 20-21 logo wall, "Free, open-source...") | ~80 | **Keep, shorten** | Headline is owner-fixed. Logo wall of 20 names (incl. Attio, HubSpot, amoCRM, Asterisk, WordPress) pulls against "messengers first" and repeats block 6; cut to ~6 or make it one line "+15 more". Add one line on what you need (an agent such as Claude Code or Codex). |
| 2 | Chat demo (4 scenarios x 2-3 messengers, 3 reveal steps) | ~110 visible / 2,187 in DOM | **Keep, shorten** | It is the only "result" on the page and it works. Trim to 2 scenarios, keep the first answer, show "Continue" only once; on mobile move it above the logo wall. |
| 3 | Start with your chats: Personal / Bots / Group admins (9 capabilities + "3 more" each, 3 guide links) | 255 | **Shorten** | Bots and Group admins are secondary audiences (PRODUCT.md:16-17). Keep Personal chats; move Bots/Admins to one link each or to docs. |
| 4 | WireCat Desktop sets it all up (3 lines, screenshots, CTA) | 92 | **Keep, move up / merge with setup** | It is the actual first step for a non-terminal user. Screenshot shows app v0.7.5 while the download is 0.12.15 (en-section-04.png vs en-download-desktop-full.png). |
| 5 | Search, connect and remember (3 outcomes) | 127 | **Shorten or remove** | Repeats the headline and the demo in abstract words. |
| 6 | What you can use today (22-row integrations catalogue + "How does this fit together?") | 290 | **Move to docs / features page; keep a 1-line summary** | ~1,080 px tall on desktop; lists CRMs and WordPress for the primary audience; duplicates hero logos. Note "linear" label but the command is `lnr` (tools.json). |
| 7 | Why it works this well (9 reasons) | 141 | **Shorten to 3 or move to /features** | Feature list language ("Flexible permissions", "Action history") for a decided visitor, not a first-time one. |
| 8 | Trust strip (Open source / Your data / MCP & CLI) | 101 | **Keep, move up** | The only accurate privacy explanation; deserves to sit near the CTA. |
| 9 | Time-saving calculator (3 sliders, "23 minutes a day") | 92 | **Remove (proposal for the owner; it was owner-selected, DESIGN.md:116)** | An invented estimate with default numbers, next to a rule against benchmarks. It answers "how much" before the visitor knows "how". Excludes setup and history sync, the real costs. |
| 10 | Closing: Give your agent somewhere useful to start + search playground | 94 | **Keep, simplify** | Good first-step copy ("start with Telegram, ask about a conversation you already have"). The search playground is a separate idea; move to docs/search. |

## Unbacked or overstated promises

| id | Landing text (source) | What the docs say | Status |
|---|---|---|---|
| U1 | EN only: "Everything stays on your computer." (design/homepage-chat-treatments/release-locales.json:669 key) | The agent's model provider receives what the agent reads (content/docs/security.mdx:61-63); `tg`/`max` word search also asks the messenger's server by default (content/docs/what-is-indexed.md:23); browser chats reach the tool through a public Tailscale address (content/docs/browser-apps.mdx:7-9). RU «Все хранится на вашем компьютере» (:669) and ES «Todo se queda en tu ordenador» (:1390) — RU already says "stored". | Overstated in EN (ES close to EN). The trust strip (:673) is accurate. Fix: make EN match RU ("Everything is stored on your computer"), not a positioning change. |
| U2 | "Claude, ChatGPT, Codex" listed as equals (release-locales.json:669, 674) | ChatGPT needs an app that supports remote MCP over HTTP with OAuth, a custom-connection option in the account, a Tailscale account with Funnel, and the computer awake (content/docs/browser-apps.mdx:7, 32-36). Desktop's Connect guide does the public-address step, one address for all tools (browser-apps.mdx:38). | Backed, but the conditions are not hinted on the landing. |
| U3 | Download page caption "ChatGPT can now use your Telegram, set up in a few clicks." (lib/download.ts:206; content/docs/desktop/index.mdx:279) | After a one-time Funnel setup, Desktop gives the address in one click (content/docs/desktop/tailscale-funnel.mdx:9). The one-time part stays manual: install Tailscale, create/sign in to an account, turn on MagicDNS and HTTPS in the Tailscale console, approve Funnel (tailscale-funnel.mdx:49, 214-222). | Partly backed: "a few clicks" holds only after that setup. |
| U4 | "No npm, no terminal." / "No terminal needed." (release-locales.json:661, 678, 696) | Backed for setup: the app installs Node.js itself if missing (content/docs/desktop/index.mdx:30-33). But the agents it serves (Claude Code, Codex) are terminal programs. | Backed literally; misleading for a no-agent visitor. |
| U5 | "100% Bot API coverage for the supported messenger versions" (release-locales.json:19) | All 185 Telegram and 33 MAX methods (content/docs/bot-api.mdx:12). Nothing for WhatsApp, which the same block lists via "business bots". | Backed for tg/max; "messenger versions" wording is vague. |
| U6 | "Google Meet · gcal · calls, participants and transcripts" (catalogue) | Transcripts only from Google Workspace accounts (content/docs/google-meet.mdx:17). | Partly backed, missing the limit. |
| U7 | "Digests of your chats, mail and meetings. In Telegram or by email." (release-locales.json, Desktop block) | Needs an AI model or agent and a Telegram bot or mail account (content/docs/desktop/digests.mdx:40, 111). | Backed, prerequisite not stated. |
| U8 | "23 minutes a day / 8.6 hours over 22 working days" (calculator default) | No measurement exists; the block says it is an estimate. | Not backed by data (labelled as estimate). |

Backed (checked): local store and offline search (what-is-indexed.md); keyring storage; read-only/confirmation
permissions (security.mdx:43-54); Hermes, Gemini CLI, Cursor, Claude Desktop setup (agents.mdx:30-35, 465-475);
"agents use only what you approve" for Memory (desktop/memory.mdx); Desktop installs Node itself.

RU-only sources: Билайн (Beeline) is released (`npm view @wirecat/beeline-cli version` → 0.12.2; RU-only page
content/docs/beeline.mdx:38) but missing from tools.json. Яндекс Телемост is backed via `mail`
(content/docs/telemost.mdx:7-9). Not unbacked.

## Setup per client (from the docs)

| Client | Route | Setup the docs describe | Desktop "Agents" step does it? |
|---|---|---|---|
| Claude Code | CLI + skill | `tg personal setup --agent claude` (content/docs/agents.mdx:52-62); also plugin marketplace (agents.mdx:321) | Yes (desktop/index.mdx:64-66) |
| Codex | CLI + skill | `tg personal setup --agent codex` (agents.mdx:56-62, notes :129) | Yes |
| Cursor | CLI + skill, or MCP config | `--agent cursor` (agents.mdx:62); MCP JSON (agents.mdx:465-475) | Yes |
| Claude Desktop | MCP (stdio) | Edit `claude_desktop_config.json` with `tg personal mcp config` output (agents.mdx:465-475) | Not listed (inferred: manual) |
| ChatGPT / Claude web | remote MCP over HTTPS | Tailscale Funnel + connector in the chat app; Telegram and MAX documented (browser-apps.mdx) | Desktop Connect guide does the address step (browser-apps.mdx:38) |

The hero says "Claude"; that word covers three products with three different setups.

Doc drift, not a landing bug: PRODUCT.md:22-26 says Notion is planned and lists 8 tools; tools.json has 21
including notion, slk, lnkd, gthb, linear. The Desktop screenshot names "Memo memo" while the catalogue says "Files".

## Other findings

- **Bare `/download` and `/en` return 404** (curl, 2026-12-07). Blog posts print "wirecat.dev/download" as link text
  (content/blog/wirecat-desktop-0-8/index.md:55 and five other posts); anyone who types or shares that URL lands
  on an unstyled Next 404 (verified by curl and by a first screenshot pass, later overwritten by the /en/download
  shots). Low impact: every in-site link goes to /en/download, which works. Static export (next.config.mjs:13) with no redirect file in public/.
- Mobile visitors (iPhone UA) get "Download the desktop app" in the CTA panel (en-iphone-cta-open.png); nothing
  lets them send the link to their computer.
- Cookie banner covers the lower third of the mobile first screen until answered (en-mobile-fold.png).

## Analytics hooks

- PostHog loads only on the production host after the consent flow, `autocapture: false`, no heatmaps, no dead
  clicks (lib/analytics.ts:19-35; components/site-analytics.tsx:40-54). Pageviews: probably on through the
  `defaults: "2026-08-30"` preset (inferred, not checked in PostHog docs).
- Custom events: only two names exist, `installation_command_copy` and `setup_guide_open`
  (lib/site-events.ts:8-11), with tool/locale/surface. Fired from components/landing/editorial.tsx:322 and :430,
  components/text-snippet.tsx:84, components/landing.tsx:182, :233.
- Gaps: tool is limited to tg/wa/max (components/landing/editorial.tsx:67; lib/site-events.ts:41), so zm, drive and
  wcat picks are dropped. "Copy request for your agent" and "Copy terminal command" both fire
  `installation_command_copy` (the request text contains `npm install -g @wirecat/tg-cli`, matched by
  lib/site-events.ts:50-56), so the two paths cannot be told apart. **No event for the Desktop download click**
  (the main CTA, on landing and /download), the dropdown open, demo tabs/Continue, calculator or catalogue.

## Screenshots (all in (session scratch) audit/)

First screen: en-desktop-fold.png, en-desktop-fold-nocookie.png, ru-desktop-fold.png, ru-desktop-fold-nocookie.png,
en-mobile-fold.png, en-mobile-fold-nocookie.png, ru-mobile-fold.png, ru-mobile-fold-nocookie.png,
en-iphone-fold.png, ru-iphone-fold.png.
Full page: en-desktop-full.png, ru-desktop-full.png, en-mobile-full.png, ru-mobile-full.png.
CTA panel: en-desktop-cta-open.png, en-mobile-cta-open.png, en-iphone-cta-open.png, ru-iphone-cta-open.png,
en-desktop-cta-tools.png, en-mobile-cta-tools.png.
Sections (desktop): en-section-01..10.png, ru-section-01..10.png.
Demo: en-demo-*-end.png, en-demo-before-a-call-expanded.png.
Download: en-download-desktop-fold/full.png, en-download-mobile-fold/full.png, ru-download-*.png.
