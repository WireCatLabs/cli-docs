import { ViewTransition } from "react"
import { preload } from "react-dom"
import { HomeProvider } from "@/components/home-provider"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { blogPaths } from "@/lib/blog"
import en from "@/lib/editorial/en.json"
import es from "@/lib/editorial/es.json"
import ru from "@/lib/editorial/ru.json"
import { landingFonts } from "@/lib/landing-fonts"
import "@/lib/landing/fonts.css"
import "@/lib/docs-fonts.css"
import "@/lib/editorial/editorial.css"
import "@/components/public-site.css"
import "@/components/site-palette.css"

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  for (const font of landingFonts(lang)) preload(font, { as: "font", type: "font/woff2", crossOrigin: "anonymous" })
  const content = { en, ru, es }[lang as "en" | "ru" | "es"] ?? en
  const paths = blogPaths()
  return (
    <HomeProvider>
      <div className="wirecat-editorial public-site">
        <a className="skip" href="#main">
          {lang === "ru" ? "Перейти к содержимому" : lang === "es" ? "Ir al contenido" : "Skip to content"}
        </a>
        <SiteHeader lang={lang} html={content.header} blogPaths={paths} />
        <ViewTransition update="page-fade" default="none">
          {children}
        </ViewTransition>
        <div className="wirecat-landing footer-host">
          <SiteFooter html={content.footer} blogPaths={paths} />
        </div>
      </div>
    </HomeProvider>
  )
}
