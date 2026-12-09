type PrivacySection = { id: string; title: string; paragraphs: string[] }

export const privacyCopy: Record<
  "en" | "ru" | "es",
  { title: string; intro: string; updated: string; contact: string; sections: PrivacySection[] }
> = {
  en: {
    title: "Privacy Policy",
    intro:
      "How WireCat handles Google, Microsoft, Zoom and email account data, local documents, optional AI processing, WireCat Desktop's update and news checks and bug reports, and visits to wirecat.dev. Learn what is shared and how to disconnect or delete your local copy.",
    updated: "Last updated: 9 December 2026",
    contact: "Questions and requests about your data:",
    sections: [
      {
        id: "google-access",
        title: "Google account access",
        paragraphs: [
          "WireCat Drive connects to Google only after you choose an account and approve access in Google’s browser consent screen. The default permission reads Drive files. It covers the account’s Drive, while your selected folders limit what the CLI imports. Google Docs and uploaded Markdown/plain text are supported for local indexing.",
          "The application accesses file and folder IDs, names, types, parent relationships, links, timestamps and document contents for the operations you request. It can also read owner and last-editor names, email addresses or Google identifiers, permissions, comments and revisions. Activity history and installed-application metadata require their optional sign-in permissions. Remote creation, editing and file management require the separate write permission and an explicit command.",
          "We use this access to import and refresh documents, export Markdown, search your local copy, show source links and history, and attach tags, notes, people and source-backed memories. Connecting an account does not import its whole Drive.",
        ],
      },
      {
        id: "zoom-access",
        title: "Zoom account access (zm)",
        paragraphs: [
          "zm connects to Zoom only after you start its login and approve the WireCat CLI app on Zoom’s consent screen. It signs in with a one-time key created on your computer for each login (OAuth with PKCE) and holds no app secret.",
          "With the permissions you approve, zm reads your hosted meetings and their past occurrences, participant names, email addresses and join and leave times, meeting transcripts, Zoom AI summaries, cloud recording file details and meeting chat, your Zoom user profile, and your company and external contacts with their names, email addresses and phone numbers. Downloading recordings, reading invitations and creating, changing or cancelling meetings each need their own permission and an explicit command.",
          "With the search permission you approve, zm sends the words you search for to Zoom’s own hosted search, which answers from what your Zoom account can already see: meetings, calendar events, Team Chat messages and channels, Canvas docs, notes and, where your account has Zoom Phone, calls, text messages and voicemail. zm shows the results when you ask and does not add them to its local archive. zm does not use Zoom’s AI-written answers.",
          "We use this access to keep a searchable local archive of your meetings, show who said what and when, help you prepare for upcoming meetings and run the meeting commands you ask for. zm calls Zoom’s API directly from your computer. Zoom tokens, meetings and transcripts are never sent to a WireCat server.",
          "The login returns through wirecat.dev/zoom-callback. That page is static: a script in your browser passes the one-time code to zm on your computer and removes it from the address bar. The code works only once and only with the key that stays on your computer. wirecat.dev does not store it. Cloudflare, which serves the page, receives the request like any other page view.",
          "To disconnect, remove the WireCat CLI app in the Zoom App Marketplace under Manage → Added Apps. This stops all further access. WireCat holds no Zoom data on its servers, so there is nothing for us to delete. Meetings already copied to your computer stay there until you delete zm’s local store.",
        ],
      },
      {
        id: "b24-access",
        title: "Bitrix24 sign-in through a local application (b24)",
        paragraphs: [
          "When b24 signs in through a local application you created in your Bitrix24 portal, the sign-in returns through wirecat.dev/webhooks/apps/b24-callback. That page is static: a script in your browser passes the one-time code to b24 on your computer and removes it from the address bar. The code works once, for 30 seconds, and only with the application’s secret key, which stays on your computer. wirecat.dev does not store it. Cloudflare, which serves the page, receives the request like any other page view.",
        ],
      },
      {
        id: "amo-access",
        title: "amoCRM and Kommo sign-in through your own integration (amo)",
        paragraphs: [
          "When amo signs in through a private integration you created in your amoCRM or Kommo account, the sign-in returns through wirecat.dev/webhooks/apps/amo-callback. That page is static: a script in your browser passes the one-time code to amo on your computer and removes it from the address bar. The code works once, for 20 minutes, and only with the integration’s secret key, which stays on your computer. wirecat.dev does not store it. Cloudflare, which serves the page, receives the request like any other page view.",
        ],
      },
      {
        id: "calendar-access",
        title: "Google Calendar and Google Meet access (gcal)",
        paragraphs: [
          "gcal connects to Google Calendar and Google Meet only after you start its sign-in and approve access on Google’s consent screen. It signs in through WireCat’s Google app, or through your own Google app if you give it one. A sign-in asks to read your calendars and your Google account’s email address, to create, change and delete events and answer invitations, to share a calendar’s free/busy times, and to use Google Meet. A sign-in with --access read asks only to read your calendars. A change runs only when you, or an agent you connected, give the command for it.",
          "With these permissions gcal reads your list of calendars and, for each event, its title, time, description, location, recurrence, video call link, organizer, and the attendees’ names, email addresses and answers. It reads busy times for the calendars and people you ask about.",
          "With the sharing permission gcal reads who can see each calendar you own. When you ask, it shares a calendar’s free/busy times with a person you name, or stops sharing them. That person sees when you are busy, never an event’s title, description, place or attendees. gcal never gives anyone more access than that, and it shares nothing until you allow sharing in gcal’s settings. Google emails the person that you shared. You can untick sharing on Google’s consent screen, and gcal still signs in.",
          "With the Google Meet permissions gcal reads your Meet calls: when each call took place, who joined, its transcript and the Google Drive ids of the files Meet made. It copies them into the local store on your computer, beside your events. It also creates a Meet room when you ask for one, and it changes only the rooms gcal made, never the settings of your other calls. To leave Google Meet out, untick it on Google’s consent screen, and gcal still signs in. A sign-in with --access read asks for no Meet access unless you add --grant meetings or an earlier sign-in already had it.",
          "We use this access to keep a searchable copy of your events and Meet calls on your computer, answer questions about free and busy time and about what was said in a call, and make the event, sharing and Meet room changes you ask for. When you choose Google’s own search, gcal sends your search words to Google Calendar and stores none of the results.",
          "gcal calls Google’s API directly from your computer. Your Google sign-in stays in your system’s keyring, or in a private file if you choose one, and your events, Meet calls and transcripts stay in gcal’s local database. They and your Google sign-in never go to a WireCat server. An agent you connect to gcal receives the events, calls and details its commands return. Its provider and settings decide what happens to them next.",
          "gcal’s session end command deletes a profile’s sign-in from your computer. The copied events and Meet calls stay until you delete gcal’s local data. To stop all access, remove WireCat from your Google Account’s third-party connections.",
        ],
      },
      {
        id: "mail-access",
        title: "Email and other connected accounts (mail)",
        paragraphs: [
          "mail connects to a mailbox only after you start its sign-in. Outlook.com and Microsoft 365 sign in through WireCat’s Microsoft app: your browser goes to Microsoft, you approve access on Microsoft’s consent screen, and Microsoft sends the answer back to mail on your own computer only. The app asks for three permissions: to read and change your mail over IMAP, to send mail as you over SMTP, and to stay signed in (offline access) so a scheduled sync needs no new sign-in. Gmail signs in with an app password you make, with WireCat’s Google app, or with a Google app of your own. With a Google app, mail asks for Google’s one permission for mail programs (https://mail.google.com/), which reads, changes and sends your Gmail, and for your account’s email address, to check that you signed in to the right mailbox. Until Google has verified WireCat’s app for Gmail, Google shows a warning that the app is not verified. Yandex, iCloud, Mail.ru, Fastmail and other IMAP providers use an app password, a password made for one program.",
          "mail copies the messages you ask it to sync into the local store on your computer: sender, recipients, subject, dates, folders, message text and the text of readable attachments. It saves an attachment file only when you download it. It changes your mailbox or sends mail only when you, or an agent you connected, give the command. An agent connected through MCP may mail only you until you allow more.",
          "mail talks to your provider’s IMAP and SMTP servers directly from your computer, over an encrypted connection. A connection with no encryption is refused. Your mail, tokens and passwords never go to a WireCat server. Microsoft, Google and your mail provider handle your sign-in and your mailbox under their own privacy policies. When you add an address whose mail server mail does not know, it looks the server up with the domain only, never the full address, at your DNS resolver, at Thunderbird’s public list of mail servers (autoconfig.thunderbird.net) and at the domain’s own server. Choosing the provider or server yourself skips the lookup.",
          "Access tokens, refresh tokens and app passwords stay in your system’s keyring, or in a private file only you can read if no keyring works or you choose the file. They are never printed, logged or put on a command line.",
          "WireCat’s Microsoft app is a public app with no secret, shared by WireCat tools so that one name shows on Microsoft’s consent screen. Today only mail uses it. Each tool asks Microsoft only for the permissions its own features need, and this page names them before a tool uses the app for something new. You give the permissions for your own mailbox. On a work or school account your administrator can restrict the app or have to approve it.",
          "Zoom, Google Drive and Google Calendar work as described above. The same rules apply to any account WireCat connects later: it talks to the provider directly from your computer, keeps the credentials on your computer, leaves no copy on a WireCat server, and this page changes before the connector ships.",
        ],
      },
      {
        id: "local-storage",
        title: "Local storage and security",
        paragraphs: [
          "The CLI communicates directly with Google APIs from your computer. It does not send Google tokens or imported documents to a WireCat-operated server. Website analytics is separate from the CLI and does not receive your Google documents.",
          "OAuth tokens are stored in the operating-system credential store. If you explicitly choose file credential storage, they are written to a private local file. The CLI stores profile settings, document snapshots, searchable text, source metadata, tags, notes and memories locally. Optional search embeddings are computed locally with a downloaded model.",
          "Local copies remain until you remove them. Removing a selected folder and running sync removes its imported sources from search and deletes managed snapshots. Notes and memories can retain source context. Signing out or uninstalling the package does not erase the local store, exports or backups. Protect your computer and the copies you create.",
        ],
      },
      {
        id: "sharing-ai",
        title: "Sharing and optional AI processing",
        paragraphs: [
          "WireCat does not sell Google user data, use it for advertising or use it to train general-purpose AI models. The use and transfer by WireCat Drive, gcal and mail of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements. Project maintainers do not receive or routinely inspect your documents or tokens. If you contact support, share only what you choose to disclose. Never include tokens or private documents unless needed for your request.",
          "In practice: WireCat’s tools use Google data only to give you the features you see and ask for. They do not move it to anyone else, except to the AI provider or agent you chose, as described here, or when the law requires it. They do not use it for advertising, and do not sell it. Nobody at WireCat reads your Google data, except when you ask us to and send it to us yourself, for security reasons, or when the law requires it.",
          "Four optional features send text to the AI provider you chose, with your own key. Each is off until you turn it on. Search enrichment in wcat sends the text of your notes, documents and email, including Google Drive documents and Gmail messages, so the model can write facts and questions that stay on your computer and help search. Turning it off deletes them. Search harder in wcat sends one search’s question and first 30 results. Memory extraction in drive sends one document you name. Analysed answers in wcat send one answer’s sources, only with --allow-remote.",
          "That provider’s processing, retention and data-use settings apply. Choose a provider and settings that do not use Google data to train general-purpose models, or a local model, which keeps the text on your computer. Local keyword search and local embeddings do not need any of these features.",
          "An agent or MCP application you connect can receive the document passages and metadata returned by the commands it calls. Its provider and settings control any further processing. Review those settings before giving an agent access to sensitive sources.",
        ],
      },
      {
        id: "desktop-app",
        title: "WireCat Desktop: what stays on your computer",
        paragraphs: [
          "WireCat Desktop runs WireCat's tools on your computer. Your messages, mail, documents, notes, memories, tasks, settings and the tools' logs stay there, and sign-in keys stay in your system's keyring or in the tool's own folder on your computer. WireCat has no account for you and keeps no copy of this data on a server. The app has no analytics and no tracking: its window can talk only to the app itself, and its fonts are part of the app.",
          "The app sends something to WireCat's server in two cases only. It checks for WireCat news when it starts and then once an hour: the request carries only the app version and your operating system, the same for every copy of that version, and the answer holds every notification in every language. Which notifications you read or removed stays on your computer. Nothing records who asked: neither WireCat's server nor the web server in front of it logs the IP address or country for this check. The second case is a bug report, only when you send one (next section).",
          "To find app updates, the app downloads a small release file from WireCat Desktop's releases on GitHub when it starts and then every six hours, and downloads an update from GitHub when you install one. The request carries no version, id or other detail about you. GitHub receives your IP address as for any download, under GitHub's own privacy statement.",
          "When you open the Tools page, the app asks the npm registry, through your own npm, for the newest version of each WireCat tool. The answer is reused for an hour. npm sends what it sends for any such request, and nothing from WireCat is added. Other services are contacted only when you use a feature that needs them: the npm registry to install or update a tool, nodejs.org when Node.js is missing or too old, to offer and install it, Tailscale or Cloudflare and their downloads when you set up a public address for an AI app, and public DNS services (Google, Cloudflare, NextDNS) to check that address. Each applies its own privacy policy.",
          "To give an AI app in the browser a public address without installing Tailscale, the app can use WireCat's own Funnel helper, wirecat-funnel, which you can also run yourself. It joins your Tailscale network as one more device, named wirecat, and makes the MCP server on your computer reachable from the internet through Tailscale Funnel while you keep it on. WireCat turns off Tailscale's log upload and support data in this helper. Tailscale's own log settings file stays in the helper's folder on your computer. Tailscale still sees this device in your network, with its name, system and versions, and the addresses, times and sizes of its connections. It cannot read what passes through them, because the connection stays encrypted until it reaches your computer. The address gets a public HTTPS certificate, so its name appears in public certificate logs.",
          "The tools keep a record of their own runs on your computer, by default successful runs for 7 days and failed runs for 30. The app shows them on its Logs page. They leave your computer only inside a bug report you send.",
        ],
      },
      {
        id: "bug-reports",
        title: "Bug reports from WireCat Desktop",
        paragraphs: [
          "When you send a bug report from WireCat Desktop, the app sends your own text (summary, details and what you expected), the versions of the app, your system and the installed tools, and recent error logs. The logs are each installed tool's last 20 failed run records and, if the report came from a failed install, the install log. A run record holds the command and its words, with every value that may be content or a secret written as [redacted]. It also holds whether a profile was used, with its name hidden, the versions of the tool, Node.js and your system, timings and counts, and the coding agent that ran the command, with its session id masked. For a failed run, it also holds the error's class, code, masked message and the program locations where it happened. A report started from an error message in the app also carries the app's last 10 errors (their messages and the program locations where they happened).",
          "The app masks the logs on your computer before it sends them: email addresses, phone numbers, tokens, message text and your home folder path are removed or replaced. WireCat's server masks them again before it stores them. Logs can still contain personal details that you typed into a command yourself, such as a search query.",
          "The logs are stored privately on WireCat's server for 90 days and then deleted. The nightly backups of the server's database, which contain them, are deleted after 14 more days. They are never published. The report is stored with the app's version and your operating system, not with your IP address. As for every request, the IP address and country of the request that sent it are written to the server's request log and the web server's access log, which are deleted as those logs rotate. The public GitHub issue for your report holds only your own text, the app, system and tool versions and a report id. To see or delete a report, write to hello@wirecat.dev with its report id.",
        ],
      },
      {
        id: "disconnect-delete",
        title: "Disconnecting and deleting data",
        paragraphs: [
          "Use the CLI’s session end command for each named profile to remove its local sign-in credentials. To revoke the application’s Google permission, remove WireCat from your Google Account’s third-party connections. Revocation stops future authorized access but does not delete copies already stored on your computer.",
          "To revoke access at the provider: for a Microsoft account, open microsoft.com/consent (work or school account: myapps.microsoft.com) and remove the WireCat app. For Google, open myaccount.google.com/permissions. Delete a Gmail app password at myaccount.google.com/apppasswords. For Zoom, see above. mail’s session end command removes a profile’s sign-in from your computer, but Microsoft gives a desktop app no way to revoke it, so remove the app at Microsoft as well. For Gmail signed in with a Google app, session end with --revoke also asks Google to revoke the sign-in, which removes every permission of that Google app. With WireCat’s Google app this also signs drive and gcal out of that Google account. Copied mail stays on your computer until you delete mail’s local data.",
          "To erase local data, close the CLI and remove its local configuration and data directories, including any explicitly configured shared store, exports and backups you intend to delete. A shared store can contain data from other tools. Do not delete it unless you intend to remove that data too. WireCat cannot remotely erase files on your computer.",
          "Contact hello@wirecat.dev for privacy questions or requests concerning website or support data. Access, correction, deletion, restriction, portability and objection rights may apply under your local law. You can withdraw website consent and complain to the relevant data protection authority.",
        ],
      },
      {
        id: "policy-updates",
        title: "Policy changes",
        paragraphs: [
          "We update this page when data practices change and show the update date above. Review the policy before enabling a new integration or optional permission. A broader use of Google data requires disclosure and the applicable consent before that use.",
        ],
      },
      {
        id: "provider",
        title: "Who processes the data",
        paragraphs: [
          "WireCat is an independent, personally maintained open-source project. This policy covers wirecat.dev, the WireCat Drive application, gcal, the WireCat CLI for Google Calendar, zm, the WireCat CLI app for Zoom, mail, the WireCat CLI for email, WireCat Desktop, and wirecat-funnel, WireCat's Funnel helper. For website analytics we use PostHog Cloud EU, hosted in Frankfurt, Germany. PostHog processes the data on our behalf.",
          "Cloudflare serves the pages and WireCat's server (api.wirecat.dev) and processes your IP address to deliver them and protect them.",
        ],
      },
      {
        id: "without-consent",
        title: "If you decline or do not answer",
        paragraphs: [
          "We count page views and a few actions: copying an installation command or a ready first request, opening a setup guide or the download page, downloading a Desktop installer, following a link to GitHub, npm, Discord or Telegram, and reading a documentation page for 30 seconds. For these actions we record only the tool, the site language, the part of the page, the installer type, the link’s destination and how far down the page you scrolled, never the copied text. Each record also holds the page address, the previous page and general browser and device details.",
          "Nothing is stored in your browser apart from your answer, if you gave one: no cookies and no identifiers. To count unique visitors, PostHog's servers combine your IP address and browser details with a random value that changes every day and is then deleted, and keep only the result. This count cannot follow you from one day to the next.",
        ],
      },
      {
        id: "with-consent",
        title: "If you accept",
        paragraphs: [
          "PostHog stores a random identifier in a cookie and in your browser's local storage for this site, so a return visit counts as the same visitor.",
          "We also record sessions: page layout, scrolling, clicks and mouse movement. Recordings show the site's own text. Everything typed into fields, and your name and email address on the ideas pages, are masked in your browser before they are sent. Recordings show us which pages are hard to use.",
        ],
      },
      {
        id: "russia",
        title: "Readers in Russia",
        paragraphs: [
          "Readers in Russia get wirecat.dev from a copy on a Selectel server in Saint Petersburg. That copy runs Yandex Metrika instead of PostHog, from the first visit. A banner says so, and Turn off stops it in your browser. Metrika stores its own identifier in cookies and sees the pages you open, the links you click and the site’s own events, such as an installer download. It does not record sessions. Yandex handles this data under its own privacy policy. Everyone else gets the Cloudflare copy, which runs PostHog only, as described above.",
        ],
      },
      {
        id: "ip-address",
        title: "IP address",
        paragraphs: [
          "Your IP address reaches PostHog with every request. PostHog does not store it with the events, and we do not use it to find your location.",
        ],
      },
      {
        id: "legal-basis",
        title: "Legal basis",
        paragraphs: [
          "Counting visits without cookies rests on our legitimate interest in knowing how the site is used (GDPR Article 6(1)(f)). You can object by writing to us. The identifier and session recordings rest on your consent (Article 6(1)(a)), which you can withdraw at any time.",
        ],
      },
      {
        id: "retention",
        title: "How long we keep data",
        paragraphs: ["Session recordings are deleted after 30 days. Analytics events are kept for up to 12 months."],
      },
      {
        id: "your-choice",
        title: "Changing your choice",
        paragraphs: [
          "Your answer is saved in your browser's local storage so we do not ask on every page. This record holds only the answer.",
          "To change it, select “Cookie settings” at the bottom of any page. If you withdraw consent, recording stops and the identifier is no longer used. To remove the record as well, clear this site's data in your browser.",
          "You can ask us to see or delete data about you, and you can complain to your data protection authority.",
        ],
      },
    ],
  },
  ru: {
    title: "Политика конфиденциальности",
    intro:
      "Как WireCat обрабатывает данные аккаунтов Google, Microsoft, Zoom и почты, локальные документы, дополнительные ИИ-запросы, проверку обновлений и новостей и отчеты об ошибках в WireCat Desktop и посещения wirecat.dev. Узнайте, что передается и как отключить доступ или удалить локальную копию.",
    updated: "Обновлено: 9 декабря 2026 г.",
    contact: "Вопросы и запросы о ваших данных:",
    sections: [
      {
        id: "google-access",
        title: "Доступ к аккаунту Google",
        paragraphs: [
          "WireCat Drive подключается к Google только после выбора аккаунта и вашего согласия в браузере Google. По умолчанию запрашивается чтение файлов Drive: разрешение охватывает Drive аккаунта, а выбранные папки ограничивают импорт в CLI. Для локальной индексации поддерживаются Google Docs и загруженные Markdown/обычный текст.",
          "Для запрошенных действий приложение получает идентификаторы файлов и папок, названия, типы, родительские связи, ссылки, даты и содержимое документов. Оно также может читать имена владельцев и последнего редактора, адреса электронной почты или идентификаторы Google, разрешения, комментарии и ревизии. История действий и сведения об установленных приложениях требуют дополнительных разрешений при входе. Создание, редактирование и управление файлами в Google требуют отдельного разрешения на запись и явной команды.",
          "Доступ используется для импорта и обновления документов, экспорта Markdown, поиска в локальной копии, показа ссылок и истории, а также добавления тегов, заметок, людей и записей памяти с источниками. Подключение аккаунта не импортирует весь Drive.",
        ],
      },
      {
        id: "zoom-access",
        title: "Доступ к аккаунту Zoom (zm)",
        paragraphs: [
          "zm подключается к Zoom только после того, как вы запустите вход и одобрите приложение WireCat CLI на экране согласия Zoom. Для каждого входа он создает на вашем компьютере одноразовый ключ (OAuth с PKCE) и не хранит секрет приложения.",
          "С одобренными разрешениями zm читает встречи, которые вы проводили, и их прошедшие повторы, имена участников, адреса электронной почты и время входа и выхода, расшифровки встреч, сводки Zoom AI, сведения о файлах облачных записей и чат встречи, ваш профиль Zoom, а также ваши контакты из компании и внешние контакты с именами, адресами электронной почты и номерами телефонов. Скачивание записей, чтение приглашений и создание, изменение или отмена встреч требуют отдельного разрешения и явной команды.",
          "С одобренным разрешением на поиск zm передает слова, которые вы ищете, в собственный поиск Zoom, а тот отвечает из того, что уже видит ваш аккаунт Zoom: встречи, события календаря, сообщения и каналы Team Chat, документы Canvas, заметки и, если в аккаунте есть Zoom Phone, звонки, текстовые сообщения и голосовую почту. zm показывает результаты по вашему запросу и не добавляет их в локальный архив. Ответы, написанные ИИ Zoom, zm не использует.",
          "Доступ используется, чтобы вести локальный архив встреч с поиском, показывать, кто что и когда сказал, помогать готовиться к предстоящим встречам и выполнять команды, которые вы запускаете. zm обращается к API Zoom прямо с вашего компьютера. Токены Zoom, встречи и расшифровки никогда не отправляются на сервер WireCat.",
          "Вход возвращается через wirecat.dev/zoom-callback. Это статическая страница: скрипт в вашем браузере передает одноразовый код zm на вашем компьютере и убирает его из адресной строки. Код срабатывает один раз и только вместе с ключом, который остается на вашем компьютере. wirecat.dev его не сохраняет. Cloudflare, который отдает страницу, получает запрос как любой другой просмотр страницы.",
          "Чтобы отключиться, удалите приложение WireCat CLI в Zoom App Marketplace в разделе Manage → Added Apps. Это прекращает любой дальнейший доступ. WireCat не хранит данные Zoom на своих серверах, поэтому удалять с нашей стороны нечего. Встречи, уже скопированные на ваш компьютер, остаются там, пока вы не удалите локальное хранилище zm.",
        ],
      },
      {
        id: "b24-access",
        title: "Вход в Битрикс24 через локальное приложение (b24)",
        paragraphs: [
          "Когда вы входите в b24 через локальное приложение, созданное в вашем портале Битрикс24, вход возвращается через wirecat.dev/webhooks/apps/b24-callback. Это статическая страница: скрипт в вашем браузере передает одноразовый код b24 на вашем компьютере и убирает его из адресной строки. Код срабатывает один раз, в течение 30 секунд, и только вместе с секретным ключом приложения, который остается на вашем компьютере. wirecat.dev его не сохраняет. Cloudflare, который отдает страницу, получает запрос как любой другой просмотр страницы.",
        ],
      },
      {
        id: "amo-access",
        title: "Вход в amoCRM и Kommo через вашу интеграцию (amo)",
        paragraphs: [
          "Когда вы входите в amo через приватную интеграцию, созданную в вашем аккаунте amoCRM или Kommo, вход возвращается через wirecat.dev/webhooks/apps/amo-callback. Это статическая страница: скрипт в вашем браузере передает одноразовый код amo на вашем компьютере и убирает его из адресной строки. Код срабатывает один раз, в течение 20 минут, и только вместе с секретным ключом интеграции, который остается на вашем компьютере. wirecat.dev его не сохраняет. Cloudflare, который отдает страницу, получает запрос как любой другой просмотр страницы.",
        ],
      },
      {
        id: "calendar-access",
        title: "Доступ к Google Календарю и Google Meet (gcal)",
        paragraphs: [
          "gcal подключается к Google Календарю и Google Meet только после того, как вы запустите вход и разрешите доступ на экране согласия Google. Вход идет через Google-приложение WireCat или через ваше собственное, если вы его укажете. Вход просит чтение ваших календарей и адреса электронной почты аккаунта Google, создание, изменение и удаление событий и ответы на приглашения, открытие другим людям занятости по календарю, а также доступ к Google Meet. Вход с --access read просит только чтение календарей. Изменение выполняется, только когда команду даете вы или подключенный вами агент.",
          "С этими разрешениями gcal читает список ваших календарей и для каждого события: название, время, описание, место, повторение, ссылку на видеозвонок, организатора, а также имена, адреса электронной почты и ответы участников. Он читает занятое время календарей и людей, о которых вы спрашиваете.",
          "С разрешением на совместный доступ gcal читает, кто видит каждый ваш календарь. По вашей команде он открывает человеку, которого вы назвали, только занятость по календарю или закрывает ее. Этот человек видит, когда вы заняты, но не видит названия, описания, места и участников событий. Больше доступа gcal никому не дает и ничего не открывает, пока вы не разрешите это в настройках gcal. Google сообщает человеку письмом, что вы открыли ему доступ. Разрешение на совместный доступ можно снять на экране согласия Google, и gcal все равно выполнит вход.",
          "С разрешениями Google Meet gcal читает ваши звонки в Meet: когда прошел каждый звонок, кто к нему подключился, его расшифровку и идентификаторы в Google Диске файлов, которые создал Meet. Он копирует их в локальное хранилище на вашем компьютере, рядом с событиями. Еще gcal создает комнату Meet, когда вы об этом просите, и меняет только комнаты, которые создал сам, но никогда не настройки других ваших звонков. Чтобы не давать доступ к Google Meet, снимите отметку с него на экране согласия Google, и gcal все равно выполнит вход. Вход с --access read не просит доступ к Meet, если вы не добавили --grant meetings и у прежнего входа такого доступа не было.",
          "Мы используем этот доступ, чтобы хранить на вашем компьютере копию событий и звонков Meet с поиском, отвечать на вопросы о свободном и занятом времени и о том, что говорили на звонке, и вносить изменения в события, доступ к занятости и комнаты Meet, о которых вы просите. Когда вы выбираете поиск самого Google, gcal отправляет слова запроса в Google Календарь и не сохраняет результаты.",
          "gcal обращается к API Google напрямую с вашего компьютера. Вход в Google хранится в системной связке ключей или, если вы так выберете, в закрытом файле, а события, звонки Meet и расшифровки хранятся в локальной базе gcal. Они и вход в Google никогда не отправляются на сервер WireCat. Агент, которого вы подключили к gcal, получает события, звонки и сведения, которые возвращают его команды. Что с ними происходит дальше, решают его провайдер и настройки.",
          "Команда gcal session end удаляет вход профиля с вашего компьютера. Скопированные события и звонки Meet остаются, пока вы не удалите локальные данные gcal. Чтобы полностью закрыть доступ, удалите WireCat из сторонних подключений в аккаунте Google.",
        ],
      },
      {
        id: "mail-access",
        title: "Почта и другие подключенные аккаунты (mail)",
        paragraphs: [
          "mail подключается к почтовому ящику только после того, как вы запустите вход. Outlook.com и Microsoft 365 входят через приложение Microsoft от WireCat: браузер открывает Microsoft, вы разрешаете доступ на экране согласия Microsoft, а Microsoft возвращает ответ в mail только на ваш компьютер. Приложение запрашивает три разрешения: читать и менять вашу почту по IMAP, отправлять письма от вашего имени по SMTP и оставаться в системе (offline access), чтобы плановой синхронизации не требовался новый вход. В Gmail вход идет по паролю приложения, который создаете вы, через приложение Google от WireCat или через ваше собственное приложение Google. При входе через приложение Google mail запрашивает единственное разрешение Google для почтовых программ (https://mail.google.com/): оно читает, меняет и отправляет вашу почту Gmail. Еще mail запрашивает адрес электронной почты аккаунта, чтобы проверить, что вы вошли в нужный ящик. Пока Google не проверил приложение WireCat для Gmail, Google показывает предупреждение, что приложение не проверено. Yandex, iCloud, Mail.ru, Fastmail и другие IMAP-провайдеры используют пароль приложения, то есть пароль, созданный для одной программы.",
          "mail копирует письма, которые вы просите синхронизировать, в локальное хранилище на вашем компьютере: отправителя, получателей, тему, даты, папки, текст письма и текст читаемых вложений. Файл вложения сохраняется, только когда вы его скачиваете. mail меняет ваш ящик или отправляет письма, только когда команду даете вы или подключенный вами агент. Агент, подключенный через MCP, может писать только вам, пока вы не разрешите больше.",
          "mail обращается к серверам IMAP и SMTP вашего провайдера напрямую с вашего компьютера по зашифрованному соединению. Соединение без шифрования отклоняется. Ваша почта, токены и пароли никогда не отправляются на сервер WireCat. Microsoft, Google и ваш почтовый провайдер обрабатывают ваш вход и ваш ящик по своим политикам конфиденциальности. Когда вы добавляете адрес, почтовый сервер которого mail не знает, он ищет сервер, используя только домен, а не полный адрес: у вашего DNS-резолвера, в публичном списке почтовых серверов Thunderbird (autoconfig.thunderbird.net) и на собственном сервере домена. Если вы сами выберете провайдера или сервер, поиск не выполняется.",
          "Токены доступа, токены обновления и пароли приложений хранятся в системной связке ключей или, если она не работает либо вы выбрали файл, в закрытом файле, который можете читать только вы. Они никогда не выводятся на экран, не попадают в логи и в командную строку.",
          "Приложение Microsoft от WireCat является публичным приложением без секрета. Им пользуются инструменты WireCat, поэтому на экране согласия Microsoft показывается одно название. Сейчас его использует только mail. Каждый инструмент запрашивает у Microsoft только те разрешения, которые нужны его функциям, и эта страница называет их до того, как инструмент применит приложение для чего-то нового. Вы даете разрешения для своего почтового ящика. В рабочем или учебном аккаунте администратор может ограничить приложение или должен его одобрить.",
          "Zoom, Google Drive и Google Календарь работают так, как описано выше. Те же правила действуют для любого аккаунта, который WireCat подключит позже: обращение к провайдеру напрямую с вашего компьютера, учетные данные на вашем компьютере, никаких копий на сервере WireCat. Эта страница изменится до выхода нового подключения.",
        ],
      },
      {
        id: "local-storage",
        title: "Локальное хранение и защита",
        paragraphs: [
          "CLI обращается к API Google прямо с вашего компьютера. Он не отправляет токены Google или импортированные документы на сервер WireCat. Аналитика сайта отделена от CLI и не получает ваши документы Google.",
          "Токены OAuth хранятся в системном хранилище учетных данных. При явном выборе файлового хранения они записываются в приватный локальный файл. Настройки профиля, снимки документов, текст для поиска, метаданные источников, теги, заметки и записи памяти хранятся локально. Дополнительные эмбеддинги для поиска вычисляются локально с загруженной моделью.",
          "Локальные копии остаются, пока вы их не удалите. Удаление выбранной папки из импорта и последующая синхронизация убирают ее источники из поиска и удаляют управляемые снимки. Заметки и записи памяти могут сохранять контекст источников. Выход из аккаунта и удаление пакета не стирают локальное хранилище, экспорт или резервные копии. Защищайте компьютер и созданные копии.",
        ],
      },
      {
        id: "sharing-ai",
        title: "Передача данных и дополнительные ИИ-запросы",
        paragraphs: [
          "WireCat не продает данные пользователей Google, не использует их для рекламы или обучения универсальных ИИ-моделей. Использование и передача WireCat Drive, gcal и mail сведений, полученных через API Google, соответствуют Правилам в отношении пользовательских данных в сервисах Google API (Google API Services User Data Policy), включая требования об ограниченном использовании (Limited Use). Сопровождающие проекта не получают и не просматривают ваши документы или токены в обычной работе. При обращении в поддержку передавайте только выбранные вами сведения. Не включайте токены или приватные документы без необходимости для запроса.",
          "На деле это значит: инструменты WireCat используют данные Google только для функций, которые вы видите и запрашиваете. Они не передают их никому, кроме выбранного вами провайдера ИИ или агента, как описано здесь, или когда этого требует закон. Они не используют данные для рекламы и не продают их. Никто в WireCat не читает ваши данные Google, кроме случаев, когда вы сами просите об этом и присылаете их, когда это нужно для безопасности или когда этого требует закон.",
          "Четыре дополнительные функции отправляют текст выбранному вами провайдеру ИИ с вашим собственным ключом. Каждая выключена, пока вы ее не включите. Обогащение поиска в wcat отправляет текст ваших заметок, документов и писем, включая документы Google Drive и письма Gmail, чтобы модель записала факты и вопросы, которые остаются на вашем компьютере и помогают поиску. При выключении они удаляются. «Искать лучше» в wcat отправляет вопрос одного поиска и первые 30 результатов. Извлечение записей памяти в drive отправляет один документ, который вы назвали. Ответы с анализом в wcat отправляют источники одного ответа, только с --allow-remote.",
          "Действуют правила обработки, хранения и использования данных этого провайдера. Выбирайте провайдера и настройки, которые не используют данные Google для обучения универсальных моделей, или локальную модель: тогда текст остается на вашем компьютере. Поиск по словам и локальные эмбеддинги не требуют ни одной из этих функций.",
          "Подключенный агент или MCP-приложение может получать фрагменты документов и метаданные, возвращаемые вызываемыми командами. Дальнейшая обработка определяется его провайдером и настройками. Проверьте их, прежде чем дать агенту доступ к чувствительным источникам.",
        ],
      },
      {
        id: "desktop-app",
        title: "WireCat Desktop: что остается на вашем компьютере",
        paragraphs: [
          "WireCat Desktop запускает инструменты WireCat на вашем компьютере. Сообщения, почта, документы, заметки, записи памяти, задачи, настройки и логи инструментов остаются на нем, а ключи входа хранятся в системном хранилище ключей или в папке инструмента на вашем компьютере. У WireCat нет вашего аккаунта, и на сервере нет копии этих данных. В приложении нет аналитики и слежки: его окно может связываться только с самим приложением, а шрифты встроены в приложение.",
          "Приложение отправляет что-то на сервер WireCat только в двух случаях. Оно проверяет новости WireCat при запуске и затем раз в час: запрос содержит только версию приложения и вашу операционную систему, одинаковые для всех копий этой версии, а ответ содержит все уведомления на всех языках. Какие уведомления вы прочитали или убрали, остается на вашем компьютере. Никто не записывает, кто спрашивал: ни сервер WireCat, ни веб-сервер перед ним не пишут в лог IP-адрес и страну для этой проверки. Второй случай: отчет об ошибке, только когда вы его отправляете (следующий раздел).",
          "Чтобы найти обновления, приложение скачивает небольшой файл выпуска из выпусков WireCat Desktop на GitHub при запуске и затем раз в шесть часов, а само обновление скачивает с GitHub, когда вы его устанавливаете. Запрос не содержит версии, идентификатора или других сведений о вас. GitHub получает ваш IP-адрес, как при любом скачивании, по своей политике конфиденциальности.",
          "Когда вы открываете страницу инструментов, приложение через ваш npm спрашивает у реестра npm последнюю версию каждого инструмента WireCat. Ответ используется повторно в течение часа. npm отправляет то же, что и при любом таком запросе, и WireCat ничего не добавляет. К другим сервисам приложение обращается, только когда вы пользуетесь функцией, которой они нужны: к реестру npm, чтобы установить или обновить инструмент, к nodejs.org, когда Node.js нет или он устарел, чтобы предложить и установить его, к Tailscale или Cloudflare и их загрузкам, когда вы настраиваете публичный адрес для ИИ-приложения, и к публичным DNS-сервисам (Google, Cloudflare, NextDNS), чтобы проверить этот адрес. У каждого из них своя политика конфиденциальности.",
          "Чтобы дать ИИ-приложению в браузере публичный адрес без установки Tailscale, приложение может использовать собственный помощник WireCat для Funnel, wirecat-funnel. Его можно запускать и самому. Он подключается к вашей сети Tailscale как еще одно устройство с именем wirecat и делает MCP-сервер на вашем компьютере доступным из интернета через Tailscale Funnel, пока вы его не выключите. В этом помощнике WireCat выключает отправку логов и данных для поддержки в Tailscale. Файл настроек логов Tailscale остается в папке помощника на вашем компьютере. Tailscale по-прежнему видит это устройство в вашей сети, его имя, систему и версии, а также адреса, время и объем его соединений. Прочитать их содержимое он не может, потому что соединение остается зашифрованным до самого вашего компьютера. Адрес получает публичный HTTPS-сертификат, поэтому его имя попадает в открытые журналы сертификатов.",
          "Инструменты ведут записи своих запусков на вашем компьютере: по умолчанию успешные хранятся 7 дней, упавшие 30 дней. Приложение показывает их на странице «Логи». Они покидают компьютер только в отчете об ошибке, который вы отправляете.",
        ],
      },
      {
        id: "bug-reports",
        title: "Отчеты об ошибках из WireCat Desktop",
        paragraphs: [
          "Когда вы отправляете отчет об ошибке из WireCat Desktop, приложение отправляет ваш собственный текст (кратко, подробности и что вы ожидали), версии приложения, системы и установленных инструментов, а также последние логи ошибок. В логи входят 20 последних записей упавших запусков каждого установленного инструмента и, если отчет отправлен после неудачной установки, лог установки. Запись запуска хранит команду и ее слова, где каждое значение, которое может быть содержимым или секретом, заменено на [redacted]. Она также хранит, был ли использован профиль (его имя скрыто), версии инструмента, Node.js и системы, время и счетчики и агента, запустившего команду (номер его сессии скрыт). Для упавшего запуска в ней есть еще класс, код и замаскированный текст ошибки и места в программе, где она произошла. Отчет, начатый с сообщения об ошибке в приложении, также содержит 10 последних ошибок приложения (их тексты и места в программе, где они произошли).",
          "Приложение скрывает данные в логах на вашем компьютере до отправки: адреса почты, номера телефонов, токены, текст сообщений и путь к домашней папке удаляются или заменяются. Сервер WireCat скрывает их еще раз перед сохранением. В логах все же могут остаться личные данные, которые вы сами ввели в команду, например поисковый запрос.",
          "Логи хранятся закрыто на сервере WireCat 90 дней, затем удаляются. Ночные резервные копии базы данных сервера, где они тоже есть, удаляются еще через 14 дней. Они никогда не публикуются. Отчет хранится с версией приложения и вашей операционной системой, но без вашего IP-адреса. Как и для любого запроса, IP-адрес и страна запроса, отправившего отчет, записываются в лог запросов сервера и журнал доступа веб-сервера и удаляются по мере их ротации. Публичное обращение на GitHub по вашему отчету содержит только ваш текст, версии приложения, системы и инструментов и идентификатор отчета. Чтобы посмотреть или удалить отчет, напишите на hello@wirecat.dev и укажите идентификатор отчета.",
        ],
      },
      {
        id: "disconnect-delete",
        title: "Отключение и удаление данных",
        paragraphs: [
          "Команда session end для каждого явно названного профиля удаляет локальные учетные данные входа. Чтобы отозвать разрешение Google, удалите WireCat из сторонних подключений в аккаунте Google. Отзыв прекращает дальнейший разрешенный доступ, но не удаляет уже сохраненные на компьютере копии.",
          "Чтобы отозвать доступ у провайдера: для аккаунта Microsoft откройте microsoft.com/consent (рабочий или учебный аккаунт: myapps.microsoft.com) и удалите приложение WireCat. Для Google откройте myaccount.google.com/permissions. Пароль приложения Gmail удалите на myaccount.google.com/apppasswords. Для Zoom см. выше. Команда mail session end удаляет вход профиля с вашего компьютера, но Microsoft не дает настольному приложению отозвать вход, поэтому удалите приложение и в Microsoft. Для Gmail со входом через приложение Google команда session end с --revoke также просит Google отозвать вход, что снимает все разрешения этого приложения Google. С приложением Google от WireCat это также отключает drive и gcal от этого аккаунта Google. Скопированная почта остается на вашем компьютере, пока вы не удалите локальные данные mail.",
          "Чтобы стереть локальные данные, закройте CLI и удалите его каталоги настроек и данных, а также явно выбранное общее хранилище, экспорт и резервные копии, которые хотите удалить. Общее хранилище может содержать данные других инструментов. Удаляйте его только если хотите удалить и их. WireCat не может удаленно стереть файлы на вашем компьютере.",
          "Для вопросов о конфиденциальности и запросов о данных сайта или поддержки пишите на hello@wirecat.dev. Местное право может предоставлять права на доступ, исправление, удаление, ограничение обработки, переносимость и возражение. Можно отозвать согласие на сайте и обратиться в орган по защите данных.",
        ],
      },
      {
        id: "policy-updates",
        title: "Изменения политики",
        paragraphs: [
          "При изменении обработки данных мы обновляем эту страницу и дату выше. Ознакомьтесь с политикой перед включением новой интеграции или дополнительного разрешения. Более широкое использование данных Google требует раскрытия информации и применимого согласия до начала такого использования.",
        ],
      },
      {
        id: "provider",
        title: "Кто обрабатывает данные",
        paragraphs: [
          "WireCat является независимым проектом с открытым исходным кодом, который поддерживает его автор. Эта политика охватывает wirecat.dev, приложение WireCat Drive, gcal (WireCat CLI для Google Календаря), zm (приложение WireCat CLI для Zoom), mail (WireCat CLI для почты) и WireCat Desktop. Она охватывает и wirecat-funnel, помощник WireCat для Funnel. Для аналитики сайта мы используем PostHog Cloud EU. Данные хранятся во Франкфурте, Германия. PostHog обрабатывает их по нашему поручению.",
          "Страницы и сервер WireCat (api.wirecat.dev) обслуживает Cloudflare. Он обрабатывает ваш IP-адрес, чтобы доставить ответы и защитить их.",
        ],
      },
      {
        id: "without-consent",
        title: "Если вы отказались или не ответили",
        paragraphs: [
          "Мы считаем просмотры страниц и несколько действий: копирование команды установки или готового первого запроса, открытие руководства по настройке или страницы загрузки, скачивание установщика Desktop, переход по ссылке на GitHub, npm, Discord или Telegram и чтение страницы документации в течение 30 секунд. Для этих действий записываются только инструмент, язык сайта, часть страницы, тип установщика, куда ведет ссылка и насколько далеко вы прокрутили страницу, но не скопированный текст. В каждой записи также есть адрес страницы, предыдущая страница и общие сведения о браузере и устройстве.",
          "В браузере ничего не сохраняется, кроме вашего ответа, если вы его дали: ни cookie, ни идентификаторов. Чтобы считать уникальных посетителей, серверы PostHog объединяют ваш IP-адрес и сведения о браузере со случайным значением, которое меняется каждый день и затем удаляется, и сохраняют только результат. Такой подсчет не связывает ваши визиты в разные дни.",
        ],
      },
      {
        id: "with-consent",
        title: "Если вы согласились",
        paragraphs: [
          "PostHog сохраняет случайный идентификатор в cookie и в локальном хранилище браузера для этого сайта, чтобы повторный визит считался тем же посетителем.",
          "Мы также записываем сессии: расположение элементов, прокрутку, клики и движения мыши. В записи виден текст самого сайта. Все, что вводится в поля, а также ваше имя и адрес почты на страницах идей скрываются в браузере до отправки. Записи показывают, какими страницами неудобно пользоваться.",
        ],
      },
      {
        id: "russia",
        title: "Читатели в России",
        paragraphs: [
          "Читатели в России получают wirecat.dev с копии на сервере Selectel в Санкт-Петербурге. На этой копии вместо PostHog работает Яндекс Метрика, с первого визита. Баннер говорит об этом, и кнопка «Отключить» выключает ее в вашем браузере. Метрика сохраняет свой идентификатор в cookie и видит страницы, которые вы открываете, ссылки, по которым переходите, и события сайта, например скачивание установщика. Сессии она не записывает. Эти данные Яндекс обрабатывает по своей политике конфиденциальности. Остальные читатели получают копию с Cloudflare, где работает только PostHog, как описано выше.",
        ],
      },
      {
        id: "ip-address",
        title: "IP-адрес",
        paragraphs: [
          "Ваш IP-адрес приходит в PostHog с каждым запросом. PostHog не сохраняет его вместе с событиями, и мы не определяем по нему ваше местоположение.",
        ],
      },
      {
        id: "legal-basis",
        title: "Правовое основание",
        paragraphs: [
          "Подсчет посещений без cookie основан на нашем законном интересе понимать, как используется сайт (статья 6(1)(f) GDPR). Вы можете возразить, написав нам. Идентификатор и записи сессий основаны на вашем согласии (статья 6(1)(a)), которое можно отозвать в любой момент.",
        ],
      },
      {
        id: "retention",
        title: "Сколько хранятся данные",
        paragraphs: ["Записи сессий удаляются через 30 дней. События аналитики хранятся не дольше 12 месяцев."],
      },
      {
        id: "your-choice",
        title: "Как изменить выбор",
        paragraphs: [
          "Ваш ответ сохраняется в локальном хранилище браузера, чтобы не спрашивать на каждой странице. В этой записи хранится только ответ.",
          "Чтобы изменить его, нажмите «Настройки cookie» внизу любой страницы. Если вы отзовете согласие, запись сессий остановится, а идентификатор больше не будет использоваться. Чтобы удалить и сам ответ, очистите данные этого сайта в браузере.",
          "Вы можете запросить доступ к данным о вас или их удаление, а также пожаловаться в орган по защите данных.",
        ],
      },
    ],
  },
  es: {
    title: "Política de privacidad",
    intro:
      "Cómo WireCat trata los datos de cuentas de Google, Microsoft, Zoom y correo, los documentos locales, el procesamiento opcional con IA, las comprobaciones de actualizaciones y novedades y los informes de errores de WireCat Desktop, y las visitas a wirecat.dev. Conoce qué se comparte y cómo desconectar o borrar tu copia local.",
    updated: "Última actualización: 9 de diciembre de 2026",
    contact: "Preguntas y solicitudes sobre tus datos:",
    sections: [
      {
        id: "google-access",
        title: "Acceso a la cuenta de Google",
        paragraphs: [
          "WireCat Drive se conecta a Google solo después de elegir una cuenta y aprobar el acceso en la pantalla de consentimiento de Google. El permiso predeterminado lee archivos de Drive: cubre el Drive de la cuenta, mientras que las carpetas seleccionadas limitan la importación del CLI. La indexación local admite Google Docs y archivos Markdown o texto plano subidos.",
          "La aplicación accede a identificadores de archivos y carpetas, nombres, tipos, relaciones de carpetas, enlaces, fechas y contenido para las operaciones que solicitas. También puede leer nombres de propietarios y del último editor, correos o identificadores de Google, permisos, comentarios y revisiones. El historial de actividad y los metadatos de aplicaciones instaladas requieren permisos opcionales al conectar. Crear, editar y gestionar archivos en Google requiere un permiso de escritura separado y un comando explícito.",
          "Usamos este acceso para importar y actualizar documentos, exportar Markdown, buscar en tu copia local, mostrar enlaces e historial y añadir etiquetas, notas, personas y recuerdos con fuentes. Conectar una cuenta no importa todo su Drive.",
        ],
      },
      {
        id: "zoom-access",
        title: "Acceso a la cuenta de Zoom (zm)",
        paragraphs: [
          "zm se conecta a Zoom solo después de que inicies su inicio de sesión y apruebes la aplicación WireCat CLI en la pantalla de consentimiento de Zoom. En cada inicio de sesión crea en tu ordenador una clave de un solo uso (OAuth con PKCE) y no guarda ningún secreto de la aplicación.",
          "Con los permisos que apruebes, zm lee las reuniones que organizas y sus sesiones pasadas, los nombres de los participantes, sus direcciones de correo y sus horas de entrada y salida, las transcripciones, los resúmenes de Zoom AI, los datos de los archivos de grabaciones en la nube y el chat de la reunión, tu perfil de usuario de Zoom, y tus contactos de la empresa y externos con sus nombres, direcciones de correo y números de teléfono. Descargar grabaciones, leer invitaciones y crear, cambiar o cancelar reuniones requieren cada uno su propio permiso y un comando explícito.",
          "Con el permiso de búsqueda que apruebes, zm envía las palabras que buscas a la búsqueda alojada de Zoom, que responde a partir de lo que tu cuenta de Zoom ya puede ver: reuniones, eventos del calendario, mensajes y canales de Team Chat, documentos de Canvas, notas y, si tu cuenta tiene Zoom Phone, llamadas, mensajes de texto y buzón de voz. zm muestra los resultados cuando lo pides y no los añade a su archivo local. zm no usa las respuestas escritas por la IA de Zoom.",
          "Usamos este acceso para mantener un archivo local de tus reuniones con búsqueda, mostrar quién dijo qué y cuándo, ayudarte a preparar las próximas reuniones y ejecutar los comandos que pidas. zm llama a la API de Zoom directamente desde tu ordenador. Los tokens de Zoom, las reuniones y las transcripciones nunca se envían a un servidor de WireCat.",
          "El inicio de sesión vuelve a través de wirecat.dev/zoom-callback. Es una página estática: un script en tu navegador pasa el código de un solo uso a zm en tu ordenador y lo quita de la barra de direcciones. El código funciona una sola vez y solo junto con la clave que se queda en tu ordenador. wirecat.dev no lo guarda. Cloudflare, que sirve la página, recibe la petición como cualquier otra visita.",
          "Para desconectar, elimina la aplicación WireCat CLI en Zoom App Marketplace, en Manage → Added Apps. Esto detiene todo acceso posterior. WireCat no guarda datos de Zoom en sus servidores, así que no tenemos nada que borrar. Las reuniones ya copiadas en tu ordenador se quedan allí hasta que borres el almacén local de zm.",
        ],
      },
      {
        id: "b24-access",
        title: "Inicio de sesión en Bitrix24 con una aplicación local (b24)",
        paragraphs: [
          "Cuando inicias sesión en b24 con una aplicación local que creaste en tu portal de Bitrix24, el inicio de sesión vuelve a través de wirecat.dev/webhooks/apps/b24-callback. Es una página estática: un script en tu navegador pasa el código de un solo uso a b24 en tu ordenador y lo quita de la barra de direcciones. El código funciona una sola vez, durante 30 segundos, y solo junto con la clave secreta de la aplicación, que se queda en tu ordenador. wirecat.dev no lo guarda. Cloudflare, que sirve la página, recibe la petición como cualquier otra visita.",
        ],
      },
      {
        id: "amo-access",
        title: "Inicio de sesión en amoCRM y Kommo con tu propia integración (amo)",
        paragraphs: [
          "Cuando inicias sesión en amo con una integración privada que creaste en tu cuenta de amoCRM o Kommo, el inicio de sesión vuelve a través de wirecat.dev/webhooks/apps/amo-callback. Es una página estática: un script en tu navegador pasa el código de un solo uso a amo en tu ordenador y lo quita de la barra de direcciones. El código funciona una sola vez, durante 20 minutos, y solo junto con la clave secreta de la integración, que se queda en tu ordenador. wirecat.dev no lo guarda. Cloudflare, que sirve la página, recibe la petición como cualquier otra visita.",
        ],
      },
      {
        id: "calendar-access",
        title: "Acceso a Google Calendar y Google Meet (gcal)",
        paragraphs: [
          "gcal se conecta a Google Calendar y Google Meet solo después de que inicies su acceso y apruebes el permiso en la pantalla de consentimiento de Google. Accede a través de la aplicación de Google de WireCat, o de tu propia aplicación de Google si se la indicas. El acceso pide leer tus calendarios y la dirección de correo de tu cuenta de Google, crear, cambiar y eliminar eventos y responder a invitaciones, compartir la disponibilidad de un calendario, y usar Google Meet. Un acceso con --access read pide solo leer tus calendarios. Un cambio se hace solo cuando lo ordenas tú o un agente que conectaste.",
          "Con estos permisos, gcal lee tu lista de calendarios y, de cada evento, su título, hora, descripción, ubicación, repetición, enlace de videollamada, organizador y los nombres, direcciones de correo y respuestas de los asistentes. Lee las horas ocupadas de los calendarios y las personas por las que preguntas.",
          "Con el permiso para compartir, gcal lee quién puede ver cada calendario tuyo. Cuando lo pides, comparte solo la disponibilidad de un calendario con la persona que indicas, o deja de compartirla. Esa persona ve cuándo estás ocupado, nunca el título, la descripción, el lugar ni los asistentes de un evento. gcal nunca da a nadie más acceso que ese, y no comparte nada hasta que lo permitas en los ajustes de gcal. Google avisa por correo a la persona de que compartiste. Puedes desmarcar el permiso para compartir en la pantalla de consentimiento de Google, y gcal accede igualmente.",
          "Con los permisos de Google Meet, gcal lee tus llamadas de Meet: cuándo tuvo lugar cada llamada, quién se unió, su transcripción y los identificadores en Google Drive de los archivos que creó Meet. Las copia en el almacén local de tu ordenador, junto a tus eventos. También crea una sala de Meet cuando la pides, y cambia solo las salas que creó gcal, nunca los ajustes de tus otras llamadas. Para dejar fuera Google Meet, desmárcalo en la pantalla de consentimiento de Google, y gcal accede igualmente. Un acceso con --access read no pide nada de Meet, salvo que añadas --grant meetings o que un acceso anterior ya lo tuviera.",
          "Usamos este acceso para guardar en tu ordenador una copia de tus eventos y llamadas de Meet en la que puedes buscar, responder a preguntas sobre horas libres y ocupadas y sobre lo que se dijo en una llamada, y hacer los cambios en eventos, en la disponibilidad compartida y en salas de Meet que pidas. Cuando eliges la búsqueda propia de Google, gcal envía tus palabras de búsqueda a Google Calendar y no guarda ningún resultado.",
          "gcal llama a la API de Google directamente desde tu ordenador. Tu acceso a Google se guarda en el llavero del sistema, o en un archivo privado si lo eliges, y tus eventos, llamadas de Meet y transcripciones en la base de datos local de gcal. Ni ellos ni tu acceso a Google se envían nunca a un servidor de WireCat. Un agente que conectes a gcal recibe los eventos, llamadas y datos que devuelven sus comandos. Su proveedor y su configuración deciden qué pasa después con ellos.",
          "El comando session end de gcal borra de tu ordenador el acceso de un perfil. Los eventos y llamadas de Meet copiados se quedan hasta que borres los datos locales de gcal. Para cortar todo acceso, quita WireCat de las conexiones de terceros de tu cuenta de Google.",
        ],
      },
      {
        id: "mail-access",
        title: "Correo y otras cuentas conectadas (mail)",
        paragraphs: [
          "mail se conecta a un buzón solo después de que inicies su acceso. Outlook.com y Microsoft 365 acceden a través de la aplicación de Microsoft de WireCat: el navegador va a Microsoft, apruebas el acceso en la pantalla de consentimiento de Microsoft y Microsoft devuelve la respuesta a mail solo en tu propio ordenador. La aplicación pide tres permisos: leer y cambiar tu correo por IMAP, enviar correo como tú por SMTP y mantener la sesión (offline access) para que una sincronización programada no necesite un nuevo acceso. Gmail accede con una contraseña de aplicación que creas tú, con la aplicación de Google de WireCat o con una aplicación de Google propia. Con una aplicación de Google, mail pide el único permiso de Google para programas de correo (https://mail.google.com/), que lee, cambia y envía tu Gmail, y la dirección de correo de tu cuenta, para comprobar que accediste al buzón correcto. Hasta que Google verifique la aplicación de WireCat para Gmail, Google muestra un aviso de que la aplicación no está verificada. Yandex, iCloud, Mail.ru, Fastmail y otros proveedores IMAP usan una contraseña de aplicación, una contraseña creada para un solo programa.",
          "mail copia en el almacén local de tu ordenador los mensajes que le pides sincronizar: remitente, destinatarios, asunto, fechas, carpetas, texto del mensaje y texto de los adjuntos legibles. Guarda el archivo de un adjunto solo cuando lo descargas. Cambia tu buzón o envía correo solo cuando das la orden tú o un agente que conectaste. Un agente conectado por MCP solo puede escribirte a ti hasta que permitas más.",
          "mail habla con los servidores IMAP y SMTP de tu proveedor directamente desde tu ordenador, con una conexión cifrada. Una conexión sin cifrar se rechaza. Tu correo, tus tokens y tus contraseñas nunca van a un servidor de WireCat. Microsoft, Google y tu proveedor de correo tratan tu acceso y tu buzón según sus propias políticas de privacidad. Cuando añades una dirección cuyo servidor de correo mail no conoce, busca el servidor usando solo el dominio, nunca la dirección completa: en tu resolvedor de DNS, en la lista pública de servidores de correo de Thunderbird (autoconfig.thunderbird.net) y en el servidor del propio dominio. Si eliges tú el proveedor o el servidor, no se hace esa búsqueda.",
          "Los tokens de acceso, los tokens de actualización y las contraseñas de aplicación se quedan en el llavero de tu sistema o, si ninguno funciona o eliges el archivo, en un archivo privado que solo tú puedes leer. Nunca se imprimen, ni se registran, ni se ponen en una línea de comandos.",
          "La aplicación de Microsoft de WireCat es una aplicación pública, sin secreto, que comparten las herramientas de WireCat para que la pantalla de consentimiento de Microsoft muestre un solo nombre. Hoy solo la usa mail. Cada herramienta pide a Microsoft solo los permisos que necesitan sus funciones, y esta página los nombra antes de que una herramienta use la aplicación para algo nuevo. Tú das los permisos para tu propio buzón. En una cuenta de trabajo o de centro educativo, el administrador puede restringir la aplicación o tener que aprobarla.",
          "Zoom, Google Drive y Google Calendar funcionan como se describe arriba. Las mismas reglas valen para cualquier cuenta que WireCat conecte más adelante: habla con el proveedor directamente desde tu ordenador, guarda las credenciales en tu ordenador, no deja copia en un servidor de WireCat y esta página cambia antes de que salga el conector.",
        ],
      },
      {
        id: "local-storage",
        title: "Almacenamiento local y seguridad",
        paragraphs: [
          "El CLI se comunica con las API de Google directamente desde tu ordenador. No envía tokens de Google ni documentos importados a un servidor de WireCat. La analítica del sitio es independiente del CLI y no recibe tus documentos de Google.",
          "Los tokens OAuth se guardan en el almacén de credenciales del sistema operativo. Si eliges explícitamente guardarlos en un archivo, se escriben en un archivo local privado. El CLI guarda localmente perfiles, copias de documentos, texto para búsqueda, metadatos, etiquetas, notas y recuerdos. Los embeddings opcionales se calculan localmente con un modelo descargado.",
          "Las copias locales permanecen hasta que las elimines. Quitar una carpeta de la importación y sincronizar elimina sus fuentes del índice y sus copias gestionadas. Las notas y los recuerdos pueden conservar contexto. Desconectar la cuenta o desinstalar el paquete no borra el almacén local, las exportaciones ni las copias de seguridad. Protege tu ordenador y las copias que crees.",
        ],
      },
      {
        id: "sharing-ai",
        title: "Datos compartidos y procesamiento opcional con IA",
        paragraphs: [
          "WireCat no vende datos de usuarios de Google, no los usa para publicidad ni para entrenar modelos de IA de propósito general. El uso y la transferencia por WireCat Drive, gcal y mail de la información recibida de las API de Google cumplen la Política de datos de usuario de los servicios de API de Google (Google API Services User Data Policy), incluidos los requisitos de uso limitado (Limited Use). Los responsables del proyecto no reciben ni inspeccionan habitualmente tus documentos o tokens. Si contactas con soporte, comparte solo lo que decidas revelar. No incluyas tokens ni documentos privados salvo que sean necesarios para tu petición.",
          "En la práctica: las herramientas de WireCat usan los datos de Google solo para darte las funciones que ves y pides. No los pasan a nadie más, salvo al proveedor de IA o al agente que elegiste, como se describe aquí, o cuando la ley lo exige. No los usan para publicidad ni los venden. Nadie en WireCat lee tus datos de Google, salvo cuando nos lo pides y nos los envías tú, por motivos de seguridad o cuando la ley lo exige.",
          "Cuatro funciones opcionales envían texto al proveedor de IA que elegiste, con tu propia clave. Cada una está apagada hasta que la enciendes. El enriquecimiento de la búsqueda en wcat envía el texto de tus notas, documentos y correos, incluidos documentos de Google Drive y mensajes de Gmail, para que el modelo escriba hechos y preguntas que se quedan en tu ordenador y ayudan a buscar. Al apagarlo se borran. Buscar mejor en wcat envía la pregunta de una búsqueda y sus primeros 30 resultados. La extracción de recuerdos en drive envía un documento que nombras. Las respuestas con análisis en wcat envían las fuentes de una respuesta, solo con --allow-remote.",
          "Se aplican las reglas de procesamiento, conservación y uso de datos de ese proveedor. Elige un proveedor y ajustes que no utilicen datos de Google para entrenar modelos de propósito general, o un modelo local, que deja el texto en tu ordenador. La búsqueda por palabras y los embeddings locales no necesitan ninguna de estas funciones.",
          "Un agente o una aplicación MCP conectados pueden recibir los fragmentos y metadatos devueltos por los comandos que ejecutan. Su proveedor y ajustes controlan el procesamiento posterior. Revísalos antes de dar al agente acceso a fuentes sensibles.",
        ],
      },
      {
        id: "desktop-app",
        title: "WireCat Desktop: lo que se queda en tu ordenador",
        paragraphs: [
          "WireCat Desktop ejecuta las herramientas de WireCat en tu ordenador. Tus mensajes, correo, documentos, notas, memorias, tareas, ajustes y los logs de las herramientas se quedan ahí, y las claves de inicio de sesión se guardan en el llavero de tu sistema o en la carpeta de la herramienta en tu ordenador. WireCat no tiene una cuenta tuya ni guarda una copia de estos datos en un servidor. La aplicación no tiene analítica ni seguimiento: su ventana solo puede comunicarse con la propia aplicación, y sus fuentes vienen incluidas.",
          "La aplicación envía algo al servidor de WireCat solo en dos casos. Comprueba las novedades de WireCat al iniciarse y después una vez por hora: la petición lleva solo la versión de la aplicación y tu sistema operativo, iguales en todas las copias de esa versión, y la respuesta contiene todos los avisos en todos los idiomas. Qué avisos leíste o quitaste se queda en tu ordenador. Nada registra quién preguntó: ni el servidor de WireCat ni el servidor web que está delante anotan en su log la dirección IP ni el país para esta comprobación. El segundo caso es un informe de error, solo cuando envías uno (siguiente sección).",
          "Para buscar actualizaciones, la aplicación descarga un pequeño archivo de versión desde las publicaciones de WireCat Desktop en GitHub al iniciarse y después cada seis horas, y descarga la actualización desde GitHub cuando la instalas. La petición no lleva versión, identificador ni otros datos sobre ti. GitHub recibe tu dirección IP como en cualquier descarga, según su propia declaración de privacidad.",
          "Cuando abres la página de herramientas, la aplicación pregunta al registro de npm, a través de tu propio npm, por la versión más reciente de cada herramienta de WireCat. La respuesta se reutiliza durante una hora. npm envía lo mismo que en cualquier petición de este tipo, y WireCat no añade nada. La aplicación contacta con otros servicios solo cuando usas una función que los necesita: el registro de npm para instalar o actualizar una herramienta, nodejs.org cuando falta Node.js o es antiguo, para ofrecerlo e instalarlo, Tailscale o Cloudflare y sus descargas cuando configuras una dirección pública para una aplicación de IA, y servicios DNS públicos (Google, Cloudflare, NextDNS) para comprobar esa dirección. Cada uno aplica su propia política de privacidad.",
          "Para dar una dirección pública a una aplicación de IA en el navegador sin instalar Tailscale, la aplicación puede usar el asistente de Funnel de WireCat, wirecat-funnel, que también puedes ejecutar tú mismo. Se une a tu red de Tailscale como un dispositivo más, llamado wirecat, y hace que el servidor MCP de tu ordenador sea accesible desde internet a través de Tailscale Funnel mientras lo mantengas activado. En este asistente WireCat desactiva el envío de logs y de datos de soporte a Tailscale. El archivo de ajustes de logs de Tailscale se queda en la carpeta del asistente en tu ordenador. Tailscale sigue viendo este dispositivo en tu red, con su nombre, sistema y versiones, y las direcciones, horas y tamaños de sus conexiones. No puede leer lo que pasa por ellas, porque la conexión va cifrada hasta llegar a tu ordenador. La dirección recibe un certificado HTTPS público, así que su nombre aparece en los registros públicos de certificados.",
          "Las herramientas guardan un registro de sus propias ejecuciones en tu ordenador: por defecto, las correctas durante 7 días y las fallidas durante 30. La aplicación las muestra en su página de Logs. Solo salen de tu ordenador dentro de un informe de error que tú envías.",
        ],
      },
      {
        id: "bug-reports",
        title: "Informes de errores desde WireCat Desktop",
        paragraphs: [
          "Cuando envías un informe de error desde WireCat Desktop, la aplicación envía tu propio texto (resumen, detalles y lo que esperabas), las versiones de la aplicación, de tu sistema y de las herramientas instaladas, y los logs de errores recientes. Los logs son los últimos 20 registros de ejecuciones fallidas de cada herramienta instalada y, si el informe viene de una instalación fallida, el log de instalación. Un registro de ejecución guarda el comando y sus palabras, con cada valor que pueda ser contenido o un secreto escrito como [redacted]. También guarda si se usó un perfil, con su nombre oculto, las versiones de la herramienta, de Node.js y de tu sistema, tiempos y recuentos, y el agente que ejecutó el comando, con el id de su sesión oculto. En una ejecución fallida, guarda además la clase, el código y el mensaje enmascarado del error y los lugares del programa donde ocurrió. Un informe iniciado desde un mensaje de error de la aplicación incluye también los últimos 10 errores de la aplicación (sus mensajes y el lugar del programa donde ocurrieron).",
          "La aplicación oculta los datos de los logs en tu ordenador antes de enviarlos: las direcciones de correo, los números de teléfono, los tokens, el texto de los mensajes y la ruta de tu carpeta personal se eliminan o se sustituyen. El servidor de WireCat los oculta de nuevo antes de guardarlos. Los logs aún pueden contener datos personales que tú mismo escribiste en un comando, como una búsqueda.",
          "Los logs se guardan de forma privada en el servidor de WireCat durante 90 días y después se eliminan. Las copias de seguridad nocturnas de la base de datos del servidor, que también los contienen, se eliminan 14 días después. Nunca se publican. El informe se guarda con la versión de la aplicación y tu sistema operativo, no con tu dirección IP. Como en cualquier petición, la dirección IP y el país de la petición que lo envió se escriben en el log de peticiones del servidor y en el registro de accesos del servidor web, y se eliminan a medida que esos registros rotan. La incidencia pública de GitHub de tu informe contiene solo tu propio texto, las versiones de la aplicación, del sistema y de las herramientas y un identificador de informe. Para ver o eliminar un informe, escribe a hello@wirecat.dev con su identificador.",
        ],
      },
      {
        id: "disconnect-delete",
        title: "Desconectar y eliminar datos",
        paragraphs: [
          "Usa el comando session end para cada perfil nombrado para eliminar sus credenciales locales. Para revocar el permiso de Google, elimina WireCat de las conexiones de terceros de tu cuenta de Google. La revocación detiene el acceso autorizado futuro, pero no borra las copias ya guardadas en tu ordenador.",
          "Para revocar el acceso en el proveedor: en una cuenta de Microsoft, abre microsoft.com/consent (cuenta de trabajo o de centro educativo: myapps.microsoft.com) y elimina la aplicación de WireCat. En Google, abre myaccount.google.com/permissions. Borra la contraseña de aplicación de Gmail en myaccount.google.com/apppasswords. Para Zoom, mira más arriba. El comando session end de mail borra de tu ordenador el acceso de un perfil, pero Microsoft no permite que una aplicación de escritorio lo revoque, así que elimina también la aplicación en Microsoft. Para Gmail con acceso por una aplicación de Google, session end con --revoke además pide a Google que revoque el acceso, lo que quita todos los permisos de esa aplicación de Google. Con la aplicación de Google de WireCat, esto también desconecta drive y gcal de esa cuenta de Google. El correo copiado se queda en tu ordenador hasta que borres los datos locales de mail.",
          "Para borrar datos locales, cierra el CLI y elimina sus directorios de configuración y datos, incluidos el almacén compartido que hayas configurado, las exportaciones y las copias de seguridad que quieras borrar. Un almacén compartido puede contener datos de otras herramientas. Bórralo solo si también quieres eliminar esos datos. WireCat no puede borrar remotamente los archivos de tu ordenador.",
          "Escribe a hello@wirecat.dev para preguntas de privacidad o solicitudes sobre datos del sitio o de soporte. Según la ley aplicable, puedes tener derechos de acceso, rectificación, supresión, limitación, portabilidad y oposición. Puedes retirar el consentimiento del sitio y reclamar ante la autoridad de protección de datos correspondiente.",
        ],
      },
      {
        id: "policy-updates",
        title: "Cambios de la política",
        paragraphs: [
          "Actualizamos esta página cuando cambian las prácticas de datos y mostramos la fecha arriba. Revisa la política antes de activar una integración o un permiso opcional nuevos. Un uso más amplio de datos de Google requiere información y el consentimiento aplicable antes de empezar.",
        ],
      },
      {
        id: "provider",
        title: "Quién trata los datos",
        paragraphs: [
          "WireCat es un proyecto independiente de código abierto mantenido por su autor. Esta política cubre wirecat.dev, la aplicación WireCat Drive, gcal, la CLI de WireCat para Google Calendar, zm, la aplicación WireCat CLI para Zoom, mail, la CLI de WireCat para el correo, y WireCat Desktop. También cubre wirecat-funnel, el asistente de Funnel de WireCat. Para la analítica del sitio usamos PostHog Cloud EU, alojado en Fráncfort (Alemania). PostHog trata los datos por encargo nuestro.",
          "Cloudflare sirve las páginas y el servidor de WireCat (api.wirecat.dev) y trata tu dirección IP para entregarlos y protegerlos.",
        ],
      },
      {
        id: "without-consent",
        title: "Si rechazas o no respondes",
        paragraphs: [
          "Contamos las páginas vistas y algunas acciones: copiar un comando de instalación o una primera petición lista, abrir una guía de configuración o la página de descarga, descargar un instalador de Desktop, seguir un enlace a GitHub, npm, Discord o Telegram y leer una página de la documentación durante 30 segundos. De estas acciones registramos solo la herramienta, el idioma del sitio, la parte de la página, el tipo de instalador, el destino del enlace y hasta dónde bajaste en la página, nunca el texto copiado. Cada registro incluye también la dirección de la página, la página anterior y datos generales del navegador y del dispositivo.",
          "No se guarda nada en tu navegador salvo tu respuesta, si la diste: ni cookies ni identificadores. Para contar visitantes únicos, los servidores de PostHog combinan tu dirección IP y los datos del navegador con un valor aleatorio que cambia cada día y después se elimina, y guardan solo el resultado. Este recuento no puede seguirte de un día a otro.",
        ],
      },
      {
        id: "with-consent",
        title: "Si aceptas",
        paragraphs: [
          "PostHog guarda un identificador aleatorio en una cookie y en el almacenamiento local de tu navegador para este sitio, de modo que una nueva visita cuenta como el mismo visitante.",
          "También grabamos sesiones: la disposición de la página, el desplazamiento, los clics y el movimiento del ratón. Las grabaciones muestran el texto del propio sitio. Todo lo que se escribe en los campos, y tu nombre y tu correo en las páginas de ideas, se ocultan en tu navegador antes de enviarse. Las grabaciones nos muestran qué páginas son difíciles de usar.",
        ],
      },
      {
        id: "russia",
        title: "Lectores en Rusia",
        paragraphs: [
          "Quien lee desde Rusia recibe wirecat.dev de una copia en un servidor de Selectel en San Petersburgo. Esa copia usa Yandex Metrika en lugar de PostHog, desde la primera visita. Un banner lo indica, y Desactivar la detiene en tu navegador. Metrika guarda su propio identificador en cookies y ve las páginas que abres, los enlaces que pulsas y los eventos del propio sitio, como la descarga de un instalador. No graba sesiones. Yandex trata estos datos según su propia política de privacidad. Los demás lectores reciben la copia de Cloudflare, que solo usa PostHog, como se describe arriba.",
        ],
      },
      {
        id: "ip-address",
        title: "Dirección IP",
        paragraphs: [
          "Tu dirección IP llega a PostHog con cada solicitud. PostHog no la guarda con los eventos y no la usamos para conocer tu ubicación.",
        ],
      },
      {
        id: "legal-basis",
        title: "Base jurídica",
        paragraphs: [
          "Contar visitas sin cookies se basa en nuestro interés legítimo en saber cómo se usa el sitio (artículo 6.1.f del RGPD). Puedes oponerte escribiéndonos. El identificador y las grabaciones de sesiones se basan en tu consentimiento (artículo 6.1.a), que puedes retirar en cualquier momento.",
        ],
      },
      {
        id: "retention",
        title: "Cuánto tiempo guardamos los datos",
        paragraphs: [
          "Las grabaciones de sesiones se eliminan a los 30 días. Los eventos de analítica se guardan un máximo de 12 meses.",
        ],
      },
      {
        id: "your-choice",
        title: "Cambiar tu elección",
        paragraphs: [
          "Tu respuesta se guarda en el almacenamiento local del navegador para no preguntarte en cada página. Este registro contiene solo la respuesta.",
          "Para cambiarla, selecciona «Configuración de cookies» al pie de cualquier página. Si retiras el consentimiento, la grabación se detiene y el identificador deja de usarse. Para borrar también el registro, elimina los datos de este sitio en tu navegador.",
          "Puedes pedirnos ver o eliminar los datos sobre ti y presentar una reclamación ante tu autoridad de protección de datos.",
        ],
      },
    ],
  },
}

const googleDisclosures = {
  en: {
    title: "Google API Limited Use",
    text: "WireCat’s use and transfer of information received from Google APIs adheres to the Google API Services User Data Policy, including its Limited Use requirements.",
    policy: "Google API Services User Data Policy",
    revoke: "Manage your Google Account connections",
    terms: "Terms of Service",
  },
  ru: {
    title: "Ограниченное использование данных Google API",
    text: "Использование и передача WireCat информации, полученной через API Google, соответствуют политике Google API Services User Data Policy, включая требования Limited Use.",
    policy: "Google API Services User Data Policy",
    revoke: "Управление подключениями в аккаунте Google",
    terms: "Условия использования",
  },
  es: {
    title: "Uso limitado de las API de Google",
    text: "El uso y la transferencia por WireCat de información recibida de las API de Google cumplen la Google API Services User Data Policy, incluidos sus requisitos de uso limitado.",
    policy: "Google API Services User Data Policy",
    revoke: "Gestionar las conexiones de tu cuenta de Google",
    terms: "Términos de servicio",
  },
} as const

export const googleDisclosureFor = (lang: string) =>
  googleDisclosures[lang as keyof typeof googleDisclosures] ?? googleDisclosures.en
