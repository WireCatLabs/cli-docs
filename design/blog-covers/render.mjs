// node design/blog-covers/render.mjs <slug> <version> <layout> <left,top,width,height> <screenshot with {lang}>
//   [--word <en>,<ru>,<es>] [--accent green]
// Example: node design/blog-covers/render.mjs wirecat-desktop-0-7 0.7 box 226,60,1179,656 \
//   design/desktop-screenshots/png/wirecat-contacts-dark-{lang}-1440x900.png
import { createRequire } from "node:module"
import { mkdtempSync } from "node:fs"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"
import { parseArgs } from "node:util"

const repo = new URL("../../", import.meta.url).pathname
const req = createRequire(`${repo}package.json`)
const sharp = createRequire(req.resolve("next/package.json"))("sharp")
const { chromium } = req("@playwright/test")

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { word: { type: "string" }, accent: { type: "string" } },
})
const [slug, ver, layout, cropArg, shot] = positionals
const langs = ["en", "ru", "es"]
const words = values.word ? values.word.split(",") : langs.map(() => "Desktop")
if (!shot || !["box", "bleed"].includes(layout) || words.length !== langs.length) {
  console.error(
    "usage: render.mjs <slug> <version> <box|bleed> <left,top,width,height> <screenshot with {lang}>" +
      " [--word <en>,<ru>,<es>] [--accent green]",
  )
  process.exit(1)
}
const [left, top, width, height] = cropArg.split(",").map(Number)
const tmp = mkdtempSync(join(tmpdir(), "blog-cover-"))
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } })

for (const [i, lang] of langs.entries()) {
  const row = join(tmp, `row-${lang}.png`)
  await sharp(resolve(repo, shot.replace("{lang}", lang))).extract({ left, top, width, height }).toFile(row)
  await page.goto(`file://${repo}design/blog-covers/release-card.html`)
  await page.evaluate(
    async ({ src, ver, word, accent, layout, ratio }) => {
      if (accent) document.body.className = accent
      document.getElementById("word").textContent = word
      const big = document.getElementById("ver")
      big.textContent = ver
      await document.fonts.load("700 210px Onest", ver)
      // Text longer than a version shrinks to stay clear of the screenshot.
      const range = document.createRange()
      range.selectNodeContents(big)
      const room = 420
      const wide = range.getBoundingClientRect().width
      if (wide > room) big.style.fontSize = `${Math.floor((210 * room) / wide)}px`
      const frame = document.getElementById("frame")
      frame.className = `shot ${layout}`
      // The box sits centred on the version line; bleed runs off the right and bottom edges.
      if (layout === "box") frame.style.top = `${Math.round(460 - (1000 * ratio) / 2)}px`
      document.getElementById("shot").src = src
    },
    { src: `file://${row}`, ver, word: words[i], accent: values.accent, layout, ratio: height / width },
  )
  await page.waitForFunction(() => document.getElementById("shot").complete && document.fonts.status === "loaded")
  const png = join(tmp, `cover-${lang}.png`)
  await page.screenshot({ path: png })
  const name = lang === "en" ? "cover.jpg" : `cover.${lang}.jpg`
  await sharp(png).jpeg({ quality: 82, mozjpeg: true }).toFile(join(repo, "content/blog", slug, name))
  console.log(`content/blog/${slug}/${name}`)
}
await browser.close()
