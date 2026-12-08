import { FileText, ShieldCheck } from "lucide-react"
import type { ReactNode } from "react"
import { PageColumns, PageIntro, PageShell } from "@/components/page-shell"

const navWords = {
  en: { title: "Legal documents", privacy: "Privacy Policy", terms: "Terms of Service" },
  ru: { title: "Правовые документы", privacy: "Политика конфиденциальности", terms: "Условия использования" },
  es: { title: "Documentos legales", privacy: "Política de privacidad", terms: "Términos de servicio" },
}

export function LegalDocumentLayout({
  lang,
  active,
  title,
  intro,
  updated,
  children,
}: {
  lang: string
  active: "privacy" | "terms"
  title: string
  intro: string
  updated: string
  children: ReactNode
}) {
  const words = navWords[lang as keyof typeof navWords] ?? navWords.en
  return (
    <PageShell className="legal-document">
      <PageColumns
        start
        aside={
          <aside>
            <nav className="ps-nav legal-document-nav" aria-label={words.title}>
              <p>{words.title}</p>
              <a href={`/${lang}/privacy`} aria-current={active === "privacy" ? "page" : undefined}>
                <ShieldCheck aria-hidden="true" />
                <span>{words.privacy}</span>
              </a>
              <a href={`/${lang}/terms`} aria-current={active === "terms" ? "page" : undefined}>
                <FileText aria-hidden="true" />
                <span>{words.terms}</span>
              </a>
            </nav>
          </aside>
        }
      >
        <PageIntro eyebrow={updated} title={title} lead={intro} />
        <article className="ps-prose" aria-label={title}>
          {children}
          <p>
            <a href={`/llms.mdx/legal/${lang}/${active}/content.md`}>Markdown</a>
          </p>
        </article>
      </PageColumns>
    </PageShell>
  )
}
