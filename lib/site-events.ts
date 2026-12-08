import siteConfig from "@/site.config.json"
import siteTools from "@/tools.json"

const locales = ["en", "ru", "es"] as const
const surfaces = ["hero", "header", "footer", "closing", "installation", "docs", "download", "page"] as const
const installerFiles = ["dmg", "exe", "deb", "rpm", "appimage"] as const
const destinations = ["github", "npm", "discord", "telegram"] as const
const readDepths = [0, 25, 50, 75, 100] as const
const trackedTools = new Set<string>([...siteTools.map((tool) => tool.name), "desktop"])
const toolByPackage = new Map(siteTools.map((tool) => [tool.package, tool.name]))

export type Surface = (typeof surfaces)[number]
export type InstallerFile = (typeof installerFiles)[number]
export type LinkDestination = (typeof destinations)[number]
export type InstallationEventContext = { tool: string; locale: string; surface: Surface }
type SiteEvents = {
  installation_command_copy: InstallationEventContext
  setup_guide_open: InstallationEventContext
  desktop_download_open: InstallationEventContext
  first_prompt_copy: InstallationEventContext
  desktop_installer_download: { file: InstallerFile; locale: string; surface: Surface }
  outbound_link_open: { destination: LinkDestination; locale: string; surface: Surface }
  docs_page_read: { depth: number; locale: string }
}
type SiteEventName = keyof SiteEvents
type Properties = Record<string, string | number>
type SiteEvent = { name: SiteEventName; properties: Properties }
export type SiteEventSink = {
  capture: (name: string, properties: Properties, options: { send_instantly: boolean }) => unknown
}
type TrackingWindow = Window & {
  wirecatEvents?: SiteEvent[]
  wirecatAnalytics?: SiteEventSink
}

const oneOf =
  (values: readonly unknown[]) =>
  (value: unknown): boolean =>
    values.includes(value)
const action = {
  tool: (value: unknown) => typeof value === "string" && trackedTools.has(value),
  locale: oneOf(locales),
  surface: oneOf(surfaces),
}
// Only these properties ever leave the browser, so a caller cannot send copied text or other page content.
const schemas: Record<SiteEventName, Record<string, (value: unknown) => boolean>> = {
  installation_command_copy: action,
  setup_guide_open: action,
  desktop_download_open: action,
  first_prompt_copy: action,
  desktop_installer_download: { file: oneOf(installerFiles), locale: oneOf(locales), surface: oneOf(surfaces) },
  outbound_link_open: { destination: oneOf(destinations), locale: oneOf(locales), surface: oneOf(surfaces) },
  docs_page_read: { depth: oneOf(readDepths), locale: oneOf(locales) },
}

const productionHostname = new URL(siteConfig.url).hostname

// The queue lives in memory only: before consent nothing may be written to the visitor's browser.
function eventQueue(browser: TrackingWindow): SiteEvent[] {
  browser.wirecatEvents ??= []
  return browser.wirecatEvents
}

export function flushSiteEvents(): void {
  const browser = window as TrackingWindow
  const sink = browser.wirecatAnalytics
  if (!sink) return
  for (const event of eventQueue(browser).splice(0)) {
    try {
      sink.capture(event.name, event.properties, { send_instantly: true })
    } catch {}
  }
}

function allowedProperties(name: SiteEventName, given: object): Properties | undefined {
  const values = given as Record<string, unknown>
  const fields = Object.entries(schemas[name])
  if (!fields.every(([key, valid]) => valid(values[key]))) return undefined
  return Object.fromEntries(fields.map(([key]) => [key, values[key] as string | number]))
}

export function trackSiteEvent<Name extends SiteEventName>(name: Name, properties: SiteEvents[Name]): void {
  if (typeof window === "undefined" || window.location.hostname !== productionHostname) return
  const allowed = allowedProperties(name, properties)
  if (!allowed) return
  const queue = eventQueue(window as TrackingWindow)
  if (queue.length < 50) queue.push({ name, properties: allowed })
  flushSiteEvents()
}

export function copiedInstallationTool(command: string): string | undefined {
  for (const [packageName] of command.matchAll(/@wirecat\/[a-z0-9-]+/g)) {
    const tool = toolByPackage.get(packageName)
    if (tool) return tool
  }
  const windowsTool = /-Tool ([a-z0-9]+)\b/.exec(command)?.[1]
  return windowsTool && trackedTools.has(windowsTool) ? windowsTool : undefined
}

export function installerFile(link: URL): InstallerFile | undefined {
  if (link.hostname !== "github.com" || !link.pathname.includes("/releases/download/")) return undefined
  return /\.(dmg|exe|deb|rpm|appimage)$/i.exec(link.pathname)?.[1].toLowerCase() as InstallerFile | undefined
}

export function linkDestination(link: URL): LinkDestination | undefined {
  const host = link.hostname.replace(/^www\./, "")
  if (host === "github.com") return "github"
  if (host === "npmjs.com") return "npm"
  if (host === "discord.gg" || host === "discord.com") return "discord"
  if (host === "t.me") return "telegram"
  return undefined
}

export function readDepth(seen: number): number {
  return Math.floor(Math.min(Math.max(seen, 0), 1) * 4) * 25
}

export function enableSiteEvents(sink: SiteEventSink): void {
  ;(window as TrackingWindow).wirecatAnalytics = sink
  flushSiteEvents()
}
