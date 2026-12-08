import "../../docs.css"
import { DocsLayout } from "fumadocs-ui/layouts/docs"
import type { CSSProperties } from "react"
import { preload } from "react-dom"
import { documentationFonts } from "@/lib/docs-fonts"
import "@/lib/docs-fonts.css"
import { DocsHeader } from "@/components/docs-header"
import { DocsProvider } from "@/components/docs-provider"
import { DocsSearchTrigger } from "@/components/docs-search-trigger"
import { DocsSidebarFolder } from "@/components/docs-sidebar-folder"
import { DocsSidebarItem } from "@/components/docs-sidebar-item"
import { DocsSidebarSeparator } from "@/components/docs-sidebar-separator"
import { DocsSidebarTitle } from "@/components/docs-sidebar-title"
import { DocsLanguageSwitcher, LanguageSwitcherText } from "@/components/language-switcher"
import { PageTransition } from "@/components/page-transition"
import { SiteFooter } from "@/components/site-footer"
import { unifiedDocsTree } from "@/lib/docs-sidebar-tree"
import en from "@/lib/editorial/en.json"
import es from "@/lib/editorial/es.json"
import ru from "@/lib/editorial/ru.json"
import { baseOptions } from "@/lib/layout.shared"
import { source } from "@/lib/source"
import "@/lib/landing/fonts.css"
import "@/lib/editorial/editorial.css"
import "@/components/public-site.css"
import "@/components/site-palette.css"
import "@/lib/landing/docs-footer.css"

export default async function Layout({
  params,
  children,
}: {
  params: Promise<{ lang: string }>
  children: React.ReactNode
}) {
  const { lang } = await params
  for (const font of documentationFonts(lang))
    preload(font, { as: "font", type: "font/woff2", crossOrigin: "anonymous" })
  const options = baseOptions(lang)
  const content = { en, es, ru }[lang as "en" | "es" | "ru"] ?? en
  return (
    <DocsProvider lang={lang} header={content.header}>
      <DocsLayout
        {...options}
        tree={unifiedDocsTree(source.getPageTree(lang), lang)}
        tabs={false}
        // Fumadocs' trigger expects a mounted dialog; ours opens the deferred one, in the header and drawer.
        searchToggle={{ enabled: false }}
        slots={{
          header: DocsHeader,
          navTitle: DocsSidebarTitle,
          languageSelect: { root: DocsLanguageSwitcher, text: LanguageSwitcherText },
        }}
        sidebar={{
          banner: (
            <div className="grid gap-3 md:hidden">
              <DocsSidebarTitle className="block px-2 font-semibold" />
              <DocsSearchTrigger full className="flex w-full" />
            </div>
          ),
          components: { Item: DocsSidebarItem, Folder: DocsSidebarFolder, Separator: DocsSidebarSeparator },
        }}
        containerProps={{
          className: "wirecat-docs",
          style: {
            "--fd-header-height": "3.5rem",
            gridTemplate: "var(--wirecat-docs-grid)",
          } as CSSProperties,
        }}
      >
        <PageTransition>{children}</PageTransition>
      </DocsLayout>
      <div className="wirecat-editorial wirecat-docs-footer">
        <div className="wirecat-landing footer-host">
          <SiteFooter html={content.footer} variant="docs" />
        </div>
      </div>
    </DocsProvider>
  )
}
