import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

for (const lang of ["en", "ru", "es"]) {
  test(`${lang}: wcat section replaces the notes page at the same address`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(`/${lang}/docs/wcat`)
    await expect(page.locator(`main a[href="/${lang}/docs/wcat/installation"]`).first()).toBeVisible()
    await expect(page.locator(`main a[href="/${lang}/docs/wcat/recipes"]`).first()).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true)
  })

  test(`${lang}: wcat installation has no messenger login guide`, async ({ page, request }) => {
    await page.goto(`/${lang}/docs/wcat/installation`)
    await expect(page.locator("main")).toContainText("npm install -g @wirecat/wirecat")
    await expect(page.locator("#agent-installation")).toHaveCount(0)
    const prefix = lang === "en" ? "" : `${lang}/`
    const markdown = await request.get(`/llms.mdx/docs/${prefix}wcat/installation/content.md`)
    expect(markdown.ok()).toBe(true)
    expect(await markdown.text()).toContain("npm install -g @wirecat/wirecat")
  })

  test(`${lang}: shared installation page links to wcat installation`, async ({ page }) => {
    await page.goto(`/${lang}/docs/installation`)
    await expect(page.locator(`main a[href="/${lang}/docs/wcat/installation"]`).first()).toBeVisible()
  })

  test(`${lang}: remote wcat guide connects from MCP navigation and retains its Markdown instructions`, async ({
    page,
    request,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(`/${lang}/docs/wcat/mcp`)
    const remote = page.locator(`main a[href="/${lang}/docs/wcat/remote"]`).first()
    await remote.focus()
    await remote.press("Enter")
    await expect(page).toHaveURL(`/${lang}/docs/wcat/remote`)
    await expect(page.locator("main h1")).toBeVisible()
    await expect(page.locator("main")).toContainText("wcat mcp revoke --json")
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true)
    const scan = await new AxeBuilder({ page })
      .include("main")
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze()
    expect(scan.violations).toEqual([])
    const prefix = lang === "en" ? "" : `${lang}/`
    const markdown = await request.get(`/llms.mdx/docs/${prefix}wcat/remote/content.md`)
    expect(markdown.ok()).toBe(true)
    expect(await markdown.text()).toContain("wcat mcp serve --http --public-url https://device.example")
  })
}
