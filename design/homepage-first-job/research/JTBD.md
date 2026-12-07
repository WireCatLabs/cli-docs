# JTBD research from public discussions (2026-12-07)

Scope: which "job" should lead the wirecat.dev landing. Sources: Hacker News, Habr, vc.ru, GitHub, vendor pages.

## Method and bias (read first)

- **Reddit was unreachable.** WebSearch refused `reddit.com` ("domains are not accessible to our user agent"), and
  WebFetch refused `www.reddit.com`. X was not tried for the same reason. So no r/ClaudeAI, r/Telegram, r/productivity
  voices are in this file.
- The sample leans toward **builders** (people who wrote their own Telegram/WhatsApp agent and blogged it) and
  **vendors**, not ordinary end users. Builders over-represent search and archive jobs. Treat this as a signal set,
  not demand proof.
- Tags: **[opened]** = I fetched the page and read it. **[snippet]** = only a search-result summary, not verified.
  **[vendor]** = the page sells the thing it describes.
- Quotes marked [opened] came through the fetch tool's summarizer, not raw page text. Check each against the page
  before it appears in any public copy.
- Habr and vc.ru pages show day and month but not the year. The year (2025-2026) is **inferred** from high article
  ids and from content (OpenClaw, Telegram AI summaries Jan 2026).

## Jobs

### J1. Find an old agreement, promise or decision buried in chats or mail

- **Trigger:** a dispute or a re-check months later ("what budget did we agree", "why did we decide this"), a
  contract or config someone sent long ago. Low frequency per person, high pain when it happens.
- **How people solve it today:** in-app search (word-based, misses paraphrases), scrolling by date, Telegram Desktop
  export into NotebookLM, local IMAP sync + grep, home-built Telethon pipelines.
- **Where they get stuck:**
  - Exact words are not remembered, so keyword search fails.
  - Existing Telegram MCPs only see recent history: ~200 recent dialogs, recent messages only, or pages of 50.
  - Exports go stale: "нет в файле" is not "нет в Telegram".
  - Gmail search misses mail that exists.
- **What would justify connecting an account:** one answer with a link to the source message, across years, across
  messengers and mail, and it stays current.
- **Try once vs weekly:** strong try-once "wow" if the history is already synced. Weak weekly habit: the trigger
  is rare (inferred).
- **Evidence:**
  - [opened] https://habr.com/ru/articles/1081382/ - built a Telegram memory so that, months later, "какой бюджет мы
    тогда согласовали на поездку" gets an answer with a link to the message. Rejected plain RAG because it mixes
    outdated and current decisions.
  - [opened] https://vc.ru/ai/3074226-kak-sozdat-bazu-znaniy-iz-telegram-chata-s-pomoshchyu-notebooklm - export to
    NotebookLM for "Договоренности, решения, кто за что отвечал"; limits: export only in Telegram Desktop, "Выгрузка
    это снимок на дату", 50 sources on the free plan.
  - [opened] https://habr.com/ru/articles/1071576/ - agent with Telegram session finds a VPN config sent to his
    sister months ago with no remembered phrase or date; search covers ~200 recent dialogs; "Я едва не принял «нет в
    файле» за «нет в Telegram»."
  - [opened] https://news.ycombinator.com/item?id=44640992 (Jul 2025) - oliwarner could not find a ~4-year-old
    conveyancing contract by sender, company or date: "The email wasn't available until I pages through my emails
    by date." Workarounds: Thunderbird, IMAP sync + grep.
  - [opened] https://news.ycombinator.com/item?id=48557937 - Memento, a local agentic search over 100K-500K emails;
    "Every factual claim ... can be traced back to the real email"; commenters ask for Slack and one identity per
    person across sources.
  - [snippet] https://github.com/qelphybox/tg-mcp/issues/19 - a Telegram MCP epic: without search the AI pages
    through chats 50 messages at a time.
  - [opened] https://habr.com/ru/articles/1100144/ - "чтение последних сообщений не равно полной выгрузке истории";
    no full-text search over history.

### J2. Prepare for a call or meeting (what did we discuss, what is open)

- **Trigger:** a calendar event in the next hour. Frequent for managers, sales, freelancers (several times a week).
- **How people solve it today:** scroll through each app per person; sales tools (Mixmax); DIY ChatGPT/Codex over
  Calendar, Drive, Slack, Gmail.
- **Where they get stuck:** context is split across invites, docs, chat and mail; personal messengers are not
  covered by these tools (inferred: none of the vendor tools below list Telegram or WhatsApp).
- **What would justify connecting:** a brief per attendee that includes the messenger thread, the last meeting
  transcript and open promises, with sources.
- **Try once vs weekly:** good weekly habit (the trigger repeats). Slower first result: it needs calendar plus at
  least one more source connected (inferred).
- **Evidence: vendor/supply only. I found no end-user voice describing this pain.**
  - [opened][vendor] https://learn.chatgpt.com/use-cases/meeting-prep-briefs - OpenAI's own use case: reads
    Calendar, Drive, Slack, Gmail; output: objective, attendee context, open questions, "decisions or follow-ups you
    owe", a separate "source gaps" section. Shows the agent vendors consider this a core job. No messengers.
  - [snippet][vendor] https://www.producthunt.com/posts/brief-my-meeting and
    https://www.producthunt.com/posts/1026413 (Briefdeck) - briefs from email history, past meetings, Slack.
  - [snippet][vendor] https://www.mixmax.com/why-mixmax/ai-sales-meeting-prep-and-recap/ - sales meeting prep.
  - [snippet][vendor] https://meetfranz.com/blog/stop-missing-client-messages-across-email-chat-whatsapp - freelancer
    guide: read email, chat and WhatsApp per client "as one client context"; "prepare for a client call in 30 seconds
    instead of 10 minutes".

### J3. Find a person or a recommendation in work/community chats

- **Trigger:** "I need a lawyer/plumber/contractor; someone in that group recommended one". Occasional, mostly in
  large community chats (very common in Russian-speaking expat and professional Telegram groups - inferred).
- **How people solve it today:** keyword search inside the group, re-asking the group, NotebookLM over an export.
- **Where they get stuck:** you do not remember the group or the word; also the follow-up ("what did people say
  after working with them") is spread over replies.
- **Try once vs weekly:** a charming try-once demo, rare repeat (inferred).
- **Evidence: below the 3-link bar.**
  - [opened] https://vc.ru/ai/3074226-kak-sozdat-bazu-znaniy-iz-telegram-chata-s-pomoshchyu-notebooklm - "Кого в
    чате рекомендовали как исполнителя и что писали уже после работы с ними."
  - [snippet] Beever Atlas product pitch (found via search, URL not opened): a friend recommended a restaurant in
    Telegram and the tip got buried.
  - [snippet] https://www.unisender.com/ru/blog/kak-najti-informaciyu-v-chate-ili-kanale-telegram - generic advice
    to search "юрист" inside the chat.
  - Two targeted searches (EN and RU) returned nothing more.

### J4 (added). Catch up on unread / overloaded triage: what needs me, who waits for my answer

This is the one real user's guess ("overloaded manager, rank the day") and the most repeated job in the sample.

- **Trigger:** every morning, after a meeting block, after a vacation. Daily.
- **How people solve it today:** read everything; chat summary bots (Чат Норрис); OpenClaw/Claude Code morning
  briefings over Gmail and Calendar; Beeper MCP "summarize unread"; RPLY for iMessage.
- **Where they get stuck:** sources are split across 4-6 apps; bots must be added to each chat and do not see
  private chats; email-only tools miss messengers; models treat email as urgent by default.
- **What would justify connecting:** one ranked list across messengers and mail: needs a decision / waiting for my
  reply / closed, each with a link.
- **Try once vs weekly:** best weekly (daily) habit. Fast first result: needs only recent messages, no history
  sync (inferred from PRODUCT.md:67 and `tg inbox`, `tg review --unanswered` in PRODUCT.md:60).
- **Risk:** this is the most commoditized job. Telegram's own agent "Dictator" (found in a macOS beta, not shipped)
  finds unanswered messages and drafts replies; Beeper MCP covers 12 networks locally; RPLY sells "text debt" for
  $30/month. A Telegram-only triage demo looks exactly like "a Telegram MCP".
- **Evidence:**
  - [opened] https://habr.com/ru/articles/1100144/ - work-folder summary "что требует решения, что ждёт ответа, что
    уже закрыто" with chat and message id; draft replies; Bitrix task after approval. Trigger: short "посмотри,
    пожалуйста" messages spread across chats. Bots did not fit: must be added to chats, cannot see private chats.
    (This matches the one real user's guess almost exactly, including Bitrix: one person + one builder, a signal.)
  - [opened] https://dev.to/rdeknijf/my-ai-secretary-217j - Claude Code `/briefing` "replaced a morning routine of
    checking six apps" (mail, calendar, Beeper for Signal/WhatsApp...); "the feeling of control"; pains: permission
    prompts, email over-ranked as urgent, a briefing costs a few percent of the Max session limit.
  - [opened] https://news.ycombinator.com/item?id=43532967 (WhatsApp MCP Show HN) - ahstilde: "could i use this to
    create groupchat summaries?"; Mystery-Machine wants to "summarize all the unread messages from the given group
    chat".
  - [opened][vendor] https://techcrunch.com/2025/02/06/rply-is-a-new-ai-assistant-that-responds-to-missed-texts -
    RPLY for "text debt": "mentally replying but never hitting send"; $30/month; local Llama option.
  - [opened] https://habr.com/ru/articles/1113318/ - Telegram "Dictator" agent in macOS beta: finds unanswered
    messages, drafts replies, Allow/Ask/Never permissions.
  - [snippet] https://blog.beeper.com/2025/09/03/beeper-august/ - Beeper's own MCP example is asking Claude to
    summarize unread chats.
  - [snippet] https://vc.ru/design/2730970-ai-summaries-v-telegram - "я подписан на 100 каналов и не вывожу".

### J5 (added, weak). Remember people (who is this, where did we meet, who introduced us)

Personal CRMs sell it (Dex, folk, Clay, Happenstance; [snippet][vendor]
https://happenstance.ai/guides/personal-crm). Overlaps with J2 and J3. No end-user voice found. Not ranked.

## Objections and fears (with links)

1. **Account ban** (Telegram, WhatsApp).
   - [opened] https://news.ycombinator.com/item?id=43532967 - gabll: "could you risk to have your whatsapp account
     blocked by Meta?"; vdfs: "WhatsApp will ban you if it detect any kind of automation."
   - [snippet] https://docs.telethon.dev/en/stable/quick-references/faq.html - even official apps can get an account
     banned; Telethon is abused by spammers, so Telegram learns its patterns.
   - [snippet] https://raw.githubusercontent.com/gotd/td/main/.github/SUPPORT.md - "the automated anti-abuse system
     makes incorrect bans often".
   - Conflict: PRODUCT.md:80 forbids ban talk on the site. **Proposal for the owner, not copy:** decide whether the
     docs (not the landing) answer this fear with a plain fact (read-mostly, rate limits), since it is one of the
     two most common objections.
2. **Third parties never consented; data goes to the model provider.**
   - [opened] HN 43532967 - echoangle: "you're effectively uploading chat message with other people to a third-party
     server"; _def: "If I find out someone pipes my chat messages into a LLM, I will not converse with that person
     anymore."
   - [opened] https://habr.com/ru/articles/1113318/ - unclear which messages reach a cloud model; poll of **43
     readers**: ~28% would never give access, ~28% would without limits, ~21% only with a local model, ~7% cloud with
     limited permissions, 16% unsure. Tiny sample.
3. **The agent sends something wrong in my name / prompt injection.**
   - [opened] https://habr.com/ru/articles/1071576/ - "Точное «напишу вечером» от моего имени хуже сухого
     черновика"; incoming messages treated as untrusted data.
   - [opened] HN 43532967 - lbeurerkellner: "MCP has severe security risks"; jascha_eng: many tools "will confuse any
     llm and make it send the message to the wrong person."
4. **Session file = key to the account; local data not encrypted.**
   - [opened] https://habr.com/ru/articles/1071576/ - session is "ключ от аккаунта".
   - [snippet] https://chatforest.com/reviews/whatsapp-mcp-server/ - messages stored locally but not encrypted at
     rest by default.
5. **Setup pain.** api_id/api_hash from my.telegram.org, session conflicts ("database is locked"), sessions expire
   ([opened] Habr 1071576, 1081382); Memento needs a separate tool first ([opened] HN 48557937); Habr 1100144 found
   no ready MCP and wrote its own.
6. **Cost / need an agent subscription.** Briefing eats a few percent of the Max limit ([opened] dev.to
   rdeknijf); RPLY $30/month ([opened] TechCrunch). Matches the one real user: "никто не хочет заморачиваться"
   without a bundled model (brief-common.md).
7. **Accuracy / stale memory.** "keeping the generated wiki from becoming a second messy inbox" (linggen,
   [opened] HN 48557937); NotebookLM answers must be checked against footnotes ([opened] vc.ru 3074226).
8. **"MCP is trivial / nothing new."** saberience: "MCP servers are literally just regular methods with a one line
   decorator" ([opened] HN 43532967). Relevant to "just a Telegram MCP" risk.

## Russian-speaking signals (separate)

- Habr has many builder posts in 2025-2026 connecting personal/work Telegram to agents (1071576, 1100144, 1081382),
  all hand-built, all with limits WireCat addresses (full history, no ready tool).
- Work happens in Telegram + Bitrix: Habr 1100144 ends in Bitrix task creation; the one real user also named Bitrix.
- Region-specific setup pain: login failures from a foreign VDS and suspected DPI (Habr 1071576); Telegram blocked in
  Russia, MTProto proxy and custom healthcheck needed (Habr 1081382).
- NotebookLM over a chat export is the mainstream non-developer route (vc.ru 3074226), including the recommendation
  job (J3).
- Telegram itself is moving in: AI summaries for channel posts (Jan 2026, [snippet]
  https://telegram.org/blog/new-design-ai-summaries) and the Dictator beta (Habr 1113318).
- Habr 1113318 poll is the only privacy-attitude number found (43 votes).

## Ranking for the first landing job

Scores 1-5 (inferred judgement). Frequency = how often the trigger fires; Pain; Speed = how fast WireCat shows a
result from shipped commands; NotTgMCP = how well it avoids looking like "a Telegram MCP" (needs several sources,
or a single-messenger tool already fails at it).

| Job | Freq | Pain | Speed | NotTgMCP | Evidence | Note |
| --- | --- | --- | --- | --- | --- | --- |
| J1 find an old agreement | 2 | 5 | 4 (`wcat search all` ships; needs history sync) | 4 | strong, builder-heavy | existing TG MCPs fail it |
| J4 triage, Telegram only | 5 | 4 | 5 (`tg inbox`, `tg review --unanswered`) | 2 | strongest, incl. the real user | = Dictator / a Telegram MCP |
| J4 triage across chats + mail | 5 | 4 | 3 (no single cross-source command; agent combines per-tool output) | 4 | same | commoditizing fast |
| J2 meeting prep | 4 | 3 | 2 (needs calendar + more) | 5 | vendor only | most clearly multi-source |
| J3 recommendation in a group | 2 | 3 | 3 | 2 | below bar | good RU demo |

Product check (docs, not runtime): cross-source search ships (`wcat search all`, `wcat search messages`,
`wcat search meetings`, `wcat search people`:
content/docs/search.es.mdx:147-223,
content/docs/features.mdx:92). The "unanswered" review is per messenger
(`tg personal review --unanswered 24h`, `max personal review --unanswered 24h`:
content/docs/group-analytics.mdx:227-228). I found no single
cross-source triage command. So J4 is either fast (Telegram only, looks like a Telegram MCP) or cross-source (slower,
the agent combines tools) - not both. Commoditization (Dictator, Beeper, RPLY) is an extra criterion I added on
purpose; it is not in the brief's four.

Order: **J1 > J4 (cross-source) > J2 > J3.**

## Recommendation (inferred)

- **Lead with J1 framed across sources, show J4 as the daily use.** J1 ("find what we agreed, with the link to the
  message, across Telegram, WhatsApp and mail, years back") is where public evidence shows existing Telegram tools and
  exports fail (recent-only, stale snapshots), and it already matches PRODUCT.md:21 ("remember agreements") and the
  slogan ("then find anything"). It is the try-once proof.
- J4 is the weekly hook and matches the one real user, but alone it looks like Dictator, Beeper or a Telegram MCP.
  Show it only cross-source (messengers + mail in one list), as the second block.
- J2 is the strongest "not a Telegram MCP" story but has no user-voice evidence and the slowest first result. Good
  third block or a later page, not the lead.
- J3 works as a sample chat in the RU locale, not as the headline job.
- Open question for the owner: J1's first result needs a history sync; the landing should say how long that takes
  (unmeasured here).
