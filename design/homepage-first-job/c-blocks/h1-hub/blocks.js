document.querySelectorAll("[data-inst]").forEach((inst) => {
  const pick = inst.querySelector("[data-pick]")
  const summary = pick.querySelector("summary")
  const current = pick.querySelector(".pick-cur")
  const cmd = inst.querySelector("[data-cmd]")
  const copy = inst.querySelector("[data-copy]")
  const done = copy.querySelector(".inst-done")
  const options = [...pick.querySelectorAll("[data-pkg]")]

  const choose = (option) => {
    options.forEach((o) => o.removeAttribute("aria-current"))
    option.setAttribute("aria-current", "true")
    current.replaceChildren(option.querySelector(".pick-ic").cloneNode(true), option.querySelector(".pick-nm").cloneNode(true))
    cmd.textContent = `npm i -g @wirecat/${option.dataset.pkg}`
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
