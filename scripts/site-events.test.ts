import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import {
  copiedInstallationTool,
  enableSiteEvents,
  installerFile,
  linkDestination,
  readDepth,
  type SiteEventSink,
  trackSiteEvent,
} from "../lib/site-events"

const context = { tool: "tg" as const, locale: "en", surface: "hero" as const }
let browser: { location: { hostname: string }; wirecatEvents?: unknown[]; sessionStorage: { setItem: unknown } }
let sink: { capture: ReturnType<typeof vi.fn<SiteEventSink["capture"]>> }
beforeEach(() => {
  browser = { location: { hostname: "wirecat.dev" }, sessionStorage: { setItem: vi.fn() } }
  sink = { capture: vi.fn<SiteEventSink["capture"]>() }
  vi.stubGlobal("window", browser)
})
afterEach(() => vi.unstubAllGlobals())

describe("installation intent measurement", () => {
  it("queues before PostHog loads and delivers each action once after it is ready", () => {
    trackSiteEvent("installation_command_copy", context)
    expect(sink.capture).not.toHaveBeenCalled()
    enableSiteEvents(sink)
    enableSiteEvents(sink)
    expect(sink.capture).toHaveBeenCalledExactlyOnceWith("installation_command_copy", context, { send_instantly: true })
    trackSiteEvent("setup_guide_open", { ...context, tool: "max", locale: "es", surface: "closing" })
    expect(sink.capture).toHaveBeenLastCalledWith(
      "setup_guide_open",
      { tool: "max", locale: "es", surface: "closing" },
      { send_instantly: true },
    )
  })
  it("counts a copied first request from the start block", () => {
    enableSiteEvents(sink)
    trackSiteEvent("first_prompt_copy", { tool: "wcat", locale: "ru", surface: "closing" })
    expect(sink.capture).toHaveBeenCalledExactlyOnceWith(
      "first_prompt_copy",
      { tool: "wcat", locale: "ru", surface: "closing" },
      { send_instantly: true },
    )
  })
  it("counts a desktop download open from the header apart from the hero", () => {
    enableSiteEvents(sink)
    trackSiteEvent("desktop_download_open", { tool: "desktop", locale: "ru", surface: "header" })
    expect(sink.capture).toHaveBeenCalledExactlyOnceWith(
      "desktop_download_open",
      { tool: "desktop", locale: "ru", surface: "header" },
      { send_instantly: true },
    )
  })
  it("keeps pending actions out of browser storage, which needs consent", () => {
    trackSiteEvent("installation_command_copy", context)
    expect(browser.sessionStorage.setItem).not.toHaveBeenCalled()
    expect(browser.wirecatEvents).toHaveLength(1)
  })
  it("retains only tool, locale and surface rather than clipboard/message payloads", () => {
    enableSiteEvents(sink)
    trackSiteEvent("installation_command_copy", { ...context, clipboard: "private text" } as typeof context)
    expect(sink.capture.mock.calls[0][1]).toEqual(context)
  })
  it("does not collect local/preview activity or invalid locales", () => {
    browser.location.hostname = "localhost"
    trackSiteEvent("installation_command_copy", context)
    expect(browser.wirecatEvents).toBeUndefined()
    browser.location.hostname = "wirecat.dev"
    trackSiteEvent("installation_command_copy", { ...context, locale: "invalid" })
    expect(browser.wirecatEvents).toBeUndefined()
  })
  it("keeps tracking failures from breaking the visitor's successful action", () => {
    sink.capture.mockImplementation(() => {
      throw new Error("blocked")
    })
    enableSiteEvents(sink)
    expect(() => trackSiteEvent("installation_command_copy", context)).not.toThrow()
    expect(sink.capture).toHaveBeenCalledTimes(1)
  })
  it("recognizes the published Windows and npm installation forms", () => {
    expect(copiedInstallationTool("npm install -g @wirecat/tg-cli && tg skill install --for all")).toBe("tg")
    expect(copiedInstallationTool("npm install -g @wirecat/max-cli && max skill install --for all")).toBe("max")
    expect(copiedInstallationTool("& (...) -Tool max -Agent all")).toBe("max")
    expect(copiedInstallationTool("tg mcp config")).toBeUndefined()
  })
  it("recognizes every published tool's package, not only the messengers", () => {
    expect(copiedInstallationTool("npm install -g @wirecat/zoom-cli")).toBe("zm")
    expect(copiedInstallationTool("npm i -g @wirecat/wirecat")).toBe("wcat")
    expect(copiedInstallationTool("& (...) -Tool gcal -Agent all")).toBe("gcal")
    expect(copiedInstallationTool("npm i -g @wirecat/unknown-cli")).toBeUndefined()
    enableSiteEvents(sink)
    trackSiteEvent("installation_command_copy", { tool: "mail", locale: "en", surface: "docs" })
    trackSiteEvent("installation_command_copy", { tool: "not-a-tool", locale: "en", surface: "docs" })
    expect(sink.capture).toHaveBeenCalledExactlyOnceWith(
      "installation_command_copy",
      { tool: "mail", locale: "en", surface: "docs" },
      { send_instantly: true },
    )
  })
})

describe("downloads, outbound links and reading", () => {
  it("tells an installer file from other GitHub links", () => {
    const release = "https://github.com/WireCatLabs/wirecat-desktop/releases/download/v0.12.16/"
    expect(installerFile(new URL(`${release}WireCat_0.12.16_universal.dmg`))).toBe("dmg")
    expect(installerFile(new URL(`${release}wirecat_0.12.16_amd64.AppImage`))).toBe("appimage")
    expect(installerFile(new URL(`${release}latest.json`))).toBeUndefined()
    expect(installerFile(new URL("https://github.com/WireCatLabs/wirecat-desktop/releases"))).toBeUndefined()
  })
  it("names only the community and code destinations", () => {
    expect(linkDestination(new URL("https://github.com/WireCatLabs"))).toBe("github")
    expect(linkDestination(new URL("https://www.npmjs.com/org/wirecat"))).toBe("npm")
    expect(linkDestination(new URL("https://discord.gg/abc"))).toBe("discord")
    expect(linkDestination(new URL("https://t.me/wirecatdev"))).toBe("telegram")
    expect(linkDestination(new URL("https://example.com/page"))).toBeUndefined()
  })
  it("rounds scroll depth down to a quarter of the page", () => {
    expect([0, 0.3, 0.74, 0.99, 1, 1.4].map(readDepth)).toEqual([0, 25, 50, 75, 100, 100])
  })
  it("sends only the fields each event allows", () => {
    enableSiteEvents(sink)
    trackSiteEvent("desktop_installer_download", {
      file: "exe",
      locale: "es",
      surface: "download",
      href: "https://example.com/private",
    } as never)
    trackSiteEvent("outbound_link_open", { destination: "mastodon", locale: "en", surface: "page" } as never)
    trackSiteEvent("docs_page_read", { depth: 50, locale: "ru" })
    expect(sink.capture.mock.calls.map(([name, properties]) => [name, properties])).toEqual([
      ["desktop_installer_download", { file: "exe", locale: "es", surface: "download" }],
      ["docs_page_read", { depth: 50, locale: "ru" }],
    ])
  })
})
