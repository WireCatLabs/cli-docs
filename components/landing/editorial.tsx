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
import { copiedInstallationTool, trackSiteEvent } from "@/lib/site-events"

const copyWords = {
  en: {
    copied: "Copied. Paste it into your agent.",
    light: "Switch to light theme",
    dark: "Switch to dark theme",
  },
  ru: {
    copied: "Скопировано. Вставьте в своего агента.",
    light: "Включить светлую тему",
    dark: "Включить темную тему",
  },
  es: {
    copied: "Copiado. Pégalo en tu agente.",
    light: "Cambiar al tema claro",
    dark: "Cambiar al tema oscuro",
  },
}
const trackedTool = (tool: string | undefined) => (tool === "tg" || tool === "wa" || tool === "max" ? tool : undefined)

/** Reviewed static HTML is committed by export-editorial; this binds the header, copy buttons, tabs and the hub. */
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
      const inline = (element: Element) => {
        const style = getComputedStyle(element)
        return Number.parseFloat(style.paddingLeft) + Number.parseFloat(style.paddingRight)
      }
      const linkWidth =
        anchors.reduce((sum, anchor) => sum + width(anchor.querySelector(".link-label") ?? anchor), 0) +
        linkGap * Math.max(0, anchors.length - 1) +
        inline(links)
      const brandWidth = width(header.querySelector(".brand"))
      // Every control but Download, wherever Download sits now; the docs header adds its search here.
      const others = [...controls.children].filter((control) => control !== download)
      const othersWidth = others.reduce(
        (sum, control) => sum + width(control.matches("details") ? control.querySelector("summary") : control),
        0,
      )
      const available = header.clientWidth - inline(header)
      const controlsWidth = othersWidth + width(download) + controlGap * others.filter((c) => width(c) > 0).length
      const collapsed = brandWidth + linkWidth + controlsWidth + gap * 2 > available
      header.classList.toggle("text-menu-collapsed", collapsed)
      const moveDownload = collapsed && brandWidth + controlsWidth + 44 + gap * 2 > available
      header.classList.toggle("download-in-menu", moveDownload)
      const parent = moveDownload ? links : controls
      if (download.parentElement !== parent) parent.append(download)
      if (!collapsed) closeMenu()
      header.dataset.fitted = ""
    }
    const headerObserver = new ResizeObserver(fitHeader)
    if (header && controls && links && download) {
      headerObserver.observe(header)
      // The docs search mounts into the controls after this runs.
      headerObserver.observe(controls)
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
    const resetCopy = (button: HTMLElement) => {
      clearTimeout(copyTimers.get(button))
      copyTimers.delete(button)
      delete button.dataset.copied
      const label = copyLabels.get(button)
      if (label == null) button.removeAttribute("aria-label")
      else button.setAttribute("aria-label", label)
    }
    const all = <T extends HTMLElement>(selector: string) => Array.from(root.querySelectorAll<T>(selector))
    const surface = (element: Element) =>
      element.closest(".footer-host")
        ? ("footer" as const)
        : element.closest(".site-header")
          ? ("header" as const)
          : element.closest(".hub-start")
            ? ("closing" as const)
            : ("hero" as const)
    for (const button of all<HTMLButtonElement>("[data-copy]")) {
      prepareInstallationButton(button)
      copyLabels.set(button, button.getAttribute("aria-label"))
    }
    for (const code of all<HTMLElement>("pre,code")) if (!code.closest("[data-pick]")) code.tabIndex = 0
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
            const tool = copiedInstallationTool(button.dataset.copy)
            if (tool) trackSiteEvent("installation_command_copy", { tool, locale: lang, surface: surface(button) })
            // A ready first request searches through WireCat as a whole, not one tool.
            if (button.matches(".h-prompt-copy"))
              trackSiteEvent("first_prompt_copy", { tool: "wcat", locale: lang, surface: surface(button) })
          } catch {
            if (!signal.aborted) notifyCopyFeedback(false)
          }
        }
        if (button.matches('[role="tab"]')) selectTab(button)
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
    bindDisclosureMenus(root, "[data-language-switcher]", signal)
    bindScreenshotLightbox(root, downloadWords(lang).gallery, signal)
    bindHubHome(root, signal)
    return () => {
      controller.abort()
      headerObserver.disconnect()
      for (const button of copyTimers.keys()) resetCopy(button)
    }
  }, [lang, setTheme, router, html])
  return (
    <div className={`wirecat-editorial ${className ?? ""}`} ref={rootRef} dangerouslySetInnerHTML={{ __html: html }} />
  )
}
