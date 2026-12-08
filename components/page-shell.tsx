import type { ReactNode } from "react"
import "@/components/page-shell.css"

const classes = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(" ")

/** The frame of every public page except the home and the docs: one container width with the header and footer. */
export function PageShell({
  children,
  className,
  mainClassName,
  mainRef,
}: {
  children: ReactNode
  className?: string
  mainClassName?: string
  mainRef?: React.Ref<HTMLElement>
}) {
  return (
    <div className={classes("page-shell", className)}>
      <main id="main" ref={mainRef} className={classes("ps-wrap", mainClassName)}>
        {children}
      </main>
    </div>
  )
}

/** Eyebrow, the page's only h1 and a lead paragraph; `children` hold actions or a short note under the lead. */
export function PageIntro({
  title,
  eyebrow,
  lead,
  children,
  className,
}: {
  title: ReactNode
  eyebrow?: ReactNode
  lead?: ReactNode
  children?: ReactNode
  className?: string
}) {
  return (
    <header className={classes("ps-intro", className)}>
      {eyebrow && <p className="ps-eyebrow">{eyebrow}</p>}
      <h1 className="ps-title">{title}</h1>
      {lead && <p className="ps-lead">{lead}</p>}
      {children}
    </header>
  )
}

/** Main column and a side column, which moves under the main one on narrow screens; `start` puts it on the left. */
export function PageColumns({
  children,
  aside,
  start,
  className,
}: {
  children: ReactNode
  aside: ReactNode
  start?: boolean
  className?: string
}) {
  return (
    <div className={classes("ps-columns", start && "ps-columns-start", className)}>
      {start && aside}
      <div className="ps-main">{children}</div>
      {!start && aside}
    </div>
  )
}
