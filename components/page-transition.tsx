"use client"

import { usePathname } from "next/navigation"
import { type ReactNode, ViewTransition } from "react"

/**
 * Keyed by the path, so only a move to another page fades; a hash link or a state change on the same page keeps it
 * still, where an update transition would crossfade the page over its own scroll jump. A blog topic shares the blog's
 * key: there only the pills and the post list move (blog-list.tsx), not the masthead and sidebar around them.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const page = usePathname().replace(/\/blog\/tags\/[^/]+\/?$/, "/blog")
  return (
    <ViewTransition key={page} enter="page-fade" exit="page-fade" default="none">
      {children}
    </ViewTransition>
  )
}
