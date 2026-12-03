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
      expect(pages.home).toContain(`href="/${lang}/docs/agents"`)
      expect(pages.footer).toContain('href="/llms.txt"')
      expect(pages.footer).toContain("<!--email_off-->")
      expect(pages.home).toContain('class="section outcomes5 outcomes5-simple"')
      expect(pages.home).toContain(`<a href="/${lang}/docs/wcat">`)
      expect(pages.home).toContain(`<a href="/${lang}/docs/files">`)
      expect(html).not.toMatch(/data-connect-provider="memo"|\/docs\/memo\b/)
      const column = (heading: string) => pages.footer.split(`<h2>${heading}</h2>`)[1]?.split("</ul>")[0] ?? ""
      const [guides, project] = { en: ["Guides", "Project"], ru: ["Руководства", "Проект"], es: ["Guías", "Proyecto"] }[
        lang
      ] as [string, string]
      expect(column(guides)).toContain(`href="/${lang}/docs/security"`)
      expect(column(project)).not.toContain("/docs/security")
    })

    it(`${lang}: offers MAX at the top of the page only in Russian, and the desktop app first`, () => {
      const pages = JSON.parse(readFileSync(`lib/editorial/${lang}.json`, "utf8")) as Record<string, string>
      const hero = pages.home.slice(0, pages.home.indexOf('class="wrap section roles5'))
      const setup = pages.home.slice(pages.home.indexOf('class="wrap section setup"'))
      const demo = [...hero.matchAll(/data-demo-provider="(\w+)"/g)].map((match) => match[1])
      expect(demo).toEqual(lang === "ru" ? ["tg", "max", "wa"] : ["tg", "wa"])
      expect(/\bMAX\b/.test(hero + pages.header)).toBe(lang === "ru")
      expect(setup).toContain('data-connect-provider="max"')
      expect(hero).toContain("Google Calendar</span>")
      expect(hero).toContain("Google Meet</span>")
      expect(hero).toContain("Zoom</span>")
      expect(hero).toContain("Asterisk</span>")
      expect(pages.home.includes(`href="/${lang}/docs/beeline"`)).toBe(lang === "ru")
      expect(pages.home.includes(`href="/${lang}/docs/telemost"`)).toBe(lang === "ru")
      expect(hero.match(/data-dialogue-provider="wa"/g)).toHaveLength(4)
      expect(pages.home).not.toMatch(/ru-only/)
      expect(pages.header).toContain(`class="button connect-download" href="/${lang}/download"`)
      expect(pages.header).not.toContain(`href="/${lang}/examples"`)
      expect(pages.footer).toContain(`href="/${lang}/examples"`)
      expect(pages.home).toContain('href="https://github.com/WireCatLabs"')
      const options = (html: string) =>
        [
          ...(html.match(/<div class="cli-picker-list"[\s\S]*?<\/div>/)?.[0] ?? "").matchAll(
            /data-connect-provider="(\w+)"/g,
          ),
        ].map((match) => match[1])
      expect(options(hero)).toEqual(
        lang === "ru" ? ["tg", "wa", "max", "zm", "drive", "wcat"] : ["tg", "wa", "zm", "drive", "wcat"],
      )
      expect(options(setup)).toEqual(["tg", "wa", "max", "zm", "drive", "wcat"])
      const showcase = pages.home.indexOf('class="wrap section desktop-showcase"')
      expect(showcase).toBeGreaterThan(pages.home.indexOf('class="wrap section roles5'))
      expect(pages.home).toContain(`/screenshots/desktop/tools-dark-${lang}.webp`)
      expect(pages.home).toMatch(new RegExp(`/screenshots/desktop/memory-dark-(?:${lang}|en)\\.webp`))
      expect(pages.home.match(/data-lightbox-item=""/g)).toHaveLength(3)
      const prompt = /<pre class="agent-prompt">([^\n]*)/.exec(pages.home)?.[1]
      expect(prompt).toMatch({ en: /^Install tg/, ru: /^Установи tg/, es: /^Instala tg/ }[lang] as RegExp)
    })
  }
})
