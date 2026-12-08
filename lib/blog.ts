import { rehypeCodeDefaultOptions } from "fumadocs-core/mdx-plugins"
import { applyMdxPreset } from "fumadocs-mdx/config"
import { defineCollections } from "fumadocs-mdx/macro"
import {
  type BlogLocale,
  blogAuthors,
  blogFrontmatterSchema,
  blogLocales,
  blogSeries,
  blogTags,
  isPublished,
} from "./blog-schema"
import { rehypeCodeAccessibility } from "./rehype-code-accessibility"
import { remarkBlogCover, remarkBlogFigures } from "./remark-blog-cover"

export type { BlogAuthor, BlogGlance, BlogSeries } from "./blog-schema"
export { type BlogLocale, blogLocales, blogTags }

const collection = defineCollections({
  type: "doc",
  dir: "content/blog",
  schema: blogFrontmatterSchema,
  mdxOptions: applyMdxPreset({
    remarkPlugins: [remarkBlogCover, remarkBlogFigures],
    rehypePlugins: [rehypeCodeAccessibility],
    rehypeCodeOptions: {
      ...rehypeCodeDefaultOptions,
      themes: { light: "github-light-high-contrast", dark: "github-dark-high-contrast" },
      fallbackLanguage: "text",
    },
  }),
  postprocess: { includeProcessedMarkdown: true },
})

type Entry = (typeof collection.entries)[number]
type CoverImage = { src: string; width: number; height: number; small?: string }

export type BlogPost = Omit<Entry, "cover"> & {
  slug: string
  lang: BlogLocale
  url: string
  coverImage?: CoverImage
  minutes: number
}

// Production builds publish only finished posts; `next dev` and BLOG_DRAFTS=1 show drafts too.
export const showDrafts = process.env.NODE_ENV !== "production" || process.env.BLOG_DRAFTS === "1"

export const blogPath = (lang: string, ...rest: string[]) => [`/${lang}/blog`, ...rest].join("/")
export const blogMarkdownPath = (lang: string, slug?: string) =>
  ["/llms.mdx/blog", lang, ...(slug ? [slug] : []), "content.md"].join("/")
/** The post's cover, one picture for every language; a post without one (a draft) gets a generated title card. */
/** srcset and sizes for a cover shown at most `width` CSS pixels wide. */
export const coverSources = (cover: CoverImage, sizes: string) =>
  cover.small ? { srcSet: `${cover.small} 800w, ${cover.src} ${cover.width}w`, sizes } : {}

export const blogSocialImage = (post: Pick<BlogPost, "lang" | "slug" | "coverImage">) =>
  post.coverImage
    ? { pathname: post.coverImage.src, width: post.coverImage.width, height: post.coverImage.height }
    : { pathname: `/og/blog-${post.lang}-${post.slug}.png`, width: 1200, height: 630 }

const wordsPerMinute = 200

const all: BlogPost[] = collection.entries
  .map((entry) => {
    const match = /^([a-z0-9-]+)\/index(?:\.(ru|es))?\.mdx?$/.exec(entry.info.path.replaceAll("\\", "/"))
    if (!match)
      throw new Error(`content/blog/${entry.info.path}: posts are <slug>/index.md, index.ru.md or index.es.md`)
    const [, slug, lang = "en"] = match
    if (slug === "tags") throw new Error("content/blog/tags: that name is the topic route; pick another slug")
    const words = entry.structuredData.contents.reduce(
      (total, block) => total + block.content.split(/\s+/).filter(Boolean).length,
      0,
    )
    const cover = entry._exports.cover as CoverImage | string | undefined
    const small = entry._exports.coverSmall as { src: string } | string | undefined
    return {
      ...entry,
      slug,
      lang: lang as BlogLocale,
      url: blogPath(lang, slug),
      coverImage: cover
        ? {
            ...(typeof cover === "string" ? { src: cover, width: 1600, height: 900 } : cover),
            small: typeof small === "string" ? small : small?.src,
          }
        : undefined,
      minutes: Math.max(1, Math.round(words / wordsPerMinute)),
    }
  })
  .toSorted((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))

const visible = all.filter((post) => showDrafts || isPublished(post))

export const blogPosts = (lang: string) => visible.filter((post) => post.lang === lang)
export const blogPost = (lang: string, slug: string) => visible.find((post) => post.lang === lang && post.slug === slug)
export const blogPostLocales = (slug: string) =>
  blogLocales.filter((lang) => visible.some((post) => post.slug === slug && post.lang === lang))

export const blogTag = (id: string) => blogTags.find((tag) => tag.id === id)
/** Tags with at least one visible post in that language, in registry order. */
export const blogTagsIn = (lang: string) =>
  blogTags.filter((tag) => blogPosts(lang).some((post) => post.tags.includes(tag.id)))
export const blogTagLocales = (id: string) =>
  blogLocales.filter((lang) => blogPosts(lang).some((post) => post.tags.includes(id)))

export const blogAuthor = (id?: string) => blogAuthors.find((author) => author.id === id)

/** The post's series with the parts that exist in its language, in series order. */
export function blogSeriesOf(post: BlogPost) {
  const series = blogSeries.find((entry) => entry.id === post.series)
  if (!series) return undefined
  const parts = series.parts.flatMap((slug) => blogPost(post.lang, slug) ?? [])
  return { series, parts, index: parts.findIndex((part) => part.slug === post.slug) }
}

/** Posts sharing the most tags with this one, newest first among equals; never the post itself. */
export function relatedPosts(post: BlogPost, count = 3) {
  return blogPosts(post.lang)
    .filter((other) => other.slug !== post.slug)
    .map((other) => ({ other, shared: other.tags.filter((tag) => post.tags.includes(tag)).length }))
    .filter(({ shared }) => shared > 0)
    .toSorted((a, b) => b.shared - a.shared)
    .slice(0, count)
    .map(({ other }) => other)
}

/** The newer and the older post in the same language, by date. */
export function adjacentPosts(post: BlogPost) {
  const posts = blogPosts(post.lang)
  const index = posts.findIndex((other) => other.slug === post.slug)
  return { newer: posts[index - 1], older: posts[index + 1] }
}

/** Tags used in this language with their post counts, most used first. */
export const blogTagCounts = (lang: string) =>
  blogTagsIn(lang)
    .map((tag) => ({ tag, count: blogPosts(lang).filter((post) => post.tags.includes(tag.id)).length }))
    .toSorted((a, b) => b.count - a.count)

/** Posts per month, newest month first; `month` is YYYY-MM. */
export function blogArchive(lang: string) {
  const counts = new Map<string, number>()
  for (const post of blogPosts(lang)) counts.set(post.date.slice(0, 7), (counts.get(post.date.slice(0, 7)) ?? 0) + 1)
  return [...counts].map(([month, count]) => ({ month, count }))
}

/** Every blog page that exists, so the language menu can avoid sending a reader to a missing translation. */
export const blogPaths = () =>
  blogLocales.flatMap((lang) => [
    blogPath(lang),
    ...blogPosts(lang).map((post) => post.url),
    ...blogTagsIn(lang).map((tag) => blogPath(lang, "tags", tag.id)),
  ])

export async function blogPostMarkdown(post: BlogPost, origin: string) {
  // Processed Markdown keeps heading ids as `[#id]` and links relative to the page; agents read it out of context.
  const body = (await post.getText("processed"))
    .replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, "")
    .replace(/^(#{1,6} .*?) \[#[^\]\s]+\]$/gm, "$1")
    .replace(/\]\((<?)\/(?!\/)/g, `]($1${origin}/`)
    .trim()
  const tags = post.tags.map((id) => blogTag(id)?.label[post.lang] ?? id).join(", ")
  const head = [
    `# ${post.title} (${origin}${post.url})`,
    "",
    `> ${post.description}`,
    "",
    `${post.date}${post.updated ? ` (updated ${post.updated})` : ""} · ${tags}`,
    ...(post.coverImage ? ["", `![${post.coverAlt ?? ""}](${origin}${post.coverImage.src})`] : []),
  ]
  return `${[...head, "", body].join("\n")}\n`
}
