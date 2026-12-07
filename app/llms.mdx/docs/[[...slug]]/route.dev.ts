import { notFound } from "next/navigation"
import { markdownPages, pageMarkdown } from "@/lib/agent-files"
import { getPageMarkdownUrl } from "@/lib/shared"

export const revalidate = false

export async function GET(_req: Request, { params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params
  const page = markdownPages().get(`/llms.mdx/docs/${slug.join("/")}`)
  if (!page) notFound()

  return new Response(await pageMarkdown(page), { headers: { "Content-Type": "text/markdown" } })
}

export function generateStaticParams() {
  return [...markdownPages().values()].map((page) => ({ slug: getPageMarkdownUrl(page).segments }))
}
