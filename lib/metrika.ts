type Ym = ((id: number, method: string, ...args: unknown[]) => void) & { a?: unknown[][]; l?: number }

declare global {
  interface Window {
    ym?: Ym
  }
}

/** Written into the Russian copy by the deploy (services/ru-mirror); Cloudflare Pages has no such file. */
export const mirrorFile = "/mirror.json"

let counter: number | undefined

/**
 * Yandex Metrika runs only on the Russian copy (Selectel) and only after the visitor accepts. No session recording.
 * Page views are sent by `metrikaHit`, since client-side navigation loads no new page.
 */
export async function startMetrika(): Promise<void> {
  if (counter !== undefined) {
    // A visitor who declined and then accepts again turns the counter back on.
    Reflect.set(window, `disableYaCounter${counter}`, false)
    return
  }
  let id: unknown
  try {
    const response = await fetch(mirrorFile, { cache: "no-store" })
    if (!response.ok) return
    id = ((await response.json()) as { metrika?: unknown }).metrika
  } catch {
    return
  }
  if (typeof id !== "number" || counter !== undefined) return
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
}

export function stopMetrika(): void {
  if (counter !== undefined) Reflect.set(window, `disableYaCounter${counter}`, true)
}

export function metrikaHit(): void {
  if (counter !== undefined && window.ym) window.ym(counter, "hit", window.location.href)
}
