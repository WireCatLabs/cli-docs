import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import type { CommandInfo } from "@wirecat/cli-base/commands"
import { describe, expect, it } from "vitest"
import { diagramStructure, diagramSvg } from "../lib/mermaid"
import {
  commandSegments,
  editorialExamples,
  examples,
  type Program,
  referenceCoverage,
  retiredNameFindings,
  validateInvocation,
} from "./docs-quality"
import { affectedDocumentationTasks } from "./docs-updates"
import { translationProblems } from "./localize"
import { allowedSource } from "./source-pack"

const leaf = (path: string[], args = 0): CommandInfo => ({
  path,
  name: path.at(-1) ?? "",
  description: "",
  usage: "",
  origin: "handwritten",
  arguments: Array.from({ length: args }, (_, i) => ({
    name: `arg${i}`,
    required: true,
    variadic: false,
    description: "",
  })),
  options: [
    { flags: "--json", takes_value: false, mandatory: false, description: "" },
    { flags: "--limit <n>", takes_value: true, mandatory: false, description: "" },
  ],
  commands: [],
})
const program: Program = {
  cli: "tg",
  globalOptions: [{ flags: "--timeout <duration>", takes_value: true, mandatory: false, description: "" }],
  commands: [
    { ...leaf(["messages"]), options: [], commands: [leaf(["messages", "send"], 2), leaf(["messages", "list"], 1)] },
  ],
}

describe("released documentation contracts", () => {
  it("maps released guide and dependency changes to potential reader tasks", () => {
    const tasks = [
      { id: "history", pages: ["tg/archive.md"], families: { tg: ["store"] } },
      { id: "login", pages: ["tg/sessions.md"], families: { tg: ["session"] } },
    ]
    expect(affectedDocumentationTasks(["docs/archive.md"], "tg", tasks)).toEqual(["history"])
    expect(affectedDocumentationTasks(["src/commands/store.ts"], "tg", tasks)).toEqual(["history"])
    expect(affectedDocumentationTasks(["src/commands/unknown.ts"], "tg", tasks)).toEqual([])
    expect(affectedDocumentationTasks(["package.json"], "tg", tasks)).toEqual(["history", "login"])
    expect(affectedDocumentationTasks(["src/session/login.ts"], "tg", tasks)).toEqual(["login"])
  })
  it("checks each invocation in pipelines and conditional chains", () => {
    const segments = commandSegments('tg messages list "Book club" | jq . && tg invented')
    expect(segments).toHaveLength(3)
    expect(validateInvocation(segments[0], program, true)).toBeNull()
    expect(validateInvocation(segments[2], program, true)?.kind).toBe("invalid")
  })
  it("accepts profiles, quoted arguments, globals, continuations and redirection", () => {
    expect(
      validateInvocation('tg work --timeout 20s messages send "Book club" "Hi there" --json', program, true),
    ).toBeNull()
    expect(validateInvocation('tg messages list "Book club" --limit 5 2>&1 | jq .', program, true)).toBeNull()
    expect(validateInvocation("tg messages list -kind:sticker --limit 5", program, true)).toBeNull()
    const extracted = examples('```sh\ntg messages list \\\n  "Book club" --limit 5\n```')
    expect(extracted).toHaveLength(1)
    expect(validateInvocation(extracted[0].text, program, true)).toBeNull()
  })
  it("rejects nonexistent paths, unreleased options and invalid argument/value forms", () => {
    expect(validateInvocation("tg invented --json", program, true)?.kind).toBe("invalid")
    expect(validateInvocation("tg messages invented", program, true)?.kind).toBe("invalid")
    expect(validateInvocation('tg messages list "chat" --planned', program, true)?.kind).toBe("invalid")
    expect(validateInvocation("tg messages send chat", program, true)?.kind).toBe("invalid")
    expect(validateInvocation('tg messages list "chat" --limit', program, true)?.kind).toBe("invalid")
    expect(validateInvocation('tg messages list "chat" --json=true', program, true)?.kind).toBe("invalid")
  })
  it("distinguishes references, placeholders, syntax and unsupported dynamic commands", () => {
    expect(validateInvocation("tg messages send", program, false)).toBeNull()
    expect(validateInvocation('tg messages send <чат> "<текст сообщения>"', program, true)).toBeNull()
    expect(validateInvocation("tg [profile] [options] …", program, true)?.kind).toBe("syntax")
    expect(validateInvocation('tg "$COMMAND"', program, true)?.kind).toBe("unsupported")
    expect(validateInvocation("tg work PLACEHOLDER_command --json", program, false)?.kind).toBe("syntax")
    expect(validateInvocation("tg messages list\\|send <chat> --limit 5", program, false)?.kind).toBe("syntax")
    expect(validateInvocation("tg messages list\\|send <chat> --bogus", program, false)?.kind).toBe("invalid")
  })
  it("fails an alternative subcommand the release does not have", () => {
    expect(validateInvocation("tg messages list\\|invented <chat>", program, false)?.kind).toBe("invalid")
    expect(validateInvocation("tg messages invented|send <chat>", program, false)?.kind).toBe("invalid")
    expect(validateInvocation("messages list|invented", program, false)?.kind).toBe("invalid")
    expect(validateInvocation("tg messages list|send <chat>", program, false)?.kind).toBe("syntax")
    expect(validateInvocation("messages list\\|send", program, false)?.kind).toBe("syntax")
  })
  it("fails an example that starts with a tool's retired command name", () => {
    const root = mkdtempSync(join(tmpdir(), "docs-quality-"))
    mkdirSync(join(root, "content/docs/linear"), { recursive: true })
    writeFileSync(
      join(root, "content/docs/linear/index.md"),
      "Install `linear` from npm.\n\n```sh\nlinear work sync\ntg messages list chat\n```\n",
    )
    const findings = retiredNameFindings(root, "linear", "lnr")
    rmSync(root, { recursive: true })
    expect(findings.map((finding) => finding.command)).toEqual(["linear", "linear work sync"])
    expect(findings.every((finding) => finding.kind === "invalid")).toBe(true)
  })
  it("reports reference gaps independently from examples", () => {
    const coverage = referenceCoverage("## `tg messages`\n\n### `tg messages list`\n\n--json\n", program)
    expect(coverage.find((item) => item.command === "tg messages send")?.present).toBe(false)
    expect(coverage.find((item) => item.command === "tg messages list")?.missingOptions).toContain("--limit")
    expect(
      referenceCoverage("## `tg messages list`\n--limit-mode --json", program).find(
        (item) => item.command === "tg messages list",
      )?.missingOptions,
    ).toContain("--limit")
  })
})

describe("source packets and diagrams", () => {
  it("filters protected and unrelated files before packing", () => {
    for (const path of [
      ".env",
      "src/.env.local",
      "secrets/token.ts",
      "src/secret.key",
      "config/credentials.yml.enc",
      "docs_ai/report.md",
      "scripts/agent-evals/trace.json",
      "src/../config.ts",
      "src/.hidden/file.ts",
    ])
      expect(allowedSource(path)).toBe(false)
    expect(allowedSource("src/session/login.ts")).toBe(true)
    expect(allowedSource("package.json")).toBe(true)
  })
  it("allows translated labels but rejects changed topology or node shapes", () => {
    const a = 'graph TD\n A["Account"] -->|"reads"| B["Messages"]'
    const b = 'graph TD\n A["Аккаунт"] -->|"читает"| B["Сообщения"]'
    expect(diagramStructure(a)).toBe(diagramStructure(b))
    expect(diagramStructure(a)).not.toBe(diagramStructure(a.replace('B["Messages"]', 'C["Messages"]')))
    expect(diagramStructure(a)).not.toBe(diagramStructure(a.replace('A["Account"]', 'A{"Account"}')))
    expect(translationProblems(`\`\`\`mermaid Caption\n${a}\n\`\`\``, `\`\`\`mermaid Подпись\n${b}\n\`\`\``)).toEqual(
      [],
    )
    expect(translationProblems("```sh\ntg inbox\n```", "```sh\nmax inbox\n```")).toContain("Code blocks changed")
  })
  it("renders without a browser, escapes labels and separates SVG identifiers", () => {
    const chart = 'graph TD\n A["<script>alert(1)</script>"] --> B["Result"]'
    const svg = diagramSvg(chart, "page:1")
    expect(svg).toContain("<svg")
    expect(svg).not.toContain("<script>")
    expect(svg).not.toBe(diagramSvg(chart, "page:2"))
  })
})

it("checks every non-executable shorthand alternative instead of hiding unknown commands", () => {
  const program: Program = {
    cli: "tg",
    globalOptions: [],
    commands: [{ ...leaf(["config"]), commands: [leaf(["config", "show"]), leaf(["config", "set"])] }],
  }
  expect(validateInvocation("tg config show/set", program, false)?.kind).toBe("syntax")
  expect(validateInvocation("tg config show/unknown", program, false)?.kind).toBe("invalid")
  expect(validateInvocation("tg config show/set --unknown", program, false)?.kind).toBe("invalid")
  expect(validateInvocation(commandSegments("tg [profile] resource action")[0], program, true)?.kind).toBe("syntax")
})

it("validates released commands from the actual published HTML, including encoded arguments", () => {
  const source = JSON.stringify(
    {
      home: '<code class="command">tg messages list &quot;Book &amp; club&quot; --limit 5</code>',
      features: "<code>tg messages <strong>invented</strong></code>",
      examples: "<code>tg messages list &quot;chat&quot; --unknown</code>",
    },
    null,
    2,
  )
  const extracted = editorialExamples(source)
  expect(extracted.map((example) => example.text)).toEqual([
    'tg messages list "Book & club" --limit 5',
    "tg messages invented",
    'tg messages list "chat" --unknown',
  ])
  expect(
    extracted.map((example) => validateInvocation(example.text, program, example.executable)?.kind ?? "valid"),
  ).toEqual(["valid", "invalid", "invalid"])
  expect(extracted.map((example) => example.line)).toEqual([2, 3, 4])
  expect(() => editorialExamples(JSON.stringify({ home: "" }))).toThrow("Missing published editorial page")
})
