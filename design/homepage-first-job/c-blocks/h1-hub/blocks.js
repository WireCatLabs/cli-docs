document.querySelectorAll("[data-inst]").forEach((inst) => {
  const pick = inst.querySelector("[data-pick]")
  const summary = pick.querySelector("summary")
  const current = pick.querySelector(".pick-cur")
  const cmd = inst.querySelector("[data-cmd]")
  const copy = inst.querySelector("[data-copy]")
  const done = copy.querySelector(".inst-done")
  const options = [...pick.querySelectorAll("[data-pkg]")]
  const docsLink = inst.parentElement.querySelector("[data-docs-link]")

  const choose = (option) => {
    options.forEach((o) => o.removeAttribute("aria-current"))
    option.setAttribute("aria-current", "true")
    current.replaceChildren(option.querySelector(".pick-ic").cloneNode(true), option.querySelector(".pick-nm").cloneNode(true))
    cmd.textContent = `npm i -g @wirecat/${option.dataset.pkg}`
    if (docsLink) {
      docsLink.textContent = `@wirecat/${option.dataset.pkg}`
      docsLink.href = docsLink.getAttribute("href").replace(/[^/]+$/, option.dataset.docs)
    }
    pick.open = false
    summary.focus()
  }

  options.forEach((option) => option.addEventListener("click", () => choose(option)))
  pick.addEventListener("toggle", () => {
    if (pick.open) (options.find((o) => o.hasAttribute("aria-current")) || options[0]).focus()
  })
  pick.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && pick.open) {
      pick.open = false
      summary.focus()
      return
    }
    if (!pick.open || !["ArrowDown", "ArrowUp"].includes(e.key)) return
    e.preventDefault()
    const i = options.indexOf(document.activeElement)
    const next = e.key === "ArrowDown" ? Math.min(i + 1, options.length - 1) : Math.max(i - 1, 0)
    options[next].focus()
  })
  document.addEventListener("click", (e) => { if (!pick.contains(e.target)) pick.open = false })

  if (!navigator.clipboard) return
  copy.hidden = false
  let timer
  copy.addEventListener("click", async () => {
    await navigator.clipboard.writeText(cmd.textContent)
    copy.classList.add("is-done")
    done.textContent = inst.dataset.copiedText
    clearTimeout(timer)
    timer = setTimeout(() => {
      copy.classList.remove("is-done")
      done.textContent = ""
    }, 1600)
  })
})

document.querySelectorAll('.hub-src[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => {
    const target = document.querySelector(link.getAttribute("href"))
    if (target instanceof HTMLDetailsElement) target.open = true
  })
})

document.querySelectorAll("[data-lightbox]").forEach((group) => {
  const frames = [...group.querySelectorAll(".shot-frame")]
  if (!frames.length || typeof HTMLDialogElement !== "function") return
  const t = group.dataset
  const icon = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`
  const box = document.createElement("dialog")
  box.className = "lb"
  box.setAttribute("aria-label", t.lbLabel)
  box.innerHTML = `
    <figure class="lb-fig">
      <img class="lb-img" alt="">
      <figcaption class="lb-cap"><span class="lb-text"></span><span class="lb-count" aria-hidden="true"></span></figcaption>
    </figure>
    <button type="button" class="lb-btn lb-close" aria-label="${t.lbClose}">${icon("M6 6l12 12M18 6 6 18")}</button>
    <button type="button" class="lb-btn lb-prev" aria-label="${t.lbPrev}">${icon("m15 6-6 6 6 6")}</button>
    <button type="button" class="lb-btn lb-next" aria-label="${t.lbNext}">${icon("m9 6 6 6-6 6")}</button>`
  document.body.append(box)
  const img = box.querySelector(".lb-img")
  const text = box.querySelector(".lb-text")
  const count = box.querySelector(".lb-count")
  const prev = box.querySelector(".lb-prev")
  const next = box.querySelector(".lb-next")
  const close = box.querySelector(".lb-close")
  const reduced = matchMedia("(prefers-reduced-motion: reduce)")
  let index = 0
  let opener = null

  const show = (i) => {
    index = (i + frames.length) % frames.length
    const source = frames[index].querySelector("img")
    img.src = source.currentSrc || frames[index].href
    img.alt = source.alt
    text.textContent = frames[index].closest("figure").querySelector("figcaption")?.textContent || ""
    count.textContent = frames.length > 1 ? `${index + 1} / ${frames.length}` : ""
  }
  const open = (i) => {
    opener = document.activeElement
    show(i)
    prev.hidden = next.hidden = frames.length < 2
    document.documentElement.classList.add("lb-lock")
    box.classList.remove("is-closing")
    box.showModal()
    close.focus()
  }
  const finish = () => {
    box.close()
    box.classList.remove("is-closing")
    document.documentElement.classList.remove("lb-lock")
    opener?.focus()
  }
  const shut = () => {
    if (!box.open || box.classList.contains("is-closing")) return
    if (reduced.matches) return finish()
    box.classList.add("is-closing")
    setTimeout(finish, 180)
  }

  frames.forEach((frame, i) => frame.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    open(i)
  }))
  prev.addEventListener("click", () => show(index - 1))
  next.addEventListener("click", () => show(index + 1))
  close.addEventListener("click", shut)
  box.addEventListener("cancel", (e) => { e.preventDefault(); shut() })
  box.addEventListener("click", (e) => { if (e.target === box || e.target.classList.contains("lb-fig")) shut() })
  box.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" && frames.length > 1) show(index - 1)
    else if (e.key === "ArrowRight" && frames.length > 1) show(index + 1)
    else if (e.key === "Tab") {
      const items = [...box.querySelectorAll("button:not([hidden])")]
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
  })
  let startX = 0
  let startY = 0
  box.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX
    startY = e.touches[0].clientY
  }, { passive: true })
  box.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - startX
    const dy = e.changedTouches[0].clientY - startY
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) && frames.length > 1) show(index + (dx < 0 ? 1 : -1))
    else if (dy > 80 && Math.abs(dy) > Math.abs(dx)) shut()
  })
})

const hubFlow = () => {
  const sources = [...document.querySelectorAll(".hub-lines.l-s path:not(.flow)")]
  const agents = [...document.querySelectorAll(".hub-lines.l-a path:not(.flow)")]
  const add = (path, delay) => {
    const flow = path.cloneNode()
    flow.classList.add("flow")
    flow.style.setProperty("--fd", `${delay.toFixed(2)}s`)
    path.after(flow)
  }
  sources.forEach((path, i) => add(path, 1 + i * 1.4))
  agents.forEach((path, i) => add(path, 2.6 + ((i * 3) % agents.length) * 0.8))
}
hubFlow()
