import type { Metadata } from "next"
import LandingLayout from "@/app/[lang]/(editorial)/layout"
import LocaleLayout from "@/app/[lang]/layout"
import { PageIntro, PageShell } from "@/components/page-shell"
import { homePath } from "@/lib/site-routes"
import "@/components/not-found.css"

// The export writes one 404.html for every language, so all three texts ship and the script below shows the one the
// address asks for. It sets attributes on <html>, which React leaves alone (suppressHydrationWarning).
const pickLanguage = `var l=location.pathname.split("/")[1],h=document.documentElement;if(l==="ru"||l==="es"){h.dataset.notFound=l;h.lang=l}`

const words = {
  en: {
    title: "Page not found",
    lead: "Nothing lives at this address. The page may have moved, or the link has a typo.",
    home: "Home",
    docs: "Documentation",
  },
  ru: {
    title: "Страница не найдена",
    lead: "По этому адресу ничего нет. Возможно, страницу перенесли или в ссылке опечатка.",
    home: "На главную",
    docs: "Документация",
  },
  es: {
    title: "Página no encontrada",
    lead: "En esta dirección no hay nada. Puede que la página se haya movido o que el enlace tenga un error.",
    home: "Inicio",
    docs: "Documentación",
  },
}

export const metadata: Metadata = {
  title: "Page not found · WireCat",
  robots: { index: false },
}

const params = Promise.resolve({ lang: "en" })

export default function GlobalNotFound() {
  return (
    <LocaleLayout params={params}>
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: A fixed string with nothing from the request in it. */}
      <script dangerouslySetInnerHTML={{ __html: pickLanguage }} />
      <LandingLayout params={params}>
        <PageShell className="not-found">
          {Object.entries(words).map(([lang, text]) => (
            <div key={lang} lang={lang} className="not-found-text">
              <PageIntro eyebrow="404" title={text.title} lead={text.lead}>
                <p className="ps-actions">
                  <a className="pill pill-primary" href={homePath(lang)}>
                    {text.home}
                  </a>
                  <a className="pill pill-secondary" href={`/${lang}/docs`}>
                    {text.docs}
                  </a>
                </p>
              </PageIntro>
            </div>
          ))}
        </PageShell>
      </LandingLayout>
    </LocaleLayout>
  )
}
