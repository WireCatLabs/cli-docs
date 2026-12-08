import { expect, test } from "@playwright/test"

test("English root is complete and stable with JavaScript disabled and non-English preferences", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false, locale: "ru-RU" })
  const page = await context.newPage()
  await page.goto("/")
  await expect(page).toHaveURL(/\/$/)
  await expect(page.locator("html")).toHaveAttribute("lang", "en")
  await expect(page.locator("main h1")).toContainText(/memory for your agent/i)
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /^https:\/\/wirecat\.dev\/?$/)
  await expect(page.locator('link[hreflang="en"]')).toHaveAttribute("href", /^https:\/\/wirecat\.dev\/?$/)
  await expect(page.locator('script[src="/language.js"]')).toHaveCount(0)
  await expect(page.locator('.site-header .editorial-language .language-options a[href="/ru"]')).toHaveCount(1)
  await context.close()
})

test("English home is published only at /, and English subpages stay under /en", async ({ request }) => {
  expect((await request.get("/en", { maxRedirects: 0 })).status()).toBe(404)
  expect((await request.get("/en/docs/installation")).status()).toBe(200)
  expect((await request.get("/en/about")).status()).toBe(200)
})

test("home navigation keeps the URL clean", async ({ page }) => {
  await page.goto("/")
  await expect(page.locator(".hub-home .hub")).toBeVisible()
  await page.locator('.site-header nav a[href="/en/features"]').click()
  await page.locator(".site-header .site-brand").click()
  await expect(page).toHaveURL(/\/$/)
  await page.locator(".site-header .editorial-language summary").click()
  await page.locator('.site-header .editorial-language .language-options a[href="/ru"]').click()
  await expect(page).toHaveURL(/\/ru$/)
  await page.locator(".site-header .editorial-language summary").click()
  await page.locator('.site-header .editorial-language .language-options a[href="/"]').click()
  await expect(page).toHaveURL(/\/$/)
})

for (const lang of ["en", "ru"] as const) {
  test(`${lang}: each hub card lights only its own line and pulse`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(lang === "en" ? "/" : `/${lang}`)
    const cards = page.locator(".hub-grid :is(.hub-agent, .hub-src)[data-line]")
    await expect(cards).toHaveCount(11)
    const lit = () =>
      page.evaluate(() => {
        const wide = (path: Element, base: number) => Number.parseFloat(getComputedStyle(path).strokeWidth) > base
        const paths = [...document.querySelectorAll(".hub-lines path[data-line]")]
        return {
          lines: paths.filter((p) => !p.matches(".h-flow") && wide(p, 1.25)).map((p) => p.getAttribute("data-line")),
          pulses: paths.filter((p) => p.matches(".h-flow") && wide(p, 2.25)).map((p) => p.getAttribute("data-line")),
        }
      })
    for (const name of await cards.evaluateAll((all) => all.map((card) => card.getAttribute("data-line")))) {
      await page.locator(`.hub-grid [data-line="${name}"]:is(.hub-agent, .hub-src)`).hover()
      await expect.poll(lit).toEqual({ lines: [name], pulses: [name] })
    }
    await page.setViewportSize({ width: 390, height: 900 })
    await expect(page.locator(".hub-lines").first()).toBeHidden()
  })
}

for (const width of [1440, 390]) {
  test(`screenshot lightbox at ${width}px: side arrows, close at the top right, keys and focus stay inside`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 860 })
    await page.goto("/ru/features")
    const opener = page.locator("button[data-lightbox-item]").first()
    await opener.click()
    const dialog = page.locator("dialog.shot-lightbox[open]")
    await expect(dialog).toBeVisible()
    const box = async (selector?: string) => {
      const found = await (selector ? dialog.locator(selector) : dialog).boundingBox()
      if (!found) throw new Error(`${selector ?? "dialog"} has no box`)
      return found
    }
    const frame = await box(".desktop-shot-frame")
    const shell = await box()
    const previous = await box('.shot-lightbox-step[data-step="-1"]')
    const next = await box('.shot-lightbox-step[data-step="1"]')
    const close = await box(".shot-lightbox-close")
    const middle = frame.y + frame.height / 2
    expect(Math.abs(previous.y + previous.height / 2 - middle)).toBeLessThan(2)
    expect(Math.abs(next.y + next.height / 2 - middle)).toBeLessThan(2)
    expect(previous.x - frame.x).toBeLessThan(20)
    expect(frame.x + frame.width - (next.x + next.width)).toBeLessThan(20)
    expect(shell.x + shell.width - (close.x + close.width)).toBeLessThan(16)
    expect(close.y - shell.y).toBeLessThan(16)
    await expect(dialog).toHaveCSS("border-radius", "8px")

    const position = dialog.locator(".shot-lightbox-position")
    await expect(position).toHaveText("1 / 5")
    await page.keyboard.press("ArrowRight")
    await expect(position).toHaveText("2 / 5")
    await page.keyboard.press("ArrowLeft")
    await page.keyboard.press("ArrowLeft")
    await expect(position).toHaveText("5 / 5")
    for (let step = 0; step < 4; step++) {
      await page.keyboard.press("Tab")
      expect(await page.evaluate(() => !!document.activeElement?.closest("dialog.shot-lightbox"))).toBe(true)
    }
    await page.keyboard.press("Escape")
    await expect(dialog).toHaveCount(0)
  })
}
