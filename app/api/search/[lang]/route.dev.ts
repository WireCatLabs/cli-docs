import { searchFile } from "@/lib/agent-files"

export const revalidate = false
export const dynamicParams = false

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "ru" }, { lang: "es" }]
}

export async function GET(_request: Request, { params }: { params: Promise<{ lang: string }> }) {
  return searchFile((await params).lang)
}
