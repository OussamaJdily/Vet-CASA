import type { Transition } from "motion/react"

export const EASE = [0.22, 1, 0.36, 1] as const
export const EASE_LOOP = [0.45, 0, 0.55, 1] as const

export const tween = (duration: number, delay = 0): Transition => ({ type: "tween", duration, delay, ease: EASE })
export const spring = (stiffness: number, damping: number, delay = 0): Transition => ({
  type: "spring",
  stiffness,
  damping,
  mass: 1,
  delay,
})
