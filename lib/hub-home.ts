import { prepareInstallationButton } from "@/lib/installation-command"

/** The home's tool picker: the chosen tool sets the shown command, what the copy button copies and the docs link. */
function bindToolPicker(inst: HTMLElement, signal: AbortSignal) {
  const pick = inst.querySelector<HTMLDetailsElement>("[data-pick]")
  const summary = pick?.querySelector<HTMLElement>("summary")
  const current = pick?.querySelector<HTMLElement>(".h-pick-cur")
  const command = inst.querySelector<HTMLElement>("[data-cmd]")
  const copy = inst.querySelector<HTMLButtonElement>("[data-copy]")
  const docs = inst.parentElement?.querySelector<HTMLAnchorElement>("[data-docs-link]")
  if (!pick || !summary || !current || !command || !copy) return
  const options = [...pick.querySelectorAll<HTMLButtonElement>("[data-pkg]")]
  const show = () => {
    command.textContent = copy.dataset.copy ?? ""
  }
  show()
  const choose = (option: HTMLButtonElement) => {
    for (const other of options) other.removeAttribute("aria-current")
    option.setAttribute("aria-current", "true")
    const icon = option.querySelector(".h-pick-ic")
    const name = option.querySelector(".h-pick-nm")
    if (icon && name) current.replaceChildren(icon.cloneNode(true), name.cloneNode(true))
    const packageName = `@wirecat/${option.dataset.pkg}`
    copy.dataset.copy = `npm i -g ${packageName}`
    prepareInstallationButton(copy)
    show()
    if (docs) {
      docs.textContent = packageName
      docs.href = docs.pathname.replace(/[^/]+$/, option.dataset.docs ?? "")
    }
    pick.open = false
    summary.focus()
  }
  for (const option of options) option.addEventListener("click", () => choose(option), { signal })
  pick.addEventListener(
    "toggle",
    () => {
      if (pick.open) (options.find((option) => option.hasAttribute("aria-current")) ?? options[0])?.focus()
    },
    { signal },
  )
  pick.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape" && pick.open) {
        event.preventDefault()
        pick.open = false
        summary.focus()
        return
      }
      if (!pick.open || !["ArrowDown", "ArrowUp"].includes(event.key)) return
      event.preventDefault()
      const index = options.indexOf(document.activeElement as HTMLButtonElement)
      const next = event.key === "ArrowDown" ? Math.min(index + 1, options.length - 1) : Math.max(index - 1, 0)
      options[next]?.focus()
    },
    { signal },
  )
  document.addEventListener(
    "click",
    (event) => {
      if (pick.open && event.target instanceof Node && !pick.contains(event.target)) pick.open = false
    },
    { signal },
  )
}

/**
 * The features jobs: tabs from 1101px, open folds below. The shared tab handler in editorial.tsx selects a tab and
 * hides the other panes; this switches the layout and keeps unselected panes in the grid cell instead, so the
 * section keeps the height of its tallest job.
 */
function bindJobs(jobs: HTMLElement, root: HTMLElement, signal: AbortSignal) {
  const list = jobs.querySelector<HTMLElement>('[role="tablist"]')
  if (!list) return
  const tabs = [...list.querySelectorAll<HTMLElement>('[role="tab"]')]
  const panes = tabs.map((tab) =>
    jobs.querySelector<HTMLDetailsElement>(`#${CSS.escape(tab.getAttribute("aria-controls") ?? "")}`),
  )
  const wide = matchMedia("(min-width: 1101px)")
  const sync = () => {
    const tabbed = wide.matches
    jobs.classList.toggle("is-tabs", tabbed)
    list.hidden = !tabbed
    panes.forEach((pane, index) => {
      if (!pane) return
      const selected = tabs[index].getAttribute("aria-selected") === "true"
      pane.hidden = false
      pane.classList.toggle("is-off", tabbed && !selected)
      pane.open = tabbed || selected
      if (tabbed) {
        pane.setAttribute("role", "tabpanel")
        pane.setAttribute("aria-labelledby", tabs[index].id)
      } else {
        pane.removeAttribute("role")
        pane.removeAttribute("aria-labelledby")
      }
    })
  }
  wide.addEventListener("change", sync, { signal })
  // Registered after the shared handlers on the same root, so it runs once they have selected the tab.
  for (const type of ["click", "keydown"])
    root.addEventListener(
      type,
      (event) => {
        if (event.target instanceof Node && list.contains(event.target)) sync()
      },
      { signal },
    )
  sync()
}

/** The features table of contents marks the section in view and scrolls to a section smoothly. */
function bindToc(toc: HTMLElement, root: HTMLElement, signal: AbortSignal) {
  const links = [...toc.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')]
  const target = (link: HTMLAnchorElement) => root.querySelector<HTMLElement>(`#${CSS.escape(link.hash.slice(1))}`)
  const mark = (id: string) => {
    for (const link of links) {
      const current = link.hash === `#${id}`
      link.setAttribute("aria-current", String(current))
      if (current && toc.scrollWidth > toc.clientWidth) toc.scrollTo({ left: link.offsetLeft - 18 })
    }
  }
  const seen = new Map<string, boolean>()
  // A clicked section stays marked while it is in view, even when a shorter section above it is visible too.
  let pinned = location.hash.slice(1)
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) seen.set(entry.target.id, entry.isIntersecting)
      if (pinned && seen.get(pinned)) return mark(pinned)
      pinned = ""
      const first = links.map(target).find((section) => section && seen.get(section.id))
      if (first) mark(first.id)
    },
    { rootMargin: "-80px 0px -55% 0px" },
  )
  for (const link of links) {
    const section = target(link)
    if (section) observer.observe(section)
    link.addEventListener(
      "click",
      (event) => {
        pinned = link.hash.slice(1)
        mark(pinned)
        if (!section || matchMedia("(prefers-reduced-motion: reduce)").matches) return
        event.preventDefault()
        section.scrollIntoView({ behavior: "smooth" })
        history.replaceState(null, "", link.hash)
      },
      { signal },
    )
  }
  signal.addEventListener("abort", () => observer.disconnect())
}

/** Behaviour of the h1-hub home and the features page that their static HTML cannot carry. */
export function bindHubHome(root: HTMLElement, signal: AbortSignal) {
  for (const inst of root.querySelectorAll<HTMLElement>("[data-inst]")) bindToolPicker(inst, signal)
  for (const jobs of root.querySelectorAll<HTMLElement>("[data-jobs]")) bindJobs(jobs, root, signal)
  for (const toc of root.querySelectorAll<HTMLElement>(".h-toc")) bindToc(toc, root, signal)
  // A source group in the hub opens its list of tools below before the page jumps to it.
  for (const link of root.querySelectorAll<HTMLAnchorElement>('.hub-src[href^="#"]'))
    link.addEventListener(
      "click",
      () => {
        const target = root.querySelector(link.hash)
        if (target instanceof HTMLDetailsElement) target.open = true
      },
      { signal },
    )
}

let brandIntroPlayed = false

/** The header logo plays its animation once per page load; hovering replays it through CSS. */
export function playBrandIntro(brand: HTMLElement | null | undefined) {
  if (!brand || brandIntroPlayed) return
  brandIntroPlayed = true
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
  brand.classList.add("is-intro")
  setTimeout(() => brand.classList.remove("is-intro"), 1600)
}
