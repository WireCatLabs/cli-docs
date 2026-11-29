export const pbxDescriptions: Record<string, Record<string, string>> = {
  en: {
    compare: "Compare tools for Asterisk and FreePBX calls: transcripts, where recordings go, agent access and setup.",
    index:
      "Your AI agent reads your Asterisk or FreePBX calls: who called, which calls nobody returned and what was said, transcribed on your computer.",
    installation: "Install the Asterisk CLI with npm on your own computer, check Node.js and run doctor.",
    asterisk:
      "Connect Master.csv or the CDR database and the recordings folder of your Asterisk or FreePBX, read-only.",
    usage: "List and read your calls, transcribe their recordings and let your agent use them over MCP or a skill.",
    commands: "Find every Asterisk CLI command, option and exit code in the generated reference.",
    configuration: "Every Asterisk CLI setting, what each command may do for a profile, and which runs it keeps.",
    troubleshooting:
      "Fix missing call records or recordings, wrong times, database sign-in and transcription problems.",
    roadmap: "See what the Asterisk CLI already does and what is planned next, such as call statistics.",
    security: "What the Asterisk CLI reads and keeps, where the database password lives and what an agent sees.",
    changelog: "Read Asterisk CLI release notes, including new capabilities, changes and fixes.",
    mcp: "Give your PBX calls to an agent that cannot run commands, such as Claude Desktop, over MCP.",
    permissions: "Choose what an agent may do with your calls and which checks hold whatever the settings say.",
  },
  ru: {
    compare: "Сравните инструменты для звонков Asterisk и FreePBX: расшифровки, куда уходят записи, доступ агента.",
    index:
      "ИИ-агент читает звонки Asterisk или FreePBX: кто звонил, кому не перезвонили и что было сказано. Записи расшифровываются на вашем компьютере.",
    installation: "Установите CLI Asterisk через npm на свой компьютер, проверьте Node.js и запустите doctor.",
    asterisk:
      "Подключите Master.csv или базу CDR и папку аудиозаписей вашей АТС Asterisk или FreePBX, только для чтения.",
    usage: "Просматривайте и читайте звонки, расшифровывайте аудиозаписи и дайте агенту доступ через MCP или навык.",
    commands: "Все команды, параметры и коды выхода CLI Asterisk в справочнике, созданном из программы.",
    configuration: "Все настройки CLI Asterisk, что может делать каждая команда в профиле и какие запуски он хранит.",
    troubleshooting: "Решайте проблемы с записями о звонках, аудиозаписями, временем, входом в базу и расшифровкой.",
    roadmap: "Что CLI Asterisk уже умеет и что запланировано дальше, например статистика звонков.",
    security: "Что CLI Asterisk читает и хранит, где лежит пароль базы и что видит агент.",
    changelog: "История выпусков CLI Asterisk: новые возможности, изменения и исправления.",
    mcp: "Дайте звонки АТС агенту, который не запускает команды, например Claude Desktop, через MCP.",
    permissions: "Выберите, что агент может делать со звонками, и какие проверки действуют при любых настройках.",
  },
  es: {
    compare:
      "Compara herramientas para llamadas de Asterisk y FreePBX: transcripciones, grabaciones y acceso del agente.",
    index:
      "Tu agente de IA lee las llamadas de Asterisk o FreePBX: quién llamó, qué llamadas nadie devolvió y qué se dijo, transcrito en tu ordenador.",
    installation: "Instala la CLI de Asterisk con npm en tu propio ordenador, comprueba Node.js y ejecuta doctor.",
    asterisk: "Conecta Master.csv o la base de datos del CDR y la carpeta de grabaciones de tu Asterisk o FreePBX.",
    usage: "Lista y lee tus llamadas, transcribe sus grabaciones y deja que tu agente las use por MCP o con una skill.",
    commands: "Consulta todos los comandos, opciones y códigos de salida de la CLI de Asterisk.",
    configuration:
      "Cada ajuste de la CLI de Asterisk, qué puede hacer cada comando en un perfil y qué ejecuciones guarda.",
    troubleshooting: "Resuelve registros o grabaciones que faltan, horas desviadas, acceso a la base y transcripción.",
    roadmap: "Consulta qué hace ya la CLI de Asterisk y qué está planificado, como estadísticas de llamadas.",
    security: "Qué lee y guarda la CLI de Asterisk, dónde vive la contraseña de la base de datos y qué ve un agente.",
    changelog: "Lee las notas de versión de la CLI de Asterisk: novedades, cambios y correcciones.",
    mcp: "Da las llamadas de tu centralita por MCP a un agente que no ejecuta comandos, como Claude Desktop.",
    permissions:
      "Elige qué puede hacer un agente con tus llamadas y qué controles valen digan lo que digan los ajustes.",
  },
}
