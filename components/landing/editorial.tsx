"use client"

import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { useEffect, useRef } from "react"
import { notifyCopyFeedback } from "@/lib/copy-feedback"
import { detectOs } from "@/lib/desktop-releases"
import { bindDisclosureMenus } from "@/lib/disclosure-menus"
import { downloadWords } from "@/lib/download"
import { bindHubHome, playBrandIntro } from "@/lib/hub-home"
import { prepareInstallationButton } from "@/lib/installation-command"
import { bindScreenshotLightbox } from "@/lib/screenshot-lightbox"
import { searchDemo } from "@/lib/search-playground/engine"
import { copiedInstallationTool, trackSiteEvent } from "@/lib/site-events"
import { wordsFor } from "@/lib/words"

const copyWords = {
  en: {
    copied: "Copied. Paste it into your agent.",
    unavailable: "Select the text and copy it manually.",
    light: "Switch to light theme",
    dark: "Switch to dark theme",
    savings: "Time you could free up",
    slower: "Manual work is faster with these assumptions",
    matches: "matching messages · showing 1",
    empty: "No matches. Try a broader query.",
    invalid: "Check the query",
    file: "file",
  },
  ru: {
    copied: "Скопировано. Вставьте в своего агента.",
    unavailable: "Выделите текст и скопируйте вручную.",
    light: "Включить светлую тему",
    dark: "Включить темную тему",
    savings: "Время, которое можно сэкономить",
    slower: "При этих допущениях вручную быстрее",
    matches: "совпадений · показано 1",
    empty: "Совпадений нет. Попробуйте более широкий запрос.",
    invalid: "Проверьте запрос",
    file: "файл",
  },
  es: {
    copied: "Copiado. Pégalo en tu agente.",
    unavailable: "Selecciona el texto y cópialo manualmente.",
    light: "Cambiar al tema claro",
    dark: "Cambiar al tema oscuro",
    savings: "Tiempo que podrías ahorrar",
    slower: "Con estas suposiciones, el trabajo manual es más rápido",
    matches: "mensajes coincidentes · se muestra 1",
    empty: "No hay coincidencias. Prueba una búsqueda más amplia.",
    invalid: "Comprueba la consulta",
    file: "archivo",
  },
}
const setupPackages: Record<string, string> = {
  tg: "@wirecat/tg-cli",
  wa: "@wirecat/whatsapp-cli",
  max: "@wirecat/max-cli",
  zm: "@wirecat/zoom-cli",
  drive: "@wirecat/drive-cli",
  wcat: "@wirecat/wirecat",
  files: "@wirecat/files-cli",
}
// npm installs only `wcat-wirecat`; its first start adds `wcat`.
const firstBin: Record<string, string> = { wcat: "wcat-wirecat" }
// The general installation guide has a section for these; the others have their own installation page.
const sharedGuide = new Set(["tg", "wa", "max", "wcat", "files"])
const trackedTool = (tool: string | undefined) => (tool === "tg" || tool === "wa" || tool === "max" ? tool : undefined)
const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c)

/** Reviewed static HTML is committed by export-editorial; only fixture results are built here. */
export function Editorial({ html, lang, className }: { html: string; lang: string; className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const router = useRouter()
  const { setTheme } = useTheme()
  useEffect(() => {
    const root = rootRef.current
    if (!root || !html) return
    const words = copyWords[lang as keyof typeof copyWords] ?? copyWords.en
    const controller = new AbortController()
    const signal = controller.signal
    const header = root.querySelector<HTMLElement>(".site-header")
    const menuToggle = header?.querySelector<HTMLButtonElement>(".site-menu-toggle")
    const closeMenu = () => {
      header?.classList.remove("menu-open")
      menuToggle?.setAttribute("aria-expanded", "false")
    }
    closeMenu()
    const controls = header?.querySelector<HTMLElement>(".public-site-controls")
    const links = header?.querySelector<HTMLElement>(".public-site-menu")
    const download = controls?.querySelector<HTMLElement>(".header-download")
    playBrandIntro(header?.querySelector<HTMLElement>(".site-brand"))
    const fitHeader = () => {
      if (!header || !controls || !links || !menuToggle || !download) return
      const width = (element: Element | null | undefined) => element?.getBoundingClientRect().width ?? 0
      const gap = Number.parseFloat(getComputedStyle(header).columnGap) || 0
      const controlGap = Number.parseFloat(getComputedStyle(controls).columnGap) || 0
      const linkGap = 20
      const anchors = [...links.querySelectorAll<HTMLAnchorElement>(":scope > a:not(.header-download)")]
      const linkWidth =
        anchors.reduce((sum, anchor) => sum + width(anchor.querySelector(".link-label") ?? anchor), 0) +
        linkGap * Math.max(0, anchors.length - 1)
      const brandWidth = width(header.querySelector(".brand"))
      const languageWidth = width(controls.querySelector(".editorial-language summary"))
      const themeWidth = width(controls.querySelector(".theme-switch"))
      const downloadWidth = width(download)
      const available = header.clientWidth
      const controlsWidth = languageWidth + themeWidth + downloadWidth + controlGap * 2
      const collapsed = brandWidth + linkWidth + controlsWidth + gap * 2 > available
      header.classList.toggle("text-menu-collapsed", collapsed)
      const moveDownload = collapsed && brandWidth + controlsWidth + 44 + gap * 2 > available
      header.classList.toggle("download-in-menu", moveDownload)
      const parent = moveDownload ? links : controls
      if (download.parentElement !== parent) parent.append(download)
      if (!collapsed) closeMenu()
    }
    const headerObserver = new ResizeObserver(fitHeader)
    if (header && controls && links && download) {
      headerObserver.observe(header)
      fitHeader()
      document.fonts.ready.then(() => {
        if (!signal.aborted) fitHeader()
      })
    }
    menuToggle?.addEventListener(
      "click",
      () => {
        const open = header?.classList.toggle("menu-open") ?? false
        menuToggle.setAttribute("aria-expanded", String(open))
      },
      { signal },
    )
    document.addEventListener(
      "keydown",
      (event) => {
        if (
          event.key === "Escape" &&
          header?.classList.contains("menu-open") &&
          !(event.target instanceof Element && event.target.closest("[data-language-switcher][open]"))
        ) {
          closeMenu()
          menuToggle?.focus()
        }
      },
      { signal },
    )
    document.addEventListener(
      "click",
      (event) => {
        if (event.target instanceof Node && header && !header.contains(event.target)) closeMenu()
      },
      { signal },
    )
    const copyTimers = new Map<HTMLElement, ReturnType<typeof setTimeout>>()
    const copyLabels = new Map<HTMLElement, string | null>()
    const scrollFrames = new Map<HTMLElement, number>()
    const reveals = new Set<Animation>()
    const cancelScroll = (scene: HTMLElement) => {
      const frame = scrollFrames.get(scene)
      if (frame !== undefined) cancelAnimationFrame(frame)
      scrollFrames.delete(scene)
    }
    const interruptScroll = (event: Event) => {
      if (!(event.target instanceof Element)) return
      const scene = event.target.closest<HTMLElement>(".chat-scene")
      if (scene) cancelScroll(scene)
    }
    root.addEventListener("wheel", interruptScroll, { passive: true, signal })
    root.addEventListener("touchstart", interruptScroll, { passive: true, signal })
    root.addEventListener("keydown", interruptScroll, { signal })
    const resetCopy = (button: HTMLElement) => {
      clearTimeout(copyTimers.get(button))
      copyTimers.delete(button)
      delete button.dataset.copied
      const label = copyLabels.get(button)
      if (label == null) button.removeAttribute("aria-label")
      else button.setAttribute("aria-label", label)
    }
    const all = <T extends HTMLElement>(selector: string) => Array.from(root.querySelectorAll<T>(selector))
    const cueObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) entry.target.classList.toggle("cue-in-view", entry.isIntersecting)
    })
    for (const cue of all<HTMLElement>(".scroll-invitation, .landing5 .hero-copy h1 em")) {
      cue.classList.add("cue-observed")
      cueObserver.observe(cue)
    }
    const updateVisibility = () => root.classList.toggle("is-page-hidden", document.hidden)
    document.addEventListener("visibilitychange", updateVisibility, { signal })
    updateVisibility()
    const surface = (element: Element) =>
      element.closest(".footer-host")
        ? ("footer" as const)
        : element.closest(".site-header")
          ? ("header" as const)
          : element.closest(".setup, .hub-start")
            ? ("closing" as const)
            : ("hero" as const)
    for (const button of all<HTMLButtonElement>("[data-copy]")) {
      prepareInstallationButton(button)
      copyLabels.set(button, button.getAttribute("aria-label"))
    }
    for (const code of all<HTMLElement>("pre,code")) if (!code.closest(".cli-picker, [data-pick]")) code.tabIndex = 0
    const pickerList = (picker: Element) => picker.querySelector<HTMLElement>(".cli-picker-list")
    const pickerButton = (picker: Element) => picker.querySelector<HTMLButtonElement>(".cli-picker-button")
    const closePicker = (picker: Element, focus = false) => {
      const list = pickerList(picker)
      if (!list || list.hidden) return
      list.hidden = true
      pickerButton(picker)?.setAttribute("aria-expanded", "false")
      if (focus) pickerButton(picker)?.focus()
    }
    const openPicker = (picker: Element) => {
      const list = pickerList(picker)
      if (!list) return
      for (const other of all<HTMLElement>("[data-cli-picker]")) if (other !== picker) closePicker(other)
      list.hidden = false
      pickerButton(picker)?.setAttribute("aria-expanded", "true")
      list.querySelector<HTMLElement>('[aria-selected="true"]')?.focus()
    }
    const os = detectOs(navigator)
    if (os === "macos" || os === "windows" || os === "linux")
      for (const label of all<HTMLElement>(".connect-download-label"))
        label.textContent = downloadWords(lang).downloadFor[os]
    const selectTab = (button: HTMLElement, focus = false) => {
      const list = button.closest('[role="tablist"]')
      if (!list) return
      for (const other of Array.from(list.querySelectorAll<HTMLElement>('[role="tab"]'))) {
        const active = other === button
        other.setAttribute("aria-selected", String(active))
        other.tabIndex = active ? 0 : -1
        const panel = root.querySelector<HTMLElement>(`#${CSS.escape(other.getAttribute("aria-controls") ?? "")}`)
        if (panel) panel.hidden = !active
      }
      if (focus) button.focus()
      const choice = root.querySelector<HTMLSelectElement>("#example-choice")
      if (choice && button.dataset.walkthrough) {
        choice.value = button.dataset.walkthrough
        const url = new URL(location.href)
        url.searchParams.set("case", button.dataset.walkthrough)
        history.replaceState(null, "", url)
      }
    }
    const calculate = () => {
      if (!root.querySelector("[data-calc]")) return
      const read = (selector: string) => Math.max(0, Number(root.querySelector<HTMLInputElement>(selector)?.value) || 0)
      const volume = (key: string) => read(`[data-calc="${key}"]`)
      const timing = (key: string) => read(`[data-timing="${key}"]`)
      for (const input of all<HTMLInputElement>("[data-calc]")) {
        const output = root.querySelector<HTMLElement>(`[data-volume="${input.dataset.calc}"]`)
        if (output) output.textContent = input.value
      }
      const manual =
        (volume("messages") * timing("readSeconds") + volume("chats") * timing("contextSeconds")) / 60 +
        volume("replies") * timing("writeMinutes")
      const assisted =
        timing("summaryMinutes") +
        (volume("chats") * timing("checkContextSeconds")) / 60 +
        volume("replies") * timing("checkReplyMinutes")
      const saved = manual - assisted
      const values = {
        "saved-minutes": Math.abs(saved).toFixed(0),
        "saved-monthly": ((Math.abs(saved) * 22) / 60).toFixed(1),
        "manual-time": manual.toFixed(0),
        "agent-time": assisted.toFixed(0),
        "saving-label": saved >= 0 ? words.savings : words.slower,
      }
      for (const [id, value] of Object.entries(values)) {
        const element = root.querySelector<HTMLElement>(`#${id}`)
        if (element) element.textContent = value
      }
    }
    const search = (panel: HTMLElement) => {
      const input = panel.querySelector<HTMLTextAreaElement>("[data-mini-query]")
      const status = panel.querySelector<HTMLElement>("[data-mini-status]")
      const results = panel.querySelector<HTMLElement>("[data-mini-results]")
      if (!input || !status || !results) return
      for (const button of Array.from(panel.querySelectorAll<HTMLElement>("[data-search-preset]")))
        button.setAttribute("aria-pressed", String(button.dataset.searchPreset === input.value))
      try {
        const hits = searchDemo(input.value)
        status.textContent = hits.length ? `${hits.length} ${words.matches}` : words.empty
        results.innerHTML = hits
          .slice(0, 1)
          .map(
            ({ message }) =>
              `<div class="mini-hit"><b>${escapeHtml(message.from)} · ${escapeHtml(message.chat)}</b><p lang="en">${escapeHtml(message.text)}</p><small>${message.provider === "telegram" ? "Telegram" : "MAX"} · ${escapeHtml(message.date.slice(0, 10))}${message.has.includes("file") ? ` · ${words.file}` : ""}</small></div>`,
          )
          .join("")
        input.removeAttribute("aria-invalid")
      } catch (error) {
        status.textContent = `${words.invalid}: ${error instanceof Error ? error.message : String(error)}`
        results.innerHTML = ""
        input.setAttribute("aria-invalid", "true")
      }
    }
    root.addEventListener(
      "click",
      async (event) => {
        if (!(event.target instanceof Element)) return
        const button = event.target.closest<HTMLElement>("button,a,[role=tab]")
        if (!button || !root.contains(button)) return
        if (button.matches(".theme-switch,.theme-toggle")) {
          const dark = document.documentElement.classList.contains("dark")
          setTheme(dark ? "light" : "dark")
          button.setAttribute("aria-label", dark ? words.dark : words.light)
        }
        if (button.dataset.copy) {
          try {
            await navigator.clipboard.writeText(button.dataset.copy)
            if (signal.aborted) return
            clearTimeout(copyTimers.get(button))
            button.dataset.copied = ""
            button.setAttribute("aria-label", words.copied)
            copyTimers.set(
              button,
              setTimeout(() => resetCopy(button), 3000),
            )
            notifyCopyFeedback(true)
            const selectedProvider = button
              .closest("[data-connect]")
              ?.querySelector<HTMLElement>('[data-connect-provider][aria-selected="true"]')?.dataset.connectProvider
            const tool =
              copiedInstallationTool(button.dataset.copy) ??
              (button.matches(".copy-agent") ? trackedTool(selectedProvider) : undefined)
            if (tool) trackSiteEvent("installation_command_copy", { tool, locale: lang, surface: surface(button) })
            // A ready first request searches through WireCat as a whole, not one tool.
            if (button.matches(".h-prompt-copy"))
              trackSiteEvent("first_prompt_copy", { tool: "wcat", locale: lang, surface: surface(button) })
          } catch {
            if (!signal.aborted) notifyCopyFeedback(false)
          }
        }
        if (button.matches('[role="tab"]')) selectTab(button)
        if (button.dataset.demoProvider) {
          for (const other of all<HTMLElement>("[data-demo-provider]"))
            other.setAttribute("aria-pressed", String(other.dataset.demoProvider === button.dataset.demoProvider))
          for (const panel of all<HTMLElement>("[data-dialogue-provider]"))
            panel.hidden = panel.dataset.dialogueProvider !== button.dataset.demoProvider
        }
        if (button.matches(".cli-picker-button")) {
          const picker = button.closest("[data-cli-picker]")
          if (picker) {
            if (pickerList(picker)?.hidden) openPicker(picker)
            else closePicker(picker)
          }
        }
        if (button.dataset.connectProvider) {
          const menu = button.closest<HTMLElement>("[data-connect]")
          const tool = button.dataset.connectProvider
          const packageName = setupPackages[tool]
          if (menu && packageName) {
            for (const other of Array.from(menu.querySelectorAll<HTMLElement>("[data-connect-provider]")))
              other.setAttribute("aria-selected", String(other === button))
            const current = menu.querySelector<HTMLElement>(".cli-picker-current")
            if (current) current.innerHTML = button.innerHTML
            const picker = button.closest("[data-cli-picker]")
            if (picker) closePicker(picker, true)
            const prompt = wordsFor(lang).onboarding.prompt(tool, packageName)
            const text = menu.querySelector<HTMLElement>(".agent-prompt")
            const copy = menu.querySelector<HTMLElement>(".copy-agent")
            if (text) text.textContent = prompt
            if (copy) {
              resetCopy(copy)
              copy.dataset.copy = prompt
            }
            const command = menu.querySelector<HTMLButtonElement>(".command [data-copy]")
            if (command) {
              resetCopy(command)
              command.dataset.copy = `npm install -g ${packageName} && ${firstBin[tool] ?? tool} skill install --for all`
              prepareInstallationButton(command)
              const code = menu.querySelector<HTMLElement>(".command code")
              if (code) code.textContent = command.dataset.copy ?? ""
            }
            const guide = menu.querySelector<HTMLAnchorElement>(".connect-guide")
            if (guide)
              guide.href = sharedGuide.has(tool)
                ? `/${lang}/docs/installation#${tool}`
                : `/${lang}/docs/${tool}/installation`
          }
        }
        if (button.hasAttribute("data-reveal-next")) {
          const next = root.querySelector<HTMLElement>(`#${CSS.escape(button.getAttribute("aria-controls") ?? "")}`)
          const scene = button.closest<HTMLElement>(".chat-scene")
          if (next && scene && next.hidden) {
            cancelScroll(scene)
            const start = scene.scrollTop
            next.hidden = false
            button.setAttribute("aria-expanded", "true")
            const cue = button.closest<HTMLElement>(".scroll-invitation")
            if (cue) cue.hidden = true
            scene.scrollTop = start
            const top = Math.max(
              0,
              Math.min(
                next.getBoundingClientRect().top - scene.getBoundingClientRect().top + scene.scrollTop - 18,
                scene.scrollHeight - scene.clientHeight,
              ),
            )
            if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
              scene.scrollTop = top
              next.focus({ preventScroll: true })
            } else {
              const reveal = next.animate([{ opacity: 0 }, { opacity: 1 }], {
                duration: 280,
                delay: 100,
                easing: "cubic-bezier(.16, 1, .3, 1)",
                fill: "backwards",
              })
              reveals.add(reveal)
              reveal.addEventListener("finish", () => reveals.delete(reveal), { once: true })
              const began = performance.now()
              const duration = Math.min(480, 320 + Math.abs(top - start) / 4)
              const advance = (now: number) => {
                const progress = Math.min(1, (now - began) / duration)
                scene.scrollTop = start + (top - start) * (1 - (1 - progress) ** 3)
                if (progress < 1) scrollFrames.set(scene, requestAnimationFrame(advance))
                else {
                  scrollFrames.delete(scene)
                  next.focus({ preventScroll: true })
                }
              }
              scrollFrames.set(scene, requestAnimationFrame(advance))
            }
          }
        }
        if (button.dataset.searchPreset) {
          const panel = button.closest<HTMLElement>("[data-mini-search]")
          const input = panel?.querySelector<HTMLTextAreaElement>("[data-mini-query]")
          if (panel && input) {
            input.value = button.dataset.searchPreset
            search(panel)
          }
        }
        const guideTool = trackedTool(button instanceof HTMLAnchorElement ? button.hash.slice(1) || "tg" : undefined)
        if (button instanceof HTMLAnchorElement && /\/docs\/installation$/.test(button.pathname) && guideTool)
          trackSiteEvent("setup_guide_open", { tool: guideTool, locale: lang, surface: surface(button) })
        if (button instanceof HTMLAnchorElement && /\/download$/.test(button.pathname))
          trackSiteEvent("desktop_download_open", { tool: "desktop", locale: lang, surface: surface(button) })
        if (
          button instanceof HTMLAnchorElement &&
          button.origin === location.origin &&
          !button.target &&
          !button.hasAttribute("download") &&
          !(button.pathname === location.pathname && button.hash) &&
          !/\.(?:txt|md|json|pdf|zip|png|svg)$/.test(button.pathname) &&
          event instanceof MouseEvent &&
          event.button === 0 &&
          !event.ctrlKey &&
          !event.metaKey &&
          !event.shiftKey &&
          !event.altKey
        ) {
          event.preventDefault()
          router.push(`${button.pathname}${button.search}${button.hash}`)
        }
      },
      { signal },
    )
    root.addEventListener(
      "input",
      (event) => {
        if (!(event.target instanceof Element)) return
        if (event.target.matches("[data-calc],[data-timing]")) calculate()
        const panel = event.target.closest<HTMLElement>("[data-mini-search]")
        if (panel) search(panel)
      },
      { signal },
    )
    root.addEventListener(
      "change",
      (event) => {
        if (!(event.target instanceof HTMLSelectElement) || event.target.id !== "example-choice") return
        const chosen = all<HTMLElement>("[data-walkthrough]").find(
          (b) => b.dataset.walkthrough === (event.target as HTMLSelectElement).value,
        )
        if (chosen) selectTab(chosen)
      },
      { signal },
    )
    root.addEventListener(
      "keydown",
      (event) => {
        if (!(event.target instanceof HTMLElement)) return
        const picker = event.target.closest("[data-cli-picker]")
        if (!picker) return
        const list = pickerList(picker)
        if (!list) return
        if (event.target.matches(".cli-picker-button") && ["ArrowDown", "ArrowUp"].includes(event.key)) {
          event.preventDefault()
          openPicker(picker)
          return
        }
        if (list.hidden || !list.contains(event.target)) return
        const options = Array.from(list.querySelectorAll<HTMLElement>('[role="option"]'))
        const index = options.indexOf(event.target)
        const next =
          event.key === "ArrowDown"
            ? options[(index + 1) % options.length]
            : event.key === "ArrowUp"
              ? options[(index - 1 + options.length) % options.length]
              : event.key === "Home"
                ? options[0]
                : event.key === "End"
                  ? options.at(-1)
                  : undefined
        if (next) {
          event.preventDefault()
          next.focus()
        } else if (event.key === "Escape") {
          event.preventDefault()
          event.stopPropagation()
          closePicker(picker, true)
        } else if (event.key === "Tab") closePicker(picker)
      },
      { signal },
    )
    root.addEventListener(
      "click",
      (event) => {
        for (const picker of all<HTMLElement>("[data-cli-picker]"))
          if (!(event.target instanceof Node && picker.contains(event.target))) closePicker(picker)
      },
      { signal },
    )
    root.addEventListener(
      "keydown",
      (event) => {
        if (!(event.target instanceof HTMLElement) || event.target.getAttribute("role") !== "tab") return
        const tabs = Array.from(
          event.target.closest('[role="tablist"]')?.querySelectorAll<HTMLElement>('[role="tab"]') ?? [],
        )
        const index = tabs.indexOf(event.target)
        const offset = ["ArrowRight", "ArrowDown"].includes(event.key)
          ? 1
          : ["ArrowLeft", "ArrowUp"].includes(event.key)
            ? -1
            : 0
        const next =
          event.key === "Home"
            ? tabs[0]
            : event.key === "End"
              ? tabs.at(-1)
              : offset
                ? tabs[(index + tabs.length + offset) % tabs.length]
                : undefined
        if (next) {
          event.preventDefault()
          selectTab(next, true)
        }
      },
      { signal },
    )
    bindDisclosureMenus(root, "[data-connect],[data-language-switcher]", signal)
    bindScreenshotLightbox(root, downloadWords(lang).gallery, signal)
    bindHubHome(root, signal)
    const parameters = new URL(location.href)
    const initialScenario = all<HTMLElement>("[data-hero-case]").find(
      (b) => b.dataset.heroCase === parameters.searchParams.get("scenario"),
    )
    if (initialScenario) selectTab(initialScenario)
    const messenger = parameters.searchParams.get("messenger")
    if (messenger && messenger !== "tg")
      all<HTMLButtonElement>("[data-demo-provider]")
        .find((b) => b.dataset.demoProvider === messenger)
        ?.click()
    if (
      root.querySelector("[data-hero-case]") &&
      (parameters.searchParams.has("scenario") || parameters.searchParams.has("messenger"))
    ) {
      parameters.searchParams.delete("scenario")
      parameters.searchParams.delete("messenger")
      history.replaceState(null, "", parameters)
    }
    const chosen = new URL(location.href).searchParams.get("case")
    const example = all<HTMLElement>("[data-walkthrough]").find((b) => b.dataset.walkthrough === chosen)
    if (example) selectTab(example)
    for (const panel of all<HTMLElement>("[data-mini-search]")) search(panel)
    calculate()
    return () => {
      controller.abort()
      cueObserver.disconnect()
      headerObserver.disconnect()
      for (const scene of scrollFrames.keys()) cancelScroll(scene)
      for (const reveal of reveals) reveal.cancel()
      for (const button of copyTimers.keys()) resetCopy(button)
    }
  }, [lang, setTheme, router, html])
  return (
    <div className={`wirecat-editorial ${className ?? ""}`} ref={rootRef} dangerouslySetInnerHTML={{ __html: html }} />
  )
}
