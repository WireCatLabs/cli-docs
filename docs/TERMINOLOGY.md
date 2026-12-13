# Documentation terminology

Use these terms in reader-facing documentation, navigation, screenshots and examples. Give each
concept one name. Use the same concept in every language; preserve commands, settings, IDs and
actual product UI labels exactly. [AUTHORING.md](AUTHORING.md) covers page structure;
[REVIEWING.md](REVIEWING.md) covers PR and release review.

## People, tools and places

| Concept | English | Russian | Spanish | Meaning and usage |
| --- | --- | --- | --- | --- |
| AI doing the reader's task | AI agent; then agent | ИИ-агент; затем агент | agente de IA; después agente | The AI that follows the reader's request, prepares text or uses connected tools. Do not switch to assistant, model, bot or AI app as alternative names for this actor. |
| Messenger service | messenger | мессенджер | servicio de mensajería | Use the generic term for shared behavior. Name a messenger for its commands, supported differences, filters, screenshots or guide links. Do not imply support for a future messenger. |
| App the reader opens | messaging app | приложение мессенджера | aplicación de mensajería | The interface where the reader sees chats, reviews the message box and sends a message. An app is a place to act, not a synonym for an agent. |
| Place the reader talks to an agent | agent chat | чат с агентом | chat con el agente | Use this when the reader reviews text or gives an instruction to their agent. Distinguish it from a chat in the messaging app. |
| Messenger identity | account | аккаунт | cuenta | An account in a messenger. Connecting an account gives the tool access to it; it does not mean every chat has been downloaded. |
| Messenger message container | chat | чат | chat | A direct chat, group or channel. Use chat when referring to the named place containing messages; do not keep changing it to conversation, room or thread. |
| One sent or received item | message | сообщение | mensaje | Text and any attached content in a chat. Use message consistently, rather than switching to post or item. |
| Content attached to a message | attachment | вложение | adjunto | A file or media attached to a message. A link in the message text is distinct; preserve that difference in search examples. |
| A person represented in history | person | человек | persona | Someone observed in chats. A person need not be saved as a contact. |
| Address-book entry | contact | контакт | contacto | A contact saved in a messenger's address book. Do not use contact as a synonym for every person. |
| Separate automated messenger account | bot | бот | bot | A messenger bot and its account/API. Do not call an AI agent a bot merely because it automates a task. |
| Program the agent runs | command-line tool; CLI where already introduced | инструмент командной строки; CLI | herramienta de línea de comandos; CLI | The messenger tool used through commands. Introduce CLI during setup; task guides can assume the reader knows it. Keep actual command names. |
| Instructions for one tool | skill | навык | skill | The `SKILL.md` file that teaches an agent a tool's commands. It holds no login. Keep the file and command names. |
| Place that lists skills from many authors | skill directory | каталог навыков | directorio de skills | ClawHub, skills.sh, a Hermes source or a plugin marketplace. Name the directory; do not call it a store. |
| Reader's instruction | request | запрос | petición | What the reader asks their agent to do. Prompt may remain in API names or technical references; use request in ordinary task instructions. |

## Search, replies and access

| Concept | English | Russian | Spanish | Meaning and usage |
| --- | --- | --- | --- | --- |
| Finding messages | search | поиск | búsqueda | Finds messages matching the chosen conditions. State the scope and available history when it affects the result. |
| Nearby evidence | context; surrounding messages | контекст; соседние сообщения | contexto; mensajes cercanos | The messages around a result that explain what was said. The second form explains the meaning; it does not introduce a separate feature. |
| Messages over a period | chat history | история чата | historial del chat | Messages in a chat over time. Do not imply history is complete unless coverage has been checked. |
| Saved local copy | local archive | локальный архив | archivo local | The chat history stored on the computer. Keep this distinct from the messenger account and from live/server search. |
| Text awaiting a sending decision | draft | черновик | borrador | An unsent reply the reader can review and edit. Say where it is: text returned by an agent or a draft in the messaging app. Do not say the tool saved it in the app unless that capability is verified. |
| Reusable auto-reply text | template | шаблон | plantilla | Text an auto-reply rule fills in. A template is not a saved personal-message draft. |
| Conditions plus action | auto-reply rule; then rule | правило автоответа; затем правило | regla de respuesta automática; después regla | Defines when to answer and which template and limits apply. Do not describe a rule as another agent. |
| Reply sent by a matching rule | auto-reply | автоответ | respuesta automática | Sending is automatic within the rule's audience, permissions and limits; it is not approval of a draft. |
| Who may receive auto-replies | audience | аудитория | audiencia | The rule file's recipient controls. Link the audience setup at the point the reader must choose recipients. Do not assume an explicit allowlist is always required. |
| Allowed actions | permissions | разрешения | permisos | Controls what the tool may do. Keep permissions distinct from an agent's instructions and from permission to send data to an AI provider. |
| Named account and settings | profile | профиль | perfil | A named tool configuration for an account or bot. Do not use profile and account interchangeably. |
| Where else a messenger account is signed in | device | устройство | dispositivo | A phone, computer or app signed in to the reader's messenger account, as `account devices list` shows it. Telegram uses the same word. Keep it distinct from the tool's own sign-in, which is a session (сессия, sesión) and lives under `session`. Do not call a device a session. |
| Key a service issues for an account | token | токен | token | A secret that lets a tool act on an account, such as a Notion personal access token. Say what it can see. It is asked hidden and never shown. |
| An amoCRM or Kommo account's own connection | private integration | приватная интеграция | integración privada | What an account administrator makes once in amoCRM (амоМаркет) or Kommo (Settings → Integrations) for `amo`. Its long-lived token (долгосрочный токен, token de larga duración) acts with that administrator's rights; the browser sign-in through it acts as the person who signs in. A deal's stage in amoCRM is этап in Russian, as amoCRM names it. |
| A Linear work item and its key | issue; personal API key | тикет; персональный API-ключ | incidencia; clave de API personal | An issue in Linear (ENG-12) is тикет in Russian, never задача, which stays the word for WireCat's own task: `issues assign` turns a тикет into a задача. In Spanish it is incidencia, as Jira's Spanish names it, never tarea. A workflow state is статус/estado, a label метка/etiqueta, a team команда/equipo. The sidebar group of such tools is Issue trackers, Трекеры задач (the usual Russian name of the category), Gestores de incidencias. The personal API key is made in Linear (Settings → Account → Security & access) and acts with that user's rights. |
| A dated goal inside a Linear project, and the day an issue is due | milestone; due date | веха; срок | hito; vencimiento | A project milestone (`milestones create`) is веха in Russian and hito in Spanish. An issue's due date (`--due`, `due:` in `issues list`) is срок and vencimiento, as in «тикеты со сроком», «incidencias que vencen». |
| A Linear cycle | sprint | спринт | sprint | Linear calls a team's time-boxed period a cycle. The tool and the site call it a sprint (`sprints list`, `issues list sprint:<id>`) and say once on a page that Linear calls it a cycle (цикл, ciclo). |
| A service's bin for deleted items | trash | корзина | papelera | Where Linear puts a deleted issue or document until it is restored or gone for good. Say "moved to Linear's trash", not "deleted", when it can still come back. |
| A GitHub issue, a pull request and the token `gthb` signs in with | issue; pull request; fine-grained personal access token | тикет; pull request; fine-grained токен | incidencia; pull request; token fine-grained | A GitHub issue is тикет in Russian and incidencia in Spanish, as for Linear, never задача or tarea, since `sync` turns an open issue assigned to you into a WireCat task. A pull request keeps its English name in every language, as GitHub's own interface does. The token keeps GitHub's English name: it is made on GitHub's **Fine-grained personal access tokens** page and begins with `github_pat_`. A repository is репозиторий/repositorio, its owner (a user or an organization) владелец/propietario. |
| A Slack thread and the token `slk` signs in with | thread; User OAuth Token | ветка; User OAuth Token | hilo; User OAuth Token | Replies under one Slack message are a ветка in Russian and a hilo in Spanish, as Slack itself calls them; never тред. The token keeps Slack's English name (`xoxp-`) in every language, since that is the label on the app's **OAuth & Permissions** page. A Slack DM is личные сообщения in Russian and mensaje directo in Spanish. |
| What `lnkd` copies from LinkedIn and the people in it | snapshot; connection; invitation | снимок данных; контакт; приглашение | instantánea; contacto; invitación | LinkedIn's Member Data Portability API gives a member's whole data as a snapshot, read page by page. A LinkedIn connection is a контакт in Russian and a contacto in Spanish, the same word as the archive import on the exports page. The EEA is ЕЭЗ in Russian and EEE in Spanish, spelled out at its first use on each of lnkd's own pages. A short row elsewhere, such as a table of tools, keeps the abbreviation. |
| A WordPress user's key for a program | application password | пароль приложения | contraseña de aplicación | What a WordPress user makes in wp-admin (Users → Profile → Application Passwords; Пользователи → Профиль → Пароли приложений; Usuarios → Perfil → Contraseñas de aplicación) for `wordpress`. It acts with that user's rights and works until revoked. A WordPress post is пост in Russian, not запись, which reads as a write or a run record there; in Spanish it is entrada. A tag is метка/etiqueta, a category рубрика/categoría, as WordPress's own translations name them. The sidebar group of such tools is Sites and blogs, Сайты и блоги, Sitios y blogs. |
| A tool whose commands and settings may still change | beta | бета | beta | Set in `lib/beta-tools.ts`: the tool gets a Beta badge in the sidebar and a short note at the top of its start page (what works today, what may change). Its home page row says "(beta)" by hand in `design/homepage-chat-treatments/release-source.json` and `release-locales.json`, so remove it there too. Never preview, experimental or WIP. Remove the entry when the tool is stable. |
| An Attio workspace and its key | workspace; access token; scope | пространство; токен доступа; право | espacio de trabajo; token de acceso; ámbito | An Attio workspace is one company's CRM. A workspace admin makes an access token for `attio` in Workspace settings → Developers. Each scope (`record_permission:read`) lets the token read or change one kind of data; ámbito follows the mail OAuth pages. |
| A HubSpot account's key for `hubspot` | service key | сервисный ключ | clave de servicio | What a super admin, or a user with Developer tools access, makes in HubSpot (Development → Keys → Service keys) for `hubspot`. It belongs to the account, not to a person, and reads and changes what its scopes allow. A scope keeps HubSpot's English name (`crm.objects.deals.read`) and is called scope in every language. The older private app token (токен приватного приложения, token de app privada) works the same. HubSpot has no Russian interface, so a deal's stage is стадия in Russian, as on the Bitrix24 pages, and etapa in Spanish. A pipeline is воронка in Russian and embudo in Spanish, as on the b24 pages. |
| Where the computer keeps secrets | system keyring | связка ключей системы | llavero del sistema | The operating system's store for passwords and tokens: Keychain, Credential Manager or Secret Service. A tool falls back to a private file where there is none. |
| Service processing AI requests | AI provider | провайдер ИИ | proveedor de IA | The configured service that receives data for AI processing. Explain this term when external data sharing matters; a provider is not another name for the agent. |
| Configured text-generation component | model identifier (technical setting) | идентификатор модели (техническая настройка) | identificador del modelo (ajuste técnico) | The name used by an AI provider to select a text-generating component. This is a configuration value, not the agent the reader chats with. Preserve `models.replies.model` and other actual keys. |

## Sources and organization

| Concept | English | Russian | Spanish | Meaning |
| --- | --- | --- | --- | --- |
| Evidence item | source | источник | fuente | An original document, message or other stored item; retain its location. |
| Labeled item | tag | тег | etiqueta | A local label; not an access permission or project. |
| Owner-written context | note | заметка | nota | What the user writes about sources or people. |
| Reusable source-backed conclusion | memory | память; запись памяти, где иначе непонятно | recuerdo | A fact/summary/preference with evidence and a review status; source changes can make it stale. |
| Group of work records | project | проект | proyecto | Existing work record connecting tasks and evidence, distinct from a folder or tag. |
| Action to track | task | задача | tarea | An action with its own state, distinct from a note or tag. |
| Tie between two tasks | task relation; relation | отношение между задачами; отношение | vínculo entre tareas; vínculo | `blocked-by`, `follow-up-of`, `related-to` between tasks. Not a relationship (person and organization) and not a link inside a note. |
| What a task is about | category | категория | categoría | One name from a fixed list in the settings. Distinct from a tag and from a task's type. |
| Who should do a task | assignee | исполнитель | responsable | The person a task waits on. An open task with an assignee other than the owner is what that person owes the owner. A task may have none. |
| Temporary hold on a task | claim | бронь | reserva | Marks who works on a task now; it ends by itself after a set time. |
| Second task for the same thing | duplicate; merge | дубликат; объединить | duplicado; fusionar | A merge moves messages to the kept task and closes the duplicate; it can be undone and deletes nothing. |
| Source collection | folder | папка | carpeta | Explain whether it is a local file folder, Google folder or messenger chat folder. |
| Shared local file of the CLIs | local store | локальное хранилище | almacén local | The one file on the computer (`wirecat.db`) where tg, max, wcat and files keep messages, mail, notes and records. A messenger's own pages may call its chat copy the local archive. |
| The knowledge tool | wcat | wcat | wcat | The tool that answers across every source: people, projects, tasks, memories, mail search. Written lowercase, as its command. It was called Memo. |
| The local files tool | Files | Files | Files | The tool that reads notes folders, Obsidian vaults, PDF and Word files. Its command is `files`. These were part of Memo. |
| The real thing a record is about | entity | сущность | entidad | A person, an event or a document as the owner means it, with no provider id. Used on technical and developer pages; task guides say person, event or document. |
| One source's copy of an entity | source record | запись источника | registro de origen | What one source says about an entity: a Telegram user, a Zoom meeting, a calendar entry, a Drive file. It keeps the provider's id in `external_id`. Not a synonym for source (the evidence item). |
| Pointer to one stored item | reference | ссылка на источник | referencia | The typed identifier a result returns, such as `note:12` or `msg:telegram/1/77/42`. Distinct from a link written inside a note. |
| Link inside a note | link | ссылка | enlace | A note's link to another note, a person or a message. A name in plain text is not a link. |
| Sources behind a record | evidence | доказательство | evidencia | The references that show a memory or fact. |
| Record of what happened | fact | факт | hecho | A statement, question, decision or promise with evidence; proposed until accepted when an agent adds it through MCP. |
| Action an agent suggests | proposed action | предложенное действие | acción propuesta | A reply, invitation or similar an agent suggests in one account. Approving it creates a task; nothing is sent. |
| Scheduled local prompt for a task | reminder | напоминание | recordatorio | Kept on the computer and handed to a program that asks for it; never sent to a messenger or mailbox. |
| Company, team, family or community | organization | организация | organización | The owner's record, not tied to one messenger account. |
| A company the owner runs or works for | your company; own company | ваша компания | tu empresa | What `wcat owner organizations` keeps and Desktop's Your data tab edits. Never a client. A CRM's company records stay organizations. The Desktop tab is Your data / Ваши данные / Tus datos. |
| What the owner writes about himself or his company for agents | the text about you; About you | текст о вас; О вас | el texto sobre ti; Sobre ti | Set with `wcat owner update --text-file` or on the Your data tab. Not a note about another person. |
| Stated tie between records | relationship | связь | relación | A person belongs to or relates to an organization or project. It never joins two accounts into one person. |
| Company phone exchange | phone system; PBX where the reader needs the term | телефония; АТС | centralita | The system a company's numbers run through, in the cloud or in the office. Name the product (Beeline Cloud PBX, Asterisk) when the behavior is particular to it. |
| A recorded phone call | call | звонок | llamada | One call the phone system recorded. A tool keeps it as one meeting with its client and each employee (manager) who placed or answered it, however many records the phone system wrote. Not a Zoom meeting. |
| Speech of a call or meeting as text | transcript | расшифровка | transcripción | The text made from a recording, line by line with the speaker. On the phone call pages, made on the reader's computer. |
| Finding a text by what it means | search by meaning | поиск по смыслу | búsqueda por significado | A search that finds a call or note with none of the query's words, through a text model on the reader's computer. Explain it so; the model's technical name (embedding) stays in references. |
| Transcription sent to a provider | cloud transcription | облачная расшифровка | transcripción en la nube | A profile that sends the audio to a speech service such as OpenAI instead of recognizing it on the reader's computer. Always opt-in; say what leaves the computer. |
| Database reached through SSH | SSH tunnel | SSH-туннель | túnel SSH | A connection to a database behind a server's SSH login, with a user that may only forward a port. Explain it in one clause where it first appears. |
| Summary a meeting service mails after a call | meeting notes | конспект встречи; затем конспект | notas de la reunión; después notas | What Yandex Telemost sends from `keeper@telemost.yandex.ru`. A mail rule saves each one as a meeting; its «Итоги» part, or the text before the first heading when there is none, is the meeting's overview. Not a transcript, and not a note the owner writes. Quote the Desktop label as the app shows it («Конспекты встреч Телемоста»). |
| One call in a Google Meet room | Google Meet call; then call | звонок Google Meet; затем звонок | llamada de Google Meet; después llamada | What Google Meet records for each call in a room: when it ran, who joined, the transcript. gcal keeps each as a meeting beside its calendar event. Not a phone call (the call row above): name Google Meet at first use on a page. |
| A Google Meet space | Meet room | комната Meet | sala de Meet | The lasting place with one `meet.google.com` link that calls happen in. It has settings but no title or time; the calendar event carries those. |
| Owner's own stage list for deals or leads | base stage | базовая стадия | etapa base | One list for deals and one for leads, the columns of a board across every pipeline and CRM. Another pipeline's stage (стадия, etapa) is mapped onto a base stage; a pipeline is воронка / embudo, as on the b24 pages. |
| Content a file had when it was read | fingerprint (`sha256`) | отпечаток (`sha256`) | huella (`sha256`) | The hash an edit of a Disk file passes back, so a file changed since the read is refused. Say what it does for the reader (an edit lands only on the content it read); the word `sha256` stays as the field name. |
| Edits from both sides of a mirror combined | merge (of a file) | слияние (файла) | fusión (de un archivo) | A mirror puts a text file's edits made here and on the Disk together, line by line. Not the merge of duplicate tasks (объединить, fusionar). |
| Edits that cannot be combined | conflict | конфликт | conflicto | A file changed on both sides that a mirror leaves alone until the reader picks a version or gives the final text. |
| Version number of a note | revision | ревизия | revisión | Increases with each edit; an edit names the current revision so a newer change is not lost. |
| A copy of the reader's data an app lets them download | export | выгрузка | exportación | A LinkedIn archive, a Google Contacts CSV, a calendar `.ics`, a WhatsApp chat `.txt` or a Telegram Desktop `result.json`. The reader requests it in that app and loads it with `wcat records import` or `tg <profile> import`. Not `tg store export`, which writes the store out. |
| Where an import's records are kept | import account | аккаунт импорта | cuenta de importación | `import:<name>`, a name the reader chooses (`import:linkedin`), so one export can be found and removed as one (`wcat records clear`). Never a messenger's synced account. |
| The one import format | records envelope | конверт записей | sobre de registros | The JSON format (`schema_version: 1`, JSON or JSONL) every import into the local store uses. Developer pages only. |
| What an import answers | receipt | квитанция | recibo | Counts, proposals, waiting, unmatched and flagged records, and errors with a JSON pointer. |
| Money waiting for the owner | proposal | предложение | propuesta | An invoice, payment, order, contract with a value, subscription or bank transaction an import or an agent wrote. It counts in no total until the owner confirms it in review. |
| Tie from a source record | relation | отношение | vínculo | A source record's role pointing at another record or entity. A relation with `as` becomes a relationship. A task relation is the other use of the word. |
| A source's own object | custom record | собственная запись (`custom:`) | registro propio (`custom:`) | `custom:<name>`: kept as sent with its relations, never turned into an entity and never read for money. |
| Bank account, card or cash | wallet | кошелек | cartera | `wallet:<id>`, in one currency. Its balance is worked out from confirmed, booked transactions, and only the owner sets the opening balance. Not an integration account. |
| One line of a bank statement | transaction | операция | movimiento | `transaction:<id>`: what the statement shows. It meets a payment only with the same currency, direction and amount. Not a store transaction. |
| Part of a transaction by category | split | часть разбивки | parte del reparto | A category, an amount and an optional project inside one transaction. The splits never add up to more than the transaction, and the rest is uncategorized. |
| Money paid back | refund | возврат | devolución | A payment that names the payment it returns (`refund_of`), in the other direction and the same currency. Paid on an invoice is net of confirmed refunds. |

## Diagnostics and the desktop app

| Concept | English | Russian | Spanish | Meaning |
| --- | --- | --- | --- | --- |
| The WireCat app on the computer | WireCat Desktop | WireCat Desktop | WireCat Desktop | The desktop app that installs the tools and shows their settings and logs. The name is not translated; its on-screen labels follow the app's language, and a page quotes them as the app shows them in that language. |
| Linux computer the app works on over SSH | remote computer; another computer | удаленный компьютер; другой компьютер | ordenador remoto; otro ordenador | Any Linux computer with WireCat Desktop installed that the reader's laptop reaches with `ssh`, such as a home server or an office computer. The Tools page calls it the remote computer; Settings and the first setup say another computer. The computer the reader sits at is this computer (этот компьютер, este ordenador). Never a box or a product or board name. Its keyring is the system keyring; quote the app's label «Хранилище ключей» / Llavero where the reader sees it. |
| Tool the app ships with | built-in tool | встроенный инструмент | herramienta incluida | A tool on the Tools page's first group, installed and updated by **Install all** and **Update all**. |
| WireCat tool the app does not ship yet | additional WireCat tool | дополнительный инструмент WireCat | herramienta adicional de WireCat | A `@wirecat` package added by its npm name, such as beeline, marked Verified by WireCat. Not a community tool and not the reader's own tool. |
| Where Linux gets new .deb versions of WireCat Desktop | WireCat's apt repository; Software Updater | apt-репозиторий WireCat; «Обновление приложений» | repositorio apt de WireCat; Actualizador de software | `https://apt.wirecat.dev`, which the .deb adds when it installs. Software Updater is Ubuntu's own app, named as the WireCat update dialog names it in each language. Not used for .rpm. |
| One start of a tool | run | запуск | ejecución | One command of a tool, from start to exit. |
| What a tool kept about a run | run record | запись запуска | registro de ejecución | The run's command line, profile, outcome, timing and codes. Secrets such as tokens are always hidden. A tool on cli-core 0.439.0 or later keeps the words typed on the command line unless `record_input` is off; an earlier one hides every typed value that may be text. |
| One step inside a run | event | событие | evento | A request the tool made to the service, or a notable step, with its time and outcome. |
| Value counts beside the logs | facet | фасет | faceta | A list of one field's values with the number of runs for each; clicking a value filters the list. |

## Technical words and protected text

Use **AI agent** or **agent** for the AI actor in ordinary prose. Do not introduce model as a
synonym. In a technical reference that actually requires a model identifier, explain what the
identifier selects and preserve literal names such as `--model` and `models.replies.model`.
For speech transcription and search by meaning, explain the task before the implementation;
do not rename a speech-recognition or embedding component to agent.

Keep code, configuration keys, API field names, provider IDs, command output, quoted source text
and real product labels intact. An old heading anchor may contain an older term and still needs
to survive for incoming links. Generated command references and upstream API descriptions have
an owning generator or repository; change them there, not by replacing words in sync output.

Use the existing `agent` entry in `lib/doc-terms.ts` for a term hint. Add a new concept to this
list before introducing it in a public guide; add a term hint when it helps the reader. A new word for an
existing concept needs an explicit terminology decision, not a silent editorial variation.

## Assumptions after onboarding

Task guides assume an account and an agent are already connected. Do not begin every page with
“You need a connected account and an agent.” Keep that setup on the overview, installation,
agent-connection, first-task and messenger onboarding pages. Mention it elsewhere only when the
page's task is actually to connect or repair the connection.

A task-specific prerequisite still belongs beside the action that needs it: an administrator
right, a separate permission, a missing part of history, an optional parser or consent to share
data. A fictional playground can explain that no account is needed because that changes how the
reader can try it. Keep getting-started links in their own navigation block instead of repeating
another Start here group in the task navigation.
