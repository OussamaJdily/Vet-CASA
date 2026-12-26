"use client"

import { motion, type TargetAndTransition, type Transition } from "motion/react"
import type { ComponentProps, ReactNode } from "react"
import { EASE, tween } from "@/lib/motion"

type DivProps = ComponentProps<typeof motion.div>

/** Animates in when it enters the viewport and back out when it leaves. */
export function Reveal({
  from,
  rest = {},
  amount = 0.4,
  transition = tween(1.2),
  children,
  ...props
}: Omit<DivProps, "initial" | "whileInView" | "transition"> & {
  from: TargetAndTransition
  rest?: TargetAndTransition
  amount?: number
  transition?: Transition
}) {
  return (
    <motion.div
      initial={{ opacity: 0, ...from }}
      whileInView={{ opacity: 1, ...neutral(from), ...rest }}
      viewport={{ once: false, amount }}
      transition={transition}
      {...props}
    >
      {children}
    </motion.div>
  )
}

function neutral(from: TargetAndTransition): TargetAndTransition {
  const out: Record<string, number> = {}
  for (const key of Object.keys(from)) {
    if (key === "opacity") continue
    out[key] = key.startsWith("scale") ? 1 : 0
  }
  return out as TargetAndTransition
}

/** Plays once, on mount. */
export function Enter({
  from,
  rest = {},
  transition,
  children,
  ...props
}: Omit<DivProps, "initial" | "animate" | "transition"> & {
  from: TargetAndTransition
  rest?: TargetAndTransition
  transition: Transition
}) {
  return (
    <motion.div
      initial={{ opacity: 0, ...from }}
      animate={{ opacity: 1, ...neutral(from), ...rest }}
      transition={transition}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/** Splits text into characters that rise in one after another. */
export function SplitText({
  text,
  as: Tag = "h2",
  className,
  y = 60,
  blur = 0,
  duration = 1.1,
  stagger = 0.05,
  delay = 0,
  amount = 0.5,
}: {
  text: string
  as?: "h1" | "h2" | "p" | "span"
  className?: string
  y?: number
  blur?: number
  duration?: number
  stagger?: number
  delay?: number
  amount?: number
}) {
  const char = {
    hidden: { opacity: 0, y, ...(blur ? { filter: `blur(${blur}px)` } : {}), transition: { duration, ease: EASE } },
    shown: { opacity: 1, y: 0, ...(blur ? { filter: "blur(0px)" } : {}), transition: { duration, ease: EASE } },
  }
  const words = text.split(" ")
  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden="true"
        style={{ display: "block" }}
        initial="hidden"
        whileInView="shown"
        viewport={{ once: false, amount }}
        variants={{ hidden: {}, shown: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      >
        {words.map((word, i) => (
          <Word key={i} last={i === words.length - 1}>
            {[...word].map((c, j) => (
              <motion.span key={j} className="char" variants={char}>
                {c}
              </motion.span>
            ))}
          </Word>
        ))}
      </motion.span>
    </Tag>
  )
}

function Word({ children, last }: { children: ReactNode; last: boolean }) {
  return (
    <>
      <span className="word">{children}</span>
      {last ? null : " "}
    </>
  )
}
