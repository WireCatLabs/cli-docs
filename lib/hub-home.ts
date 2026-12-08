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

/** Behaviour of the h1-hub home that its static HTML cannot carry. */
export function bindHubHome(root: HTMLElement, signal: AbortSignal) {
  for (const inst of root.querySelectorAll<HTMLElement>("[data-inst]")) bindToolPicker(inst, signal)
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
