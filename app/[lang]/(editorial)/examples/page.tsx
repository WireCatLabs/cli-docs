import { pageMetadata } from "@/lib/seo"

// The examples page was folded into features; old links land there instead of a 404.
const titles = { en: "Features · WireCat", ru: "Возможности · WireCat", es: "Funciones · WireCat" }
const labels = {
  en: "Go to WireCat features",
  ru: "Перейти к возможностям WireCat",
  es: "Ir a las funciones de WireCat",
}

type Props = { params: Promise<{ lang: string }> }

const localeOf = (lang: string) => (lang === "ru" ? "ru" : lang === "es" ? "es" : "en")

export default async function Page({ params }: Props) {
  const { lang } = await params
  const target = `/${lang}/features`
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${target}`} />
      <main id="main">
        <p>
          <a href={target}>{labels[localeOf(lang)]}</a>
        </p>
      </main>
    </>
  )
}

export async function generateMetadata({ params }: Props) {
  const { lang } = await params
  return {
    ...pageMetadata({ lang, suffix: "/features", title: titles[localeOf(lang)], description: labels[localeOf(lang)] }),
    robots: { index: false, follow: true },
  }
}
