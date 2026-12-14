"use client"

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "fumadocs-ui/components/ui/collapsible"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "fumadocs-ui/components/ui/tabs"
import { ArrowRight, ChevronDown, Download, X } from "lucide-react"
import Link from "next/link"
import { Fragment, type ReactNode, useEffect, useId, useLayoutEffect, useRef, useState } from "react"
import { DesktopGallery } from "@/components/desktop-gallery"
import { PageIntro } from "@/components/page-shell"
import { CopyText } from "@/components/text-snippet"
import {
  type DesktopFile,
  type DesktopRelease,
  detectOs,
  fetchReleases,
  type Platform,
  releasesPage,
} from "@/lib/desktop-releases"
import { appimageCommands, downloadWords, sourceLinks } from "@/lib/download"

const platforms: Platform[] = ["macos", "windows", "linux"]
type SetupFrom = "primary" | "choice" | "other"

function rich(text: string): ReactNode {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/).map((part, index) => {
    const key = `${index}-${part}`
    if (part.startsWith("`")) return <code key={key}>{part.slice(1, -1)}</code>
    if (part.startsWith("**")) return <strong key={key}>{part.slice(2, -2)}</strong>
    return <Fragment key={key}>{part}</Fragment>
  })
}

function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="animated-text-link ps-go" href={href} target="_blank" rel="noopener noreferrer">
      <span className="link-label">{children}</span>
      <ArrowRight aria-hidden="true" />
    </a>
  )
}

function AppImageSetup({
  lang,
  file,
  started,
  onHide,
}: {
  lang: string
  file: string
  started: boolean
  onHide: () => void
}) {
  const words = downloadWords(lang).appimageSetup
  const links = sourceLinks(lang)
  const title = useId()
  const helper = (href: string, name: string, text: string) => (
    <li>
      <a className="animated-text-link" href={href} target="_blank" rel="noopener noreferrer">
        <span className="link-label">{name}</span>
      </a>{" "}
      {text}
    </li>
  )
  return (
    <section className="download-setup" aria-labelledby={title}>
      <div className="download-setup-body">
        <div className="download-setup-head">
          <h3 id={title}>{words.title}</h3>
          <button type="button" className="download-setup-hide" onClick={onHide} aria-label={words.hide}>
            <X aria-hidden="true" />
          </button>
        </div>
        <p>{started ? `${words.started} ${words.intro}` : words.intro}</p>
        <ol>
          {words.steps.map((step) => (
            <li key={step}>{rich(step)}</li>
          ))}
        </ol>
        <p className="download-setup-label">{words.helpers}</p>
        <ul className="download-setup-helpers">
          {helper(links.gearLever, "Gear Lever", words.gearLever)}
          {helper(links.appImageLauncher, "AppImageLauncher", words.appImageLauncher)}
        </ul>
        <p className="download-setup-label">{rich(words.terminal)}</p>
        <CopyText text={appimageCommands(file)} lang={lang} />
        <p className="download-setup-label">{words.agent}</p>
        <CopyText text={words.prompt(file)} lang={lang} kind="prompt" collapsed />
      </div>
    </section>
  )
}

export function DownloadView({ lang, initial }: { lang: string; initial: DesktopRelease[] }) {
  const words = downloadWords(lang)
  const [releases, setReleases] = useState(initial)
  const [opened, setOpened] = useState<{ from: SetupFrom; file: string } | null>(null)
  const setupFrom = opened?.from

  useEffect(() => {
    const controller = new AbortController()
    fetchReleases({ signal: controller.signal }).then((fresh) => {
      if (fresh?.length) setReleases(fresh)
    })
    return () => controller.abort()
  }, [])

  const size = (bytes: number) =>
    new Intl.NumberFormat(lang, { style: "unit", unit: "megabyte", maximumFractionDigits: 1 }).format(bytes / 1e6)
  const date = (iso: string) =>
    new Intl.DateTimeFormat(lang, { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso))
  const [latest, ...earlier] = releases
  const filesFor = (release: DesktopRelease, platform: Platform) =>
    release.files.filter((file) => file.platform === platform)

  const meta = (release: DesktopRelease, file?: DesktopFile) => (
    <p className="download-meta">
      {words.version(release.version)}
      {file ? ` · ${size(file.size)}` : ""} · {words.released(date(release.date))} ·{" "}
      <External href={release.notes}>{words.notes}</External>
    </p>
  )

  const label = (file: DesktopFile) =>
    file.arch === "arm64" ? `${words.formats[file.format].label} ARM64` : words.formats[file.format].label
  const openSetup = (file: DesktopFile, from?: SetupFrom) =>
    from && file.format === "appimage" ? () => setOpened({ from, file: file.name }) : undefined
  const archHint = (platform: Platform) =>
    platform === "linux" && <p className="download-file-note">{rich(words.linux.arch)}</p>

  // The download itself goes on; the guide only appears once the AppImage has been asked for.
  const fileLink = (file: DesktopFile, from?: SetupFrom) => (
    <a className="download-file animated-text-link" href={file.url} key={file.name} onClick={openSetup(file, from)}>
      <Download aria-hidden="true" />
      <span className="link-label">{label(file)}</span>
      <span className="download-file-note">
        {words.formats[file.format].note} · {size(file.size)}
      </span>
    </a>
  )

  const setup = opened && (
    <AppImageSetup lang={lang} file={opened.file} started onHide={() => setOpened(null)} key="setup" />
  )

  const primary = (platform: Platform) => {
    if (!latest) return null
    const [main, ...more] = filesFor(latest, platform)
    if (!main) return null
    return (
      <div className="download-primary" data-platform={platform} key={platform}>
        <a className="pill pill-primary download-button" href={main.url} onClick={openSetup(main, "primary")}>
          <Download aria-hidden="true" />
          {words.downloadFor[platform]}
        </a>
        <p className="download-format">
          {label(main)} · {words.formats[main.format].note}
        </p>
        {meta(latest, main)}
        {setupFrom === "primary" && setup}
        {more.length > 0 && (
          <div className="download-more">
            <p>{words.linuxMore}</p>
            {more.map((file) => fileLink(file, "primary"))}
            {archHint(platform)}
          </div>
        )}
      </div>
    )
  }

  return (
    <main id="main" className="ps-wrap download-page">
      <PageIntro title={words.title} lead={words.intro}>
        <p className="ps-note">{words.free}</p>
      </PageIntro>

      <div className="download-top">
        <section className="download-latest" aria-label={words.title}>
          {latest ? (
            <>
              {platforms.map(primary)}
              <div className="download-choice">
                <p className="download-mobile">{words.mobile}</p>
                <p className="download-choose">{words.choose}</p>
                <div className="download-grid">
                  {platforms.map((platform) => (
                    <section className="download-card" key={platform} aria-label={words.platforms[platform]}>
                      <h2>{words.platforms[platform]}</h2>
                      {filesFor(latest, platform).map((file) => fileLink(file, "choice"))}
                      {archHint(platform)}
                    </section>
                  ))}
                </div>
                {setupFrom === "choice" && setup}
                {meta(latest)}
              </div>
            </>
          ) : (
            <div className="download-failed">
              <p>{words.failed}</p>
              <a className="pill pill-secondary" href={releasesPage} target="_blank" rel="noopener noreferrer">
                {words.openReleases}
              </a>
            </div>
          )}
        </section>

        {latest && (
          <section className="download-other" aria-labelledby="other-systems">
            <h2 id="other-systems">{words.otherSystems}</h2>
            {platforms.map((platform) => (
              <div className="download-row" data-platform={platform} key={platform}>
                <h3>{words.platforms[platform]}</h3>
                <div>
                  {filesFor(latest, platform).map((file) => fileLink(file, "other"))}
                  {archHint(platform)}
                  {platform === "linux" && setupFrom === "other" && setup}
                </div>
              </div>
            ))}
          </section>
        )}
      </div>

      <DesktopGallery lang={lang} />

      <section className="ps-section" aria-labelledby="earlier-versions">
        <Collapsible className="download-earlier">
          <div className="download-earlier-head">
            <h2 id="earlier-versions">{words.earlierTitle}</h2>
            {earlier.length > 0 ? (
              <CollapsibleTrigger className="download-earlier-toggle">
                <ChevronDown aria-hidden="true" />
                {words.earlier(earlier.length)}
              </CollapsibleTrigger>
            ) : (
              <p>{words.earlierEmpty}</p>
            )}
            <External href={releasesPage}>{words.allReleases}</External>
          </div>
          {earlier.length > 0 && (
            <CollapsibleContent className="download-earlier-panel" keepMounted>
              <ul className="download-releases">
                {earlier.map((release) => (
                  <li className="download-release" key={release.version}>
                    <span className="download-release-version">{release.version}</span>
                    <span className="download-release-date">{date(release.date)}</span>
                    <span className="download-release-files">
                      {release.files.map((file) => (
                        <a
                          className="animated-text-link"
                          href={file.url}
                          key={file.name}
                          aria-label={`${label(file)}, ${size(file.size)}, ${words.version(release.version)}`}
                        >
                          <span className="link-label">
                            {file.format === "appimage" ? "AppImage" : `.${file.format}`}
                            {file.arch === "arm64" && " ARM64"}
                          </span>
                        </a>
                      ))}
                    </span>
                    <External href={release.notes}>{words.notes}</External>
                  </li>
                ))}
              </ul>
            </CollapsibleContent>
          )}
        </Collapsible>
      </section>

      <FirstLaunch lang={lang} latest={latest} />

      <div className="download-pair">
        <section id="updates" className="ps-section" aria-labelledby="updates-title">
          <h2 id="updates-title">{words.updates.title}</h2>
          <p>{rich(words.updates.auto)}</p>
          <p>{rich(words.updates.apt)}</p>
          <p>{rich(words.updates.packages)}</p>
        </section>

        <section id="uninstall" className="ps-section" aria-labelledby="uninstall-title">
          <h2 id="uninstall-title">{words.uninstall.title}</h2>
          <ul>
            {[words.uninstall.macos, words.uninstall.windows, words.uninstall.appimage, words.uninstall.packages].map(
              (line) => (
                <li key={line}>{rich(line)}</li>
              ),
            )}
          </ul>
          <p>{rich(words.uninstall.tools)}</p>
        </section>
      </div>

      <nav className="ps-section ps-links" aria-label={words.next.title}>
        <Link className="animated-text-link ps-go" href={`/${lang}/docs/desktop`}>
          <span className="link-label">{words.next.docs}</span>
          <ArrowRight aria-hidden="true" />
        </Link>
        <Link className="animated-text-link ps-go" href={`/${lang}/docs/installation`}>
          <span className="link-label">{words.next.terminal}</span>
          <ArrowRight aria-hidden="true" />
        </Link>
      </nav>
    </main>
  )
}

/** The first-launch tabs keep their own state, so switching the system re-renders only this section. */
function FirstLaunch({ lang, latest }: { lang: string; latest?: DesktopRelease }) {
  const words = downloadWords(lang)
  const links = sourceLinks(lang)
  const [firstLaunch, setFirstLaunch] = useState<string>("macos")
  const [tabSetup, setTabSetup] = useState(false)
  const section = useRef<HTMLElement>(null)
  const returnToHash = useRef<Platform | null>(null)

  // The inline script runs only on a full page load; after an in-site link it never runs.
  useLayoutEffect(() => {
    const wrapper = section.current?.closest<HTMLElement>(".wirecat-download")
    if (!wrapper) return
    if (!wrapper.dataset.os) wrapper.dataset.os = detectOs(navigator)
    const os = wrapper.dataset.os as Platform
    // A link to #windows or #linux has already opened its own tab.
    if (os === "macos" || !platforms.includes(os) || platforms.includes(location.hash.slice(1) as Platform)) return
    returnToHash.current = os
    setFirstLaunch(os)
  }, [])

  // The browser has already scrolled to #updates over the server's macOS panel; a taller panel would push it away.
  useLayoutEffect(() => {
    if (returnToHash.current !== firstLaunch) return
    returnToHash.current = null
    if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView()
  }, [firstLaunch])

  const x64 = (format: DesktopFile["format"]) =>
    latest?.files.find((file) => file.format === format && file.arch === "x64")
  const latestDeb = x64("deb")
  const appimage = x64("appimage")

  return (
    <section ref={section} id="first-launch" className="ps-section" aria-labelledby="first-launch-title">
      <h2 id="first-launch-title">{words.firstLaunch.title}</h2>
      <p>{rich(words.firstLaunch.intro)}</p>
      <Tabs className="download-tabs" value={firstLaunch} onValueChange={(value) => setFirstLaunch(String(value))}>
        <TabsList className="download-tablist" activateOnFocus aria-labelledby="first-launch-title">
          {platforms.map((platform) => (
            // The panels keep their platform ids for #macos links, which Base UI's generated aria-controls would miss.
            <TabsTrigger className="download-tab" value={platform} key={platform} aria-controls={platform}>
              {words.platforms[platform]}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent className="download-panel" value="macos" id="macos" keepMounted>
          <ol>
            {words.firstLaunch.macos.steps.map((step) => (
              <li key={step}>{rich(step)}</li>
            ))}
          </ol>
        </TabsContent>
        <TabsContent className="download-panel" value="windows" id="windows" keepMounted>
          <ol>
            {words.firstLaunch.windows.steps.map((step) => (
              <li key={step}>{rich(step)}</li>
            ))}
          </ol>
          <External href={links.smartScreen}>{words.firstLaunch.windows.source}</External>
          <p>{rich(words.firstLaunch.windows.smartAppControl)}</p>
          <External href={links.smartAppControl}>{words.firstLaunch.windows.smartAppSource}</External>
        </TabsContent>
        <TabsContent className="download-panel" value="linux" id="linux" keepMounted>
          <p>{words.linux.appimage}</p>
          {tabSetup && appimage ? (
            <AppImageSetup lang={lang} file={appimage.name} started={false} onHide={() => setTabSetup(false)} />
          ) : (
            appimage && (
              <button
                type="button"
                className="pill pill-secondary download-setup-open"
                onClick={() => setTabSetup(true)}
              >
                {words.linux.setup}
              </button>
            )
          )}
          <p>{rich(words.linux.fuse)}</p>
          <External href={links.fuse}>{words.linux.fuseSource}</External>
          {latestDeb && (
            <>
              <p>{rich(words.linux.deb.replace("{url}", latestDeb.url).replaceAll("{deb}", latestDeb.name))}</p>
              <p>{rich(words.linux.apt)}</p>
            </>
          )}
          <p>{rich(words.linux.rpm.replace("{rpm}", x64("rpm")?.name ?? "*.rpm"))}</p>
          <p>{rich(`${words.linux.arch} ${words.linux.archCommands}`)}</p>
        </TabsContent>
      </Tabs>
    </section>
  )
}
