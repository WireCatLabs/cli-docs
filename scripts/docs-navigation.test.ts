import { existsSync, readdirSync, readFileSync } from "node:fs"
import type { Node, Root } from "fumadocs-core/page-tree"
import { Mail, PhoneCall } from "lucide-react"
import type { ReactElement } from "react"
import { describe, expect, it } from "vitest"
import { ServiceLogo } from "../components/brand-icons"
import { isGettingStarted, messengerHref } from "../lib/docs-navigation"
import { sidebarIcons, unifiedDocsTree, withCommunityGroup, withFoldingSections } from "../lib/docs-sidebar-tree"
import { toolSidebarTitle } from "../lib/tool-sidebar-titles"
import { registryProblems } from "./desktop-registry"
import { type Tool, toolProblems } from "./sync"

const pages = ["tg", "tg/installation", "tg/mcp", "max", "max/installation", "max/mcp", "max/bot"]

describe("switching documentation messengers", () => {
  it("keeps a section shared by both tools in the current language", () => {
    expect(messengerHref("/ru/docs/tg/installation", "ru", "max", pages)).toBe("/ru/docs/max/installation")
    expect(messengerHref("/es/docs/max/mcp", "es", "tg", pages)).toBe("/es/docs/tg/mcp")
  })

  it("falls back to the target overview for a tool-specific section", () => {
    expect(messengerHref("/en/docs/max/bot", "en", "tg", pages)).toBe("/en/docs/tg")
  })

  it("opens the chosen messenger from a shared guide or the docs index", () => {
    expect(messengerHref("/en/docs/agents", "en", "max", pages)).toBe("/en/docs/max")
    expect(messengerHref("/ru/docs", "ru", "tg", pages)).toBe("/ru/docs/tg")
  })
})

describe("getting-started navigation state", () => {
  it("selects Getting started for every shared guide and locale", () => {
    for (const lang of ["en", "ru", "es"]) {
      for (const section of ["", "/installation", "/agents", "/first-tasks", "/features", "/prompting"]) {
        expect(isGettingStarted(`/${lang}/docs${section}`)).toBe(true)
        expect(isGettingStarted(`/${lang}/docs${section}/`)).toBe(true)
      }
    }
  })
  it("does not select Getting started for messenger guides or other routes", () => {
    for (const path of ["/ru/docs/tg/installation", "/en/docs/max/mcp", "/en/about", "/ru/docs/installation-extra"])
      expect(isGettingStarted(path)).toBe(false)
  })
})

describe("one persistent documentation sidebar", () => {
  const original: Root = {
    name: "Docs",
    children: [
      { type: "separator", name: "Начните здесь" },
      { type: "page", name: "Install", url: "/ru/docs/installation" },
      { type: "separator", name: "Что можно сделать" },
      { type: "page", name: "Search", url: "/ru/docs/search" },
      {
        type: "folder",
        name: "Telegram",
        root: true,
        index: { type: "page", name: "Overview", url: "/ru/docs/tg" },
        children: [{ type: "page", name: "Sessions", url: "/ru/docs/tg/sessions" }],
      },
      {
        type: "folder",
        name: "MAX",
        root: true,
        children: [{ type: "page", name: "Sessions", url: "/ru/docs/max/sessions" }],
      },
    ],
  }
  it("keeps onboarding, task pages and both tools in one navigation tree", () => {
    const tree = unifiedDocsTree(original)
    expect(tree.children.map((item) => item.name)).toEqual([
      "Начните здесь",
      "Install",
      "Что можно сделать",
      "Search",
      "Messengers",
    ])
    const messengers = tree.children[4]
    if (messengers.type !== "folder") throw new Error("no Messengers group")
    expect(messengers.defaultOpen).toBe(true)
    expect(messengers.children.map((item) => item.name)).toEqual(["Telegram", "MAX"])
    for (const item of messengers.children) {
      if (item.type !== "folder") throw new Error(`${item.name} is not a tool folder`)
      expect(item.root).toBe(false)
      expect(item.defaultOpen).toBe(false)
      expect(item.children[0]).toHaveProperty("icon")
    }
    expect(messengers.children[0]).toMatchObject({ index: { url: "/ru/docs/tg" } })
  })
  it("does not modify the source tree used by breadcrumbs, Markdown and search", () => {
    unifiedDocsTree(original)
    expect(original.children[4]).toMatchObject({ root: true })
    expect(original.children[1]).not.toHaveProperty("icon")
    expect(original.children[4]).toMatchObject({ children: [{ url: "/ru/docs/tg/sessions" }] })
  })
  it("preserves the onboarding group and task links in every locale", () => {
    for (const [lang, heading] of [
      ["en", "Start here"],
      ["ru", "Начните здесь"],
      ["es", "Empieza aquí"],
    ]) {
      const tree = unifiedDocsTree({
        name: "Docs",
        children: [
          { type: "separator", name: heading },
          ...["", "/installation", "/agents", "/first-tasks", "/search", "/drafts-and-templates"].map((slug) => ({
            type: "page" as const,
            name: slug,
            url: `/${lang}/docs${slug}`,
          })),
        ],
      })
      expect(tree.children.map((node) => (node.type === "page" ? node.url : node.name))).toEqual([
        heading,
        `/${lang}/docs`,
        `/${lang}/docs/installation`,
        `/${lang}/docs/agents`,
        `/${lang}/docs/first-tasks`,
        `/${lang}/docs/search`,
        `/${lang}/docs/drafts-and-templates`,
      ])
    }
  })
})

// This inventory is available before sync in CI, unlike ignored generated tool pages.
describe("sidebar icon coverage", () => {
  it("assigns a specific subject icon to every shared and translated tool page", () => {
    const shared = JSON.parse(readFileSync(new URL("../content/docs/meta.json", import.meta.url), "utf8")) as {
      pages: string[]
    }
    const slugs = new Set(
      shared.pages
        .filter((slug) => !slug.startsWith("---") && !["tg", "max", "wa"].includes(slug))
        .map((slug) => /^\[[^\]]+\]\(\/[a-z]{2}\/docs\/([^)]+)\)$/.exec(slug)?.[1].split("/").at(-1) ?? slug),
    )
    for (const tool of ["tg", "max", "wa", "wcat", "zm"])
      for (const file of readdirSync(new URL(`../translations/${tool}/`, import.meta.url)))
        if (/\.(en|ru|es)\.md$/.test(file)) slugs.add(file.replace(/\.(en|ru|es)\.md$/, ""))
    for (const slug of slugs) {
      expect(sidebarIcons, `Missing subject icon for ${slug}`).toHaveProperty(slug)
      const tree = unifiedDocsTree({
        name: "Docs",
        children: [{ type: "page", name: slug, url: `/en/docs/tg/${slug}` }],
      })
      expect(tree.children[0]).toHaveProperty("icon")
    }
  })
})

describe("tool folders in the sidebar", () => {
  it("shows each service's own logo, and a line icon for Email and Asterisk", () => {
    const folder = (tool: string): Node => ({
      type: "folder",
      name: tool,
      index: { type: "page", name: tool, url: `/en/docs/${tool}` },
      children: [],
    })
    const tools = ["tg", "wa", "max", "gcal", "zm", "b24", "mail", "pbx"]
    const folders = unifiedDocsTree({ name: "Docs", children: tools.map(folder) }).children.flatMap((node) =>
      node.type === "folder" && !node.index ? node.children : [node],
    )
    const icons = Object.fromEntries(
      folders.map((node) => {
        const icon = node.icon as ReactElement<{ file?: string }>
        return [node.name, icon.type === ServiceLogo ? icon.props.file : icon.type]
      }),
    )
    expect(icons).toEqual({
      tg: "telegram.svg",
      wa: "whatsapp.svg",
      max: "max.png",
      gcal: "google-calendar.svg",
      zm: "zoom.svg",
      b24: "bitrix24.svg",
      mail: Mail,
      pbx: PhoneCall,
    })
  })

  it("gives the Google Meet and Telemost pages their logos", () => {
    const pages: Node[] = [
      { type: "page", name: "Google Meet", url: "/en/docs/google-meet" },
      { type: "page", name: "Telemost", url: "/ru/docs/telemost" },
    ]
    const files = unifiedDocsTree({ name: "Docs", children: pages }).children.flatMap((node) =>
      node.type === "folder" ? node.children : [node],
    )
    expect(files.map((node) => (node.icon as ReactElement<{ file?: string }>).props.file)).toEqual([
      "google-meet.svg",
      "telemost.png",
    ])
  })

  it("puts Zoom, Google Meet, Telemost and Asterisk in an open Meetings & Calls group and Attio, HubSpot, Bitrix24 and amoCRM in a closed CRM group, keeping their URLs", () => {
    const folder = (tool: string): Node => ({
      type: "folder",
      name: tool,
      index: { type: "page", name: tool, url: `/ru/docs/${tool}` },
      children: [],
    })
    const meet: Node = { type: "page", name: "Google Meet", url: "/ru/docs/google-meet" }
    const telemost: Node = { type: "page", name: "Телемост", url: "/ru/docs/telemost" }
    const children = [folder("zm"), meet, telemost, ...["attio", "hubspot", "b24", "amo", "pbx", "wcat"].map(folder)]
    const tree = unifiedDocsTree({ name: "Docs", children }, "ru")
    const groups = tree.children.map((node) =>
      node.type === "folder" && !node.index
        ? {
            name: node.name,
            open: node.defaultOpen,
            urls: node.children.map((child) =>
              child.type === "folder" ? child.index?.url : child.type === "page" ? child.url : undefined,
            ),
          }
        : node.name,
    )
    expect(groups).toEqual([
      {
        name: "Встречи и звонки",
        open: true,
        urls: ["/ru/docs/zm", "/ru/docs/google-meet", "/ru/docs/telemost", "/ru/docs/pbx"],
      },
      { name: "CRM", open: false, urls: ["/ru/docs/attio", "/ru/docs/hubspot", "/ru/docs/b24", "/ru/docs/amo"] },
      "wcat",
    ])
  })

  it("puts Google Drive, Notion, Yandex Disk and Markdown in an open Documents & files group, keeping their URLs", () => {
    const folder = (tool: string): Node => ({
      type: "folder",
      name: tool,
      index: { type: "page", name: tool, url: `/es/docs/${tool}` },
      children: [],
    })
    const markdown: Node = { type: "page", name: "Markdown y Obsidian", url: "/es/docs/markdown" }
    const tree = unifiedDocsTree(
      { name: "Docs", children: [folder("drive"), folder("gcal"), folder("notion"), folder("ydisk"), markdown] },
      "es",
    )
    const [group, gcal] = tree.children
    expect(group.type === "folder" && !group.index && group.defaultOpen).toBe(true)
    expect(group.name).toBe("Documentos y archivos")
    expect(
      group.type === "folder" &&
        group.children.map((child) =>
          child.type === "folder" ? child.index?.url : child.type === "page" ? child.url : "",
        ),
    ).toEqual(["/es/docs/drive", "/es/docs/notion", "/es/docs/ydisk", "/es/docs/markdown"])
    expect(gcal.name).toBe("gcal")
  })

  it("puts Linear and GitHub in an open Issue trackers group, keeping their URLs", () => {
    const folder = (tool: string): Node => ({
      type: "folder",
      name: tool,
      index: { type: "page", name: tool, url: `/ru/docs/${tool}` },
      children: [],
    })
    const tree = unifiedDocsTree(
      { name: "Docs", children: [folder("wordpress"), folder("linear"), folder("gthb")] },
      "ru",
    )
    const [, group] = tree.children
    expect(group.type === "folder" && !group.index && group.defaultOpen).toBe(true)
    expect(group.name).toBe("Трекеры задач")
    expect(
      group.type === "folder" && group.children.map((child) => child.type === "folder" && child.index?.url),
    ).toEqual(["/ru/docs/linear", "/ru/docs/gthb"])
  })

  it("puts LinkedIn in the open Messengers group after Slack, keeping its URL", () => {
    const folder = (tool: string): Node => ({
      type: "folder",
      name: tool,
      index: { type: "page", name: tool, url: `/en/docs/${tool}` },
      children: [],
    })
    const tree = unifiedDocsTree({ name: "Docs", children: [folder("slk"), folder("lnkd")] }, "en")
    const [group] = tree.children
    expect(group.type === "folder" && !group.index && group.defaultOpen).toBe(true)
    expect(
      group.type === "folder" && group.children.map((child) => child.type === "folder" && child.index?.url),
    ).toEqual(["/en/docs/slk", "/en/docs/lnkd"])
  })

  it("puts WordPress in an open Sites and blogs group, keeping its URL", () => {
    const folder = (tool: string): Node => ({
      type: "folder",
      name: tool,
      index: { type: "page", name: tool, url: `/es/docs/${tool}` },
      children: [],
    })
    const tree = unifiedDocsTree({ name: "Docs", children: [folder("pbx"), folder("wordpress")] }, "es")
    const [, group] = tree.children
    expect(group.type === "folder" && !group.index && group.defaultOpen).toBe(true)
    expect(group.name).toBe("Sitios y blogs")
    expect(
      group.type === "folder" && group.children.map((child) => child.type === "folder" && child.index?.url),
    ).toEqual(["/es/docs/wordpress"])
  })

  it("lists Google Calendar right after Google Drive in every language", () => {
    for (const suffix of ["", ".ru", ".es"]) {
      const { pages } = JSON.parse(readFileSync(`content/docs/meta${suffix}.json`, "utf8")) as { pages: string[] }
      expect(pages[pages.indexOf("drive") + 1]).toBe("gcal")
    }
  })
})

it("links every current tool's roadmap from each global roadmap", () => {
  const tools = JSON.parse(readFileSync("tools.json", "utf8")) as Tool[]
  for (const suffix of ["", ".ru", ".es"]) {
    const roadmap = readFileSync(`content/docs/roadmap${suffix}.md`, "utf8")
    // files 0.2.0 ships no roadmap page yet.
    for (const tool of tools.filter((tool) => !tool.community && existsSync(`content/docs/${tool.name}/roadmap.md`)))
      expect(roadmap).toContain(`](./${tool.name}/roadmap.md)`)
  }
})

it("keeps the current section when switching to or from WhatsApp", () => {
  expect(messengerHref("/ru/docs/wa/installation", "ru", "tg", ["tg/installation"])).toBe("/ru/docs/tg/installation")
  expect(messengerHref("/es/docs/tg/usage", "es", "wa", ["wa/usage"])).toBe("/es/docs/wa/usage")
})

it("includes every released messenger in the full navigation used by the switcher", () => {
  for (const suffix of ["", ".ru", ".es"]) {
    const meta = JSON.parse(readFileSync(`content/docs/meta${suffix}.json`, "utf8")) as { pages: string[] }
    for (const tool of ["tg", "max", "wa"]) expect(meta.pages).toContain(tool)
  }
})

describe("community tools", () => {
  const tool = (name: string, community?: true): Tool => ({
    name,
    repo: community ? `someone/${name}-cli` : `WireCatLabs/${name}-cli`,
    package: community ? `@someone/${name}-cli` : `@wirecat/${name}-cli`,
    lang: "en",
    summary: {},
    ...(community ? { community } : {}),
  })
  const folder = (name: string): Node => ({
    type: "folder",
    name,
    index: { type: "page", name, url: `/es/docs/${name}` },
    children: [],
  })
  const children: Node[] = [
    { type: "separator", name: "Herramientas" },
    folder("tg"),
    folder("acme"),
    folder("wcat"),
    { type: "separator", name: "Seguridad" },
    { type: "page", name: "Security", url: "/es/docs/security" },
  ]

  it("adds no group heading while no community tool is listed", () => {
    expect(withCommunityGroup(children, "es", [tool("tg"), tool("acme"), tool("wcat")])).toBe(children)
    expect(
      unifiedDocsTree({ name: "Docs", children }, "es").children.filter((n) => n.type === "separator"),
    ).toHaveLength(2)
  })

  it("moves community tools under their own heading after ours", () => {
    const tree = withCommunityGroup(children, "es", [tool("tg"), tool("acme", true), tool("wcat")])
    expect(tree.map((node) => (node.type === "separator" ? `--${node.name}` : node.name))).toEqual([
      "--Herramientas",
      "tg",
      "wcat",
      "--Herramientas de la comunidad",
      "acme",
      "--Seguridad",
      "Security",
    ])
  })

  it("rejects a community entry under our scope or organization", () => {
    expect(toolProblems(tool("acme", true))).toEqual([])
    expect(toolProblems({ ...tool("acme", true), package: "@wirecat/acme-cli" })).toHaveLength(1)
    expect(toolProblems({ ...tool("acme", true), repo: "WireCatLabs/acme-cli" })).toHaveLength(1)
    expect(toolProblems({ ...tool("acme"), community: false } as unknown as Tool)).toHaveLength(1)
  })

  it("keeps every entry of tools.json valid and in every locale's sidebar", () => {
    const tools = JSON.parse(readFileSync("tools.json", "utf8")) as Tool[]
    expect(tools.flatMap((tool) => toolProblems(tool))).toEqual([])
    expect(registryProblems(tools)).toEqual([])
    for (const suffix of ["", ".ru", ".es"]) {
      const meta = JSON.parse(readFileSync(`content/docs/meta${suffix}.json`, "utf8")) as { pages: string[] }
      for (const { name } of tools) expect(meta.pages, `meta${suffix}.json lists ${name}`).toContain(name)
    }
  })
})

describe("withFoldingSections", () => {
  const page = (slug: string): Node => ({ type: "page", name: slug, url: `/en/docs/${slug}` })
  const separator = (name: string): Node => ({ type: "separator", $id: name, name })

  it("folds a known section into a folder and keeps its page URLs", () => {
    const tree = withFoldingSections([
      separator("Start"),
      page("index"),
      separator("Reference"),
      page("architecture"),
      page("testing"),
      separator("Other"),
      page("security"),
    ])
    expect(tree.map((node) => node.type)).toEqual(["separator", "page", "folder", "separator", "page"])
    const folder = tree[2]
    expect(folder.type === "folder" && folder.defaultOpen).toBe(false)
    expect(folder.type === "folder" && folder.children.map((child) => child.type === "page" && child.url)).toEqual([
      "/en/docs/architecture",
      "/en/docs/testing",
    ])
  })
})

describe("short sidebar names of tool pages", () => {
  it("names a release page in the reader's language, a tool's own name before the shared one", () => {
    expect(toolSidebarTitle("tg/query-language.md", "en")).toBe("Query language")
    expect(toolSidebarTitle("max/diagnostics.ru.md", "ru")).toBe("Диагностика")
    expect(toolSidebarTitle("zm/mcp.es.md", "es")).toBe("MCP y skills")
    expect(toolSidebarTitle("gcal/mcp.md", "es")).toBe("Servidor MCP")
  })

  it("keeps the title of a page that is not a tool's or has no short name", () => {
    expect(toolSidebarTitle("desktop/memory.mdx", "en")).toBeUndefined()
    expect(toolSidebarTitle("tg/usage.md", "en")).toBeUndefined()
    expect(toolSidebarTitle("index.mdx", "en")).toBeUndefined()
  })
})

describe("pages for Russian readers only", () => {
  it("lists the Beeline Cloud PBX guide in the Russian sidebar only", () => {
    for (const [file, listed] of [
      ["meta.json", false],
      ["meta.es.json", false],
      ["meta.ru.json", true],
    ] as const) {
      const { pages } = JSON.parse(readFileSync(`content/docs/${file}`, "utf8")) as { pages: string[] }
      expect(pages.includes("beeline")).toBe(listed)
    }
  })
})
