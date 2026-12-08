"use client"

import { type FormEvent, useEffect, useRef, useState } from "react"
import { blogWords } from "@/lib/blog-words"
import { loadTurnstile } from "@/lib/turnstile"

/** Rendered only when `newsletter.apiUrl` and `newsletter.turnstileSiteKey` are set in site.config.json. */
export function NewsletterForm({
  lang,
  apiUrl,
  siteKey,
  titled = true,
}: {
  lang: string
  apiUrl: string
  siteKey: string
  /** False inside a sidebar widget, whose own heading already names it. */
  titled?: boolean
}) {
  const words = blogWords(lang).newsletter
  const [state, setState] = useState<"idle" | "sending" | "done" | "failed">("idle")
  const [token, setToken] = useState("")
  const widget = useRef<HTMLDivElement>(null)
  const widgetId = useRef<string>(undefined)

  useEffect(() => {
    let cancelled = false
    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !widget.current) return
        widgetId.current = turnstile.render(widget.current, {
          sitekey: siteKey,
          language: lang,
          // Shows the box only when Cloudflare wants a click; most visitors never see it.
          appearance: "interaction-only",
          callback: (value: string) => setToken(value),
          "expired-callback": () => setToken(""),
          "error-callback": () => setToken(""),
        })
      })
      .catch(() => setState("failed"))
    return () => {
      cancelled = true
      if (widgetId.current) window.turnstile?.remove(widgetId.current)
    }
  }, [siteKey, lang])

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const email = new FormData(event.currentTarget).get("email")
    setState("sending")
    try {
      const response = await fetch(`${apiUrl}/v1/subscribers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, language: lang, turnstile_token: token }),
      })
      setState(response.ok ? "done" : "failed")
    } catch {
      setState("failed")
    }
    // A Turnstile token works once, so a retry needs a fresh one.
    setToken("")
    window.turnstile?.reset(widgetId.current)
  }

  return (
    <section
      className="blog-newsletter"
      aria-label={titled ? undefined : words.title}
      aria-labelledby={titled ? "blog-newsletter" : undefined}
    >
      {titled && <h2 id="blog-newsletter">{words.title}</h2>}
      <p>{words.text}</p>
      {state === "done" ? (
        <p role="status">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {words.done}
        </p>
      ) : (
        <form onSubmit={submit}>
          <label className="ps-label" htmlFor="blog-newsletter-email">
            {words.label}
          </label>
          <div>
            <input
              className="ps-input"
              id="blog-newsletter-email"
              name="email"
              type="email"
              autoComplete="email"
              required
            />
            <button className="pill pill-primary" type="submit" disabled={state === "sending" || !token}>
              {state === "sending" ? words.sending : words.submit}
            </button>
          </div>
          <div ref={widget} className="blog-turnstile" />
          {state === "failed" && <p role="alert">{words.failed}</p>}
        </form>
      )}
    </section>
  )
}
