import { ArrowRight, Lightbulb, Mail, MessageCircle } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { PageColumns, PageIntro, PageShell } from "@/components/page-shell"
import { StructuredData } from "@/components/structured-data"
import { WirecatLogo } from "@/components/wirecat-logo"
import { aboutCopy } from "@/lib/about"
import { isCommunity } from "@/lib/agent-docs"
import { i18n } from "@/lib/i18n"
import { ideasEnabled } from "@/lib/ideas/config"
import { pageMetadata, pageStructuredData, seoWords } from "@/lib/seo"
import { tools as allTools } from "@/lib/shared"
import { homePath } from "@/lib/site-routes"
import siteConfig from "@/site.config.json"
import "@/lib/landing/about.css"

type Props = { params: Promise<{ lang: string }> }
const copyFor = (lang: string) => aboutCopy[lang as keyof typeof aboutCopy] ?? aboutCopy.en

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  const words = copyFor(lang)
  return pageMetadata({ lang, suffix: "/about", title: words.title, description: words.intro })
}

export default async function AboutPage({ params }: Props) {
  const { lang } = await params
  const words = copyFor(lang)
  const [purpose, tools, future, services] = words.sections
  const external = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})
  const paragraphs = (section: typeof purpose) => section.paragraphs.map((text) => <p key={text}>{text}</p>)
  const descriptions: Record<string, string> = words.toolDescriptions
  const names: Record<string, string> = { tg: "Telegram", max: "MAX", mail: words.names.mail }
  type Product = { name: string; command: string; description: string; docs: string; sources: [string, string][] }
  const tool = (command: string, name: string, repo: string, pkg: string): Product => ({
    name,
    command,
    description: descriptions[command],
    docs: `/${lang}/docs/${command}`,
    sources: [
      ["GitHub", `https://github.com/${repo}`],
      ["npm", `https://www.npmjs.com/package/${pkg}`],
    ],
  })
  // Beeline has a Russian page only, outside tools.json.
  const russianOnly =
    lang === "ru" ? [tool("beeline", "Билайн", "WireCatLabs/beeline-cli", "@wirecat/beeline-cli")] : []
  const products: Product[] = [
    ...allTools
      // MAX is named only on Russian pages.
      .filter((entry) => !isCommunity(entry) && (lang === "ru" || entry.name !== "max"))
      .map((entry) =>
        tool(entry.name, names[entry.name] ?? entry.displayName ?? entry.name, entry.repo, entry.package),
      ),
    ...russianOnly,
    {
      name: words.names.desktop,
      command: "",
      description: words.toolDescriptions.desktop,
      docs: `/${lang}/docs/desktop`,
      sources: [
        ["GitHub", "https://github.com/WireCatLabs/wirecat-desktop"],
        [words.downloadShort, `/${lang}/download`],
      ],
    },
  ]
  const contacts = () => (
    <>
      <h2 className="ps-h3">{words.contactTitle}</h2>
      <p>{words.contactText}</p>
      <div className="ps-actions about-contact-actions">
        {ideasEnabled && (
          <Link className="pill pill-secondary pill-sm" href={`/${lang}/ideas`}>
            <Lightbulb aria-hidden="true" size={16} />
            {words.ideasButton}
          </Link>
        )}
        <a className="pill pill-secondary pill-sm" href={`mailto:${siteConfig.contacts.email}`}>
          <Mail aria-hidden="true" size={16} />
          {words.emailButton}
        </a>
        <a
          className="pill pill-secondary pill-sm"
          href={siteConfig.contacts.maintainerTelegram}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle aria-hidden="true" size={16} />
          {words.telegramButton}
        </a>
      </div>
    </>
  )
  const go = (href: string, label: string, props: object = {}) => (
    <a className="animated-text-link ps-go" href={href} {...props}>
      <span className="link-label">{label}</span>
      <ArrowRight aria-hidden="true" />
    </a>
  )
  return (
    <PageShell className="wirecat-about">
      <StructuredData
        data={pageStructuredData({
          lang,
          pathname: `/${lang}/about`,
          aboutProject: true,
          title: words.title,
          description: words.intro,
          breadcrumbs: [
            { name: seoWords(lang).homeLabel, pathname: homePath(lang) },
            { name: words.title, pathname: `/${lang}/about` },
          ],
        })}
      />
      <PageIntro className="about-intro" title={words.title} lead={words.intro}>
        <p id="open-source" className="ps-note about-open-source">
          <strong>{words.openSource}</strong>
        </p>
      </PageIntro>
      <section className="ps-card about-contact-mobile" aria-label={words.contactTitle}>
        {contacts()}
      </section>
      <PageColumns
        aside={
          <aside className="about-sidebar" aria-label={words.project.title}>
            <section className="ps-card about-project-card">
              <WirecatLogo />
              <h2>{words.project.title}</h2>
              <p>{words.project.description}</p>
              <dl>
                <div>
                  <dt>{words.project.tools}</dt>
                  <dd>
                    {products.slice(0, -1).map((product, index) => (
                      <span key={product.name}>
                        {index > 0 && " · "}
                        <Link className="animated-text-link" href={product.docs}>
                          <span className="link-label">{product.name}</span>
                        </Link>
                      </span>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt>{words.project.source}</dt>
                  <dd>{go(siteConfig.github, "github.com/WireCatLabs", external(siteConfig.github))}</dd>
                </div>
                <div>
                  <dt>{words.project.license}</dt>
                  <dd>Apache 2.0</dd>
                </div>
                <div>
                  <dt>{words.project.maintainer}</dt>
                  <dd>
                    {go(
                      siteConfig.contacts.founderGithub,
                      "Viacheslav Ptsarev",
                      external(siteConfig.contacts.founderGithub),
                    )}
                  </dd>
                </div>
              </dl>
            </section>
            <section className="ps-card about-contact-desktop" aria-label={words.contactTitle}>
              {contacts()}
            </section>
            <section className="ps-card about-contribute">
              <h2>{words.project.contribute}</h2>
              <p>{words.project.contributeText}</p>
              <div className="ps-links">{go(siteConfig.github, words.project.issues, external(siteConfig.github))}</div>
            </section>
          </aside>
        }
      >
        <article aria-label={words.title}>
          <section id="purpose" className="ps-section">
            <h2>{purpose.title}</h2>
            <div className="ps-prose">
              <p>{purpose.paragraphs[0]}</p>
              <p className="ps-callout">{purpose.paragraphs[1]}</p>
            </div>
          </section>
          <section id="tools" className="ps-section">
            <h2>{tools.title}</h2>
            <div className="ps-prose">{paragraphs(tools)}</div>
            <nav className="about-tool-links" aria-label={tools.title}>
              {products.map((product) => (
                <div className="about-tool-row" key={product.name}>
                  <a
                    className="about-tool-docs animated-text-link"
                    href={product.docs}
                    aria-label={`${product.name}: ${words.docs}`}
                  >
                    <span className="link-label">{product.name}</span>
                    {product.command && <code>{product.command}</code>}
                  </a>
                  <p>{product.description}</p>
                  <span className="about-tool-sources">
                    {product.sources.map(([label, href]) => (
                      <a
                        key={label}
                        className="about-tool-source animated-text-link ps-go"
                        href={href}
                        {...external(href)}
                        aria-label={`${product.name}: ${label}`}
                      >
                        <span className="link-label">{label}</span>
                        <ArrowRight aria-hidden="true" />
                      </a>
                    ))}
                  </span>
                </div>
              ))}
            </nav>
            <div className="ps-links about-links">
              {go(`/${lang}/docs/features`, words.docs)}
              {go(`/${lang}/docs/agents`, words.agentGuide)}
              {go(`/${lang}/download`, words.download)}
              {go(`/${lang}/blog`, words.blog)}
            </div>
          </section>
          <section id="principles" className="ps-section">
            <h2>{words.principles.title}</h2>
            <ul className="ps-prose about-principles">
              {words.principles.items.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong> {item.text}
                </li>
              ))}
            </ul>
          </section>
          <section id="future" className="ps-section">
            <h2>{future.title}</h2>
            <div className="ps-prose">{paragraphs(future)}</div>
          </section>
          <section id="funding" className="ps-section">
            <h2>{services.title}</h2>
            <div className="ps-prose">{paragraphs(services)}</div>
            <div className="ps-links about-links">
              {go(
                siteConfig.contacts.maintainerTelegram,
                words.project.contact,
                external(siteConfig.contacts.maintainerTelegram),
              )}
            </div>
          </section>
        </article>
      </PageColumns>
    </PageShell>
  )
}

export function generateStaticParams() {
  return i18n.languages.map((lang) => ({ lang }))
}
