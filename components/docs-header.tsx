"use client"

import { useI18n } from "fumadocs-ui/contexts/i18n"
import { useDocsLayout } from "fumadocs-ui/layouts/docs"
import { PanelLeft } from "lucide-react"
import { usePathname } from "next/navigation"
import { type ComponentProps, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { useHeaderHtml } from "@/components/docs-provider"
import { DocsSearchTrigger } from "@/components/docs-search-trigger"
import { Editorial } from "@/components/landing/editorial"
import { languageSwitcherHtml } from "@/lib/language-switcher"
import { wordsFor } from "@/lib/words"

/** The public header with Docs marked current and a place for the search before the language menu. */
function docsHeaderHtml(header: string, lang: string, pathname: string) {
  return header
    .replace(
      /<details class="language-switcher editorial-language"[\s\S]*?<\/details>/,
      languageSwitcherHtml(lang, pathname),
    )
    .replace(
      `<a class="animated-text-link" href="/${lang}/docs">`,
      `<a class="animated-text-link" href="/${lang}/docs" aria-current="page">`,
    )
    .replace(
      '<div class="public-site-controls">',
      '<div class="public-site-controls"><span class="docs-header-search"></span>',
    )
}

export function DocsHeader(props: ComponentProps<"header">) {
  const { slots } = useDocsLayout()
  const { locale } = useI18n()
  const lang = locale ?? "en"
  const ui = wordsFor(lang).navigation
  const pathname = usePathname()
  const header = useHeaderHtml()
  const html = useMemo(() => docsHeaderHtml(header, lang, pathname), [header, lang, pathname])
  const host = useRef<HTMLDivElement>(null)
  const [searchSlot, setSearchSlot] = useState<HTMLElement | null>(null)
  // The header markup is replaced on every route, and the search slot with it.
  // biome-ignore lint/correctness/useExhaustiveDependencies: `html` is what replaces the slot.
  useLayoutEffect(() => {
    setSearchSlot(host.current?.querySelector<HTMLElement>(".docs-header-search") ?? null)
  }, [html])
  useEffect(() => {
    const dismiss = (event: KeyboardEvent) => {
      if (
        event.key !== "Escape" ||
        event.defaultPrevented ||
        (event.target instanceof Element && event.target.closest('[role="dialog"], [data-language-switcher][open]'))
      )
        return
      const trigger = document.querySelector<HTMLButtonElement>(
        '#nd-subnav button[aria-controls="nd-sidebar-mobile"][aria-expanded="true"]',
      )
      if (trigger) {
        trigger.click()
        trigger.focus()
        event.preventDefault()
      }
    }
    document.addEventListener("keydown", dismiss)
    return () => document.removeEventListener("keydown", dismiss)
  }, [])

  return (
    <div
      {...(props as ComponentProps<"div">)}
      id="nd-subnav"
      className="wirecat-docs-header sticky top-0 z-40 flex h-14 items-center border-b bg-fd-background/95 backdrop-blur-sm [grid-area:header]"
    >
      <div ref={host} className="contents">
        <Editorial key={pathname} html={html} lang={lang} className="public-site docs-site-header" />
      </div>
      {searchSlot && createPortal(<DocsSearchTrigger full className="flex w-44" />, searchSlot)}
      {slots.sidebar && (
        <slots.sidebar.trigger aria-label={ui.menu} className="docs-sidebar-trigger md:hidden">
          <PanelLeft aria-hidden="true" />
        </slots.sidebar.trigger>
      )}
    </div>
  )
}
