const toc = document.querySelector(".toc")
if (toc) {
  const links = [...toc.querySelectorAll("a[href^='#']")]
  const targets = links.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean)
  const seen = new Map()
  const mark = (id) => {
    links.forEach((a) => {
      const on = a.hash === `#${id}`
      a.setAttribute("aria-current", String(on))
      if (on && toc.scrollWidth > toc.clientWidth) toc.scrollLeft = a.offsetLeft - 18
    })
  }
  let pinned = location.hash.slice(1)
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => seen.set(e.target.id, e.isIntersecting))
    if (pinned && seen.get(pinned)) return mark(pinned)
    pinned = ""
    const first = targets.find((t) => seen.get(t.id))
    if (first) mark(first.id)
  }, { rootMargin: "-80px 0px -55% 0px" })
  targets.forEach((t) => io.observe(t))
  links.forEach((a) => a.addEventListener("click", () => { pinned = a.hash.slice(1); mark(pinned) }))
  addEventListener("hashchange", () => { pinned = location.hash.slice(1); mark(pinned) })
}

const jobs = document.querySelector("[data-jobs]")
if (jobs) {
  const list = jobs.querySelector(".job-tabs")
  const tabs = [...list.querySelectorAll("[role='tab']")]
  const panes = [...jobs.querySelectorAll(".job")]
  const wide = matchMedia("(min-width: 1101px)")
  let current = 0

  const select = (i, focus) => {
    current = i
    tabs.forEach((t, j) => {
      t.setAttribute("aria-selected", String(i === j))
      t.tabIndex = i === j ? 0 : -1
    })
    panes.forEach((p, j) => p.classList.toggle("is-on", i === j))
    if (focus) tabs[i].focus()
  }

  const apply = () => {
    const on = wide.matches
    jobs.classList.toggle("is-tabs", on)
    list.hidden = !on
    panes.forEach((p, j) => {
      p.open = on || j === 0
      if (on) {
        p.setAttribute("role", "tabpanel")
        p.setAttribute("aria-labelledby", tabs[j].id)
      } else {
        p.removeAttribute("role")
        p.removeAttribute("aria-labelledby")
      }
    })
    if (on) select(current)
  }

  tabs.forEach((t, i) => t.addEventListener("click", () => select(i)))
  list.addEventListener("keydown", (e) => {
    const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }
    if (e.key === "Home") return e.preventDefault(), select(0, true)
    if (e.key === "End") return e.preventDefault(), select(tabs.length - 1, true)
    if (!(e.key in keys)) return
    e.preventDefault()
    select((current + keys[e.key] + tabs.length) % tabs.length, true)
  })
  wide.addEventListener("change", apply)
  apply()
}
