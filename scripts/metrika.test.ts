import { afterEach, describe, expect, it, vi } from "vitest"

const page = (mirror: Response | Error) => {
  const appended: { src: string }[] = []
  const window = { location: { href: "https://wirecat.dev/ru" } } as Record<string, unknown>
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
  return import("../lib/metrika")
}

afterEach(() => vi.unstubAllGlobals())

describe("Yandex Metrika on the Russian copy", () => {
  it("loads the counter without session recording when the copy names one", async () => {
    const { window, appended } = page(Response.json({ metrika: 113377132 }))
    const metrika = await load()
    await metrika.startMetrika()
    expect(appended.map((script) => script.src)).toEqual(["https://mc.yandex.ru/metrika/tag.js?id=113377132"])
    const calls = (window.ym as { a: unknown[][] }).a
    expect(calls[0]).toEqual([113377132, "init", expect.objectContaining({ defer: true, webvisor: false })])
    expect(calls[1]).toEqual([113377132, "hit", "https://wirecat.dev/ru", { referer: "" }])
    metrika.metrikaHit()
    expect(calls).toHaveLength(3)
    metrika.stopMetrika()
    expect(window.disableYaCounter113377132).toBe(true)
    await metrika.startMetrika()
    expect(window.disableYaCounter113377132).toBe(false)
    expect(appended).toHaveLength(1)
  })
  it("loads nothing on Cloudflare, where the file is missing", async () => {
    const { window, appended } = page(new Response("Not found", { status: 404 }))
    const metrika = await load()
    await metrika.startMetrika()
    metrika.metrikaHit()
    expect(appended).toEqual([])
    expect(window.ym).toBeUndefined()
  })
  it("loads nothing when the file cannot be fetched", async () => {
    const { appended } = page(new Error("offline"))
    const metrika = await load()
    await metrika.startMetrika()
    expect(appended).toEqual([])
  })
})
