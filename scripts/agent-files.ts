// Writes the agent files and the search index (lib/agent-files.ts) into .agent-files/, to be copied into out/ after
// `next build`. Runs outside Next so the build never bundles the compiled docs pages for them; CI runs it alongside the
// docs checks.
//
//   pnpm agent-files
import { mkdirSync, rmSync, writeFileSync } from "node:fs"
import { register } from "node:module"
import { dirname, join } from "node:path"
import { register as registerMdx } from "fumadocs-mdx/node"

// As in `next build`: drafts and posts dated ahead stay out.
;(process.env as Record<string, string>).NODE_ENV ??= "production"
registerMdx()
register("./agent-files-hooks.mjs", import.meta.url)

const { i18n } = await import("../lib/i18n.ts")
const { llmsFull, llmsIndex, markdownPages, pageMarkdown, searchFile } = await import("../lib/agent-files.ts")

const outDir = join(import.meta.dirname, "../.agent-files")
rmSync(outDir, { recursive: true, force: true })

function write(path: string, body: string | Uint8Array) {
  const file = join(outDir, path)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, body)
}

write("llms.txt", llmsIndex())
write("llms-full.txt", await llmsFull())
const pages = markdownPages()
for (const [url, page] of pages) write(url, await pageMarkdown(page))
for (const lang of i18n.languages)
  write(`api/search/${lang}`, new Uint8Array(await (await searchFile(lang)).arrayBuffer()))

console.log(`${outDir}: llms.txt, llms-full.txt, ${pages.size} Markdown pages, search in ${i18n.languages.join(", ")}`)
