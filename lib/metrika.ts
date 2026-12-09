import { enableSiteEvents } from "./site-events"

type Ym = ((id: number, method: string, ...args: unknown[]) => void) & { a?: unknown[][]; l?: number }

declare global {
  interface Window {
    ym?: Ym
  }
}

/**
 * `{}` on Cloudflare Pages; the deploy writes the Metrika counter into the Russian copy's file
 * (services/ru-mirror). The copy decides which analytics runs: Metrika there, PostHog everywhere else.
 */
export const mirrorFile = "/mirror.json"

let counter: number | undefined

export async function mirrorCounter(): Promise<number | undefined> {
  try {
    const response = await fetch(mirrorFile, { cache: "no-store" })
    if (!response.ok) return undefined
    const id = ((await response.json()) as { metrika?: unknown }).metrika
    return typeof id === "number" ? id : undefined
  } catch {
    return undefined
  }
}

/**
 * Runs for every visitor of the Russian copy, without session recording. Page views go through `metrikaHit`,
 * since moving between pages loads no new page, and the site's own events become Metrika goals.
 */
export function startMetrika(id: number): void {
  if (counter !== undefined) return
  counter = id
  const queue: Ym = (...args) => {
    queue.a ??= []
    queue.a.push(args)
  }
  queue.l = Date.now()
  window.ym ??= queue
  const script = document.createElement("script")
  script.async = true
  script.src = `https://mc.yandex.ru/metrika/tag.js?id=${id}`
  document.head.append(script)
  window.ym(id, "init", { defer: true, webvisor: false, clickmap: true, trackLinks: true, accurateTrackBounce: true })
  window.ym(id, "hit", window.location.href, { referer: document.referrer })
  enableSiteEvents({ capture: (name, properties) => window.ym?.(id, "reachGoal", name, properties) })
}

const choiceKey = "wirecat-metrika"

export type MetrikaChoice = "granted" | "denied" | "pending"

/** Metrika runs until the visitor turns it off; the banner only asks once. */
export function metrikaChoice(): MetrikaChoice {
  try {
    const saved = window.localStorage.getItem(choiceKey)
    return saved === "granted" || saved === "denied" ? saved : "pending"
  } catch {
    return "pending"
  }
}

export function chooseMetrika(id: number, accepted: boolean): void {
  try {
    window.localStorage.setItem(choiceKey, accepted ? "granted" : "denied")
  } catch {}
  Reflect.set(window, `disableYaCounter${id}`, !accepted)
  if (accepted) startMetrika(id)
}

export function metrikaHit(): void {
  if (counter !== undefined && window.ym) window.ym(counter, "hit", window.location.href)
}
