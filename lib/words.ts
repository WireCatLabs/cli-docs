export type Words = {
  tagline: string
  intro: string
  docs: string
  source: string
  install: string
  inLanguage: (language: string) => string
  navigation: {
    start: string
    installation: string
    agents: string
    firstTasks: string
    features: string
    overview: string
    prompting: string
    mcp: string
    communityTools: string
    messengers: string
    documentsFiles: string
    meetingsCalls: string
    crm: string
    trackers: string
    sites: string
    messenger: string
    language: string
    menu: string
    installGuide: string
    installGuideDescription: string
    mcpGuideDescription: string
  }
  onboarding: {
    terminal: string
    paste: string
    copy: string
    copied: string
    copyFailed: string
    expand: string
    collapse: string
    browser: string
    nodeHelp: string
    nodePrompt: string
    login: string
    timing: string
    prompt: (tool: string, pkg: string) => string
  }
}

// From each pinned release's `engines.node`; every tool also accepts 24+.
export const nodeMinimum = (tool: string) => (tool === "tg" ? "22.19" : "22.16")

// These tools have no `setup`: they sign in with `session start`, so the default request would name a missing command.
const sessionSignIn = new Set(["ydisk", "notion", "gcal", "mail", "attio", "wordpress", "linear", "gthb", "lnkd"])

const sessionPrompts: Record<string, (tool: string, pkg: string) => string> = {
  en: (
    tool,
    pkg,
  ) => `Install ${tool} with npm install -g ${pkg}. Before that, check Node.js 22.16+ (22.x) or 24+ and npm.
Read https://wirecat.dev/en/docs/${tool}/installation and ${tool} session start --help, then help me sign in with ${tool} personal session start (personal is a profile name, any name works).
Run ${tool} doctor and suggest next steps.
At the end, offer to install the ${tool} skill for my agent: ${tool} skill install --for all.`,
  ru: (
    tool,
    pkg,
  ) => `Установи ${tool} через npm install -g ${pkg}. Перед этим проверь Node.js 22.16+ (ветка 22.x) или 24+ и npm.
Прочитай https://wirecat.dev/ru/docs/${tool}/installation и ${tool} session start --help, затем помоги войти командой ${tool} personal session start (personal это имя профиля, подойдет любое).
Выполни ${tool} doctor и предложи следующие шаги.
В конце предложи установить ${tool} skill для моего агента: ${tool} skill install --for all.`,
  es: (
    tool,
    pkg,
  ) => `Instala ${tool} con npm install -g ${pkg}. Antes, comprueba Node.js 22.16+ (rama 22.x) o 24+ y npm.
Lee https://wirecat.dev/es/docs/${tool}/installation y ${tool} session start --help, y ayúdame a iniciar sesión con ${tool} personal session start (personal es un nombre de perfil, sirve cualquiera).
Ejecuta ${tool} doctor y propón los siguientes pasos.
Al terminar, ofrece instalar el skill de ${tool} para mi agente: ${tool} skill install --for all.`,
}

// drive, files, wcat and zm have no `setup` either; each request follows that tool's own first steps.
const toolPrompts: Record<string, Record<string, (pkg: string) => string>> = {
  en: {
    files: (pkg) => `Install files with npm install -g ${pkg}. Before that, check Node.js 22.16+ (22.x) or 24+ and npm.
Ask me which notes folder or Obsidian vault to add, then run files folders add with its path and files sync.
Run files doctor and suggest next steps.
At the end, offer to install the files skill for my agent: files skill install --for all.`,
    wa: (pkg) => `Install wa with npm install -g ${pkg}. First check Node.js 22.16+ (22.x) or 24+ and npm.
Read https://wirecat.dev/en/docs/wa/installation and wa personal setup --help. Explain device linking and help me choose an account and profile name before running setup; personal is an example.
I will scan the QR code from WhatsApp on my phone under Linked devices. The phone sends history in parts for a few minutes, only while WhatsApp is open on it: keep it open, and right after linking run wa personal server install and wa personal server start so serve saves the later parts.
Then run wa personal doctor with the profile I chose and offer to install the wa skill for my agent. Do not send messages.`,
    drive: (pkg) => `Install drive with npm install -g ${pkg}. Before that, check Node.js 22.16+ (22.x) or 24+ and npm.
Read drive personal session start --help (personal is a profile name; any name works), then help me run it.
Warn me first: Google may refuse the sign-in through the WireCat app or stop it with a warning; then I use my own Google app. Read https://wirecat.dev/en/docs/drive/installation for what to do.
Check that the profile was saved with drive session list --json.
Then help me choose a first folder (drive personal folders --help) and import it with drive personal sync.`,
    wcat: (pkg) => `Install wcat with npm install -g ${pkg}. Before that, check Node.js 22.16+ (22.x) or 24+ and npm.
The install adds only wcat-wirecat. Run wcat-wirecat skill install --for all once: this first start adds the wcat command and gives my agent its skill.
Run wcat doctor: it lists what needs attention and the command that fixes each. Help me work through it.
Read wcat --help and suggest next steps for my notes and mail.`,
    zm: (pkg) => `Install zm with npm install -g ${pkg}. Before that, check Node.js 22.16+ (22.x) or 24+ and npm.
Run zm doctor. Read https://wirecat.dev/en/docs/zm/installation and zm personal session start --help, then help me log in with zm personal session start (personal is the profile name; ask me if I want another).
At the end, offer to install the zm skill for my agent: zm skill install --for all.`,
  },
  ru: {
    files: (
      pkg,
    ) => `Установи files через npm install -g ${pkg}. Перед этим проверь Node.js 22.16+ (ветка 22.x) или 24+ и npm.
Спроси, какую папку заметок или хранилище Obsidian добавить, затем передай ее путь в files folders add и выполни files sync.
Выполни files doctor и предложи следующие шаги.
В конце предложи установить files skill для моего агента: files skill install --for all.`,
    wa: (pkg) => `Установи wa через npm install -g ${pkg}. Сначала проверь Node.js 22.16+ (ветка 22.x) или 24+ и npm.
Прочитай https://wirecat.dev/ru/docs/wa/installation и wa personal setup --help. Объясни привязку устройства и помоги выбрать аккаунт и имя профиля до запуска настройки; personal — пример.
Я отсканирую QR-код в WhatsApp на телефоне, в разделе связанных устройств. Телефон присылает историю частями несколько минут и только пока на нем открыт WhatsApp: я держу его открытым, а сразу после связывания выполни wa personal server install и wa personal server start, чтобы serve сохранил остальные части.
Затем выполни wa personal doctor с выбранным мной профилем и предложи установить навык wa для моего агента. Ничего не отправляй.`,
    drive: (
      pkg,
    ) => `Установи drive через npm install -g ${pkg}. Перед этим проверь Node.js 22.16+ (ветка 22.x) или 24+ и npm.
Прочитай drive personal session start --help (personal — имя профиля, подойдет любое), затем помоги выполнить эту команду.
Сначала предупреди: Google может отказать во входе через приложение WireCat или остановить его предупреждением; тогда я использую свое приложение Google. Что делать — на https://wirecat.dev/ru/docs/drive/installation.
Проверь, что профиль сохранен: drive session list --json.
Затем помоги выбрать первую папку (drive personal folders --help) и импортировать ее командой drive personal sync.`,
    wcat: (
      pkg,
    ) => `Установи wcat через npm install -g ${pkg}. Перед этим проверь Node.js 22.16+ (ветка 22.x) или 24+ и npm.
Установка добавляет только wcat-wirecat. Один раз выполни wcat-wirecat skill install --for all: первый запуск добавит команду wcat и поставит навык моему агенту.
Выполни wcat doctor: он перечисляет, что требует внимания, и команду, которая это исправляет. Помоги пройти по списку.
Прочитай wcat --help и предложи следующие шаги для моих заметок и почты.`,
    zm: (pkg) => `Установи zm через npm install -g ${pkg}. Перед этим проверь Node.js 22.16+ (ветка 22.x) или 24+ и npm.
Выполни zm doctor. Прочитай https://wirecat.dev/ru/docs/zm/installation и zm personal session start --help, затем помоги войти командой zm personal session start (personal — имя профиля; спроси, нужно ли другое).
В конце предложи установить zm skill для моего агента: zm skill install --for all.`,
  },
  es: {
    files: (pkg) => `Instala files con npm install -g ${pkg}. Antes, comprueba Node.js 22.16+ (rama 22.x) o 24+ y npm.
Pregúntame qué carpeta de notas o bóveda de Obsidian añadir, y ejecuta files folders add con su ruta y files sync.
Ejecuta files doctor y propón los siguientes pasos.
Al terminar, ofrece instalar el skill de files para mi agente: files skill install --for all.`,
    wa: (pkg) => `Instala wa con npm install -g ${pkg}. Primero comprueba Node.js 22.16+ (rama 22.x) o 24+ y npm.
Lee https://wirecat.dev/es/docs/wa/installation y wa personal setup --help. Explica la vinculación del dispositivo y ayúdame a elegir cuenta y nombre de perfil antes de configurar; personal es un ejemplo.
Escanearé el QR desde Dispositivos vinculados en WhatsApp en mi teléfono. El teléfono envía el historial por partes durante unos minutos y solo mientras WhatsApp está abierto: lo mantendré abierto, y justo después de vincular ejecuta wa personal server install y wa personal server start para que serve guarde las partes que llegan después.
Luego ejecuta wa personal doctor con el perfil que elegí y ofrece instalar el skill de wa para mi agente. No envíes mensajes.`,
    drive: (pkg) => `Instala drive con npm install -g ${pkg}. Antes, comprueba Node.js 22.16+ (rama 22.x) o 24+ y npm.
Lee drive personal session start --help (personal es un nombre de perfil; sirve cualquiera) y ayúdame a ejecutarlo.
Avísame antes: Google puede rechazar el acceso con la aplicación de WireCat o detenerlo con una advertencia; entonces uso mi propia aplicación de Google. Qué hacer: https://wirecat.dev/es/docs/drive/installation.
Comprueba que el perfil se guardó con drive session list --json.
Después ayúdame a elegir una primera carpeta (drive personal folders --help) e importarla con drive personal sync.`,
    wcat: (pkg) => `Instala wcat con npm install -g ${pkg}. Antes, comprueba Node.js 22.16+ (rama 22.x) o 24+ y npm.
La instalación solo añade wcat-wirecat. Ejecuta una vez wcat-wirecat skill install --for all: ese primer arranque añade el comando wcat y da el skill a mi agente.
Ejecuta wcat doctor: indica lo que necesita atención y el comando que lo arregla. Ayúdame a recorrer la lista.
Lee wcat --help y propón los siguientes pasos para mis notas y mi correo.`,
    zm: (pkg) => `Instala zm con npm install -g ${pkg}. Antes, comprueba Node.js 22.16+ (rama 22.x) o 24+ y npm.
Ejecuta zm doctor. Lee https://wirecat.dev/es/docs/zm/installation y zm personal session start --help, y ayúdame a iniciar sesión con zm personal session start (personal es el nombre del perfil; pregúntame si quiero otro).
Al terminar, ofrece instalar el skill de zm para mi agente: zm skill install --for all.`,
  },
}

const languageName: Record<string, Record<string, string>> = {
  en: { en: "English", ru: "Russian", es: "Spanish" },
  ru: { en: "английском", ru: "русском", es: "испанском" },
  es: { en: "inglés", ru: "ruso", es: "español" },
}

export const words: Record<string, Words> = {
  en: {
    tagline: "AI Messaging with CLI tools for agents",
    intro:
      "Your Telegram, MAX and WhatsApp accounts, Zoom meetings, Google Drive documents, your Google Calendar and notes, from the terminal — for you, your scripts and your AI agents.",
    docs: "Documentation",
    source: "Source",
    install: "Install",
    inLanguage: (language) => `This page is in ${languageName.en?.[language] ?? language}.`,
    navigation: {
      start: "Start here",
      installation: "Install and connect",
      agents: "Connect your AI agent",
      firstTasks: "First tasks",
      features: "Features",
      overview: "Overview",
      prompting: "How to phrase requests",
      mcp: "MCP and skills",
      communityTools: "Community tools",
      messengers: "Messengers",
      documentsFiles: "Documents and files",
      meetingsCalls: "Meetings and calls",
      crm: "CRM",
      trackers: "Issue trackers",
      sites: "Sites and blogs",
      messenger: "Choose a messenger",
      language: "Choose a language",
      menu: "Open documentation menu",
      installGuide: "Install with your agent",
      installGuideDescription:
        "A step-by-step guide for your AI agent, for example Claude Code, Codex, Cursor or Gemini CLI, or your terminal.",
      mcpGuideDescription: "What MCP gives your agent, how to connect your client, and how to read these docs.",
    },
    onboarding: {
      terminal: "Install in a terminal",
      paste: "Copy this request into your agent. It will help you install and log in on your computer.",
      copy: "Copy",
      copied: "Copied",
      copyFailed: "Copy failed. Select and copy the text below.",
      expand: "Show the whole request",
      collapse: "Collapse",
      browser: "The browser gives you the instructions; your agent or terminal runs the installation on your computer.",
      nodeHelp: "Need Node.js? Ask your agent to prepare your computer.",
      nodePrompt: `Check whether Node.js and npm are installed.
If needed, install a compatible stable version of Node.js with npm for my operating system: 22.19+ (22.x) or 24+.
Verify node --version and npm --version, then continue setting up the messenger.`,
      login: "Log in",
      timing: "Allow about 5 minutes for setup. Downloading chat history is a separate step and may take longer.",
      prompt: (tool, pkg) =>
        toolPrompts.en[tool]?.(pkg) ??
        (sessionSignIn.has(tool) ? sessionPrompts.en(tool, pkg) : undefined) ??
        `Install ${tool} with npm install -g ${pkg}.
Read ${tool} setup --help, explain the steps and allow about five minutes, then help me run ${tool} personal setup (personal is a profile name, any name works).
Run ${tool} personal doctor and suggest next steps.
Before installation, check Node.js ${nodeMinimum(tool)}+ (22.x) or 24+ and npm. Help me install them if needed.
At the end, offer to install the ${tool} skill for my agent.`,
    },
  },
  ru: {
    tagline: "AI Messaging with CLI tools for agents",
    intro:
      "Ваши аккаунты Telegram, MAX и WhatsApp, встречи Zoom, документы Google Drive, Google Calendar и заметки в терминале — для вас, ваших скриптов и ИИ-агентов.",
    docs: "Документация",
    source: "Исходный код",
    install: "Установка",
    inLanguage: (language) => `Эта страница на ${languageName.ru?.[language] ?? language} языке.`,
    navigation: {
      start: "Начните здесь",
      installation: "Установка и подключение",
      agents: "Подключение ИИ-агента",
      firstTasks: "Первые задачи",
      features: "Возможности",
      overview: "Обзор",
      prompting: "Как формулировать запросы",
      mcp: "MCP и навыки",
      communityTools: "Инструменты сообщества",
      messengers: "Мессенджеры",
      documentsFiles: "Документы и файлы",
      meetingsCalls: "Встречи и звонки",
      crm: "CRM",
      trackers: "Трекеры задач",
      sites: "Сайты и блоги",
      messenger: "Выбрать мессенджер",
      language: "Выбрать язык",
      menu: "Открыть меню документации",
      installGuide: "Установить с помощью агента",
      installGuideDescription:
        "Пошаговый путь для вашего ИИ-агента, например Claude Code, Codex, Cursor или Gemini CLI, или установки в терминале.",
      mcpGuideDescription: "Что MCP дает агенту, как подключить свой клиент и как читать эту документацию.",
    },
    onboarding: {
      terminal: "Установить в терминале",
      paste: "Скопируйте запрос своему агенту. Он поможет установить инструмент и войти в аккаунт на вашем компьютере.",
      copy: "Скопировать",
      copied: "Скопировано",
      copyFailed: "Не удалось скопировать. Выделите и скопируйте текст ниже.",
      expand: "Показать запрос целиком",
      collapse: "Свернуть",
      browser: "Браузер показывает инструкцию; установку на вашем компьютере выполняет агент или терминал.",
      nodeHelp: "Если Node.js еще нет, попросите агента подготовить компьютер.",
      nodePrompt: `Проверь, установлены ли Node.js и npm.
Если нужно, установи подходящую стабильную версию Node.js с npm для моей операционной системы: 22.19+ (ветка 22.x) или 24+.
Проверь node --version и npm --version, затем продолжи настройку мессенджера.`,
      login: "Войти в аккаунт",
      timing:
        "На настройку заложите около 5 минут. Скачивание истории чатов — отдельный шаг, который может занять больше времени.",
      prompt: (tool, pkg) =>
        toolPrompts.ru[tool]?.(pkg) ??
        (sessionSignIn.has(tool) ? sessionPrompts.ru(tool, pkg) : undefined) ??
        `Установи ${tool} через npm install -g ${pkg}.
Прочитай ${tool} setup --help, предупреди о шагах и что понадобится около пяти минут, затем помоги выполнить ${tool} personal setup (personal это имя профиля, подойдет любое).
Выполни ${tool} personal doctor и предложи следующие шаги.
Перед установкой проверь Node.js ${nodeMinimum(tool)}+ (ветка 22.x) или 24+ и npm. Если нужно, помоги их установить.
В конце предложи установить ${tool} skill для моего агента.`,
    },
  },
  es: {
    tagline: "AI Messaging with CLI tools for agents",
    intro:
      "Tus cuentas de Telegram, MAX y WhatsApp, reuniones de Zoom, documentos de Google Drive, tu Google Calendar y notas desde la terminal — para ti, tus scripts y tus agentes de IA.",
    docs: "Documentación",
    source: "Código fuente",
    install: "Instalar",
    inLanguage: (language) => `Esta página está en ${languageName.es?.[language] ?? language}.`,
    navigation: {
      start: "Empieza aquí",
      installation: "Instalar y conectar",
      agents: "Conectar tu agente de IA",
      firstTasks: "Primeras tareas",
      features: "Funciones",
      overview: "Resumen",
      prompting: "Cómo formular peticiones",
      mcp: "MCP y skills",
      communityTools: "Herramientas de la comunidad",
      messengers: "Mensajería",
      documentsFiles: "Documentos y archivos",
      meetingsCalls: "Reuniones y llamadas",
      crm: "CRM",
      trackers: "Gestores de incidencias",
      sites: "Sitios y blogs",
      messenger: "Elegir servicio de mensajería",
      language: "Elegir idioma",
      menu: "Abrir el menú de documentación",
      installGuide: "Instalar con tu agente",
      installGuideDescription:
        "Guía paso a paso para tu agente de IA, por ejemplo Claude Code, Codex, Cursor o Gemini CLI, o para la terminal.",
      mcpGuideDescription: "Qué aporta MCP, cómo conectar tu cliente y cómo leer esta documentación.",
    },
    onboarding: {
      terminal: "Instalar en una terminal",
      paste: "Copia esta petición en tu agente. Te ayudará a instalar e iniciar sesión en tu ordenador.",
      copy: "Copiar",
      copied: "Copiado",
      copyFailed: "No se pudo copiar. Selecciona y copia el texto de abajo.",
      expand: "Ver la petición completa",
      collapse: "Contraer",
      browser: "El navegador muestra las instrucciones; tu agente o terminal ejecuta la instalación en tu ordenador.",
      nodeHelp: "¿Falta Node.js? Pide al agente que prepare tu ordenador.",
      nodePrompt: `Comprueba si Node.js y npm están instalados.
Si hace falta, instala una versión estable compatible de Node.js con npm para mi sistema operativo: 22.19+ (rama 22.x) o 24+.
Verifica node --version y npm --version y continúa con la configuración del servicio de mensajería.`,
      login: "Iniciar sesión",
      timing:
        "Reserva unos 5 minutos para la configuración. Descargar el historial es un paso separado y puede tardar más.",
      prompt: (tool, pkg) =>
        toolPrompts.es[tool]?.(pkg) ??
        (sessionSignIn.has(tool) ? sessionPrompts.es(tool, pkg) : undefined) ??
        `Instala ${tool} con npm install -g ${pkg}.
Lee ${tool} setup --help, explica los pasos y que harán falta unos cinco minutos, y ayúdame a ejecutar ${tool} personal setup (personal es un nombre de perfil, sirve cualquiera).
Ejecuta ${tool} personal doctor y propón los siguientes pasos.
Antes de instalar, comprueba Node.js ${nodeMinimum(tool)}+ (rama 22.x) o 24+ y npm. Ayúdame a instalarlos si hace falta.
Al terminar, ofrece instalar el skill de ${tool} para mi agente.`,
    },
  },
}

export const wordsFor = (lang: string): Words => words[lang] ?? (words.en as Words)
