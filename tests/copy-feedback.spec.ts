import { expect, test } from "@playwright/test"

for (const lang of ["en", "ru", "es"] as const) {
  test(`${lang}: the home's install command copies what it shows and shares the page toast`, async ({
    page,
    context,
  }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"])
    await page.goto(lang === "en" ? "/" : `/${lang}`)
    const toast = page.locator("[data-copy-feedback]")
    const copy = page.locator(".hub-start .h-inst .h-inst-copy")
    for (const tool of ["tg", "whatsapp-cli"]) {
      if (tool !== "tg") {
        await page.locator(".hub-start [data-pick] > summary").click()
        await page.locator(`.hub-start [data-pkg="${tool}"]`).click()
      }
      await copy.click()
      await expect(toast).toBeVisible()
      await expect(toast).toContainText({ en: "Copied", ru: "Скопировано", es: "Copiado" }[lang])
      const copied = await page.evaluate(() => navigator.clipboard.readText())
      expect(copied).toBe(await copy.getAttribute("data-copy"))
      await expect(page.locator(".hub-start [data-cmd]")).toHaveText(copied)
      expect(await toast.evaluate((element) => element.getBoundingClientRect().bottom <= innerHeight)).toBe(true)
    }
    await expect(toast).toBeHidden({ timeout: 4500 })
  })
}

test("failed clipboard writes show an error instead of a success toast", async ({ page }) => {
  await page.goto("/ru")
  await page.evaluate(() => {
    Object.defineProperty(navigator.clipboard, "writeText", {
      value: async () => {
        throw new Error("Clipboard denied")
      },
    })
  })
  await page.locator(".hub-start .h-inst .h-inst-copy").click()
  await expect(page.locator("[data-copy-feedback]")).toContainText("Не удалось скопировать")
  await expect(page.locator(".hub-start .h-inst .h-inst-copy")).not.toHaveAttribute("data-copied", "")
})
