import { createHash } from "node:crypto"
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import GithubSlugger from "github-slugger"
import { fromMarkdown } from "mdast-util-from-markdown"
import { diagramStructure } from "../lib/mermaid.ts"
import { writeCommandSections } from "./command-sections.ts"

type Tool = { name: string; lang: string; displayName?: string }
export type Correction = {
  tool: string
  slug: string
  reason: string
  phase?: "before-translation"
  replacements: Record<string, { before: string; after: string }[]>
}

/** Runtime errata must be checked before translation preserves their corrected syntax. */
export function reviewedSource(text: string, corrections: Correction[], tool: string, slug: string, lang: string) {
  return correctDocumentation(
    text,
    corrections
      .filter((item) => item.tool === tool && item.slug === slug && item.phase === "before-translation")
      .flatMap((item) => item.replacements[lang] ?? []),
  )
}
const languages = ["en", "ru", "es"]

/**
 * Pages written here, not in a tool's release: the comparison changes with other tools, the others cross tools.
 * Sources are translations/pages/<tool>/<slug>.<lang>.md; `after` is the sidebar page they follow.
 */
export const siteOwnedPages: { tool?: string; slug: string; after?: string }[] = [
  { slug: "compare" },
  { tool: "mail", slug: "email", after: "usage" },
  { tool: "zm", slug: "meetings", after: "usage" },
  { tool: "notion", slug: "roadmap", after: "changelog" },
  { tool: "amo", slug: "roadmap", after: "changelog" },
  { tool: "ydisk", slug: "roadmap", after: "changelog" },
  { tool: "linear", slug: "roadmap", after: "changelog" },
  { tool: "slk", slug: "roadmap", after: "changelog" },
  { tool: "gthb", slug: "roadmap", after: "changelog" },
]
export const siteOwnedFor = (tool: string) => siteOwnedPages.filter((page) => !page.tool || page.tool === tool)
/** A tool may ship its own page of a site page's name in its release; the site's copy wins only while it exists. */
export const siteWrittenFor = (root: string, tool: string) =>
  siteOwnedFor(tool).filter(({ slug }) => existsSync(join(root, "translations/pages", tool, `${slug}.en.md`)))

/** Reviewed release errata are separate from translation and apply to every locale. */
export function correctDocumentation(text: string, replacements: { before: string; after: string }[]): string {
  let result = text
  for (const { before, after } of replacements) {
    if (!before || result.split(before).length !== 2) throw new Error("Documentation correction no longer matches once")
    result = result.replace(before, () => after)
  }
  return result
}

export const fingerprint = (text: string) =>
  createHash("sha256")
    .update(
      text.replace(/(githubusercontent\.com|github\.com)(\/[^/]+\/[^/]+\/(?:blob\/)?)v\d+\.\d+\.\d+/g, "$1$2RELEASE"),
    )
    .digest("hex")

export const contentLanguage = (text: string, lang: string) =>
  text.replace(/^---\r?\n/, `---\ncontentLanguage: ${JSON.stringify(lang)}\n`)

/** A tool page names a site page by its full URL, in its own language; on the site it opens in the reader's. */
export const siteLinks = (text: string, lang: string) =>
  text.replace(/\]\(https:\/\/wirecat\.dev\/(?:en|ru|es)\/docs\//g, `](/${lang}/docs/`)

type MarkdownNode = {
  type: string
  value?: string
  url?: string
  depth?: number
  lang?: string | null
  meta?: string | null
  children?: MarkdownNode[]
  position?: { start: { line: number } }
}
const nodes = (text: string) => {
  // Blank the YAML header without moving the body line numbers used for anchor aliases.
  // A section marked <!-- translation-only --> ... <!-- /translation-only --> exists in one language only (a provider
  // that one audience uses); it is blanked the same way, so it takes no part in the structure comparison.
  const body = text
    .replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, (header) => header.replace(/[^\n]/g, " "))
    .replace(/<!-- translation-only -->[\s\S]*?<!-- \/translation-only -->/g, (block) => block.replace(/[^\n]/g, " "))
  const result: MarkdownNode[] = []
  const visit = (node: MarkdownNode) => {
    result.push(node)
    node.children?.forEach(visit)
  }
  visit(fromMarkdown(body))
  return result
}
const nodeText = (node: MarkdownNode): string => node.value ?? node.children?.map(nodeText).join("") ?? ""
const headings = (text: string) => {
  const slugger = new GithubSlugger()
  return nodes(text)
    .filter((node) => node.type === "heading")
    .map((node) => ({
      index: (node.position?.start.line ?? 1) - 1,
      depth: node.depth,
      id: slugger.slug(nodeText(node)),
    }))
}

/** Keep incoming links to the original headings working after translation. */
export function withOriginalAnchors(original: string, translated: string): string {
  const before = headings(original)
  const after = headings(translated)
  if (before.length !== after.length || before.some((h, i) => h.depth !== after[i].depth))
    throw new Error("Translation changed heading structure")
  const ids = new Set(after.map((h) => h.id))
  const aliases = new Map<number, string>()
  before.forEach((heading, i) => {
    if (ids.has(heading.id)) return
    aliases.set(after[i].index, `<a id="${heading.id}" />\n\n`)
    ids.add(heading.id)
  })
  return translated
    .split("\n")
    .map((line, i) => `${aliases.get(i) ?? ""}${line}`)
    .join("\n")
}

const fencedCode = (text: string) =>
  nodes(text)
    .filter((node) => node.type === "code")
    .map((node) => [
      node.lang,
      node.lang === "mermaid" ? null : node.meta,
      node.lang === "mermaid"
        ? diagramStructure(node.value ?? "")
        : node.lang === "text" && /^prompt\b/.test(node.meta ?? "")
          ? null
          : node.value,
    ])

export function translationProblems(original: string, translated: string): string[] {
  const problems: string[] = []
  if (JSON.stringify(fencedCode(original)) !== JSON.stringify(fencedCode(translated)))
    problems.push("Code blocks changed")
  try {
    withOriginalAnchors(original, translated)
  } catch {
    problems.push("Heading structure changed")
  }
  const literals = (text: string) =>
    [
      ...new Set(
        nodes(text)
          .filter((node) => node.type === "inlineCode")
          .map((node) => node.value),
      ),
    ].sort()
  if (JSON.stringify(literals(original)) !== JSON.stringify(literals(translated))) problems.push("Inline code changed")
  const frontmatterKeys = (text: string) =>
    [...(text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)?.[1] ?? "").matchAll(/^([a-zA-Z][\w-]*):/gm)]
      .map((match) => match[1])
      .sort()
  if (JSON.stringify(frontmatterKeys(original)) !== JSON.stringify(frontmatterKeys(translated)))
    problems.push("Frontmatter keys changed")
  // Translate reader text inside disclosures, while retaining the tags that make them work.
  const presentationTags = (text: string) =>
    nodes(text)
      .filter((node) => node.type === "html")
      .flatMap((node) => [...(node.value ?? "").matchAll(/<\/?(details|summary|div|span|img|br)\b[^>]*>/g)])
      .map((match) => `${match[0].startsWith("</") ? "/" : ""}${match[1]}`)
  if (JSON.stringify(presentationTags(original)) !== JSON.stringify(presentationTags(translated)))
    problems.push("HTML presentation tags changed")
  const links = (text: string) =>
    nodes(text)
      .filter((node) => node.type === "link" || node.type === "image" || node.type === "definition")
      .map((node) => node.url)
      .sort()
  if (JSON.stringify(links(original)) !== JSON.stringify(links(translated))) problems.push("Link destinations changed")
  return problems
}

const groups: Record<string, string[]> = {
  en: ["---Start here---", "---Everyday tasks---", "---Reference---", "---Help and safety---", "---Project---"],
  ru: [
    "---Начните здесь---",
    "---Повседневные задачи---",
    "---Справочник---",
    "---Помощь и безопасность---",
    "---Проект---",
  ],
  es: [
    "---Empieza aquí---",
    "---Tareas cotidianas---",
    "---Referencia---",
    "---Ayuda y seguridad---",
    "---Proyecto---",
  ],
}

/** Sync captures untouched release pages before installing durable portal translations. */
export function captureUpstream(root: string, tool: Tool) {
  const destination = join(root, "content/upstream", tool.name)
  rmSync(destination, { recursive: true, force: true })
  mkdirSync(destination, { recursive: true })
  cpSync(join(root, "content/docs", tool.name), destination, { recursive: true })
}

/** A site page follows its `after` page, or joins the end of Guides when the release's own sidebar lacks it. */
export const withSitePages = (pages: string[], tool: string): string[] => {
  let result = pages
  for (const { slug, after } of siteOwnedFor(tool)) {
    if (result.includes(slug)) continue
    const anchor = after ? result.indexOf(after) : -1
    const reference = result.findIndex(
      (page, index) =>
        index > 0 && page.startsWith("---") && result.includes("usage") && index > result.indexOf("usage"),
    )
    const at = anchor >= 0 ? anchor + 1 : reference < 0 ? result.length : reference
    result = [...result.slice(0, at), slug, ...result.slice(at)]
  }
  return result
}

/** Site pages with no English master here and no reviewed translation of the release's own page. */
export const missingSitePages = (root: string, tools: { name: string }[]): string[] =>
  tools.flatMap((tool) =>
    siteOwnedFor(tool.name)
      .filter(({ slug }) => !existsSync(join(root, "translations/pages", tool.name, `${slug}.en.md`)))
      .filter(({ slug }) => !existsSync(join(root, "translations", tool.name, `${slug}.ru.md`)))
      .map(({ slug }) => `${tool.name}/${slug}`),
  )

export function localizeTool(root: string, tool: Tool) {
  const source = join(root, "content/upstream", tool.name)
  const target = join(root, "content/docs", tool.name)
  mkdirSync(target, { recursive: true })
  const translations = join(root, "translations", tool.name)
  const hashes = JSON.parse(readFileSync(join(root, "translations/sources.json"), "utf8")) as Record<string, string>
  const correctionFile = join(root, "scripts/docs-corrections.json")
  const corrections: Correction[] = existsSync(correctionFile) ? JSON.parse(readFileSync(correctionFile, "utf8")) : []
  const corrected = (text: string, slug: string, lang: string) =>
    correctDocumentation(
      text,
      corrections
        .filter((item) => item.tool === tool.name && item.slug === slug && !item.phase)
        .flatMap((item) => item.replacements[lang] ?? []),
    )
  const pages = readdirSync(source).filter((name) => /^[^.]+\.md$/.test(name))
  const problems: string[] = []
  const sitePage = (slug: string, lang: string) => join(root, "translations/pages", tool.name, `${slug}.${lang}.md`)
  // Only the languages written for the page exist; the site shows English for the others.
  for (const { slug } of siteOwnedFor(tool.name))
    for (const lang of languages)
      if (existsSync(sitePage(slug, lang)))
        writeFileSync(
          join(target, lang === "en" ? `${slug}.md` : `${slug}.${lang}.md`),
          siteLinks(contentLanguage(readFileSync(sitePage(slug, lang), "utf8"), lang), lang),
        )
  for (const file of pages) {
    const slug = file.slice(0, -3)
    if (siteWrittenFor(root, tool.name).some((page) => page.slug === slug)) continue
    const original = readFileSync(join(source, file), "utf8")
    // Scenario files are English in every tool, whatever language its other pages use.
    const sourceLang = slug === "scenarios" ? "en" : tool.lang
    const reviewedOriginal = reviewedSource(original, corrections, tool.name, slug, sourceLang)
    for (const lang of languages) {
      const owned =
        slug === "index"
          ? join(root, "translations/overviews", `${tool.name}.${lang}.md`)
          : join(root, "translations/pages", tool.name, `${slug}.${lang}.md`)
      const path = join(translations, `${slug}.${lang}.md`)
      const destination = join(target, lang === "en" ? file : `${slug}.${lang}.md`)
      if (existsSync(owned)) {
        writeFileSync(destination, siteLinks(contentLanguage(readFileSync(owned, "utf8"), lang), lang))
        continue
      }
      if (lang === sourceLang && !existsSync(path)) {
        writeFileSync(destination, siteLinks(contentLanguage(corrected(reviewedOriginal, slug, lang), lang), lang))
        continue
      }
      if (!existsSync(path)) {
        problems.push(`${tool.name}/${slug}.${lang}: missing translation`)
        writeFileSync(destination, siteLinks(contentLanguage(original, sourceLang), lang))
        continue
      }
      if (hashes[`${tool.name}/${slug}.${lang}`] !== fingerprint(original)) {
        problems.push(`${tool.name}/${slug}.${lang}: source changed; translation needs review`)
        writeFileSync(destination, siteLinks(contentLanguage(original, sourceLang), lang))
        continue
      }
      const translated = reviewedSource(readFileSync(path, "utf8"), corrections, tool.name, slug, lang)
      const errors = translationProblems(reviewedOriginal, translated)
      if (errors.length) {
        problems.push(`${tool.name}/${slug}.${lang}: ${errors.join(", ")}`)
        writeFileSync(destination, siteLinks(contentLanguage(original, sourceLang), lang))
        continue
      }
      writeFileSync(
        destination,
        siteLinks(
          contentLanguage(withOriginalAnchors(reviewedOriginal, corrected(translated, slug, lang)), lang),
          lang,
        ),
      )
    }
  }
  const meta = JSON.parse(readFileSync(join(source, "meta.json"), "utf8")) as { pages: string[]; title: string }
  for (const lang of languages) {
    let group = 0
    const localized = {
      ...meta,
      title: tool.displayName ?? (tool.name === "tg" ? "Telegram" : "MAX"),
      root: true,
      pages: withSitePages(meta.pages, tool.name).map((page) =>
        page.startsWith("---") ? groups[lang][group++] : page,
      ),
    }
    writeFileSync(
      join(target, lang === "en" ? "meta.json" : `meta.${lang}.json`),
      `${JSON.stringify(localized, null, 2)}\n`,
    )
  }
  if (!problems.length) writeCommandSections(root)
  return problems
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = join(dirname(fileURLToPath(import.meta.url)), "..")
  const tools = JSON.parse(readFileSync(join(root, "tools.json"), "utf8")) as Tool[]
  if (process.argv.includes("--capture")) for (const tool of tools) captureUpstream(root, tool)
  const problems = [
    ...missingSitePages(root, tools).map((page) => `${page}.en: site page missing`),
    ...tools.flatMap((tool) => localizeTool(root, tool)),
  ]
  if (!problems.length) writeCommandSections(root)
  for (const problem of problems) console.error(problem)
  if (problems.length) process.exitCode = 1
  else console.log("Translations: complete, source-matched, commands and links preserved")
}
