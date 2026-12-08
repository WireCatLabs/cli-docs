"use client"

import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"
import { metrikaHit } from "@/lib/metrika"
import {
  copiedInstallationTool,
  installerFile,
  linkDestination,
  readDepth,
  type Surface,
  trackSiteEvent,
} from "@/lib/site-events"

const readAfterSeconds = 30
const docsPath = /\/docs(\/|$)/

function surfaceOf(element: Element): Surface {
  if (element.closest("footer, .footer-host")) return "footer"
  if (element.closest("header, .site-header")) return "header"
  if (docsPath.test(window.location.pathname)) return "docs"
  if (/\/download$/.test(window.location.pathname)) return "download"
  return "page"
}

export function SiteTracking({ lang }: { lang: string }) {
  const pathname = usePathname()

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return
      if (event.type === "auxclick" && event.button !== 1) return
      const copy = event.target.closest(".docs-code-block button[aria-live]")
      if (copy && event.type === "click") {
        const command = copy.closest(".docs-code-block")?.querySelector("pre")?.textContent ?? ""
        const tool = copiedInstallationTool(command)
        if (tool) trackSiteEvent("installation_command_copy", { tool, locale: lang, surface: "docs" })
        return
      }
      const link = event.target.closest("a[href]")
      if (!(link instanceof HTMLAnchorElement)) return
      let target: URL
      try {
        target = new URL(link.href)
      } catch {
        return
      }
      const file = installerFile(target)
      if (file) {
        trackSiteEvent("desktop_installer_download", { file, locale: lang, surface: surfaceOf(link) })
        return
      }
      const destination = linkDestination(target)
      if (destination) trackSiteEvent("outbound_link_open", { destination, locale: lang, surface: surfaceOf(link) })
    }
    document.addEventListener("click", onClick, { capture: true })
    document.addEventListener("auxclick", onClick, { capture: true })
    return () => {
      document.removeEventListener("click", onClick, { capture: true })
      document.removeEventListener("auxclick", onClick, { capture: true })
    }
  }, [lang])

  // The first page view is sent when Metrika starts; later ones on each move to another page.
  const lastPage = useRef(pathname)
  useEffect(() => {
    if (lastPage.current === pathname) return
    lastPage.current = pathname
    metrikaHit()
  }, [pathname])

  useEffect(() => {
    if (!docsPath.test(pathname)) return
    let deepest = 0
    let seconds = 0
    const measure = () => {
      const page = document.documentElement
      deepest = Math.max(deepest, (window.scrollY + window.innerHeight) / Math.max(page.scrollHeight, 1))
    }
    // Counting only time with the tab in front keeps a page left open in the background from counting as read.
    const timer = window.setInterval(() => {
      if (document.hidden) return
      seconds += 1
      if (seconds < readAfterSeconds) return
      window.clearInterval(timer)
      trackSiteEvent("docs_page_read", { depth: readDepth(deepest), locale: lang })
    }, 1000)
    measure()
    window.addEventListener("scroll", measure, { passive: true })
    return () => {
      window.clearInterval(timer)
      window.removeEventListener("scroll", measure)
    }
  }, [pathname, lang])

  return null
}
