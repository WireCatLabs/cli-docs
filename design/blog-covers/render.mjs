// node design/blog-covers/render.mjs [slug ...]
// Renders content/blog/<slug>/cover.jpg and its 800px cover-800.webp for every row of covers.json
// (or only the slugs given).
import { createRequire } from "node:module"
import { readFileSync } from "node:fs"
import { join } from "node:path"

const repo = new URL("../../", import.meta.url).pathname
const here = join(repo, "design/blog-covers/")
const req = createRequire(`${repo}package.json`)
const sharp = createRequire(req.resolve("next/package.json"))("sharp")
const { chromium } = req("@playwright/test")

const MAX_BYTES = 100 * 1024
const rows = JSON.parse(readFileSync(join(here, "covers.json"), "utf8"))
const only = process.argv.slice(2)
const todo = only.length ? rows.filter((r) => only.includes(r.slug)) : rows
if (only.length && todo.length !== only.length) throw new Error(`unknown slug in ${only.join(", ")}`)

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } })

for (const row of todo) {
  const shot = row.shot && (await crop(row.shot))
  await page.goto(`file://${here}cover.html`)
  const warnings = await page.evaluate(fill, { row, shot, art: `file://${here}art/${row.art.src}` })
  const png = await page.screenshot()
  const out = join(repo, "content/blog", row.slug, "cover.jpg")
  let quality = 82
  let jpg = await sharp(png).jpeg({ quality, mozjpeg: true }).toBuffer()
  while (jpg.length > MAX_BYTES && quality > 60) {
    quality -= 4
    jpg = await sharp(png).jpeg({ quality, mozjpeg: true }).toBuffer()
  }
  await sharp(jpg).toFile(out)
  await sharp(png).resize(800).webp({ quality: 78 }).toFile(out.replace(/\.jpg$/, "-800.webp"))
  console.log(`${row.slug} ${Math.round(jpg.length / 1024)} KB q${quality}${warnings.length ? ` WARN ${warnings}` : ""}`)
}
await browser.close()

async function crop({ file, box }) {
  const image = sharp(join(repo, file))
  const [left, top, width, height] = box ?? []
  const png = await (box ? image.extract({ left, top, width, height }) : image).png().toBuffer()
  return `data:image/png;base64,${png.toString("base64")}`
}

async function fill({ row, shot, art }) {
  const $ = (id) => document.getElementById(id)
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
  const warnings = []
  const release = row.kind === "release"
  document.body.className = release ? "lilac" : row.sky
  $("word").textContent = row.word
  $("num").textContent = row.num
  $("sub").textContent = row.sub ?? ""

  const a = row.artefact
  let box
  if (shot) {
    box = Object.assign(document.createElement("div"), { className: "shot" })
    const img = Object.assign(document.createElement("img"), { src: shot })
    box.append(img)
    $("artefact").append(box)
    await img.decode()
  } else {
    box = Object.assign(document.createElement("div"), { className: "card" })
    const body =
      a.type === "table"
        ? `<table><tr>${a.head.map((h, i) => `<th class="${i ? "n" : ""}">${esc(h)}</th>`).join("")}</tr>${a.rows
            .map(
              (r) =>
                `<tr class="${r[a.head.length] ? "hit" : ""}"><td>${esc(r[0])}</td>${r
                  .slice(1, a.head.length)
                  .map((v) => `<td class="n">${esc(v)}</td>`)
                  .join("")}</tr>`,
            )
            .join("")}</table>`
        : `<pre>${a.lines.map((l) => (l.startsWith("$ ") ? `<b>${esc(l.slice(2))}</b>` : esc(l))).join("\n")}</pre>`
    box.innerHTML = `<div class="bar"><i></i><i></i><i></i><span>${esc(a.title)}</span></div>${body}`
    if (release) Object.assign(box.style, { left: "600px", width: "920px" })
    $("artefact").append(box)
  }

  for (const font of ["700 84px Onest", "500 22px Inter", "400 24px 'JetBrains Mono'"]) {
    if (!(await document.fonts.load(font)).length) warnings.push(`font ${font}`)
  }

  const frameLeft = box.offsetLeft
  const frameHeight = box.offsetHeight
  if (box.scrollWidth > box.clientWidth + 1) warnings.push("artefact too wide")

  const pic = $("art")
  pic.src = art
  await pic.decode()
  const { x = 0, y = 0, w, at = "top", flip } = row.art
  const h = (w * pic.naturalHeight) / pic.naturalWidth
  const place = (frameTop) => {
    const anchor = { top: frameTop - h, bottom: frameTop + frameHeight - h, under: frameTop + frameHeight, side: frameTop }
    return Math.round(anchor[at] + y)
  }
  let frameTop = Math.round(Math.min(Math.max(470 - frameHeight / 2, 170), 850 - frameHeight))
  frameTop += Math.max(0, Math.min(60 - place(frameTop), 850 - frameHeight - frameTop))
  frameTop -= Math.max(0, Math.min(place(frameTop) + h - 840, frameTop - 150))
  box.style.top = `${frameTop}px`
  const top = place(frameTop)
  const left = frameLeft + x
  Object.assign(pic.style, { left: `${left}px`, top: `${top}px`, width: `${w}px`, transform: flip ? "scaleX(-1)" : "" })
  if (top < 30 || top + h > 870 || left + w > 1600) warnings.push(`art ${left},${top},${w}x${Math.round(h)}`)

  const fit = (el, room) => {
    const size = parseFloat(getComputedStyle(el).fontSize)
    if (el.scrollWidth > room) el.style.fontSize = `${Math.floor((size * room) / el.scrollWidth)}px`
  }
  for (const id of ["word", "num", "sub"]) {
    const el = $(id)
    const { top: y0, bottom: y1 } = el.getBoundingClientRect()
    const blocked = left < frameLeft && top < y1 && top + h > y0
    fit(el, (blocked ? left : frameLeft) - 88 - 40)
  }
  return warnings.join(" ")
}
