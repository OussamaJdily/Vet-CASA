"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion } from "motion/react"
import { useCallback, useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { tween } from "@/lib/motion"
import { navLinks, site } from "@/lib/site"
import { Icon } from "./Icon"
import { PillButton } from "./PillButton"
import styles from "./Nav.module.css"

export function Nav() {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()
  const close = useCallback(() => setOpen(false), [])

  useEffect(() => setOpen(false), [pathname])

  return (
    <>
      <motion.header
        className={styles.nav}
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={tween(1.2, 2.6)}
      >
        <div className={styles.bar}>
          <Link href="/" className={styles.logo} aria-label="Kringle, home">
            kringle®
          </Link>
          <nav className={styles.links} aria-label="Main">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`${styles.link} t-label`}
                aria-current={pathname === l.href ? "page" : undefined}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <PillButton href="/contact" className={styles.cta}>
            Start a project
          </PillButton>
          <button
            ref={trigger}
            type="button"
            className={styles.menuButton}
            aria-label="Open menu"
            aria-expanded={open}
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
          >
            <Icon name="menu" size={22} />
          </button>
        </div>
      </motion.header>
      <Menu open={open} onClose={close} returnFocus={trigger} />
    </>
  )
}

function Menu({
  open,
  onClose,
  returnFocus,
}: {
  open: boolean
  onClose: () => void
  returnFocus: React.RefObject<HTMLButtonElement | null>
}) {
  const [mounted, setMounted] = useState(false)
  const panel = useRef<HTMLDivElement>(null)
  useEffect(() => setMounted(true), [])

  useEffect(() => {
    if (!open) return
    const button = returnFocus.current
    const overflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"
    panel.current?.querySelector<HTMLElement>("button")?.focus({ preventScroll: true })

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose()
      if (e.key !== "Tab" || !panel.current) return
      const items = [...panel.current.querySelectorAll<HTMLElement>("a, button")]
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    // The menu only exists below the desktop breakpoint
    const desktop = window.matchMedia("(min-width: 1200px)")
    desktop.addEventListener("change", onClose)
    document.addEventListener("keydown", onKey)
    return () => {
      document.documentElement.style.overflow = overflow
      desktop.removeEventListener("change", onClose)
      document.removeEventListener("keydown", onKey)
      button?.focus({ preventScroll: true })
    }
  }, [open, onClose, returnFocus])

  if (!mounted) return null
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="menu"
          className={styles.overlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: tween(0.4) }}
          exit={{ opacity: 0, transition: tween(0.3) }}
          onClick={onClose}
        >
          <div
            ref={panel}
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.panelTop}>
              <span className="t-s">kringle®</span>
              <button type="button" className={styles.closeButton} aria-label="Close menu" onClick={onClose}>
                <Icon name="close" size={22} />
              </button>
            </div>
            <nav className={styles.panelLinks} aria-label="Menu">
              {[{ label: "Home", href: "/" }, ...navLinks].map((l) => (
                <Link key={l.href} href={l.href} className={`${styles.panelLink} t-l`} onClick={onClose}>
                  {l.label}
                </Link>
              ))}
            </nav>
            <a href={`mailto:${site.email}`} className={`${styles.panelLink} t-body-l`}>
              {site.email}
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
