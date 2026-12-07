import type { MetadataRoute } from "next"
import { blogPath, blogPostLocales, blogPosts, blogTagLocales, blogTagsIn } from "@/lib/blog"
import { docsPage, docsPages } from "@/lib/docs-pages"
import { ideasLive } from "@/lib/ideas/config"
import { absoluteUrl, pageAlternates, seoLocales } from "@/lib/seo"
import { homePath } from "@/lib/site-routes"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  return seoLocales.flatMap((lang) => [
    ...[
      "",
      "/about",
      "/download",
      "/features",
      "/examples",
      "/privacy",
      "/terms",
      "/blog",
      ...(ideasLive ? ["/ideas"] : []),
    ].map((suffix) => ({
      url: absoluteUrl(suffix ? `/${lang}${suffix}` : homePath(lang)),
      alternates: { languages: pageAlternates(lang, suffix).languages },
    })),
    ...[...docsPages().values()]
      .filter((page) => page.lang === lang)
      .map((page) => {
        const path = `/docs${page.slugs.length ? `/${page.slugs.join("/")}` : ""}`
        const available = seoLocales.filter((locale) => docsPage(locale, page.slugs))
        return {
          url: absoluteUrl(`/${lang}${path}`),
          alternates: { languages: pageAlternates(lang, path, available).languages },
        }
      }),
    ...blogPosts(lang)
      .filter((post) => !post.canonical)
      .map((post) => ({
        url: absoluteUrl(post.url),
        lastModified: post.updated ?? post.date,
        alternates: { languages: pageAlternates(lang, `/blog/${post.slug}`, blogPostLocales(post.slug)).languages },
      })),
    ...blogTagsIn(lang).map((tag) => ({
      url: absoluteUrl(blogPath(lang, "tags", tag.id)),
      alternates: { languages: pageAlternates(lang, `/blog/tags/${tag.id}`, blogTagLocales(tag.id)).languages },
    })),
  ])
}
