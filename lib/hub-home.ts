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

/**
 * The particle network behind the home hero, loaded after the page is idle and never with reduced motion (the static
 * wash stays). It runs only while the hero is on screen and the tab is visible; `is-live` also drives the heading
 * shine. Veils of page colour sit under each text block so muted text keeps its contrast.
 */
function bindHeroBackground(hero: HTMLElement, signal: AbortSignal) {
  const html = document.documentElement
  const reduce = matchMedia("(prefers-reduced-motion: reduce)")
  const layer = document.createElement("div")
  layer.className = "h-bg"
  layer.setAttribute("aria-hidden", "true")
  layer.innerHTML =
    '<div class="h-bg-wash"><i></i><i></i><i></i></div><div class="h-bg-stage"></div><div class="h-bg-veil"></div>'
  hero.prepend(layer)
  const veil = layer.querySelector<HTMLElement>(".h-bg-veil") as HTMLElement
  let stage = layer.querySelector<HTMLElement>(".h-bg-stage") as HTMLElement
  let container: { pause(): void; play(): void; destroy(): void } | undefined
  let token = 0
  let onScreen = true
  let mobile = false
  let dark = html.classList.contains("dark")

  const measure = () => {
    layer.style.height = `${hero.getBoundingClientRect().height + 140}px`
    mobile = html.clientWidth < 760
    const origin = layer.getBoundingClientRect()
    veil.replaceChildren(
      ...[...hero.querySelectorAll(":scope > div > :is(h1, .h-sub, .h-needs, .h-actions, .h-trust)")].map((text) => {
        const r = text.getBoundingClientRect()
        const patch = document.createElement("span")
        Object.assign(patch.style, {
          left: `${r.left - origin.left}px`,
          top: `${r.top - origin.top}px`,
          width: `${r.width}px`,
          height: `${r.height}px`,
        })
        return patch
      }),
    )
  }

  const run = () => {
    const live = onScreen && !document.hidden && !reduce.matches
    hero.classList.toggle("is-live", live)
    if (live) container?.play()
    else container?.pause()
  }

  const mount = async () => {
    const mine = ++token
    container?.destroy()
    container = undefined
    layer.classList.remove("is-ready")
    const fresh = document.createElement("div")
    fresh.className = "h-bg-stage"
    stage.replaceWith(fresh)
    stage = fresh
    measure()
    if (reduce.matches) return run()
    try {
      const { mountParticles } = await import("./hero-particles")
      const made = await mountParticles(stage, dark, mobile)
      if (mine !== token || signal.aborted) return made?.destroy()
      container = made
      layer.classList.add("is-ready")
    } catch {
      // The static wash under the stage is the fallback.
    }
    run()
  }

  let resizeTimer = 0
  const resized = new ResizeObserver(() => {
    clearTimeout(resizeTimer)
    resizeTimer = window.setTimeout(() => {
      const wasMobile = mobile
      measure()
      if (wasMobile !== mobile) void mount()
    }, 150)
  })
  resized.observe(hero)
  const seen = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting
    run()
  })
  seen.observe(layer)
  const themed = new MutationObserver(() => {
    if (html.classList.contains("dark") === dark) return
    dark = !dark
    void mount()
  })
  themed.observe(html, { attributes: true, attributeFilter: ["class"] })
  document.addEventListener("visibilitychange", run, { signal })
  reduce.addEventListener("change", () => void mount(), { signal })

  const idle = window.requestIdleCallback ?? ((done: () => void) => window.setTimeout(done, 200))
  idle(() => {
    if (!signal.aborted) void mount()
  })
  signal.addEventListener("abort", () => {
    token++
    clearTimeout(resizeTimer)
    resized.disconnect()
    seen.disconnect()
    themed.disconnect()
    container?.destroy()
    layer.remove()
    hero.classList.remove("is-live")
  })
}

/**
 * The worked answer on the home plays once as a dialog when it scrolls into view: the question types in, the agent
 * searches, the sources light up, the answer and its messages appear. Same pacing as the previous home's agent window
 * (components/landing/agent-app.tsx). Reduced motion and no script keep the final, static card.
 */
function bindLiveAnswer(card: HTMLElement, signal: AbortSignal) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)")
  if (reduce.matches) return
  const question = card.querySelector<HTMLElement>(".h-q")
  const replay = card.querySelector<HTMLButtonElement>("[data-replay]")
  if (!question || !replay) return
  const steps = [...card.querySelectorAll<HTMLElement>(".h-timeline > li")]
  const chips = [...card.querySelectorAll<HTMLElement>(".h-chip")]
  const sources = [...card.querySelectorAll<HTMLElement>(".h-srcs > li")]
  const full = question.textContent ?? ""
  const typed = document.createElement("span")
  const rest = document.createElement("span")
  rest.className = "h-q-rest"
  question.replaceChildren(typed, rest)
  let timers: number[] = []
  const show = (count: number) => {
    typed.textContent = full.slice(0, count)
    rest.textContent = full.slice(count)
  }
  const stop = () => {
    for (const timer of timers) clearTimeout(timer)
    timers = []
  }
  const ready = () => {
    stop()
    show(0)
    for (const node of [...steps, ...chips, ...sources]) node.classList.remove("is-on")
    card.classList.add("is-live")
    replay.hidden = true
  }
  const play = () => {
    ready()
    let at = 120
    const later = (delay: number, act: () => void) => {
      at += delay
      timers.push(window.setTimeout(act, at))
    }
    // About 1.1 s for the whole question in any language.
    const tick = Math.min(28, 1100 / Math.max(1, full.length))
    for (let count = 1; count <= full.length; count++) later(tick, () => show(count))
    later(300, () => steps[0]?.classList.add("is-on"))
    later(350, () => steps[1]?.classList.add("is-on"))
    for (const chip of chips) later(150, () => chip.classList.add("is-on"))
    later(500, () => steps[2]?.classList.add("is-on"))
    for (const source of sources) later(100, () => source.classList.add("is-on"))
    later(200, () => {
      card.classList.remove("is-live")
      replay.hidden = false
    })
  }
  const finish = () => {
    stop()
    seen.disconnect()
    show(full.length)
    for (const node of [...steps, ...chips, ...sources]) node.classList.add("is-on")
    card.classList.remove("is-live")
    replay.hidden = false
  }
  ready()
  // A ratio threshold never fires when the card is taller than the screen on a phone, so the top edge decides.
  const seen = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return
      seen.disconnect()
      play()
    },
    { rootMargin: "0px 0px -12% 0px" },
  )
  seen.observe(card)
  replay.addEventListener("click", () => (reduce.matches ? finish() : play()), { signal })
  reduce.addEventListener("change", () => reduce.matches && finish(), { signal })
  signal.addEventListener("abort", () => {
    stop()
    seen.disconnect()
    card.classList.remove("is-live")
    question.textContent = full
  })
}

// Containers whose items rise one after another instead of as one piece.
const revealGroups =
  ".h-ask-cols, .h-flow, .h-drows, .h-more-row, .h-try-grid, .h-desk, .h-cmp, .h-gal, .h-faq, .h-ctl, .h-anat"

/**
 * Blocks below the first screen rise in once as they scroll into view. The hidden state is added here, never in the
 * HTML, so the page reads in full without script, with reduced motion and for anything already on screen.
 */
function bindReveals(root: HTMLElement, signal: AbortSignal) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return
  const items = [...root.querySelectorAll<HTMLElement>(".hub-home section.h-block")].flatMap((section) =>
    [...section.children].flatMap((child) => (child.matches(revealGroups) ? [...child.children] : [child])),
  )
  const below = items.filter((item): item is HTMLElement => {
    return item instanceof HTMLElement && item.getBoundingClientRect().top > innerHeight
  })
  const done = (item: HTMLElement) => {
    item.classList.remove("h-rv", "is-in")
    item.style.removeProperty("--h-rv-delay")
  }
  const seen = new IntersectionObserver(
    (entries) => {
      const shown = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target as HTMLElement)
      shown.forEach((item, index) => {
        seen.unobserve(item)
        item.style.setProperty("--h-rv-delay", `${Math.min(index, 4) * 70}ms`)
        item.classList.add("is-in")
        // Dropping the classes afterwards gives the element back its own hover transitions.
        window.setTimeout(() => done(item), 450 + Math.min(index, 4) * 70 + 50)
      })
    },
    { rootMargin: "0px 0px -8% 0px" },
  )
  for (const item of below) {
    item.classList.add("h-rv")
    seen.observe(item)
  }
  signal.addEventListener("abort", () => {
    seen.disconnect()
    for (const item of below) done(item)
  })
}

/** Behaviour of the h1-hub home and the features page that their static HTML cannot carry. */
export function bindHubHome(root: HTMLElement, signal: AbortSignal) {
  for (const inst of root.querySelectorAll<HTMLElement>("[data-inst]")) bindToolPicker(inst, signal)
  for (const jobs of root.querySelectorAll<HTMLElement>("[data-jobs]")) bindJobs(jobs, root, signal)
  for (const toc of root.querySelectorAll<HTMLElement>(".h-toc")) bindToc(toc, root, signal)
  for (const hero of root.querySelectorAll<HTMLElement>(".hub-home .h-hero")) bindHeroBackground(hero, signal)
  for (const card of root.querySelectorAll<HTMLElement>(".hub-home [data-live]")) bindLiveAnswer(card, signal)
  bindReveals(root, signal)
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
