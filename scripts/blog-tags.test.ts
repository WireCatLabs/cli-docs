import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { describe, expect, it } from "vitest"
import {
  type BlogTag,
  blogSeries,
  blogTags,
  frontmatterProblems,
  isPublished,
  postTagProblems,
  registryProblems,
  seriesProblems,
} from "../lib/blog-schema.ts"
import { blogFrontmatters, tagUsage } from "./blog-tags.ts"

const tag = (id: string, aliases: string[], label = id): BlogTag => ({
  id,
  aliases,
  label: { en: label, ru: label, es: label },
  description: { en: "d", ru: "d", es: "d" },
})
const post = { title: "T", description: "D", date: "2026-10-27", draft: true }

describe("blog tag registry", () => {
  it("is valid", () => {
    expect(registryProblems(blogTags)).toEqual([])
  })

  it("rejects a shared alias, a shared label and an alias that is another id", () => {
    expect(registryProblems([tag("ai-agents", ["agents"]), tag("tools", ["agents"])])).toEqual([
      'Alias "agents" is shared by tags "ai-agents" and "tools"',
    ])
    expect(registryProblems([tag("ai-agents", [], "Agents"), tag("bots", [], "agents")])).toContain(
      'Label "agents" is shared by tags "ai-agents" and "bots"',
    )
    expect(registryProblems([tag("ai-agents", ["cli"]), tag("cli", [])])).toEqual([
      'Id "cli" is shared by tags "ai-agents" and "cli"',
    ])
    expect(registryProblems([tag("AI agents", [])])[0]).toMatch(/lowercase words joined by hyphens/)
  })

  it("fails an unknown tag and names the id to use for an alias", () => {
    expect(postTagProblems(["ai-agents"])).toEqual([])
    expect(postTagProblems(["agents"])).toEqual(['tag "agents" is an alias; use the id "ai-agents"'])
    expect(postTagProblems(["AI-Agent"])).toEqual(['tag "AI-Agent" is an alias; use the id "ai-agents"'])
    expect(postTagProblems(["kubernetes"])[0]).toMatch(/not in content\/blog\/tags\.json/)
  })

  it("checks the front matter a build reads", () => {
    expect(frontmatterProblems({ ...post, tags: ["cli"] }).problems).toEqual([])
    expect(frontmatterProblems({ ...post, date: new Date("2026-10-27"), tags: ["cli"] }).value?.date).toBe("2026-10-27")
    expect(frontmatterProblems({ ...post, tags: ["terminal"] }).problems).toEqual([
      'tag "terminal" is an alias; use the id "cli"',
    ])
    expect(frontmatterProblems({ ...post, tags: ["cli"], cover: "./cover.png" }).problems).toEqual([
      '"coverAlt" is required with "cover": describe the picture, see design/blog-covers/README.md',
    ])
    expect(frontmatterProblems({ title: "T", tags: [] }).problems).toEqual([
      '"description" is required',
      '"date" is required',
      '"tags" needs at least one tag',
      expect.stringMatching(/^a published post needs a cover/),
    ])
  })

  it("asks for a short search title and description when the visible ones are too long", () => {
    const long = { ...post, tags: ["cli"], title: "T".repeat(61), description: "D".repeat(161) }
    expect(frontmatterProblems(long).problems).toEqual([
      'a title over 60 characters needs "seoTitle" of at most 60 for search results',
      'a description over 160 characters needs "seoDescription" of at most 160 for search results',
    ])
    expect(
      frontmatterProblems({ ...long, seoTitle: "T".repeat(60), seoDescription: "D".repeat(160) }).problems,
    ).toEqual([])
  })
  it("refuses a published post with no cover, and a cover file that is not there", () => {
    const published = { ...post, tags: ["cli"], draft: false }
    expect(frontmatterProblems({ ...post, tags: ["cli"] }).problems).toEqual([])
    expect(frontmatterProblems(published).problems).toEqual([
      'a published post needs a cover: add "cover: ./cover.jpg" and "coverAlt" and put cover.jpg next to the post ' +
        "(one image for every language), see design/blog-covers/README.md",
    ])
    expect(frontmatterProblems({ ...published, cover: "./cover.jpg", coverAlt: "A" }).problems).toEqual([])

    const directory = mkdtempSync(join(tmpdir(), "blog-covers-"))
    mkdirSync(join(directory, "a-post"))
    const frontMatter = `---\ntitle: T\ndescription: D\ndate: 2026-10-27\ntags: [cli]\ncover: ./cover.jpg\ncoverAlt: A\n---\n`
    writeFileSync(join(directory, "a-post", "index.md"), frontMatter)
    expect(blogFrontmatters(directory)[0].problems).toEqual([
      `cover file ${join("a-post", "cover.jpg")} is missing: see design/blog-covers/README.md`,
    ])
    writeFileSync(join(directory, "a-post", "cover.jpg"), "")
    expect(blogFrontmatters(directory)[0].problems).toEqual([])
    rmSync(directory, { recursive: true })
  })

  it("checks author, series and glance against their registries", () => {
    const base = { ...post, tags: ["cli"] }
    expect(frontmatterProblems({ ...base, author: "viacheslav-ptsarev", series: "laptop-search" }).problems).toEqual([])
    expect(frontmatterProblems({ ...base, author: "nobody" }).problems).toEqual([
      'author "nobody" is not in content/blog/authors.json',
    ])
    expect(frontmatterProblems({ ...base, series: "nope" }).problems).toEqual([
      'series "nope" is not in content/blog/series.json',
    ])
    expect(
      frontmatterProblems({ ...base, glance: [{ value: "4.6 s", label: "before", href: "#a" }] }).problems,
    ).toEqual([])
    expect(frontmatterProblems({ ...base, glance: [{ value: 4.6 }] }).problems).toEqual([
      '"glance" must be a list of { value, label, href? } with text values',
    ])
  })

  it("keeps each series' parts unique and every part a real post", () => {
    expect(seriesProblems(blogSeries)).toEqual([])
    const title = { en: "S", ru: "S", es: "S" }
    expect(seriesProblems([{ id: "s", title, parts: ["a", "a"] }])).toEqual(['Series "s" lists a part twice'])
    const slugs = new Set(blogFrontmatters().map((entry) => entry.file.split(/[\\/]/)[0]))
    for (const series of blogSeries) for (const part of series.parts) expect(slugs, series.id).toContain(part)
  })

  it("passes every post in content/blog and counts each post once", () => {
    const posts = blogFrontmatters()
    for (const { file, problems } of posts) expect(problems, file).toEqual([])
    const usage = tagUsage(posts)
    expect(usage.map((entry) => entry.id)).toEqual(blogTags.map((entry) => entry.id))
    const slugs = new Set(posts.map((entry) => entry.file.split(/[\\/]/)[0]))
    for (const entry of usage) expect(entry.uses).toBeLessThanOrEqual(slugs.size)
  })
})

describe("blog publishing", () => {
  it("hides a draft and a post dated after today", () => {
    expect(isPublished({ draft: false, date: "2026-12-03" }, "2026-12-03")).toBe(true)
    expect(isPublished({ draft: false, date: "2026-12-04" }, "2026-12-03")).toBe(false)
    expect(isPublished({ draft: true, date: "2026-12-01" }, "2026-12-03")).toBe(false)
  })
})
