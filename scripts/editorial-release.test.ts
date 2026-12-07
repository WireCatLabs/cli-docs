import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"

describe("selected editorial production snapshots", () => {
  for (const lang of ["en", "ru", "es"]) {
    it(`${lang}: publishes only selected pages with current search commands and native agent resources`, () => {
      const pages = JSON.parse(readFileSync(`lib/editorial/${lang}.json`, "utf8")) as Record<string, string>
      expect(Object.keys(pages)).toEqual(["home", "features", "examples", "header", "footer"])
      const html = Object.values(pages).join("\n")
      expect(html).not.toMatch(/127\.0\.0\.1|localhost|\/block-library|\/studio|\/features-compact/)
      expect(html).not.toMatch(/\b(?:tg|max)(?: personal)? messages search\b/)
      expect(pages.examples).toMatch(/tg personal search messages/)
      expect(pages.examples).toMatch(/max personal search messages/)
      expect(pages.home).toContain(`href="/${lang}/docs/agents#`)
      expect(pages.footer).toContain('href="/llms.txt"')
      expect(pages.footer).toContain("<!--email_off-->")
      expect(html).not.toMatch(/data-connect-provider="memo"|\/docs\/memo\b/)
      const column = (heading: string) => pages.footer.split(`<h2>${heading}</h2>`)[1]?.split("</ul>")[0] ?? ""
      const [guides, project] = { en: ["Guides", "Project"], ru: ["Руководства", "Проект"], es: ["Guías", "Proyecto"] }[
        lang
      ] as [string, string]
      expect(column(guides)).toContain(`href="/${lang}/docs/security"`)
      expect(column(project)).not.toContain("/docs/security")
    })

    it(`${lang}: leads with one example and the desktop download, MAX at the top only in Russian`, () => {
      const pages = JSON.parse(readFileSync(`lib/editorial/${lang}.json`, "utf8")) as Record<string, string>
      const hero = pages.home.slice(0, pages.home.indexOf('class="wrap section"'))
      expect(/\bMAX\b/.test(hero + pages.header)).toBe(lang === "ru")
      const download = hero.search(new RegExp(`class="[^"]*\\bbtn" href="/${lang}/download"`))
      expect(download).toBeGreaterThan(-1)
      expect(hero.indexOf(`href="/${lang}/docs/installation"`)).toBeGreaterThan(download)
      expect(hero).toContain('class="trace-cmd">wcat search all')
      expect(hero.match(/<li><img src="\/logos\/(?:telegram|zoom|gmail)\.svg"/g)).toHaveLength(3)
      expect(pages.home).not.toMatch(/data-calc|ru-only|data-hero-case/)
      expect(pages.home).toContain(`href="/${lang}/docs/security"`)
      expect(pages.home).toContain(`href="/${lang}/docs/browser-apps"`)
      expect(pages.home).toContain(`href="/${lang}/features"`)
      expect(pages.home).toContain(`href="/${lang}/docs/wcat"`)
      expect(pages.home).toContain('href="https://github.com/WireCatLabs"')
      expect(pages.header).toContain(`class="button connect-download" href="/${lang}/download"`)
      expect(pages.header).not.toContain(`href="/${lang}/examples"`)
      expect(pages.footer).toContain(`href="/${lang}/examples"`)
    })
  }
})
