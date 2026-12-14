import type { Format, Platform } from "@/lib/desktop-releases"

/** Text uses `code` and **bold** marks. The macOS app is signed and notarized since 0.1.2. */

// The first version with a signed Windows installer and the Open in terminal update. If 0.5.0 is re-cut, change it here.
const signedVersion = "0.5.0"
// The first .deb that adds the apt repository at apt.wirecat.dev.
const aptVersion = "0.7.4"
const aptAdd =
  "sudo wget -qO /usr/share/keyrings/wirecat-archive-keyring.gpg https://apt.wirecat.dev/wirecat-archive-keyring.gpg && sudo wget -qO /etc/apt/sources.list.d/wirecat.sources https://apt.wirecat.dev/wirecat.sources && sudo apt update && sudo apt install wirecat"
const aptUpdate = "sudo apt update && sudo apt install wirecat"
const aptFingerprint = "43982617F046390F83F6C11C2AE6E41E7B91E5C5"
const publisher = "Open Source Developer Viacheslav Ptsarev"
type Words = {
  title: string
  description: string
  intro: string
  free: string
  platforms: Record<Platform, string>
  downloadFor: Record<Platform, string>
  formats: Record<Format, { label: string; note: string }>
  version: (version: string) => string
  released: (date: string) => string
  notes: string
  linuxMore: string
  mobile: string
  choose: string
  otherSystems: string
  earlierTitle: string
  earlier: (count: number) => string
  earlierEmpty: string
  failed: string
  openReleases: string
  allReleases: string
  firstLaunch: {
    title: string
    intro: string
    macos: { steps: string[] }
    windows: { steps: string[]; source: string; smartAppControl: string; smartAppSource: string }
  }
  linux: {
    appimage: string
    setup: string
    fuse: string
    fuseSource: string
    deb: string
    apt: string
    rpm: string
    arch: string
    archCommands: string
  }
  appimageSetup: {
    title: string
    started: string
    intro: string
    steps: string[]
    helpers: string
    gearLever: string
    appImageLauncher: string
    terminal: string
    agent: string
    prompt: (file: string) => string
    hide: string
  }
  updates: { title: string; auto: string; apt: string; packages: string }
  uninstall: { title: string; macos: string; windows: string; appimage: string; packages: string; tools: string }
  next: { title: string; docs: string; terminal: string }
  gallery: {
    title: string
    intro: string
    previous: string
    next: string
    close: string
    shots: Record<
      "tools" | "agents" | "search-hit" | "tasks" | "memory" | "connect" | "digests" | "analytics",
      { alt: string; caption: string }
    >
  }
}

const en: Words = {
  title: "Download WireCat Desktop",
  description:
    "Get the WireCat app for macOS, Windows or Linux. It installs, updates and checks the WireCat tools without a terminal.",
  intro:
    "WireCat Desktop installs, updates and checks the WireCat command-line tools for you. Connect your AI agent to Telegram, WhatsApp, Zoom, Google Drive, email and notes without typing npm commands.",
  free: "Free and open source. Runs on your computer.",
  platforms: { macos: "macOS", windows: "Windows", linux: "Linux" },
  downloadFor: { macos: "Download for macOS", windows: "Download for Windows", linux: "Download for Linux" },
  formats: {
    dmg: { label: "macOS disk image (.dmg)", note: "Apple silicon and Intel" },
    exe: { label: "Windows installer (.exe)", note: "64-bit Windows" },
    appimage: { label: "AppImage", note: "Most distributions. Updates itself" },
    deb: { label: ".deb package", note: "Debian, Ubuntu, Linux Mint" },
    rpm: { label: ".rpm package", note: "Fedora, RHEL, openSUSE" },
  },
  version: (version) => `Version ${version}`,
  released: (date) => `released ${date}`,
  notes: "Release notes",
  linuxMore: "Or a package for your distribution:",
  mobile: "WireCat Desktop runs on a computer. Open this page on your Mac, Windows or Linux computer to download it.",
  choose: "Choose your computer's system.",
  otherSystems: "Other systems",
  earlierTitle: "Earlier versions",
  earlier: (count) => (count === 1 ? "1 earlier version" : `${count} earlier versions`),
  earlierEmpty: "This is the first version.",
  failed: "The list of downloads did not load. All files are on the GitHub releases page.",
  openReleases: "Open GitHub releases",
  allReleases: "All releases on GitHub",
  firstLaunch: {
    title: "Open it for the first time",
    intro: `The macOS app is signed and checked by Apple. From version ${signedVersion} the Windows installer is signed too, with an Open Source Developer certificate from Certum, and Windows names **${publisher}** as its publisher.`,
    macos: {
      steps: [
        "Open the .dmg file and drag **WireCat** to **Applications**.",
        "Open WireCat. macOS asks once whether to open an app downloaded from the Internet: click **Open**. Apple has checked WireCat, so there is nothing else to allow.",
      ],
    },
    windows: {
      steps: [
        "Open the installer.",
        `Windows may still show **Windows protected your PC**. SmartScreen trusts a signed app only after enough people have installed it, and the certificate is new. Select **More info**, check that the publisher is **${publisher}**, then select **Run anyway**.`,
        "The installer puts WireCat in the Start menu and opens it.",
      ],
      source: "Microsoft: SmartScreen reputation",
      smartAppControl: `**Smart App Control** lets an app with a valid signature run, so WireCat ${signedVersion} and later start with it on. Earlier versions are not signed, and Smart App Control blocks them.`,
      smartAppSource: "Microsoft: Smart App Control",
    },
  },
  linux: {
    appimage:
      "The AppImage runs without installing anything. To keep it in one place and open it from your app menu, follow the setup steps.",
    setup: "Set up the AppImage",
    fuse: "If it says **AppImages require FUSE to run**, install FUSE 2: `sudo apt install libfuse2t64` on Ubuntu 24.04 and later, `sudo apt install libfuse2` on older Ubuntu and Debian.",
    fuseSource: "AppImage: FUSE",
    deb: "Install the .deb package from a terminal: `wget -O ~/Downloads/{deb} {url} && sudo install -m 644 ~/Downloads/{deb} /var/cache/apt/archives/ && sudo apt install /var/cache/apt/archives/{deb}`. The package is copied into apt's own folder, which only the system can write to: apt then reads it without a notice, and no other user of the computer can swap the file. The install ends with what to do next.",
    apt: `The package also adds WireCat's apt repository, so new versions arrive in **Software Updater** with your other updates. You can also add the repository yourself and install from it: \`${aptAdd}\`. The repository is signed with the key "WireCat Packages", fingerprint \`${aptFingerprint}\`.`,
    rpm: "Install the .rpm package: `sudo dnf install ./{rpm}`. If you installed version 0.1.0 from an .rpm, remove it first: `sudo dnf remove wire-cat`.",
    arch: "Files marked **ARM64** are for ARM computers, such as a Raspberry Pi. To check yours, run `uname -m` in a terminal: `aarch64` needs the ARM64 files, `x86_64` the other ones.",
    archCommands:
      "The commands above are for `x86_64`. On ARM64, use the ARM64 file name, or add the apt repository, which serves both.",
  },
  appimageSetup: {
    title: "Set up the AppImage",
    started: "The download has started.",
    intro: "Three steps turn the file into an app you open from the app menu.",
    steps: [
      "Make it executable: open the file's **Properties** and allow it to run as a program.",
      "Move it to a folder where it can stay, such as `~/Applications`. The menu entry points to this place.",
      "Add it to the app menu with its icon.",
    ],
    helpers: "An app can do this for you:",
    gearLever: "keeps AppImages in one folder and adds them to the app menu. Install it from Flathub.",
    appImageLauncher: "offers to do the same when you first open an AppImage.",
    terminal: "Or in a terminal. It replaces an earlier `WireCat.AppImage` and its menu entry if you have them.",
    agent: "Or let your AI agent do it:",
    prompt: (file) =>
      `Set up the WireCat AppImage on my Linux computer, for my user only, without sudo.

1. The file I downloaded is ~/Downloads/${file}. If it is not there, ask me where it is.
2. Make it executable and move it to ~/Applications/WireCat.AppImage. Create the folder if it is missing.
3. Get its icon: in a temporary folder, run \`~/Applications/WireCat.AppImage --appimage-extract wirecat.png\` and copy squashfs-root/wirecat.png to ~/.local/share/icons/hicolor/256x256/apps/wirecat-desktop.png. Then delete the temporary folder.
4. Create ~/.local/share/applications/wirecat.desktop with Type=Application, Name=WireCat, Exec=<the full path of the AppImage>, Icon=wirecat-desktop, StartupWMClass=wirecat-desktop, Categories=Development; and Terminal=false.

Before you overwrite or delete any file that already exists, show it to me and ask. When you finish, list what you created or changed.`,
    hide: "Hide",
  },
  updates: {
    title: "Updates",
    auto: "On macOS, Windows and with the AppImage, WireCat updates itself. When a new version is out, the app offers it at the top of the window: choose **Install and restart**. Your accounts and data will not be deleted.",
    apt: `A .deb copy from version ${aptVersion} gets new versions from WireCat's apt repository. Install them in **Software Updater**, or run \`${aptUpdate}\`. When WireCat finds a new version, it shows the same command instead of downloading the package.`,
    packages: `From version 0.1.3 an .rpm copy, and a .deb copy before ${aptVersion}, update from the app: choose **Download and install**. WireCat downloads the new package and opens your system's installer, which asks for your password. It also shows the \`apt\` or \`dnf\` command if you prefer a terminal. From version ${signedVersion} **Open in terminal** runs that command in your terminal: type your password there, then restart WireCat when the install ends. A copy on 0.4.0 or earlier stops with "The update's package has an unexpected name": install the new package from this page once, and later updates work from the app. An older copy only tells you that a new version is out: download the package from this page and install it the same way. From version 0.1.1 the package is called \`wirecat\`, and the .deb replaces \`wire-cat\` from 0.1.0 by itself.`,
  },
  uninstall: {
    title: "Uninstall",
    macos: "**macOS:** drag WireCat from **Applications** to the Bin.",
    windows:
      "**Windows:** select **Start > Settings > Apps > Installed apps**, find WireCat, then select **More > Uninstall**.",
    appimage: "**AppImage:** delete the file.",
    packages:
      "**.deb or .rpm:** `sudo apt remove wirecat` or `sudo dnf remove wirecat`. Removing the .deb also removes WireCat's apt repository, and installing it again adds it back. Version 0.1.0 used the name `wire-cat`.",
    tools:
      "Removing the app leaves the tools it installed and their data in place. To remove a tool too, uninstall it on the app's **Tools** page first.",
  },
  next: {
    title: "Next",
    docs: "What WireCat Desktop does",
    terminal: "Prefer the terminal? Install the tools with npm",
  },
  gallery: {
    title: "Inside the app",
    intro: "Screens from WireCat Desktop with sample data.",
    previous: "Previous screenshot",
    next: "Next screenshot",
    close: "Close",
    shots: {
      tools: {
        alt: "The Tools page: messengers, Zoom, Drive, Calendar, notes, email and Bitrix24, all current",
        caption: "Every tool installed, signed in and synced, with no terminal.",
      },
      agents: {
        alt: "The Agents page: Claude Code with a current skill for every tool",
        caption: "Claude Code, Codex, Cursor and Gemini CLI get current skills for every tool.",
      },
      "search-hit": {
        alt: "The Search page: a result opened with the messages around it",
        caption: "Open any result to see the conversation around it.",
      },
      tasks: {
        alt: "The Tasks board with open, in-progress and done tasks shared with agents",
        caption: "One task list that you and your agents share, with tasks found in your chats.",
      },
      memory: {
        alt: "The Memory page: what agents suggested, waiting for you to approve or reject",
        caption: "An agent suggests, you check the source, and agents use only what you approve.",
      },
      connect: {
        alt: "Connecting ChatGPT to Telegram: every step checked and the first call received",
        caption: "ChatGPT can now use your Telegram, set up in a few clicks.",
      },
      digests: {
        alt: "The Digests page: a morning digest, an evening wrap-up and a weekly digest with their schedules",
        caption: "Get your chats, mail and meetings on one page, in Telegram or by email.",
      },
      analytics: {
        alt: "The Analytics page: messages, emails, meeting hours and tasks against last week",
        caption: "See who you hear from most and how this week compares to the last.",
      },
    },
  },
}

const ru: Words = {
  title: "Скачать WireCat Desktop",
  description:
    "Приложение WireCat для macOS, Windows и Linux. Оно устанавливает, обновляет и проверяет инструменты WireCat без терминала.",
  intro:
    "WireCat Desktop устанавливает, обновляет и проверяет инструменты командной строки WireCat за вас. Подключите ИИ-агента к Telegram, MAX, WhatsApp, Zoom, Google Drive, почте и заметкам, не набирая команды npm.",
  free: "Бесплатно и с открытым кодом. Работает на вашем компьютере.",
  platforms: { macos: "macOS", windows: "Windows", linux: "Linux" },
  downloadFor: { macos: "Скачать для macOS", windows: "Скачать для Windows", linux: "Скачать для Linux" },
  formats: {
    dmg: { label: "Образ диска macOS (.dmg)", note: "Apple silicon и Intel" },
    exe: { label: "Установщик Windows (.exe)", note: "64-битная Windows" },
    appimage: { label: "AppImage", note: "Большинство дистрибутивов. Обновляется сам" },
    deb: { label: "Пакет .deb", note: "Debian, Ubuntu, Linux Mint" },
    rpm: { label: "Пакет .rpm", note: "Fedora, RHEL, openSUSE" },
  },
  version: (version) => `Версия ${version}`,
  released: (date) => `вышла ${date}`,
  notes: "Что нового",
  linuxMore: "Или пакет для вашего дистрибутива:",
  mobile:
    "WireCat Desktop работает на компьютере. Откройте эту страницу на Mac, Windows или Linux, чтобы скачать приложение.",
  choose: "Выберите систему вашего компьютера.",
  otherSystems: "Другие системы",
  earlierTitle: "Предыдущие версии",
  earlier: (count) => {
    const tens = count % 100
    const ones = count % 10
    const word = tens > 10 && tens < 20 ? "версий" : ones === 1 ? "версия" : ones > 1 && ones < 5 ? "версии" : "версий"
    return `${count} ${ones === 1 && tens !== 11 ? "предыдущая" : "предыдущих"} ${word}`
  },
  earlierEmpty: "Это первая версия.",
  failed: "Список загрузок не открылся. Все файлы есть на странице выпусков в GitHub.",
  openReleases: "Открыть выпуски в GitHub",
  allReleases: "Все выпуски в GitHub",
  firstLaunch: {
    title: "Первый запуск",
    intro: `Приложение для macOS подписано и проверено Apple. С версии ${signedVersion} установщик для Windows тоже подписан, сертификатом Open Source Developer от Certum, и Windows показывает издателя **${publisher}**.`,
    macos: {
      steps: [
        "Откройте файл .dmg и перетащите **WireCat** в **Программы**.",
        "Откройте WireCat. macOS один раз спросит, открыть ли приложение, загруженное из интернета: нажмите **Открыть**. Apple проверила WireCat, поэтому больше ничего разрешать не нужно.",
      ],
    },
    windows: {
      steps: [
        "Откройте установщик.",
        `Windows может по-прежнему показать **Система Windows защитила ваш компьютер**. SmartScreen доверяет подписанному приложению, только когда его установит достаточно людей, а сертификат новый. Нажмите **Подробнее**, проверьте, что издатель **${publisher}**, затем нажмите **Выполнить в любом случае**.`,
        "Установщик добавит WireCat в меню «Пуск» и откроет его.",
      ],
      source: "Microsoft: репутация SmartScreen",
      smartAppControl: `**Интеллектуальное управление приложениями** (Smart App Control) пропускает приложения с действительной подписью, поэтому WireCat ${signedVersion} и новее запускается, даже когда оно включено. Более ранние версии не подписаны, и Smart App Control их блокирует.`,
      smartAppSource: "Microsoft: Smart App Control",
    },
  },
  linux: {
    appimage:
      "AppImage работает без установки. Чтобы хранить его в одном месте и открывать из меню приложений, выполните шаги настройки.",
    setup: "Настроить AppImage",
    fuse: "Если появится **AppImages require FUSE to run**, установите FUSE 2: `sudo apt install libfuse2t64` в Ubuntu 24.04 и новее, `sudo apt install libfuse2` в более старых Ubuntu и Debian.",
    fuseSource: "AppImage: FUSE",
    deb: "Установите пакет .deb из терминала: `wget -O ~/Downloads/{deb} {url} && sudo install -m 644 ~/Downloads/{deb} /var/cache/apt/archives/ && sudo apt install /var/cache/apt/archives/{deb}`. Пакет копируется в собственную папку apt, куда может писать только система: apt читает его без предупреждения, и другой пользователь компьютера не может подменить файл. В конце установки появится подсказка, что делать дальше.",
    apt: `Пакет также добавляет apt-репозиторий WireCat, и новые версии приходят в программу **Обновление приложений** вместе с другими обновлениями. Можно и самим добавить репозиторий и установить WireCat из него: \`${aptAdd}\`. Репозиторий подписан ключом "WireCat Packages", отпечаток \`${aptFingerprint}\`.`,
    rpm: "Установите пакет .rpm: `sudo dnf install ./{rpm}`. Если раньше вы ставили версию 0.1.0 из .rpm, сначала удалите ее: `sudo dnf remove wire-cat`.",
    arch: "Файлы с пометкой **ARM64** для компьютеров на ARM, например Raspberry Pi. Чтобы проверить свой, выполните `uname -m` в терминале: для `aarch64` нужны файлы ARM64, для `x86_64` остальные.",
    archCommands:
      "Команды выше для `x86_64`. На ARM64 подставьте имя файла ARM64 или добавьте репозиторий apt, в нем есть оба варианта.",
  },
  appimageSetup: {
    title: "Настройте AppImage",
    started: "Загрузка началась.",
    intro: "Три шага превратят файл в приложение, которое открывается из меню.",
    steps: [
      "Сделайте файл исполняемым: откройте его **Свойства** и разрешите запускать как программу.",
      "Переместите его в папку, где он останется, например `~/Applications`. Пункт меню будет указывать на это место.",
      "Добавьте его в меню приложений со значком.",
    ],
    helpers: "Это может сделать приложение:",
    gearLever: "хранит AppImage в одной папке и добавляет их в меню. Устанавливается из Flathub.",
    appImageLauncher: "предлагает сделать то же самое, когда вы впервые открываете AppImage.",
    terminal: "Или в терминале. Команды заменят прежний `WireCat.AppImage` и его пункт меню, если они есть.",
    agent: "Или поручите это ИИ-агенту:",
    prompt: (file) =>
      `Настрой AppImage WireCat на моем компьютере с Linux, только для моего пользователя и без sudo.

1. Скачанный файл: ~/Downloads/${file}. Если его там нет, спроси меня, где он.
2. Сделай его исполняемым и перемести в ~/Applications/WireCat.AppImage. Если папки нет, создай ее.
3. Достань значок: во временной папке выполни \`~/Applications/WireCat.AppImage --appimage-extract wirecat.png\` и скопируй squashfs-root/wirecat.png в ~/.local/share/icons/hicolor/256x256/apps/wirecat-desktop.png. Потом удали временную папку.
4. Создай ~/.local/share/applications/wirecat.desktop с Type=Application, Name=WireCat, Exec=<полный путь к AppImage>, Icon=wirecat-desktop, StartupWMClass=wirecat-desktop, Categories=Development; и Terminal=false.

Прежде чем перезаписать или удалить уже существующий файл, покажи его мне и спроси. В конце перечисли, что ты создал или изменил.`,
    hide: "Скрыть",
  },
  updates: {
    title: "Обновления",
    auto: "В macOS, Windows и в AppImage WireCat обновляется сам. Когда выходит новая версия, приложение предлагает ее вверху окна: нажмите **Установить и перезапустить**. Ваши аккаунты и данные не удалятся.",
    apt: `Копия из .deb с версии ${aptVersion} получает новые версии из apt-репозитория WireCat. Установите их в программе **Обновление приложений** или выполните \`${aptUpdate}\`. Когда WireCat находит новую версию, он показывает эту же команду и ничего не скачивает.`,
    packages: `С версии 0.1.3 копия из .rpm, а также из .deb до версии ${aptVersion}, обновляется из приложения: нажмите **Скачать и установить**. WireCat скачает новый пакет и откроет установщик программ вашей системы, там нужно будет ввести пароль. Если удобнее терминал, приложение покажет команду \`apt\` или \`dnf\`. С версии ${signedVersion} кнопка **Открыть в терминале** запускает эту команду в вашем терминале: введите там пароль и перезапустите WireCat после установки. Копия версии 0.4.0 или старше останавливается с ошибкой «The update's package has an unexpected name»: один раз установите новый пакет с этой страницы, дальше обновления работают из приложения. Более старая копия только сообщает о новой версии: скачайте пакет на этой странице и установите его так же, как первый. С версии 0.1.1 пакет называется \`wirecat\`, и .deb сам заменяет \`wire-cat\` из версии 0.1.0.`,
  },
  uninstall: {
    title: "Удаление",
    macos: "**macOS:** перетащите WireCat из **Программ** в Корзину.",
    windows:
      "**Windows:** выберите **Пуск > Параметры > Приложения > Установленные приложения**, найдите WireCat и выберите **Дополнительно > Удалить**.",
    appimage: "**AppImage:** удалите файл.",
    packages:
      "**.deb или .rpm:** `sudo apt remove wirecat` или `sudo dnf remove wirecat`. Удаление .deb убирает и apt-репозиторий WireCat, а повторная установка возвращает его. В версии 0.1.0 пакет назывался `wire-cat`.",
    tools:
      "Инструменты, которые установило приложение, и их данные после удаления остаются. Чтобы убрать и инструмент, сначала удалите его на странице **Инструменты** в приложении.",
  },
  next: {
    title: "Дальше",
    docs: "Что умеет WireCat Desktop",
    terminal: "Удобнее в терминале? Установите инструменты через npm",
  },
  gallery: {
    title: "Как выглядит приложение",
    intro: "Экраны WireCat Desktop с примерами данных.",
    previous: "Предыдущий снимок",
    next: "Следующий снимок",
    close: "Закрыть",
    shots: {
      tools: {
        alt: "Страница «Инструменты»: мессенджеры, Zoom, Drive, Календарь, заметки, почта и Битрикс24, все актуальны",
        caption: "Все инструменты установлены, вход выполнен, данные синхронизированы, без терминала.",
      },
      agents: {
        alt: "Страница «Агенты»: у Claude Code актуальный навык для каждого инструмента",
        caption: "Claude Code, Codex, Cursor и Gemini CLI получают актуальные навыки для каждого инструмента.",
      },
      "search-hit": {
        alt: "Страница «Поиск»: открытый результат с сообщениями вокруг него",
        caption: "Откройте результат и увидите переписку вокруг него.",
      },
      tasks: {
        alt: "Доска задач: открытые, текущие и выполненные задачи, общие с агентами",
        caption: "Общий список задач для вас и ваших агентов, с задачами из ваших чатов.",
      },
      memory: {
        alt: "Страница «Память»: то, что предложили агенты, ждет вашего решения",
        caption: "Агент предлагает, вы проверяете источник, и агенты берут только то, что вы одобрили.",
      },
      connect: {
        alt: "Подключение ChatGPT к Telegram: все шаги пройдены, первый вызов получен",
        caption: "ChatGPT теперь работает с вашим Telegram, настройка в пару кликов.",
      },
      digests: {
        alt: "Страница «Сводки»: утренняя сводка, вечерний итог и недельная сводка с расписанием",
        caption: "Получайте чаты, почту и встречи на одной странице, в Telegram или на почту.",
      },
      analytics: {
        alt: "Страница «Аналитика»: сообщения, письма, часы встреч и задачи по сравнению с прошлой неделей",
        caption: "Смотрите, кто пишет вам чаще всего и чем эта неделя отличается от прошлой.",
      },
    },
  },
}

const es: Words = {
  title: "Descargar WireCat Desktop",
  description:
    "La aplicación WireCat para macOS, Windows y Linux. Instala, actualiza y comprueba las herramientas de WireCat sin terminal.",
  intro:
    "WireCat Desktop instala, actualiza y comprueba por ti las herramientas de línea de comandos de WireCat. Conecta tu agente de IA a Telegram, WhatsApp, Zoom, Google Drive, el correo y tus notas sin escribir comandos de npm.",
  free: "Gratis y de código abierto. Funciona en tu ordenador.",
  platforms: { macos: "macOS", windows: "Windows", linux: "Linux" },
  downloadFor: { macos: "Descargar para macOS", windows: "Descargar para Windows", linux: "Descargar para Linux" },
  formats: {
    dmg: { label: "Imagen de disco de macOS (.dmg)", note: "Apple silicon e Intel" },
    exe: { label: "Instalador de Windows (.exe)", note: "Windows de 64 bits" },
    appimage: { label: "AppImage", note: "La mayoría de distribuciones. Se actualiza sola" },
    deb: { label: "Paquete .deb", note: "Debian, Ubuntu, Linux Mint" },
    rpm: { label: "Paquete .rpm", note: "Fedora, RHEL, openSUSE" },
  },
  version: (version) => `Versión ${version}`,
  released: (date) => `publicada el ${date}`,
  notes: "Novedades",
  linuxMore: "O un paquete para tu distribución:",
  mobile: "WireCat Desktop funciona en un ordenador. Abre esta página en tu Mac, Windows o Linux para descargarla.",
  choose: "Elige el sistema de tu ordenador.",
  otherSystems: "Otros sistemas",
  earlierTitle: "Versiones anteriores",
  earlier: (count) => (count === 1 ? "1 versión anterior" : `${count} versiones anteriores`),
  earlierEmpty: "Esta es la primera versión.",
  failed: "La lista de descargas no se ha cargado. Todos los archivos están en la página de versiones de GitHub.",
  openReleases: "Abrir las versiones en GitHub",
  allReleases: "Todas las versiones en GitHub",
  firstLaunch: {
    title: "Ábrela por primera vez",
    intro: `La app para macOS está firmada y comprobada por Apple. Desde la versión ${signedVersion}, el instalador de Windows también está firmado, con un certificado Open Source Developer de Certum, y Windows muestra **${publisher}** como editor.`,
    macos: {
      steps: [
        "Abre el archivo .dmg y arrastra **WireCat** a **Aplicaciones**.",
        "Abre WireCat. macOS pregunta una vez si quieres abrir una app descargada de Internet: haz clic en **Abrir**. Apple ha comprobado WireCat, así que no hay nada más que permitir.",
      ],
    },
    windows: {
      steps: [
        "Abre el instalador.",
        `Windows aún puede mostrar **Windows protegió su PC**. SmartScreen confía en una app firmada solo cuando la han instalado suficientes personas, y el certificado es nuevo. Selecciona **Más información**, comprueba que el editor es **${publisher}** y después selecciona **Ejecutar de todas formas**.`,
        "El instalador añade WireCat al menú Inicio y la abre.",
      ],
      source: "Microsoft: reputación de SmartScreen",
      smartAppControl: `**Control Inteligente de Aplicaciones** (Smart App Control) deja arrancar las apps con una firma válida, así que WireCat ${signedVersion} y posteriores arrancan aunque esté activado. Las versiones anteriores no están firmadas y Smart App Control las bloquea.`,
      smartAppSource: "Microsoft: Control Inteligente de Aplicaciones",
    },
  },
  linux: {
    appimage:
      "El AppImage funciona sin instalar nada. Para guardarlo en un sitio y abrirlo desde el menú de aplicaciones, sigue los pasos de preparación.",
    setup: "Preparar el AppImage",
    fuse: "Si aparece **AppImages require FUSE to run**, instala FUSE 2: `sudo apt install libfuse2t64` en Ubuntu 24.04 o posterior, `sudo apt install libfuse2` en Ubuntu y Debian anteriores.",
    fuseSource: "AppImage: FUSE",
    deb: "Instala el paquete .deb desde una terminal: `wget -O ~/Downloads/{deb} {url} && sudo install -m 644 ~/Downloads/{deb} /var/cache/apt/archives/ && sudo apt install /var/cache/apt/archives/{deb}`. El paquete se copia en la carpeta propia de apt, donde solo escribe el sistema: apt lo lee sin avisos y ningún otro usuario del equipo puede cambiar el archivo. Al terminar, la instalación indica los siguientes pasos.",
    apt: `El paquete también añade el repositorio apt de WireCat, así que las versiones nuevas llegan al **Actualizador de software** con el resto de actualizaciones. También puedes añadir el repositorio tú mismo e instalar desde él: \`${aptAdd}\`. El repositorio está firmado con la clave "WireCat Packages", huella \`${aptFingerprint}\`.`,
    rpm: "Instala el paquete .rpm: `sudo dnf install ./{rpm}`. Si instalaste la versión 0.1.0 desde un .rpm, quítala primero: `sudo dnf remove wire-cat`.",
    arch: "Los archivos marcados **ARM64** son para equipos ARM, como una Raspberry Pi. Para saber cuál es el tuyo, ejecuta `uname -m` en una terminal: `aarch64` necesita los archivos ARM64, `x86_64` los demás.",
    archCommands:
      "Los comandos de arriba son para `x86_64`. En ARM64, usa el nombre del archivo ARM64 o añade el repositorio apt, que tiene los dos.",
  },
  appimageSetup: {
    title: "Prepara el AppImage",
    started: "La descarga ha empezado.",
    intro: "Con tres pasos el archivo se convierte en una app que abres desde el menú.",
    steps: [
      "Hazlo ejecutable: abre las **Propiedades** del archivo y permite ejecutarlo como programa.",
      "Muévelo a una carpeta donde se quede, como `~/Applications`. La entrada del menú apunta a ese lugar.",
      "Añádelo al menú de aplicaciones con su icono.",
    ],
    helpers: "Una app puede hacerlo por ti:",
    gearLever: "guarda los AppImage en una carpeta y los añade al menú. Se instala desde Flathub.",
    appImageLauncher: "ofrece hacer lo mismo la primera vez que abres un AppImage.",
    terminal: "O en una terminal. Sustituye un `WireCat.AppImage` anterior y su entrada del menú si los tienes.",
    agent: "O deja que lo haga tu agente de IA:",
    prompt: (file) =>
      `Prepara el AppImage de WireCat en mi ordenador con Linux, solo para mi usuario y sin sudo.

1. El archivo que descargué es ~/Downloads/${file}. Si no está ahí, pregúntame dónde está.
2. Hazlo ejecutable y muévelo a ~/Applications/WireCat.AppImage. Crea la carpeta si no existe.
3. Saca su icono: en una carpeta temporal, ejecuta \`~/Applications/WireCat.AppImage --appimage-extract wirecat.png\` y copia squashfs-root/wirecat.png a ~/.local/share/icons/hicolor/256x256/apps/wirecat-desktop.png. Después borra la carpeta temporal.
4. Crea ~/.local/share/applications/wirecat.desktop con Type=Application, Name=WireCat, Exec=<la ruta completa del AppImage>, Icon=wirecat-desktop, StartupWMClass=wirecat-desktop, Categories=Development; y Terminal=false.

Antes de sobrescribir o borrar un archivo que ya exista, enséñamelo y pregúntame. Al terminar, di qué has creado o cambiado.`,
    hide: "Ocultar",
  },
  updates: {
    title: "Actualizaciones",
    auto: "En macOS, Windows y con el AppImage, WireCat se actualiza sola. Cuando sale una versión nueva, la aplicación la ofrece en la parte superior de la ventana: elige **Instalar y reiniciar**. Tus cuentas y tus datos no se borran.",
    apt: `Una copia instalada desde .deb a partir de la versión ${aptVersion} recibe las versiones nuevas del repositorio apt de WireCat. Instálalas en el **Actualizador de software** o ejecuta \`${aptUpdate}\`. Cuando WireCat encuentra una versión nueva, muestra ese mismo comando y no descarga nada.`,
    packages: `Desde la versión 0.1.3, una copia instalada desde .rpm, o desde .deb antes de la ${aptVersion}, se actualiza desde la aplicación: elige **Descargar e instalar**. WireCat descarga el paquete nuevo y abre el instalador de tu sistema, que te pedirá la contraseña. Si prefieres la terminal, muestra el comando de \`apt\` o \`dnf\`. Desde la versión ${signedVersion}, **Abrir en la terminal** ejecuta ese comando en tu terminal: escribe ahí tu contraseña y reinicia WireCat cuando termine la instalación. Una copia de la 0.4.0 o anterior se detiene con «The update's package has an unexpected name»: instala una vez el paquete nuevo desde esta página y las siguientes actualizaciones funcionan desde la app. Una copia anterior solo avisa de la versión nueva: descarga el paquete en esta página e instálalo igual que el primero. Desde la versión 0.1.1 el paquete se llama \`wirecat\`, y el .deb sustituye por sí solo a \`wire-cat\` de la 0.1.0.`,
  },
  uninstall: {
    title: "Desinstalar",
    macos: "**macOS:** arrastra WireCat de **Aplicaciones** a la Papelera.",
    windows:
      "**Windows:** selecciona **Inicio > Configuración > Aplicaciones > Aplicaciones instaladas**, busca WireCat y selecciona **Más > Desinstalar**.",
    appimage: "**AppImage:** borra el archivo.",
    packages:
      "**.deb o .rpm:** `sudo apt remove wirecat` o `sudo dnf remove wirecat`. Al quitar el .deb también se quita el repositorio apt de WireCat, y al instalarlo de nuevo vuelve. La versión 0.1.0 usaba el nombre `wire-cat`.",
    tools:
      "Al quitar la aplicación, las herramientas que instaló y sus datos se quedan. Para quitar también una herramienta, desinstálala antes en la página **Herramientas** de la aplicación.",
  },
  next: {
    title: "Siguiente paso",
    docs: "Qué hace WireCat Desktop",
    terminal: "¿Prefieres la terminal? Instala las herramientas con npm",
  },
  gallery: {
    title: "Así es la aplicación",
    intro: "Pantallas de WireCat Desktop con datos de ejemplo.",
    previous: "Captura anterior",
    next: "Captura siguiente",
    close: "Cerrar",
    shots: {
      tools: {
        alt: "La página Herramientas: mensajería, Zoom, Drive, Calendar, notas, correo y Bitrix24, todo al día",
        caption: "Todas tus herramientas instaladas, con sesión iniciada y sincronizadas, sin terminal.",
      },
      agents: {
        alt: "La página Agentes: Claude Code con una skill al día para cada herramienta",
        caption: "Claude Code, Codex, Cursor y Gemini CLI reciben skills al día para cada herramienta.",
      },
      "search-hit": {
        alt: "La página Buscar: un resultado abierto con los mensajes que lo rodean",
        caption: "Abre cualquier resultado y ve la conversación que lo rodea.",
      },
      tasks: {
        alt: "El tablero de tareas con tareas abiertas, en curso y hechas, compartidas con los agentes",
        caption: "Una lista de tareas que compartes con tus agentes, con las tareas encontradas en tus chats.",
      },
      memory: {
        alt: "La página Memoria: lo que sugirieron los agentes, esperando que lo apruebes o lo rechaces",
        caption: "Un agente sugiere, tú compruebas la fuente y los agentes usan solo lo que apruebas.",
      },
      connect: {
        alt: "Conectar ChatGPT con Telegram: todos los pasos comprobados y la primera llamada recibida",
        caption: "ChatGPT ya puede usar tu Telegram, configurado en unos clics.",
      },
      digests: {
        alt: "La página Resúmenes: un resumen de la mañana, un cierre de la tarde y un resumen semanal con sus horarios",
        caption: "Recibe tus chats, correo y reuniones en una página, en Telegram o por correo.",
      },
      analytics: {
        alt: "La página Analítica: mensajes, correos, horas de reunión y tareas frente a la semana pasada",
        caption: "Mira de quién recibes más mensajes y cómo va esta semana frente a la anterior.",
      },
    },
  },
}

export const downloadCopy = { en, ru, es }
export const downloadWords = (lang: string) => downloadCopy[lang as keyof typeof downloadCopy] ?? en

const locales = { en: "en-us", ru: "ru-ru", es: "es-es" }
export const sourceLinks = (lang: string) => {
  const locale = locales[lang as keyof typeof locales] ?? locales.en
  return {
    smartScreen: `https://learn.microsoft.com/${locale}/windows/apps/package-and-deploy/smartscreen-reputation`,
    smartAppControl: `https://support.microsoft.com/${locale}/windows/security/threat-malware-protection/smart-app-control-frequently-asked-questions`,
    fuse: "https://docs.appimage.org/user-guide/troubleshooting/fuse.html",
    gearLever: "https://flathub.org/apps/it.mijorus.gearlever",
    appImageLauncher: "https://github.com/TheAssassin/AppImageLauncher",
  }
}

// The bundled wirecat.desktop names the icon and window class wirecat-desktop; matching them groups the window
// under this entry. Desktop files do not expand ~, so Exec gets $HOME from the unquoted heredoc.
export const appimageCommands = (
  file: string,
) => `mkdir -p ~/Applications ~/.local/share/applications ~/.local/share/icons/hicolor/256x256/apps
mv ~/Downloads/${file} ~/Applications/WireCat.AppImage
chmod +x ~/Applications/WireCat.AppImage
cd "$(mktemp -d)" && ~/Applications/WireCat.AppImage --appimage-extract wirecat.png > /dev/null
cp squashfs-root/wirecat.png ~/.local/share/icons/hicolor/256x256/apps/wirecat-desktop.png
cd ~ && cat > ~/.local/share/applications/wirecat.desktop <<DESKTOP
[Desktop Entry]
Type=Application
Name=WireCat
Comment=Install and manage WireCat tools
Exec=$HOME/Applications/WireCat.AppImage
Icon=wirecat-desktop
StartupWMClass=wirecat-desktop
Categories=Development;
Terminal=false
DESKTOP`
