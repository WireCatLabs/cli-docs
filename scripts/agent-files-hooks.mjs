// Lets plain Node load the site's lib/ modules the way the Next bundler does: the "@/" alias, imports without a file
// extension, .tsx components, JSON without an import attribute, and CSS imports, which mean nothing outside a page.
import { existsSync, readFileSync } from "node:fs"
import { fileURLToPath, pathToFileURL } from "node:url"
import { transform } from "esbuild"

const root = new URL("../", import.meta.url)
const extensions = ["", ".ts", ".tsx", ".mjs", "/index.ts"]

export async function resolve(specifier, context, nextResolve) {
  const aliased = specifier.startsWith("@/") ? new URL(specifier.slice(2), root).href : specifier
  if ((aliased.startsWith(".") || aliased.startsWith("file:")) && context.parentURL?.startsWith("file:")) {
    const target = new URL(aliased, context.parentURL)
    const path = fileURLToPath(target)
    const found = extensions.find((ext) => existsSync(path + ext) && (ext || /\.[cm]?[jt]sx?$|\.json$/.test(path)))
    if (found !== undefined) return nextResolve(`${pathToFileURL(path + found).href}${target.search}`, context)
  }
  return nextResolve(aliased, context)
}

export async function load(url, context, nextLoad) {
  // A query marks a content file that fumadocs-mdx loads itself (meta.json?macro_id=…).
  if (!url.startsWith("file:") || url.includes("?")) return nextLoad(url, context)
  const path = fileURLToPath(url)
  if (path.endsWith(".tsx")) {
    const { code } = await transform(readFileSync(path, "utf8"), { loader: "tsx", jsx: "automatic", format: "esm" })
    return { format: "module", source: code, shortCircuit: true }
  }
  if (path.endsWith(".json") && !context.importAttributes?.type)
    return { format: "module", source: `export default ${readFileSync(path, "utf8")}`, shortCircuit: true }
  if (path.endsWith(".css")) return { format: "module", source: "", shortCircuit: true }
  // Blog covers; the agent files use a post's text, never its picture.
  if (/\.(png|jpe?g|webp|gif|svg)$/.test(path))
    return {
      format: "module",
      source: `export default ${JSON.stringify({ src: url, width: 0, height: 0 })}`,
      shortCircuit: true,
    }
  return nextLoad(url, context)
}
