"use client"

import type { ReactNode } from "react"

/** Same-page link that scrolls smoothly, or instantly when reduced motion is on. */
export function AnchorLink({ to, className, children }: { to: string; className?: string; children: ReactNode }) {
  return (
    <a
      href={`#${to}`}
      className={className}
      onClick={(e) => {
        e.preventDefault()
        const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        if (to === "top") window.scrollTo({ top: 0, behavior })
        else document.getElementById(to)?.scrollIntoView({ behavior })
      }}
    >
      {children}
    </a>
  )
}
