const toc = document.querySelector(".toc")
const links = [...toc.querySelectorAll("a[href^='#']")]
const targets = links.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean)
const seen = new Map()
const mark = (id) => {
  links.forEach((a) => {
    const on = a.hash === `#${id}`
    a.setAttribute("aria-current", on)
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
