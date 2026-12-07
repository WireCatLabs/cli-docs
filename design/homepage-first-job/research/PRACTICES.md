# Landing practices for WireCat (research notes, 2026-12-07)

Scope: what serious sources say about landing pages for developer tools and AI-agent tools, how to test a landing
with ~20 visitors a day, and which design skills and DESIGN.md references we can use for alternative versions.
Every claim has its URL. A URL marked "(search result, page not opened)" was seen only as a search snippet.
Strength tags: **[data]** = a study with a sample and numbers, **[obs]** = a structured
review without published method, **[opinion]** = expert or vendor opinion, **[vendor-data]** = numbers from a seller
of that thing. Anything I conclude myself is marked *inferred*.

## Part A. What the sources say

### A1. The first 10 seconds decide; most attention stays in the first screen
- NN/g (Nielsen, 2011) on Liu, White and Dumais, SIGIR 2010: 205,873 pages, 2 billion+ dwell times. Leaving is most
  likely in the first 10 seconds; many still leave in the next 20; after ~30 s the leave rate drops and people stay
  2+ minutes. Users read about a quarter of the text. Advice: state the value proposition within 10 seconds.
  **[data]** https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/
- NN/g scrolling eyetracking (2018): 57% of viewing time above the fold (down from ~80% in 2010), 17% on the second
  screen, 26% for the rest. Over 65% of above-the-fold time is in the top half of the viewport. **[data]**
  https://www.nngroup.com/articles/scrolling-and-attention/
- NN/g homepage principles: the hero carries a descriptive tagline that says what the company does; a generic
  welcome that pushes the brief below the fold is a named anti-pattern. Carousels: prefer a static hero.
  **[opinion, from NN/g research practice]** https://www.nngroup.com/articles/homepage-design-principles/ ·
  https://www.nngroup.com/articles/designing-effective-carousels/ (both search results, pages not opened)
- NN/g scanning: people scan in an F-pattern or a layer-cake pattern (eyes on headings, rare stops in body text);
  descriptive headings make scanning efficient. **[data, eyetracking since 2004-2006]**
  https://www.nngroup.com/articles/layer-cake-pattern-scanning/ ·
  https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/ (search results, pages not opened).
  *Inferred:* each section heading on the landing should carry its claim on its own.
- *Inferred for WireCat:* the semi-technical reader who spent 10 minutes and could not name the benefit is the exact
  failure these numbers predict. The first screen, top half, must name who it is for and what changes for them.

### A2. AI-tool homepages fail at "how does it work" and "show me a real example"
- Crazy Egg in-house study, 33 senior buyers (founders, PMs, engineers, developers, marketers), unmoderated
  UserTesting sessions on 6 AI-tool homepages (Lovable, v0, Jasper, Copy.ai...). 97% saw the tool could save time,
  but 97% said the homepage did not explain how the product works, 67% missed in-product examples and use cases,
  57% did not trust the claims, only 45% would definitely try. **[data, small n, vendor blog]**
  https://www.crazyegg.com/blog/ai-tool-homepages/
- *Inferred:* WireCat's strongest asset is a real-looking agent answer built from the user's own chats. A concrete
  "question -> what the agent found -> where it came from" example answers both the "how" and the "example" gaps.

### A3. Developer-tool landing structure (Evil Martians, 100+ pages, 2025)
https://evilmartians.com/chronicles/we-studied-100-devtool-landing-pages-here-is-what-actually-works-in-2025
**[obs]** (no method or counts published, except where noted)
- Common order: hero -> trust block -> features -> social proof -> supporting (comparison, pricing, FAQ, changelog)
  -> final CTA.
- Hero: "vast majority" centred headline with a visual below; side-by-side is the exception.
- Six hero visual types: animated/static product UI, code snippet, live embed, abstract, none. Code snippets for
  tools with little UI; live embeds only for narrow-scope tools.
- Two CTAs: a bold specific primary ("Download now", "Start building", not "Get started") plus a lighter secondary
  (docs, GitHub). "Open source users are users, too."
- Trust block right after the hero. For individual/developer products: GitHub stars, usage numbers, awards; without
  known clients, one short testimonial. About half use an auto-scrolling logo carousel (quantified).
- Features: problem-oriented storytelling recommended for early products; "How it works" section is useful when
  AI or automation is involved.
- Social proof: "nearly all" curate quotes by hand. Early stage: one quote is enough.
- Pricing on the landing: only a handful. FAQ accordion near the end is common.
- Final CTA: full-width block with one goal.
- Clichés to drop: "built by developers for developers", "lightning-fast", "next-gen", "future-proof", "get started
  in minutes". **[opinion]** https://evilmartians.com/chronicles/hey-developer-tool-teams-dont-copy-these-copywriting-cliches

### A4. Specific beats vague; the plain CTA wins (measured on their own site)
https://evilmartians.com/chronicles/how-to-kill-conversions-on-your-developer-tool-landing-page
- Replacing vague copy with specific facts and testing CTAs: site conversion 0.1% -> 2.0%. **[data, own site, no
  sample or window given]**
- "Build with us" -> "Hire Martians": click rate 1.3% -> 2.0%. **[data, same caveat]**
- Too many first-screen distractions (carousels, newsletter, social buttons) buried the basics; from user
  interviews. **[qualitative]**
- Treat the page as an experiment: define metrics before a change. **[opinion]**

### A5. A redesign that measured activation, not clicks (AppSignal, Evil Martians)
https://evilmartians.com/chronicles/plus-14-percent-activated-users-for-appsignal-designing-a-new-homepage-in-code
- One-line positioning ("One install replaces your whole stack at 50% of the cost"), sections framed as the
  visitor's questions, an "anti-sell" section that filters out bad-fit visitors, product shown instead of art.
- PostHog A/B: CTA clicks 636 -> 679 (+7%), signups 109 -> 112 (+3%), activated users 57 -> 65 (+14%), time on site
  +31%, scroll depth +25%. **[data, but tiny counts: 57 vs 65 is not statistically meaningful; no window given]**
- *Inferred:* the useful lesson is the metric. For WireCat the "activation" is the first successful local search,
  not the landing click.

### A6. Positioning before copy (April Dunford)
https://www.lennysnewsletter.com/p/positioning **[opinion, widely used framework]**
- Order: competitive alternatives (what people do today, often the status quo) -> differentiated capabilities ->
  value -> best-fit customers (who cares most) -> market category (the frame in which the value is obvious).
- Start in an existing category and add a qualifier; creating a new category is expensive.
- Positioning is not the tagline; messaging is built on it.
- *Inferred for WireCat:* the alternative is "scroll Telegram/WhatsApp/mail search by hand, or paste chats into
  ChatGPT". The frame people already know is "give your AI agent access to X" (MCP/connectors). The qualifier is
  "all your messengers and mail, searched on your own computer, by the agent you already use". The best-fit customer
  is the person who already runs Claude Code/Codex daily, which matches the owner's hypothesis; the semi-technical
  manager is outside that segment, so his "no model bundled -> nobody bothers" is a valid signal about a different
  segment, not proof the page fails for the target one.

### A7. Developer marketing practice (PostHog)
- "Your website is your best salesperson"; treat it like a product; speak like your users; be opinionated; address
  the main reasons someone would not try it; ask signups "where did you hear about us"; add llms.txt and "copy as
  Markdown". **[opinion, from a successful dev-tool company]**
  https://newsletter.posthog.com/p/40-things-weve-learned-about-marketing
- Homepage shows code examples; a "You'll hate PostHog if..." section names who it is not for. **[opinion]**
  https://posthog.com/blog/brand

### A8. Interactive demo vs video vs static
- HockeyStack, 24 B2B SaaS companies: visitors who used an interactive demo converted to MQL at 1.8% vs a 1.1%
  benchmark from a different report; not an A/B, correlation only, buyers who click demos are already motivated.
  **[data, weak design]** https://hockeystack.com/lab-blog-posts/do-interactive-demos-work
- Navattic reports (28,000+ demos in 2025, 40,000+ in 2026): engagement and completion benchmarks; "interactive
  demos can raise site conversion 16%" (2024 edition). **[vendor-data]**
  https://navattic.com/report/state-of-the-interactive-product-demo-2025
- I found no independent study comparing video vs interactive vs static for developer tools. *Inferred:* for a CLI or
  agent tool the cheapest "interactive" is a scripted terminal or chat replay of a real-looking session, which is
  also what Evil Martians lists as a hero type ("code you can run instead of a screenshot").

### A9. Calculators
- No independent study found. Vendor figures conflict (Outgrow quotes 4.7-9.3% in one place and 40-60% in
  another). **[vendor-data]** https://outgrow.co/blog/b2b-calculator-ideas-lead-generation (search result, page not opened)
- The current landing already has an "editable estimate" (PRODUCT.md, "Hero headline" paragraph;
  design/homepage-memory/calculator.html). *Inferred:* with no price to justify, an ROI-style estimate is weak
  evidence for WireCat; keep it below the example and the setup, never in the first screen. Not a removal proposal
  without a test (it is an owner-selected part of the composition).

### A10. Logo walls, integration grids, social proof
- CXL eyetracking study compared high-profile vs low-profile logos and follower counts vs no proof; it measured
  attention and recall, not conversion. **[data, attention only]** https://cxl.com/research-study/social-proof/amp/ (search result, page not opened)
- Optimizely case: comScore +69% leads after adding a customer logo/testimonial. **[vendor case study]**
  https://www.optimizely.com/case-studies/comscore (search result, page not opened)
- Evil Martians: utilities show integration logos; developer products use stars/usage numbers. **[obs]** (A3 URL)
- *Inferred for WireCat:* there are no customer logos and invented counts are banned (PRODUCT.md). An integration
  grid of the services it reads (Telegram, WhatsApp, Gmail/IMAP, Zoom, Drive, Slack, Linear, GitHub...) plus the
  agents it works with (Claude Code, Codex, Cursor...) is honest proof of scope and answers "is this just a Telegram
  MCP". Order it as PRODUCT.md requires: messengers first (Telegram, WhatsApp; MAX only for RU at the top), then
  mail, meetings, documents, calendar, notes. PRODUCT.md "Evidence on Hand" bans stars, downloads, customers,
  testimonials and press, so the usual dev-tool trust block (stars, usage numbers, one quote) is not available;
  the trust block must be facts: Apache 2.0, on npm, MCP server + skill in each tool, runs on your computer.

### A11. Open-source pattern (GitHub-first CTA, install command in the hero)
- Evil Martians: GitHub or docs as the secondary CTA; stars as trust (stars not allowed for WireCat, see A10).
  **[obs]** (A3 URL)
- Common component pattern: copyable install command with a copy button in the hero, star badge beside it.
  **[opinion/templates]** https://www.shadcn.io/blocks/hero-dark-install-command (search result, page not opened)
- Ollama's own homepage (see Part B, DESIGN.md) is the cleanest real example: heading, one install line, one
  Download button, a "your data stays yours" strip. **[obs, from the extracted DESIGN.md]**

### A12. Trust and AI agents (context)
- Stack Overflow 2025 survey: trust in AI output fell (reported as 46% distrust accuracy vs 31% the year before);
  31% use AI agents now, 38% do not plan to. **[data, figures vary between write-ups]**
  https://stackoverflow.blog/2025/12/29/developers-remain-willing-but-reluctant-to-use-ai-the-2025-developer-survey-results-are-here/ (search result, page not opened)
- Evil Martians 2026: AI features should be opt-in, reversible and explainable. **[opinion]**
  https://evilmartians.com/chronicles/six-things-developer-tools-must-have-to-earn-trust-and-adoption
- *Inferred:* "your data is copied to your computer, the agent you already trust reads it, nothing goes to us" is a
  trust message worth one plain line near the hero (PRODUCT.md already says privacy limits get one plain line).

### A13. Not covered or not relevant
- Baymard: research is about e-commerce (product lists, checkout). Nothing found that applies to a free dev tool.
- a16z / YC: one search found no own pages from either on dev-tool websites; only practitioner blogs ("market to
  developers, sell to their boss"; "focus on one use case and one persona"). **[opinion]**
  https://daily.dev/blog/developer-tools-competitive-positioning-how-to-stand-out (search result, page not opened)
- Video vs interactive vs static: no independent study found (see A8).

## Top 10 recommendations (ranked by fit for WireCat x strength of evidence)

Each was checked against PRODUCT.md (PRODUCT.md) and
docs/MARKETING.md. They are changes to the current editorial landing (slogan "Memory for your agent...", sample
conversations, capability lists, trust strip, editable estimate), not a blank slate.

1. **Make the top half of the first screen answer "who is this for, what changes for me".** The slogan stays; the
   subline under it names the reader ("you already use Claude Code, Codex or Cursor") and the messengers first.
   Strength: data (NN/g dwell time + scrolling, A1).
2. **Turn the sample conversation into a visible "how it works" moment:** the question, the agent running
   `wcat search all`, which sources it read (a Telegram chat, a mail thread, a Zoom transcript), the answer with
   where each part came from. Sample chats stay unlabelled (PRODUCT.md "Evidence on Hand"). Strength: data, n=33
   (AI homepages: 97% "didn't explain how it works", 67% "no in-product examples", A2).
3. **Support the slogan with the known frame plus a qualifier.** Do not change the headline. In the subline:
   "connect the agent you already use to your Telegram, WhatsApp, mail and meetings; everything is searched on your
   computer". "Personal context" stays out of headings. Strength: opinion, strong framework (Dunford, A6).
4. **Specific copy and a specific primary CTA** ("Download WireCat Desktop", "Install for Claude Code"), not
   "Get started"; drop clichés. Strength: one site's own measurements, no sample given (Evil Martians 0.1% -> 2.0%,
   1.3% -> 2.0%) + obs (A3, A4).
5. **Two CTAs: primary install/download, lighter secondary GitHub or docs.** Strength: obs (A3, A11).
6. **A short "How it works" in three real steps** (copy your history to your computer -> connect your agent ->
   ask). It is a real sequence, so numbers are justified; it sits after the outcome, as PRODUCT.md principle 1 wants.
   Strength: obs (A3) + data on the "how it works" gap (A2).
7. **An honest source-and-agent grid instead of a logo wall:** messengers first, then mail, meetings, Drive,
   calendar, notes; then the agents it works with. It also answers "is this just a Telegram MCP". Stars, counts and
   quotes are banned, so the trust block is facts (Apache 2.0, npm, runs on your computer). Strength: obs +
   inferred (A10).
8. **Measure activation, not clicks:** install -> first sync -> first successful search. Strength: anecdotal
   (AppSignal: activation 57 -> 65 users, too few to be significant) + opinion (A4, A5).
9. **Keep the first screen quiet:** one static hero, no carousel, no newsletter box, the editable estimate below
   the fold. Strength: NN/g guidance + qualitative interviews (A1, A4).
10. **Write headings that carry the claim alone** (people scan headings: layer-cake pattern). Strength: data
    (NN/g eyetracking, A1).

### Proposals for the owner (these touch owner decisions; not assumed)
- **P1. Say "you bring your own agent; WireCat has no model or subscription" in the first screen.** Today
  PRODUCT.md frames limits as "one plain line, never a headline" and principle 2 is "confident, not protective".
  Evidence for moving it up: AppSignal's "anti-sell" section (anecdotal), PostHog's "address the reasons someone
  would not try it" (opinion), and the one tester who named this as his main objection (one person). Proposed form:
  a confident fact in the subline ("works with Claude Code, Codex, Cursor, Claude Desktop"), not a warning.
- **P2. Move the editable estimate below the setup section** (A9). Owner-selected, so only after a test round.

## Testing a landing with ~20 visitors a day

Why not A/B: 20/day is ~600/month. With a 2% install-click rate that is ~12 clicks a month per page. A/B needs
hundreds of conversions per arm to detect even a large lift (check with https://www.evanmiller.org/ab-testing/sample-size.html).
Low-traffic guidance: if the sample needed is far above monthly traffic, skip the A/B and go qualitative
(https://support.optimizely.com/hc/en-us/articles/4410283325325, https://mida.so/enough-traffic-to-ab-test; both search results, pages not opened). [opinion]

The method (*inferred*, built from the sources below):
1. **5-second test per variant, 5-10 people each** (Lyssna recommends 5-10 for qualitative, 30-50 for numbers;
   exposure 5-20 s, use 10 s for a homepage). Questions: "What does this product do?", "Who is it for?", "What would
   you do next?". Score: share who name the job correctly (search my chats/mail with my AI agent).
   https://www.lyssna.com/guides/five-second-testing/ (search result, page not opened)
   Recruit from the target segment (people who use Claude Code / Codex): Lyssna panel with a tech screener, or 5-10
   people from WireCat's own Discord/Telegram. Lyssna screener template:
   https://www.lyssna.com/templates/how-to-screen-participants-by-technical-proficiency/
2. **Moderated think-aloud, 5 users per round, 2-3 rounds** (find ~85% of problems with 5, iterate rather than test
   15 at once; NN/g). [data, with the Faulkner 2003 counterpoint that 5 can find as little as 55%]
   https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/
   Include 1-2 semi-technical non-target people on purpose, to see where the page loses them.
3. **Paid message test if budget allows:** Wynter, 15-30 verified B2B respondents, 12-48 h, from $899. Good for
   headline clarity with developers; costly for this stage. [vendor info] https://wynter.com/products/message-testing (search result, page not opened)
4. **Event funnel on live traffic in PostHog, read weekly, not as a test.** The site already uses PostHog
   (lib/analytics.ts:18-35): autocapture off, surveys off,
   cookieless until consent, session recording only after consent. Only two custom events exist:
   `installation_command_copy` and `setup_guide_open`, for tools tg/max/wa and surfaces hero/footer/closing/
   installation (lib/site-events.ts:3-11). Gaps (*inferred*, to
   confirm in the components): no event for a Desktop download click, a GitHub click, or reaching the sample
   conversation / how-it-works section. Funnel: pageview -> section seen -> install copy or Desktop download ->
   setup guide open -> (outside the site) first sync/search. Compare variants one after another, 2-4 weeks each,
   and trust only big swings (about 2x), not small ones. Note: cookieless counting before consent means unique
   visitors are approximate.
5. **One question after install** ("What almost stopped you?" and "Where did you hear about WireCat?") in the
   setup guide or Desktop first run, to collect objections in the visitor's words (PostHog practice, A7). PostHog
   surveys are disabled in lib/analytics.ts (`disable_surveys: true`), so this is either a plain form or a choice
   to enable surveys.

## Part B. Skills and design references

### B1. Installed on this machine (nothing installed by me)
- **frontend-design** (Anthropic, official plugin, v1.1.1):
  ~/.claude/plugins/cache/claude-plugins-official/frontend-design/1.1.1/skills/frontend-design/SKILL.md
  Distinct visual direction; hero must open with "the most characteristic thing in the subject's world"; lists
  AI-design tells to avoid (cream + serif + terracotta, black + acid green, broadsheet hairlines, SaaS card kit,
  ALL-CAPS eyebrows, one accented word in a headline, numbered markers on non-sequences). Plan -> review against
  brief -> build -> critique loop. Also in anthropic-agent-skills marketplace copy:
  ~/.claude/plugins/marketplaces/anthropic-agent-skills/skills/frontend-design/SKILL.md
- **theme-factory** (Anthropic skills): 10 preset themes or a generated one, applicable to HTML landing pages.
  ~/.claude/plugins/marketplaces/anthropic-agent-skills/skills/theme-factory/SKILL.md
- **web-artifacts-builder** (Anthropic skills): multi-component HTML artifacts with React, Tailwind, shadcn/ui; useful
  to publish clickable variant prototypes. ~/.claude/plugins/marketplaces/anthropic-agent-skills/skills/web-artifacts-builder/SKILL.md
- **canvas-design** (Anthropic skills): static posters/PNG; only for hero art or OG images.
- **web-perf**: Core Web Vitals / Lighthouse audit. ~/.claude/skills/web-perf/SKILL.md
- **wirecat-docs**: house rules for wirecat.dev pages (EN/RU/ES, screenshots). ~/.claude/skills/wirecat-docs
- **writing-messages / writing-posts**: owner's voice for public copy (with cli-private community/VOICE.md).
- **Impeccable traces:** the skill itself is not installed, but four Impeccable subagents are in
  ~/.claude/agents/ (impeccable-documenter, impeccable-finish-reviewer, impeccable-asset-producer,
  impeccable-manual-edit-applier), and the site repo already has its artifacts:
  .impeccable/ (surfaces/*.md direction contracts, review screenshots),
  PRODUCT.md and DESIGN.md (Impeccable's init/document outputs).
- **find-skills**: ~/.claude/skills/find-skills/SKILL.md describes `npx skills find` and skills.sh.
  I did not run `npx skills` (it downloads a package); I searched skills.sh and GitHub on the web instead.

### B2. Public skills (not installed)
- **Impeccable** by Paul Bakaus, https://github.com/pbakaus/impeccable, Apache-2.0, ~123k stars (GitHub page, read
  2026-12-07). Grew from Anthropic's frontend-design. 24 commands: shape, init, document, extract, critique (scored
  UX review), audit, bolder, quieter, distill, colorize, typeset, layout, animate, delight, polish, harden, clarify,
  adapt, live, generate (variants of an element)... Writes PRODUCT.md and DESIGN.md; keeps `.impeccable/` surfaces.
  For landings it can make a full-fidelity comp first or build in code. Install: `npx impeccable install` or Claude
  Code `/plugin marketplace add pbakaus/impeccable`. Best fit: `critique` + `generate` + `clarify` for alternative
  landings, and it matches what the repo already uses.
- **web-design-guidelines** (Vercel Labs), https://skills.sh/vercel-labs/agent-skills/web-design-guidelines,
  954k installs: audits UI code against Vercel's Web Interface Guidelines (accessibility, interaction) with
  file:line output. A review tool, not a designer.
- **Anthropic skills repo**, https://github.com/anthropics/skills: frontend-design, theme-factory,
  web-artifacts-builder, canvas-design, brand-guidelines (Anthropic's brand only, not for us). Already installed.
- **landing-page-design** (elayadesign), https://skills.sh/elayadesign/ai-design-skills/landing-page-design, ~603
  installs, first seen 2026-07 (search snippet; unverified, below the 1K-install bar find-skills sets). Not
  recommended without reading it first.
- **LaunchKit** (Evil Martians), https://evilmartians.com/products/launchkit: free open-source landing template for
  developer tools built from their 100-page study. A template, not a skill; useful as a structural reference.

### B3. Three DESIGN.md picks from awesome-design-md (VoltAgent/awesome-design-md) design-md
Checked: none of Ollama, Raycast, Cursor, Supabase, Linear or Vercel is named in the past rounds' DIRECTION/DESIGN
files under design/ (grep, 2026-12-07); past rounds used their own
green/paper/terminal systems (e.g. design/homepage-next/DESIGN.md:16-29), so these are new directions.
Constraint: the WireCat purple monogram stays (PRODUCT.md "Brand Commitments", line 81), so these are references
for structure and mood, not palettes to copy.

1. **Ollama** - awesome-design-md (VoltAgent/awesome-design-md) design-md/ollama/DESIGN.md
   Why: the closest product cousin (local, open source, privacy-first, CLI + desktop app). Homepage as a README:
   one centred heading, inline install line, one black Download pill, and a "Your data stays yours" strip with a
   line-drawn lock (DESIGN.md lines 5, 250, 363-364). Matches recommendations 1, 5, 10 and the "privacy in one plain
   line" rule. Variant idea: "README landing" with `npm i -g @wirecat/...` and a Desktop download side by side.
2. **Raycast** - awesome-design-md (VoltAgent/awesome-design-md) design-md/raycast/DESIGN.md
   Why: a dark developer page that is "an extended product screenshot", plus a store of extension tiles where
   saturated colour appears only inside app-icon tiles (lines 4-6, 281-344). This maps directly onto WireCat's many
   sources: an honest integration grid (Telegram, WhatsApp, mail, Zoom, Drive, Slack, Linear, GitHub) with brand
   colour only in tiles, keeping WireCat purple for chrome. Answers "not just a Telegram MCP" (rec 7).
3. **Cursor** - awesome-design-md (VoltAgent/awesome-design-md) design-md/cursor/DESIGN.md
   Why: an AI-agent product whose signature visual is a timeline of agent actions (Thinking / Reading / Grepping /
   Editing / Done) in pastel stage colours, with mono code surfaces on half the page (line 4, 22-25). That is the
   best pattern for rec 2: show the user's agent running `wcat search all`, reading Telegram + mail + a Zoom
   transcript, and answering with sources. Caution: its warm-cream canvas is one of the AI-design tells listed in
   frontend-design, so borrow the timeline, not the canvas.
   Runner-up: **Supabase** (awesome-design-md (VoltAgent/awesome-design-md) design-md/supabase/DESIGN.md), open source,
   white + near-black with one accent and dense product mockups, if a light, calmer variant is wanted.
