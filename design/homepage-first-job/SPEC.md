# Home page, first job (2026-12-07)

One recommended structure and its copy. Three visual versions are built from this same copy, so the owner compares
design, not words. Research notes behind it: audit of the live page, JTBD signals, eight competitor pages and
landing practices, in [research/](research/) beside this file.

## Why this structure

- The live hero column has about 97 words and 21 logos. Clear pages in the set (Screenpipe, Granola MCP, Beeper API)
  use one short claim and one move.
- One semi-technical tester read the site for 10 minutes and could not name the benefit. He also stopped on "do I
  need my own model". The page never says what you need before you start.
- The only useful result a visitor sees is the simulated demo, and on mobile it starts below the fold.
- Public signals rank "find what we agreed" first: Telegram search, exports and existing Telegram MCP tools fail at it
  (Habr 1071576, vc.ru NotebookLM export, HN 44640992). It is also the job that needs several sources, so the page
  does not read as "a Telegram MCP".
- Daily triage ("who waits for my answer") is the job that brings people back, so it comes second.

## First job

Find what you agreed, years back, across Telegram, WhatsApp, mail and calls, with links to the messages.
Telegram is the first source in the example, not the product.

## Structure

1. **Hero.** Slogan (owner, 2026-11-19, unchanged). One subhead with the first job. One line on what you need. Two
   buttons. One line on where the data lives. No logo wall.
2. **Example**, right of the hero on desktop and directly under it on mobile: question, the agent's short search
   trace, answer, three source messages. Static, readable without a click.
3. **How it starts**, three steps: install Desktop, connect sources, ask your agent. Under it a compact "works with"
   table: which agents get set up by the app and which need a manual step, each linking to its docs.
4. **What people ask it**, three short cards with a sample question each: agreements, who waits for my answer,
   before a call.
5. **Sources**, one compact grid in groups (messengers first, then mail, meetings, files and work tools). One link to
   the full catalogue on /features.
6. **What stays on your computer**, the honest version: stored and searched locally, the agent and its model see what
   the agent reads, open source, read-only profiles and send limits. Links to /docs/security and GitHub.
7. **For developers**, one band: CLI per service, MCP server in each tool, agent skills, llms.txt, GitHub, docs.
8. Footer (existing).

### Current blocks

| Block | Decision |
|---|---|
| Hero with 20+ logos | Keep the slogan, replace the rest. Logos go to block 5. |
| Long interactive demo (4 scenarios) | Replace on home by the one static example. The full demo stays on /examples. |
| Personal / Bots / Group admins | Remove from home. One link each in the developer band. |
| Desktop showcase | Merge into "How it starts". |
| Search, connect and remember | Remove, it repeats the hero. |
| Integrations catalogue (22 rows) | Move to /features, keep the grouped grid. |
| Nine reasons | Remove from home, /features keeps it. |
| Trust strip | Becomes block 6. |
| Time-saving calculator | Remove. Its numbers are not measured. |
| Closing setup and search playground | Playground moves to the search docs. Setup is block 3. |

## Hero copy

### EN

- H1: **Memory for your agent.** Connect all your chats, mail and meetings, then find anything.
- Subhead: Ask Claude Code, Codex or Cursor what you agreed in Telegram, WhatsApp or mail months ago. The answer comes
  with links to the messages it found.
- Needs line: Works with the agent you already use. No new AI subscription.
- Primary button: **Download WireCat Desktop** -> `/en/download`
- Secondary link: **Set up in the terminal** -> `/en/docs/installation`
- Small links: GitHub (`https://github.com/WireCatLabs`) · Docs (`/en/docs`)
- Local line: Your history is copied to your computer, and WireCat searches that copy. Your agent and its model see only what it reads to answer you.

### RU

- H1: **Память для вашего агента.** Подключите все чаты, почту, встречи и найдите все.
- Subhead: Спросите Claude Code, Codex или Cursor, о чем вы договорились в Telegram, WhatsApp, MAX или почте несколько
  месяцев назад. Ответ придет со ссылками на сообщения, где это нашлось.
- Needs line: Работает с агентом, который у вас уже есть. Новая подписка на ИИ не нужна.
- Primary button: **Скачать WireCat Desktop** -> `/ru/download`
- Secondary link: **Установить в терминале** -> `/ru/docs/installation`
- Small links: GitHub · Документация (`/ru/docs`)
- Local line: История копируется на ваш компьютер, и WireCat ищет по этой копии. Агент и его модель видят только то, что он прочитал, чтобы ответить вам.

### ES

- H1: **Memoria para tu agente.** Conecta todos tus chats, correo y reuniones y encuéntralo todo.
- Subhead: Pregunta a Claude Code, Codex o Cursor qué acordaste en Telegram, WhatsApp o el correo hace meses. La
  respuesta llega con enlaces a los mensajes donde lo encontró.
- Needs line: Funciona con el agente que ya usas. Sin otra suscripción de IA.
- Primary button: **Descargar WireCat Desktop** -> `/es/download`
- Secondary link: **Instalar desde la terminal** -> `/es/docs/installation`
- Small links: GitHub · Documentación (`/es/docs`)
- Local line: Tu historial se copia a tu ordenador y WireCat busca en esa copia. Tu agente y su modelo solo ven lo que lee para responderte.

## Example: question -> answer -> sources

Invented people, shown plainly with no "example" label (owner, 2026-10-02).

EN

- You: What price did we agree with Anna for the redesign?
- Agent trace: `wcat search all "Anna redesign price"` · 3 sources: Telegram, Gmail, Zoom
- Answer: €4,800 in two payments. Anna asked €5,200 in Telegram on 14 March, you settled on €4,800 on the call on
  20 March, and her invoice from 2 April bills the first €2,400.
- Sources:
  - Telegram · Anna · 14 Mar: "For the full redesign I'd say 5,200, landing and app screens."
  - Zoom · Call with Anna · 20 Mar, 00:31:12: "OK, 4,800 then, half now and half after launch."
  - Gmail · Anna · 2 Apr: "Invoice #112 attached, first part, 2,400 EUR."

RU

- Вы: О какой цене мы договорились с Анной за редизайн?
- Trace: `wcat search all "Анна редизайн цена"` · 3 источника: Telegram, Gmail, Zoom
- Ответ: 480 000 ₽ двумя платежами. Анна просила 520 000 ₽ в Telegram 14 марта, на созвоне 20 марта сошлись на
  480 000 ₽, а в ее счете от 2 апреля первая часть, 240 000 ₽.
- Источники:
  - Telegram · Анна · 14 мар: «За полный редизайн я бы сказала 520, лендинг и экраны приложения.»
  - Zoom · Созвон с Анной · 20 мар, 00:31:12: «Хорошо, тогда 480, половина сейчас и половина после запуска.»
  - Gmail · Анна · 2 апр: «Прикладываю счет №112, первая часть, 240 000 ₽.»

ES

- Tú: ¿Qué precio acordamos con Anna por el rediseño?
- Trace: `wcat search all "Anna rediseño precio"` · 3 fuentes: Telegram, Gmail, Zoom
- Respuesta: 4.800 € en dos pagos. Anna pidió 5.200 € por Telegram el 14 de marzo, en la llamada del 20 de marzo
  quedasteis en 4.800 €, y su factura del 2 de abril cobra los primeros 2.400 €.
- Fuentes:
  - Telegram · Anna · 14 mar: «Por el rediseño completo diría 5.200, landing y pantallas de la app.»
  - Zoom · Llamada con Anna · 20 mar, 00:31:12: «Vale, 4.800 entonces, la mitad ahora y la otra tras el lanzamiento.»
  - Gmail · Anna · 2 abr: «Te adjunto la factura n.º 112, primera parte, 2.400 €.»

## Block copy (EN, RU)

How it starts

1. Install WireCat Desktop. / Установите WireCat Desktop.
   macOS, Windows or Linux. It installs the tools and finds your agents. / macOS, Windows или Linux. Приложение
   ставит инструменты и находит ваших агентов.
2. Connect your sources. / Подключите источники.
   Sign in to Telegram, WhatsApp, mail and the rest. History is copied to your computer, the first sync of a large
   account can take a while. / Войдите в Telegram, WhatsApp, почту и остальное. История копируется на компьютер,
   первая загрузка большого аккаунта может занять время.
3. Ask your agent. / Спросите агента.
   In plain words, in Claude Code, Codex or any agent you use. / Обычными словами, в Claude Code, Codex или любом
   вашем агенте.

Works with (from content/docs/desktop/index.mdx:64-66 and content/docs/browser-apps.mdx)

- Set up by the app: Claude Code, Codex, Cursor, Gemini CLI, OpenCode, OpenClaw.
- One manual step: Claude Desktop (add the MCP server to its settings file).
- Needs a public address: ChatGPT and other browser apps, through remote MCP and Tailscale Funnel.

What people ask it

- Agreements: "What did we agree with the landlord about the deposit?" / «Что мы решили с арендодателем про залог?»
- Replies you owe: "Who is still waiting for my answer this week?" / «Кто ждет моего ответа на этой неделе?»
- Before a call: "What's open with Marco before our call at 3?" / «Что у нас открыто с Марко перед созвоном в 15:00?»

What stays on your computer

- Your messages, mail and transcripts are copied to your computer, and WireCat searches that copy.
- Your agent reads what it needs for your question. If its model runs online, that provider sees what it reads.
- Profiles can be read-only, with a list of allowed chats and a limit on sends per hour.
- Open source, Apache 2.0.

For developers

- One CLI per service: `npm i -g @wirecat/tg-cli`, `wa`, `mail`, `zm` and more.
- An MCP server and an agent skill in each tool. `llms.txt` for any model.
- GitHub · Docs · Architecture

## Not decided here (owner)

- Whether "Memory for your agent" stays the H1. Mem0 and Supermemory sell developer SDKs with the same words.
- Whether the needs line ("No new AI subscription") belongs in the hero. PRODUCT.md keeps limits to one plain line.
- Per-channel landing pages (Telegram for Reddit, Habr, Telegram traffic) are a later test, not built here.
