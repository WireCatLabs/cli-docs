import { Editorial } from "@/components/landing/editorial"
import { StructuredData } from "@/components/structured-data"
import en from "@/lib/editorial/en.json"
import es from "@/lib/editorial/es.json"
import ru from "@/lib/editorial/ru.json"
import { pageMetadata, pageStructuredData } from "@/lib/seo"

const titles = {
  en: "WireCat features: your AI agent answers from chats and mail",
  ru: "Возможности WireCat: ИИ-агент отвечает по чатам и почте",
  es: "Funciones de WireCat: tu agente de IA responde con tus chats",
}
const descriptions = {
  en: "Your AI agent finds what was said in your chats, mail and calls, and links each answer to the messages it used. Everything stays on your computer.",
  ru: "Ваш ИИ-агент находит, что было сказано в чатах, почте и звонках, и показывает сообщения, из которых взял ответ. Все хранится на вашем компьютере.",
  es: "Tu agente de IA encuentra lo que se dijo en tus chats, correo y llamadas, y enlaza cada respuesta a los mensajes que usó. Todo se queda en tu ordenador.",
}
type Props = { params: Promise<{ lang: string }> }
export default async function Page({ params }: Props) {
  const { lang } = await params
  const locale = lang === "ru" ? "ru" : lang === "es" ? "es" : "en"
  const content = { en, ru, es }[locale]
  return (
    <>
      <StructuredData
        data={pageStructuredData({
          lang,
          pathname: `/${lang}/features`,
          title: titles[locale],
          description: descriptions[locale],
        })}
      />
      <Editorial html={content.features} lang={lang} />
    </>
  )
}
export async function generateMetadata({ params }: Props) {
  const { lang } = await params
  const locale = lang === "ru" ? "ru" : lang === "es" ? "es" : "en"
  return pageMetadata({ lang, suffix: "/features", title: titles[locale], description: descriptions[locale] })
}
