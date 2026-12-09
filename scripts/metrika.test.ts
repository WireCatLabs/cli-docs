import { afterEach, describe, expect, it, vi } from "vitest"

const page = (mirror: Response | Error) => {
  const appended: { src: string }[] = []
  const window = { location: { href: "https://wirecat.dev/ru", hostname: "wirecat.dev" } } as Record<string, unknown>
  vi.stubGlobal("window", window)
  vi.stubGlobal("document", {
    referrer: "",
    createElement: () => ({}),
    head: { append: (script: { src: string }) => appended.push(script) },
  })
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => {
      if (mirror instanceof Error) throw mirror
      return mirror
    }),
  )
  return { window, appended }
}

const load = async () => {
  vi.resetModules()
  return {
    metrika: await import("../lib/metrika"),
    events: await import("../lib/site-events"),
  }
}

afterEach(() => vi.unstubAllGlobals())

describe("Yandex Metrika on the Russian copy", () => {
  it("names the counter only where the copy's file holds one", async () => {
    page(Response.json({ metrika: 113377132 }))
    expect(await (await load()).metrika.mirrorCounter()).toBe(113377132)
    page(Response.json({}))
    expect(await (await load()).metrika.mirrorCounter()).toBeUndefined()
    page(new Response("Not found", { status: 404 }))
    expect(await (await load()).metrika.mirrorCounter()).toBeUndefined()
    page(new Error("offline"))
    expect(await (await load()).metrika.mirrorCounter()).toBeUndefined()
  })
  it("counts views without session recording and sends the site's events as goals", async () => {
    const { window, appended } = page(Response.json({}))
    const { metrika, events } = await load()
    metrika.startMetrika(113377132)
    expect(appended.map((script) => script.src)).toEqual(["https://mc.yandex.ru/metrika/tag.js?id=113377132"])
    const calls = (window.ym as { a: unknown[][] }).a
    expect(calls[0]).toEqual([113377132, "init", expect.objectContaining({ defer: true, webvisor: false })])
    expect(calls[1]).toEqual([113377132, "hit", "https://wirecat.dev/ru", { referer: "" }])
    metrika.metrikaHit()
    expect(calls[2]).toEqual([113377132, "hit", "https://wirecat.dev/ru"])
    events.trackSiteEvent("desktop_installer_download", { file: "exe", locale: "ru", surface: "download" })
    expect(calls[3]).toEqual([
      113377132,
      "reachGoal",
      "desktop_installer_download",
      { file: "exe", locale: "ru", surface: "download" },
    ])
    metrika.startMetrika(113377132)
    expect(appended).toHaveLength(1)
  })
  it("asks once, and Turn off stops the counter until the visitor turns it back on", async () => {
    const { window, appended } = page(Response.json({}))
    const store = new Map<string, string>()
    window.localStorage = {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => store.set(key, value),
    }
    const { metrika } = await load()
    expect(metrika.metrikaChoice()).toBe("pending")
    metrika.chooseMetrika(113377132, false)
    expect(metrika.metrikaChoice()).toBe("denied")
    expect(window.disableYaCounter113377132).toBe(true)
    expect(appended).toEqual([])
    metrika.chooseMetrika(113377132, true)
    expect(metrika.metrikaChoice()).toBe("granted")
    expect(window.disableYaCounter113377132).toBe(false)
    expect(appended).toHaveLength(1)
  })
})
