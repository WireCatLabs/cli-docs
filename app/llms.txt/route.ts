import type { Node } from "fumadocs-core/page-tree"
import { isCommunity, isSecondaryPage, toolSections } from "@/lib/agent-docs"
import { blogMarkdownPath, blogPosts } from "@/lib/blog"
import { i18n } from "@/lib/i18n"
import { documentationDescription, documentationTitle } from "@/lib/seo"
import { appName, getPageMarkdownUrl, siteUrl, tools } from "@/lib/shared"
import { source } from "@/lib/source"
import { wordsFor } from "@/lib/words"

export const revalidate = false

const urlsOf = (nodes: readonly Node[]): string[] =>
  nodes.flatMap((node) => {
    if (node.type === "page") return [node.url]
    if (node.type === "folder") return [...(node.index ? [node.index.url] : []), ...urlsOf(node.children)]
    return []
  })

type Page = ReturnType<typeof source.getPages>[number]

// Absolute links, because agents copy this file out of its origin; https://llmstxt.org
const markdownLink = (page: Page) => `${siteUrl}${getPageMarkdownUrl(page).url}`

const titleOf = (page: Page) => documentationTitle(i18n.defaultLanguage, page.slugs, page.data.title)

const entry = (page: Page) => {
  const note = documentationDescription(i18n.defaultLanguage, page.slugs, page.data.description)
  return `- [${titleOf(page)}](${markdownLink(page)}): ${note.replace(/\s+/g, " ").trim()}`
}

const isSecondary = (page: Page) => isSecondaryPage(page.slugs)

// English index in sidebar order; localized pages follow the same paths under /ru or /es.
export function GET() {
  const pages = new Map(source.getPages(i18n.defaultLanguage).map((page) => [page.url, page]))
  // Sidebar order first, then pages the sidebar leaves out, so a page missing from meta.json still gets listed.
  const inTree = urlsOf(source.getPageTree(i18n.defaultLanguage).children).flatMap((url) => {
    const page = pages.get(url)
    return page ? [page] : []
  })
  const ordered = [...inTree, ...[...pages.values()].filter((page) => !inTree.includes(page))]
  const section = (title: string, list: Page[], intro?: string) =>
    [`## ${title}`, "", ...(intro ? [intro, ""] : []), ...list.filter((page) => !isSecondary(page)).map(entry)].join(
      "\n",
    )
  const toolPages = (name: string) => ordered.filter((page) => page.slugs[0] === name)
  const general = ordered.filter((page) => !tools.some((tool) => tool.name === page.slugs[0]))
  const setup = tools
    .filter((tool) => !isCommunity(tool))
    .map(
      (tool) =>
        `To install \`${tool.name}\` for the user, carry out the request they would give you:\n\n\`\`\`text\n${wordsFor(i18n.defaultLanguage).onboarding.prompt(tool.name, tool.package)}\n\`\`\``,
    )
  const localized = i18n.languages
    .filter((lang) => lang !== i18n.defaultLanguage)
    .map((lang) => `\`${siteUrl}/llms.mdx/docs/${lang}/content.md\``)
  const text = [
    `# ${appName}`,
    "",
    "> Command line tools that connect an AI agent (Claude Code, Codex, Cursor, Gemini CLI) to the user's chats, mail, meetings, phone calls, CRM, issue tracker, website, documents, calendar and notes: Telegram, WhatsApp, Slack, MAX, LinkedIn, email, Google Drive, Google Calendar, Google Meet, Zoom, Notion, Yandex Disk, Bitrix24, amoCRM, Attio, HubSpot, Asterisk, Linear, GitHub, WordPress, notes folders and Obsidian vaults (Files), and wcat, which searches them together. Every link below is the page as Markdown.",
    "",
    `${siteUrl}/llms-full.txt is every English page in one file, without changelogs and the per-group command pages. The same pages exist in Russian and Spanish: insert the language after /llms.mdx/docs/, for example ${localized.join(" or ")}.`,
    "",
    ...setup.flatMap((block) => [block, ""]),
    "To find what to do with an installed tool, run `<tool> guide`: it lists step-by-step scenarios for common tasks, and `<tool> guide <name>` prints one; the same scenarios are at " +
      `${siteUrl}/llms.mdx/docs/<tool>/scenarios/content.md. ` +
      "`<tool> commands` lists every command by section and marks the ones that change something; `<tool> commands --json` adds the options.",
    "",
    section("Getting started", general),
    "## Policies",
    "",
    `- [Privacy Policy](${siteUrl}/llms.mdx/legal/en/privacy/content.md): Google access, local data, AI transfers and website privacy.`,
    `- [Terms of Service](${siteUrl}/llms.mdx/legal/en/terms/content.md): Account permissions, your content and third-party services.`,
    "",
    "## Blog",
    "",
    `Research, benchmarks and how the tools work. Every post: ${siteUrl}${blogMarkdownPath("en")} (Russian and Spanish: replace /en/).`,
    ...blogPosts(i18n.defaultLanguage).map(
      (post) => `- [${post.title}](${siteUrl}${blogMarkdownPath(post.lang, post.slug)}): ${post.description}`,
    ),
    "",
    "",
    ...toolSections(tools, (tool) =>
      section(
        tool.name,
        toolPages(tool.name),
        `${tool.summary.en}\n\nPackage: [${tool.package}](https://www.npmjs.com/package/${tool.package}). Source: https://github.com/${tool.repo}`,
      ),
    ).flatMap((block) => [block, ""]),
    "## Optional",
    "",
    ...ordered.filter(isSecondary).map((page) => `- [${titleOf(page)}](${markdownLink(page)})`),
    "",
  ].join("\n")
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
