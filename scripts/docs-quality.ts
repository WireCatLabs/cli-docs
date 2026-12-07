import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import type { CommandInfo, OptionInfo } from "@wirecat/cli-base/commands"
import { fromMarkdown } from "mdast-util-from-markdown"
import { parse, quote } from "shell-quote"
import { demoScenarioIds } from "../lib/demo-scenarios.ts"
import { readerGuideMarkdown } from "../lib/reader-guides.ts"

export type Program = { cli: string; commands: CommandInfo[]; globalOptions: OptionInfo[]; profile?: boolean }
export type Example = { text: string; line: number; executable: boolean }
export type Finding = {
  file: string
  line: number
  command: string
  reason: string
  kind: "invalid" | "unsupported" | "syntax"
}
export function commandSegments(text: string): string[] {
  try {
    const entries = parse(
      text
        .replace(/^\s*\$\s+/, "")
        .replace(/<([^<>\n]+)>/g, (_, value: string) => `PLACEHOLDER_${value.replace(/\s/g, "_")}`),
      (key) => `$${key}`,
    )
    const result: string[] = []
    let segment: string[] = []
    for (const entry of entries) {
      if (typeof entry !== "string" && "op" in entry && ["&&", "||", ";", "|", "|&"].includes(entry.op)) {
        result.push(segment.join(" "))
        segment = []
      } else if (typeof entry === "string") segment.push(quote([entry]))
      else if ("comment" in entry) break
      else segment.push(entry.op === "glob" ? entry.pattern : entry.op)
    }
    result.push(segment.join(" "))
    return result
  } catch {
    return [text]
  }
}
type MarkdownNode = {
  type: string
  lang?: string | null
  value?: string
  children?: MarkdownNode[]
  position?: { start: { line: number } }
}
export const flatten = (commands: readonly CommandInfo[]): CommandInfo[] =>
  commands.flatMap((command) => [command, ...flatten(command.commands)])
const optionNames = (option: OptionInfo) => option.flags.match(/--[\w-]+|-[a-zA-Z]\b/g) ?? []

export function examples(markdown: string): Example[] {
  const body = markdown.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, (text) => text.replace(/[^\n]/g, " "))
  const result: Example[] = []
  const walk = (node: MarkdownNode) => {
    if (
      node.type === "code" &&
      /^(sh|bash|zsh|shell|powershell|ps1|console|terminal)$/.test("lang" in node ? String(node.lang) : "")
    ) {
      const value = "value" in node ? String(node.value) : ""
      const lines = value.split("\n")
      for (let i = 0; i < lines.length; i++) {
        let text = lines[i]
        const start = i
        while (/[\\`]\s*$/.test(text) && i < lines.length - 1) text = text.replace(/[\\`]\s*$/, " ") + lines[++i].trim()
        result.push({ text, line: (node.position?.start.line ?? 0) + start + 1, executable: true })
      }
    } else if (node.type === "inlineCode" && "value" in node)
      result.push({ text: String(node.value), line: node.position?.start.line ?? 1, executable: false })
    node.children?.forEach(walk)
  }
  walk(fromMarkdown(body))
  return result
}

export function validateInvocation(
  text: string,
  program: Program,
  executable: boolean,
  requireProfile = false,
): { reason: string; kind: Finding["kind"] } | null {
  const syntaxText = text.replace(/\\([[\]])/g, "$1")
  if (/\[(?:options|profile|профиль|perfil)\]|<command>|<resource>|<verb>|\.\.\.|…/.test(syntaxText))
    return { kind: "syntax", reason: "Command syntax illustration" }
  if (!executable) {
    const shorthand = /(?<![\w:/])(?:--)?[a-z][a-z-]*(?:\/(?:--)?[a-z][a-z-]*)+(?![\w/])/g
    const match = shorthand.exec(text)
    if (match) {
      for (const alternative of match[0].split("/")) {
        const expanded = text.slice(0, match.index) + alternative + text.slice(match.index + match[0].length)
        const finding = validateInvocation(expanded, program, false)
        if (finding && finding.kind !== "syntax") return finding
      }
      return { kind: "syntax", reason: "Reviewed shorthand alternatives, not a runnable command" }
    }
    const piped = /(?<![\w:|\\])[a-z][a-z-]*(?:\\?\|[a-z][a-z-]*)+(?![\w|\\])/.exec(text)
    if (piped) {
      // Guides often write `chats requests confirm|reject` without the tool name; check those as well.
      const bare =
        !text.split(/\s+/).includes(program.cli) && program.commands.some((c) => c.path[0] === text.split(/\s+/)[0])
      for (const alternative of piped[0].split(/\\?\|/)) {
        const expanded = text.slice(0, piped.index) + alternative + text.slice(piped.index + piped[0].length)
        const finding = validateInvocation(bare ? `${program.cli} ${expanded}` : expanded, program, false)
        if (finding && finding.kind !== "syntax") return finding
      }
      return { kind: "syntax", reason: "Alternative subcommand syntax" }
    }
  }
  let entries: ReturnType<typeof parse>
  try {
    entries = parse(
      text
        .replace(/^\s*\$\s+/, "")
        .replace(/<([^<>\n]+)>/g, (_, value: string) => `PLACEHOLDER_${value.replace(/\s/g, "_")}`),
      (key) => `$${key}`,
    )
  } catch {
    return { kind: "unsupported", reason: "Cannot tokenize this shell example" }
  }
  const start = entries.indexOf(program.cli)
  if (start < 0 || (start > 0 && typeof entries[start - 1] === "string" && !String(entries[start - 1]).includes("=")))
    return null
  const tokens: string[] = []
  for (const [index, entry] of entries.slice(start + 1).entries()) {
    if (typeof entry !== "string") {
      if ("op" in entry && entry.op === "glob")
        return { kind: "unsupported", reason: "Shell glob needs a reviewed expansion" }
      break
    }
    const next = entries[start + index + 2]
    if (
      /^\d+$/.test(entry) &&
      typeof next !== "string" &&
      next &&
      "op" in next &&
      [">", ">>", ">&", "<"].includes(next.op)
    )
      break
    tokens.push(entry)
  }
  const all = flatten(program.commands)
  const roots = new Set(program.commands.map((command) => command.path[0]))
  const globals = new Map(
    program.globalOptions.flatMap((option) => optionNames(option).map((name) => [name, option] as const)),
  )
  const withoutGlobals: string[] = []
  for (let i = 0; i < tokens.length; i++) {
    const option = globals.get(tokens[i].split("=")[0])
    if (!option) {
      withoutGlobals.push(tokens[i])
      continue
    }
    if (tokens[i] === "--help" || tokens[i] === "-h") return null
    if (option.takes_value && !tokens[i].includes("=") && /<[^>]+>/.test(option.flags)) {
      if (tokens[i + 1] === undefined || tokens[i + 1].startsWith("--"))
        return executable ? { kind: "invalid", reason: `${tokens[i]} requires a value` } : null
      i++
    }
  }
  if (!withoutGlobals.length) return null
  if (withoutGlobals[0] === "--help" || withoutGlobals[0] === "-h") return null
  if (!executable && withoutGlobals.slice(0, 2).join(" ") === "on PATH") return null
  if (!roots.has(withoutGlobals[0]) && withoutGlobals[1] === "PLACEHOLDER_command")
    return { kind: "syntax", reason: "Command syntax illustration" }
  if (requireProfile && executable && roots.has(withoutGlobals[0]))
    return {
      kind: "invalid",
      reason: `Needs a profile first (${program.cli} <profile> ${withoutGlobals[0]} …) unless it touches no account`,
    }
  if (!roots.has(withoutGlobals[0]) && roots.has(withoutGlobals[1])) withoutGlobals.shift()
  const command = all
    .filter((item) => item.path.every((word, index) => withoutGlobals[index] === word))
    .sort((a, b) => b.path.length - a.path.length)[0]
  if (!command)
    return {
      kind: withoutGlobals[0].includes("$") ? "unsupported" : "invalid",
      reason: `Unknown command: ${withoutGlobals[0]}`,
    }
  const remaining = withoutGlobals.slice(command.path.length)
  const options = new Map(
    [
      ...program.globalOptions,
      ...all
        .filter(
          (item) =>
            item.path.length < command.path.length && item.path.every((word, index) => command.path[index] === word),
        )
        .flatMap((item) => item.options),
      ...command.options,
    ].flatMap((option) => optionNames(option).map((name) => [name, option] as const)),
  )
  const positional: string[] = []
  let literal = false
  for (let i = 0; i < remaining.length; i++) {
    const token = remaining[i]
    if (token === "--") {
      literal = true
      continue
    }
    // A query term can be negated with a minus (`-event_type:birthday`); that is an argument, not an option.
    if (!literal && /^--|^-[a-zA-Z]/.test(token) && !/^-[a-zA-Z][\w.-]*:/.test(token)) {
      const name = token.split("=")[0]
      if (name === "--help" || name === "-h") return null
      const option = options.get(name)
      if (!option) return { kind: "invalid", reason: `Unknown option ${name} for ${command.path.join(" ")}` }
      if (!option.takes_value && token.includes("="))
        return { kind: "invalid", reason: `${name} does not take a value` }
      if (option.takes_value && !token.includes("=")) {
        if (/<[^>]+>/.test(option.flags)) {
          if (remaining[i + 1] === undefined || remaining[i + 1].startsWith("--"))
            return executable ? { kind: "invalid", reason: `${name} requires a value` } : null
          i++
        } else if (remaining[i + 1] !== undefined && !remaining[i + 1].startsWith("-")) i++
      }
    } else positional.push(token)
  }
  if (command.commands.length && positional[0]?.startsWith("PLACEHOLDER_"))
    return { kind: "unsupported", reason: "Subcommand placeholder requires a concrete operation" }
  if (command.commands.length && positional[0]?.includes("|"))
    return { kind: "syntax", reason: "Alternative subcommand syntax" }
  if (command.commands.length && positional.length && !command.arguments.length)
    return { kind: "invalid", reason: `Unknown subcommand ${positional[0]} for ${command.path.join(" ")}` }
  if (!executable) return null
  const minimum = command.arguments.filter((arg) => arg.required).length
  if (positional.length < minimum)
    return { kind: "invalid", reason: `${command.path.join(" ")} needs ${minimum} argument(s)` }
  if (!command.arguments.some((arg) => arg.variadic) && positional.length > command.arguments.length)
    return { kind: "invalid", reason: `Too many arguments for ${command.path.join(" ")}` }
  return null
}

export function referenceCoverage(text: string, program: Program) {
  const headings = [...text.matchAll(/^#{2,6}\s+`([^`]+)`/gm)]
  return flatten(program.commands).map((command) => {
    const path = `${program.cli} ${command.path.join(" ")}`
    const index = headings.findIndex((heading) => heading[1] === path)
    const section = index < 0 ? "" : text.slice(headings[index].index, headings[index + 1]?.index ?? text.length)
    return {
      command: path,
      present: index >= 0,
      missingOptions: command.options.flatMap((option) =>
        optionNames(option).filter((name) => !new RegExp(`(?<![\\w-])${name}(?![\\w-])`).test(section)),
      ),
    }
  })
}

/** Commands in the HTML snapshots actually rendered by the public pages. */
export function editorialExamples(source: string): Example[] {
  const pages = JSON.parse(source) as Record<string, string>
  return ["home", "features", "examples"].flatMap((page) => {
    const html = pages[page]
    if (typeof html !== "string") throw new Error(`Missing published editorial page: ${page}`)
    const line = source.slice(0, source.indexOf(JSON.stringify(html))).split("\n").length
    return [...html.matchAll(/<code\b[^>]*>([\s\S]*?)<\/code>/g)].map((match) => ({
      text: match[1]
        .replace(/<[^>]*>/g, "")
        .replaceAll("&quot;", '"')
        .replaceAll("&#39;", "'")
        .replaceAll("&lt;", "<")
        .replaceAll("&gt;", ">")
        .replaceAll("&amp;", "&"),
      line,
      executable: true,
    }))
  })
}

const filesIn = (folder: string): string[] =>
  readdirSync(folder, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? filesIn(join(folder, entry.name))
      : /\.mdx?$/.test(entry.name)
        ? [join(folder, entry.name)]
        : [],
  )
/**
 * A tool whose command is not its tools.json name (linear's is lnr) no longer installs that name, so an example that
 * starts with it fails for the reader. The validator never sees such an example: it looks only for `cli`.
 */
export function retiredNameFindings(root: string, retired: string, cli: string): Finding[] {
  return filesIn(join(root, "content/docs"))
    .filter((file) => !/\/(changelog|roadmap|compare)(?:\.[a-z]{2})?\.md$/.test(file))
    .flatMap((file) =>
      examples(readFileSync(file, "utf8"))
        .filter((example) => commandSegments(example.text).some((segment) => segment.split(" ")[0] === retired))
        .map((example) => ({
          file: file.slice(root.length + 1),
          line: example.line,
          command: example.text.trim(),
          kind: "invalid" as const,
          reason: `${retired} is not a command; the tool installs ${cli}`,
        })),
    )
}
export function exampleFindings(
  root: string,
  cli: string,
  program: Program,
  check: (
    text: string,
    program: Program,
    executable: boolean,
  ) => ReturnType<typeof validateInvocation> = validateInvocation,
  retired?: string,
): { checked: number; findings: Finding[] } {
  const findings: Finding[] = retired ? retiredNameFindings(root, retired, cli) : []
  let checked = 0
  for (const file of filesIn(join(root, "content/docs"))) {
    if (
      file.includes(`/content/docs/${cli === "tg" ? "max" : "tg"}/`) ||
      // drive, ydisk and b24 have a `files` command group, and the build guides' `wcat <tool>` is the launcher.
      (cli === "files" && /\/content\/docs\/(drive|ydisk|b24)\//.test(file)) ||
      (cli === "wcat" && /\/content\/docs\/build-[^/]+$/.test(file)) ||
      /\/(commands(?:-(?:personal|bot|admin))?|changelog|roadmap|compare)(?:\.[a-z]{2})?\.md$/.test(file)
    )
      continue
    const readerPage = /\/(tg|max)\/(usage|rankings|bot|groups)(?:\.(ru|es))?\.md$/.exec(file)
    const presentation = readerPage ? readerGuideMarkdown([readerPage[1], readerPage[2]], readerPage[3] ?? "en") : ""
    for (const example of examples(`${readFileSync(file, "utf8")}\n${presentation}`)) {
      for (const segment of commandSegments(example.text)) {
        if (!new RegExp(`\\b${cli}\\b`).test(segment)) continue
        checked++
        const finding = check(segment, program, example.executable)
        if (finding && new RegExp(`\\b${cli}\\b`).test(example.text))
          findings.push({
            file: file.slice(root.length + 1),
            line: example.line,
            command: example.text.trim(),
            ...finding,
          })
      }
    }
  }
  for (const lang of ["en", "ru", "es"]) {
    const file = `lib/landing/${lang}.json`
    const source = readFileSync(join(root, file), "utf8")
    const data = JSON.parse(source) as {
      sessions: { id: string; steps: { tool: boolean; html: string }[] }[]
      maxSessions: { id: string; steps: { tool: boolean; html: string }[] }[]
    }
    for (const session of [...data.sessions, ...data.maxSessions].filter((s) =>
      demoScenarioIds.some((id) => id === s.id),
    )) {
      for (const step of session.steps.filter((step) => step.tool)) {
        const encoded = /<code>([\s\S]*?)<\/code>/.exec(step.html)?.[1]
        if (!encoded) throw new Error(`Missing command markup in ${file}: ${session.id}`)
        const command = encoded
          .replace(/<[^>]*>/g, "")
          .replaceAll("&quot;", '"')
          .replaceAll("&amp;", "&")
          .replaceAll("&lt;", "<")
          .replaceAll("&gt;", ">")
        if (!command.startsWith(`${cli} `)) continue
        checked++
        const finding = check(command, program, true)
        if (finding)
          findings.push({
            file,
            line: source.slice(0, source.indexOf(JSON.stringify(step.html))).split("\n").length,
            command,
            ...finding,
          })
      }
    }
  }
  for (const lang of ["en", "ru", "es"]) {
    const file = `lib/editorial/${lang}.json`
    for (const example of editorialExamples(readFileSync(join(root, file), "utf8"))) {
      if (!example.text.startsWith(`${cli} `)) continue
      for (const segment of commandSegments(example.text)) {
        checked++
        const finding = check(segment, program, true)
        if (finding) findings.push({ file, line: example.line, command: example.text, ...finding })
      }
    }
  }
  return { checked, findings }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = join(dirname(fileURLToPath(import.meta.url)), "..")
  const tools = JSON.parse(readFileSync(join(root, "tools.json"), "utf8")) as {
    name: string
    command?: string
    docsRef: string
  }[]
  const findings: Finding[] = []
  let checkedExamples = 0
  const references: { tool: string; docsRef: string; commands: ReturnType<typeof referenceCoverage> }[] = []
  for (const tool of tools) {
    const artifact = join(root, ".docs-tooling/contracts", `${tool.name}.json`)
    if (!existsSync(artifact)) throw new Error(`Missing ${tool.name} contract; run pnpm docs:contracts`)
    const contract = JSON.parse(readFileSync(artifact, "utf8")) as { docsRef: string; program: Program }
    if (contract.docsRef !== tool.docsRef) throw new Error(`Stale ${tool.name} contract; run pnpm docs:contracts`)
    references.push({
      tool: tool.name,
      docsRef: tool.docsRef,
      commands: referenceCoverage(
        readFileSync(join(root, "content/docs", tool.name, "commands.md"), "utf8"),
        contract.program,
      ),
    })
    const result = exampleFindings(
      root,
      tool.command ?? tool.name,
      contract.program,
      validateInvocation,
      tool.command && tool.command !== tool.name ? tool.name : undefined,
    )
    checkedExamples += result.checked
    findings.push(...result.findings)
  }
  const tasks = JSON.parse(readFileSync(join(root, "docs/tasks.json"), "utf8")) as {
    id: string
    pages: string[]
    families: Record<string, string[]>
  }[]
  const taskCoverage = tasks.map((task) => ({
    ...task,
    missingPages: task.pages.filter((page) => !existsSync(join(root, "content/docs", page))),
    missingFamilies: Object.entries(task.families).flatMap(([tool, families]) => {
      const reference = references.find((item) => item.tool === tool)
      const roots = new Set(reference?.commands.map((item) => item.command.split(" ")[1]) ?? [])
      return families.filter((family) => !roots.has(family)).map((family) => `${tool} ${family}`)
    }),
  }))
  const families = references.map((reference) => {
    const roots = [...new Set(reference.commands.map((command) => command.command.split(" ")[1]))]
    const mapped = new Set(tasks.flatMap((task) => task.families[reference.tool] ?? []))
    return { tool: reference.tool, unmapped: roots.filter((family) => !mapped.has(family)) }
  })
  const report = { references, checkedExamples, examples: findings, tasks: taskCoverage, commandFamilies: families }
  mkdirSync(join(root, ".docs-tooling/reports"), { recursive: true })
  writeFileSync(join(root, ".docs-tooling/reports/quality.json"), JSON.stringify(report, null, 2))
  const invalid = findings.filter((finding) => finding.kind === "invalid")
  const gaps = references.flatMap((reference) =>
    reference.commands.filter((command) => !command.present || command.missingOptions.length),
  )
  console.log(
    `${references.reduce((count, item) => count + item.commands.length, 0)} command reference entries; ${gaps.length} reference gaps; ${invalid.length} invalid examples; ${findings.filter((finding) => finding.kind === "unsupported").length} examples need manual review; ${tasks.length} task mappings.`,
  )
  console.log("Full evidence: .docs-tooling/reports/quality.json")
  if (
    process.argv.includes("--strict") &&
    (invalid.length ||
      gaps.length ||
      taskCoverage.some((task) => task.missingPages.length || task.missingFamilies.length))
  )
    process.exitCode = 1
}
