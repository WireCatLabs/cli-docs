import type { ReactNode } from "react"
import { PageColumns, PageShell } from "@/components/page-shell"
import { BlogSidebar } from "./blog-sidebar"

/**
 * The blog's page frame: the shared page shell with a sidebar that stacks under the main column on small screens.
 * `margin` holds what sits in the page margin on very wide screens only (the post's contents), so it never narrows
 * the text.
 */
export function BlogLayout({
  children,
  aside,
  margin,
  className,
}: {
  children: ReactNode
  aside?: ReactNode
  margin?: ReactNode
  className?: string
}) {
  return (
    <PageShell className="wirecat-blog" mainClassName={["blog-page", className].filter(Boolean).join(" ")}>
      {margin && <div className="blog-margin">{margin}</div>}
      {aside ? <PageColumns aside={<BlogSidebar>{aside}</BlogSidebar>}>{children}</PageColumns> : children}
    </PageShell>
  )
}

/** One sidebar block with a small heading. */
export function BlogWidget({
  title,
  icon,
  children,
  className,
}: {
  title: string
  icon?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section className={["blog-widget", className].filter(Boolean).join(" ")}>
      <h2 className="blog-widget-title">
        {icon}
        {title}
      </h2>
      {children}
    </section>
  )
}
