"use client"

import { animate, motion, useAnimationFrame, useMotionValue, useReducedMotion, useTransform, wrap } from "motion/react"
import { useEffect, useRef, useState, type ReactNode } from "react"
import styles from "./Ticker.module.css"

/** Endless horizontal marquee. Slows down on hover and can be dragged. */
export function Ticker({
  children,
  velocity,
  hoverFactor = 1,
  className = "",
}: {
  children: ReactNode
  velocity: number
  hoverFactor?: number
  className?: string
}) {
  const group = useRef<HTMLDivElement>(null)
  const span = useRef(0)
  const dragging = useRef(false)
  const reduce = useReducedMotion()
  const speed = useMotionValue(1)
  const offset = useMotionValue(0)
  const x = useTransform(offset, (v) => (span.current ? wrap(-span.current, 0, v) : 0))
  const [copies, setCopies] = useState(2)

  useEffect(() => {
    const el = group.current
    if (!el) return
    const measure = () => {
      span.current = el.offsetWidth
      if (span.current) setCopies(Math.ceil(window.innerWidth / span.current) + 1)
    }
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener("resize", measure)
    return () => {
      ro.disconnect()
      window.removeEventListener("resize", measure)
    }
  }, [])

  useAnimationFrame((_, delta) => {
    if (dragging.current || reduce) return
    offset.set(offset.get() - velocity * speed.get() * (Math.min(delta, 64) / 1000))
  })

  return (
    <motion.div
      className={`${styles.ticker} ${className}`}
      onHoverStart={() => void animate(speed, hoverFactor, { duration: 0.4 })}
      onHoverEnd={() => void animate(speed, 1, { duration: 0.4 })}
      onPanStart={() => {
        offset.stop()
        dragging.current = true
      }}
      onPan={(_, info) => offset.set(offset.get() + info.delta.x)}
      onPanEnd={(_, info) => {
        dragging.current = false
        if (reduce) return
        animate(offset, offset.get() + info.velocity.x * 0.25, {
          type: "inertia",
          velocity: info.velocity.x,
          power: 0.3,
          timeConstant: 250,
        })
      }}
    >
      <motion.div className={styles.track} style={{ x }}>
        {Array.from({ length: copies }, (_, i) => (
          <div key={i} ref={i === 0 ? group : undefined} className={styles.group} aria-hidden={i > 0}>
            {children}
          </div>
        ))}
      </motion.div>
    </motion.div>
  )
}
