// A tool listed here gets a Beta badge in the sidebar and this note at the top of its start page. Remove the entry
// once its commands and settings are stable.
export const betaLabel: Record<string, string> = { en: "Beta", ru: "Бета", es: "Beta" }

export const betaTools: Record<string, Record<string, string>> = {
  gthb: {
    en: "GitHub support is new. You can already copy issues, pull requests, commits and releases and read them offline, and comment on issues and pull requests once you turn that on. Command names, settings and what a sync copies may still change.",
    ru: "Поддержка GitHub появилась недавно. Вы уже можете копировать тикеты, pull request, коммиты и релизы и читать их без интернета, а после того как включите запись, комментировать тикеты и pull request. Названия команд, настройки и то, что копирует синхронизация, еще могут измениться.",
    es: "La conexión con GitHub es nueva. Ya puedes copiar incidencias, pull requests, commits y releases y leerlos sin conexión, y comentar incidencias y pull requests cuando actives la escritura. Los nombres de los comandos, los ajustes y lo que copia una sincronización aún pueden cambiar.",
  },
  lnkd: {
    en: "LinkedIn support is new. Reading and syncing your data, text posts and video posts are tried on a real account. Link and photo posts follow LinkedIn's docs and are not tried yet. Command names, settings and what a sync copies may still change.",
    ru: "Поддержка LinkedIn появилась недавно. Чтение и синхронизация ваших данных, текстовые посты и посты с видео проверены на реальном аккаунте. Посты со ссылкой и с фото сделаны по документации LinkedIn и еще не проверены. Названия команд, настройки и то, что копирует синхронизация, еще могут измениться.",
    es: "La conexión con LinkedIn es nueva. La lectura y la sincronización de tus datos, y las publicaciones de texto y de vídeo están probadas en una cuenta real. Las publicaciones con enlace y con foto siguen la documentación de LinkedIn y aún no están probadas. Los nombres de los comandos, los ajustes y lo que copia una sincronización aún pueden cambiar.",
  },
}

export const betaNote = (tool: string | undefined, lang: string) =>
  tool ? (betaTools[tool]?.[lang] ?? betaTools[tool]?.en) : undefined
