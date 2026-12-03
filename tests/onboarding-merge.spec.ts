import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

for (const lang of ["en", "ru", "es"] as const) {
  for (const width of [1440, 390]) {
    for (const route of ["features", "installation", ""]) {
      test(`${lang}/${route}: shared sidebar and layout at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 })
        await page.goto(`/${lang}/docs/${route}`)
        await page.evaluate(() => document.fonts.ready)
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true)
        const main = page.locator("main")
        if (route === "features") {
          await expect(main.locator("table")).toHaveCount(0)
          for (const target of ["agents", "search", "people", "wcat", "bot-api", "group-analytics", "configuration"]) {
            await expect(main.locator(`a[href^="/${lang}/docs/${target}"]`).first()).toBeVisible()
          }
        } else {
          for (const target of [
            "tg/installation",
            "max/installation",
            "wcat/installation",
            "drive/installation",
            "zm/installation",
          ]) {
            await expect(main.locator(`a[href^="/${lang}/docs/${target}"]`).first()).toBeVisible()
          }
          await expect(main.locator(".docs-term-trigger").first()).toBeEnabled()
          if (route === "installation")
            await expect(main.locator("pre").filter({ hasText: "node --version" }).first()).toBeVisible()
          else {
            // The group is "Start here"; its first page has its own name so the two labels differ.
            const title = { en: "Getting started", ru: "Начало работы", es: "Primeros pasos" }[lang]
            const heading = {
              en: "Connect your AI agent to your chats, mail and documents",
              ru: "Подключите ИИ-агента к чатам, почте и документам",
              es: "Conecta tu agente de IA a tus chats, correo y documentos",
            }[lang]
            await expect(page.getByRole("heading", { level: 1, name: heading, exact: true })).toBeVisible()
            const mobile = width === 390
            if (mobile) await page.locator('#nd-subnav button[aria-controls="nd-sidebar-mobile"]').click()
            const sidebar = page.locator(mobile ? "#nd-sidebar-mobile" : "#nd-sidebar")
            const start = sidebar.getByRole("link", { name: title, exact: true })
            await expect(start).toBeVisible()
            await expect(start).toHaveAttribute("href", `/${lang}/docs`)
            if (mobile) {
              await page.keyboard.press("Escape")
              await expect(sidebar).not.toBeVisible()
            }
            await expect(main.locator(".docs-prompt")).toHaveCount(3)
          }
        }
        const scan = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze()
        expect(scan.violations, `${route} ${width}`).toEqual([])
        if (route === "") {
          await main.locator(`a[href="/${lang}/docs/search"]`).first().click()
          await expect(page).toHaveURL(new RegExp(`/${lang}/docs/search$`))
          await expect(page.locator("main h1")).toBeVisible()
        }
      })
    }
  }

  for (const tool of ["tg", "max"]) {
    test(`${lang}/${tool}: installation deep links lead from landing to tool guides`, async ({ page }) => {
      await page.goto(lang === "en" ? "/" : `/${lang}`)
      // MAX is offered at the top of the page only in Russian; the setup section offers it everywhere.
      const menu = page.locator(tool === "max" ? ".setup [data-connect]" : ".site-header [data-connect]")
      await menu.locator(":scope > summary").click()
      await menu.locator(".cli-picker-button").click()
      await menu.locator(`[data-connect-provider="${tool}"]`).click()
      await expect(menu.locator(".agent-prompt")).toContainText(`@wirecat/${tool}-cli`)
      await expect(menu.locator(".command [data-copy]")).toHaveAttribute(
        "data-copy",
        `npm install -g @wirecat/${tool}-cli && ${tool} skill install --for all`,
      )
      await menu.locator(".connect-guide").click()
      await expect(page).toHaveURL(new RegExp(`/${lang}/docs/installation#${tool}$`))
      await expect(page.locator(`main a#${tool}`)).toHaveCount(1)
      const guide = page.locator(`main a[href="/${lang}/docs/${tool}/installation"]`).first()
      await guide.click()
      await expect(page).toHaveURL(new RegExp(`/${lang}/docs/${tool}/installation$`))
      await expect(page.locator("main")).toContainText(`@wirecat/${tool}-cli`)
      await expect(page.locator("main #log-in")).toHaveCount(1)
      await expect(page.locator("main code", { hasText: new RegExp(`^${tool} personal setup$`) }).first()).toBeVisible()
    })
  }

  test(`${lang}/wcat: the landing copies a command whose first start adds wcat`, async ({ page }) => {
    await page.goto(lang === "en" ? "/" : `/${lang}`)
    const menu = page.locator(".setup [data-connect]")
    await menu.locator(":scope > summary").click()
    await menu.locator(".cli-picker-button").click()
    await menu.locator('[data-connect-provider="wcat"]').click()
    await expect(menu.locator(".command [data-copy]")).toHaveAttribute(
      "data-copy",
      "npm install -g @wirecat/wirecat && wcat-wirecat skill install --for all",
    )
    await expect(menu.locator(".connect-guide")).toHaveAttribute("href", `/${lang}/docs/installation#wcat`)
  })

  for (const tool of ["tg", "max"])
    test(`${lang}/${tool}: installation shows every step openly and matches the Markdown guide`, async ({ page }) => {
      await page.goto(`/${lang}/docs/${tool}/installation`)
      const main = page.locator("main")
      const prompt = main.locator(".docs-prompt").first()
      await expect(prompt).toBeVisible()
      for (const id of ["install", "log-in", "connect-agent", "check", "questions", "files"])
        await expect(main.locator(`#${id}`)).toHaveCount(1)
      await expect(main.locator("article details")).toHaveCount(1)
      const md = await page.request.get(
        `/llms.mdx/docs/${lang === "en" ? "" : `${lang}/`}${tool}/installation/content.md`,
      )
      expect(md.status()).toBe(200)
      const markdown = await md.text()
      expect(markdown).toContain((await prompt.locator("code").textContent())?.trim().split("\n")[0] ?? "")
      expect(markdown).toContain(`${tool} personal setup --`)
    })

  test(`${lang}: installation deep links and common setup are readable in Markdown`, async ({ page }) => {
    const md = await page.request.get(`/llms.mdx/docs/${lang === "en" ? "" : `${lang}/`}installation/content.md`)
    expect(md.status()).toBe(200)
    const text = await md.text()
    expect(text).not.toMatch(/<(?:DocTerm|NodeSetupPrompt|Tabs|Tab|Steps|Step|Accordion)/)
    expect(text).toContain("node --version")
    expect(text).toContain("npm --version")
    expect(text).toContain("wcat")
    expect(text).toContain("tg/installation")
    expect(text).toContain("max/installation")
    expect(text).toContain("MCP")
  })
}
