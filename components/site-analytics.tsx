"use client"

import { useEffect, useState } from "react"
import {
  analyticsEnabled,
  applyConsent,
  openConsentEvent,
  posthogOptions,
  startConsentedFeatures,
} from "@/lib/analytics"
import { chooseMetrika, metrikaChoice, mirrorCounter, startMetrika } from "@/lib/metrika"
import { enableSiteEvents } from "@/lib/site-events"
import siteConfig from "@/site.config.json"
import styles from "./site-analytics.module.css"

const words = {
  en: {
    label: "Analytics choice",
    text: "We count visits without cookies. May we also remember your device and record sessions, with all text hidden, to improve the site?",
    privacy: "Privacy",
    accept: "Accept",
    decline: "Decline",
  },
  ru: {
    label: "Выбор аналитики",
    text: "Мы считаем посещения без cookie. Разрешите также запоминать ваше устройство и записывать сессии со скрытым текстом, чтобы улучшать сайт?",
    privacy: "Конфиденциальность",
    accept: "Разрешить",
    decline: "Отказаться",
  },
  es: {
    label: "Elección de analítica",
    text: "Contamos las visitas sin cookies. ¿Podemos también recordar tu dispositivo y grabar sesiones, con todo el texto oculto, para mejorar el sitio?",
    privacy: "Privacidad",
    accept: "Aceptar",
    decline: "Rechazar",
  },
}

// The Russian copy runs Yandex Metrika from the first view; its banner says so and lets the visitor turn it off.
const metrikaWords: typeof words = {
  en: {
    label: "Analytics",
    text: "We count visits with Yandex Metrika, which stores an identifier in a cookie. It does not record sessions. You can turn it off.",
    privacy: "Privacy",
    accept: "OK",
    decline: "Turn off",
  },
  ru: {
    label: "Аналитика",
    text: "Мы считаем посещения Яндекс Метрикой, она сохраняет идентификатор в cookie. Сессии не записываются. Метрику можно отключить.",
    privacy: "Конфиденциальность",
    accept: "Понятно",
    decline: "Отключить",
  },
  es: {
    label: "Analítica",
    text: "Contamos las visitas con Yandex Metrika, que guarda un identificador en una cookie. No graba sesiones. Puedes desactivarla.",
    privacy: "Privacidad",
    accept: "Entendido",
    decline: "Desactivar",
  },
}

type Consent = { choose: (accepted: boolean) => void; copy: typeof words }

export function SiteAnalytics({ lang }: { lang: string }) {
  const [consent, setConsent] = useState<Consent>()
  const [bannerOpen, setBannerOpen] = useState(false)

  useEffect(() => {
    if (!analyticsEnabled(window.location.hostname)) return
    let cancelled = false
    const load = async () => {
      try {
        const metrika = await mirrorCounter()
        if (cancelled) return
        if (metrika !== undefined) {
          const choice = metrikaChoice()
          if (choice !== "denied") startMetrika(metrika)
          setConsent({ choose: (accepted) => chooseMetrika(metrika, accepted), copy: metrikaWords })
          setBannerOpen(choice === "pending")
          return
        }
        const { default: client } = await import("posthog-js")
        if (cancelled) return
        client.init(siteConfig.analytics.posthogKey, posthogOptions)
        startConsentedFeatures(client)
        enableSiteEvents(client)
        setConsent({ choose: (accepted) => applyConsent(client, accepted), copy: words })
        setBannerOpen(client.get_explicit_consent_status() === "pending")
      } catch {}
    }
    const idle = window.requestIdleCallback?.(() => void load()) ?? window.setTimeout(() => void load(), 1)
    return () => {
      cancelled = true
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle)
      else clearTimeout(idle)
    }
  }, [])

  useEffect(() => {
    if (!consent) return
    const open = () => setBannerOpen(true)
    window.addEventListener(openConsentEvent, open)
    return () => window.removeEventListener(openConsentEvent, open)
  }, [consent])

  if (!consent || !bannerOpen) return null
  const copy = consent.copy[lang as keyof typeof words] ?? consent.copy.en
  const choose = (accepted: boolean) => {
    consent.choose(accepted)
    setBannerOpen(false)
  }
  return (
    <section className={styles.banner} aria-label={copy.label} data-consent-banner>
      <p>
        {copy.text}{" "}
        <a href={`/${lang}/privacy`} className={styles.link}>
          {copy.privacy}
        </a>
      </p>
      <div className={styles.actions}>
        <button type="button" className={styles.button} onClick={() => choose(true)}>
          {copy.accept}
        </button>
        <button type="button" className={styles.button} onClick={() => choose(false)}>
          {copy.decline}
        </button>
      </div>
    </section>
  )
}
