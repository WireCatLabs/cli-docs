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
      expect(/max personal search messages/.test(pages.examples)).toBe(lang === "ru")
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

    it(`${lang}: leads with the hub, three questions and the data flow, MAX at the top only in Russian`, () => {
      const pages = JSON.parse(readFileSync(`lib/editorial/${lang}.json`, "utf8")) as Record<string, string>
      const home = pages.home
      const hero = home.slice(0, home.indexOf('aria-labelledby="ask-h"'))
      expect(/\bMAX\b|max\.png/.test(hero + pages.header)).toBe(lang === "ru")
      expect(home).toMatch(/<main id="main" class="hub-home"/)
      expect(hero).toMatch(/<h1 id="hero-title"><strong>/)
      const download = hero.indexOf(`class="pill pill-primary" href="/${lang}/download"`)
      expect(download).toBeGreaterThan(-1)
      expect(hero.indexOf(`href="/${lang}/docs/installation"`)).toBeGreaterThan(download)
      const trust = hero.slice(hero.indexOf('class="h-trust"'))
      expect(trust).toContain('href="https://github.com/WireCatLabs"')
      expect(trust).toContain(`href="/${lang}/docs/security#`)
      expect(trust).toContain(`href="/${lang}/docs/agents"`)
      expect(hero).toContain('class="hub-cmd">wcat search all')
      expect(hero.match(/class="hub-agent"/g)).toHaveLength(7)
      expect(hero.match(/class="hub-src"/g)).toHaveLength(4)
      expect(hero.match(/<path class="h-flow"/g)?.length).toBeGreaterThan(0)
      expect(home.match(/class="h-ask-col"/g)).toHaveLength(3)
      expect(home).toContain('aria-labelledby="flow-h"')
      expect(home.match(/class="h-step"/g)).toHaveLength(5)
      expect(home).toMatch(new RegExp(`/screenshots/desktop/search-hit-light-${lang}\\.webp`))
      expect(home).toMatch(new RegExp(`/screenshots/desktop/agents-dark-${lang}\\.webp`))
      expect(home.match(/data-lightbox-item/g)).toHaveLength(2)
      expect(home.match(/<details class="h-drow"/g)).toHaveLength(5)
      const tools = lang === "ru" ? 21 : 20
      expect(home.match(/class="h-trow"/g)).toHaveLength(tools)
      const start = home.slice(home.indexOf("hub-start"))
      expect(start).toContain(`class="pill pill-primary" href="/${lang}/download"`)
      expect(start).toContain('data-copy="npm i -g @wirecat/tg-cli"')
      expect(start.match(/data-pkg=/g)).toHaveLength(tools)
      expect(home.slice(home.indexOf("h-linkout"))).toContain(`href="/${lang}/features"`)
      expect(home).not.toMatch(/data-calc|ru-only|not-ru|data-hero-case|<!--|<script|first-job/)
      expect(home).toContain(`href="/${lang}/docs/browser-apps"`)
      expect(home).toContain(`href="/${lang}/docs/wcat"`)
      expect(pages.header).toContain(`class="pill pill-secondary pill-sm header-download" href="/${lang}/download"`)
      expect(pages.header).toContain(`href="/${lang}/examples"`)
      expect(pages.header).toContain('class="brand site-brand wirecat-brand"')
      expect(pages.header).not.toContain("data-connect")
      expect(pages.footer).toContain(`href="/${lang}/examples"`)
      for (const service of ["github.com/WireCatLabs", "discord.gg/", "www.npmjs.com/org/wirecat"])
        expect(pages.footer).toContain(`class="gh-link" href="https://${service}`)
    })

    it(`${lang}: names MAX only on Russian pages`, () => {
      const pages = JSON.parse(readFileSync(`lib/editorial/${lang}.json`, "utf8")) as Record<string, string>
      for (const kind of ["home", "features", "examples"]) {
        const visible = pages[kind].replace(/--max-actions/g, "")
        expect(/\bMAX\b|max\.png|\/docs\/max\b|max-cli|\bmax personal\b/.test(visible), kind).toBe(lang === "ru")
      }
    })

    it(`${lang}: features page in the h1-hub design, with jobs that work without JavaScript`, () => {
      const features = (JSON.parse(readFileSync(`lib/editorial/${lang}.json`, "utf8")) as Record<string, string>)
        .features
      expect(features).toMatch(/<main id="main" class="hub-home">/)
      expect(features).not.toMatch(/ru-only|not-ru|only-(?:en|ru|es)|<script/)
      expect(features.match(/<details class="h-job" id="job-\d" open>/g)).toHaveLength(6)
      expect(features.match(/role="tab" id="jt-\d" aria-controls="job-\d"/g)).toHaveLength(6)
      expect(features).toMatch(/class="h-job-tabs" role="tablist"[^>]*hidden/)
      expect(features.match(/data-lightbox-item/g)).toHaveLength(5)
      expect(features).toContain(`href="/${lang}/download"`)
      expect(features).toContain("hub-start")
    })
  }
})
