"use client"

import { type ReactNode, useEffect, useRef } from "react"

const headerGap = 88
const bottomGap = 24

/**
 * A sidebar taller than the window scrolls with the page until its end shows, then stays: a top offset that
 * keeps its bottom on screen. A short one sticks under the header.
 */
export function BlogSidebar({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const aside = ref.current
    if (!aside) return
    const place = () => {
      const top = Math.min(headerGap, window.innerHeight - aside.offsetHeight - bottomGap)
      aside.style.setProperty("--blog-sidebar-top", `${top}px`)
    }
    const observer = new ResizeObserver(place)
    observer.observe(aside)
    window.addEventListener("resize", place)
    place()
    return () => {
      observer.disconnect()
      window.removeEventListener("resize", place)
    }
  }, [])

  return (
    <aside ref={ref} className="blog-sidebar">
      {children}
    </aside>
  )
}
