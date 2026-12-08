document.querySelectorAll("[data-tabs]").forEach((box) => {
  const tabs = [...box.querySelectorAll("[role=tab]")]
  const show = (tab, focus) => {
    tabs.forEach((t) => {
      const on = t === tab
      t.setAttribute("aria-selected", on)
      t.tabIndex = on ? 0 : -1
      document.getElementById(t.getAttribute("aria-controls")).classList.toggle("on", on)
    })
    if (focus) tab.focus()
    box.dispatchEvent(new CustomEvent("tabchange", { detail: tab }))
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => show(tab))
    tab.addEventListener("keydown", (e) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
      if (e.key === "Home") show(tabs[0], true)
      else if (e.key === "End") show(tabs[tabs.length - 1], true)
      else if (step) show(tabs[(i + step + tabs.length) % tabs.length], true)
      else return
      e.preventDefault()
    })
  })
  box.querySelectorAll("[data-next]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = tabs.find((t) => t.getAttribute("aria-controls") === btn.dataset.next)
      if (next) show(next, true)
    })
  })
  box.classList.add("is-tabs")
  show(tabs[0])
})
