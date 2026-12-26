"use client"

import { motion } from "motion/react"
import { useRef, useState, type CSSProperties } from "react"
import { spring } from "@/lib/motion"
import styles from "./about.module.css"

// [left, top, width] per breakpoint: desktop, tablet, phone
const values = [
  { text: "Brave beats safe.", color: "#FF4D1A", tilt: -8, d: [60, 40, 360], t: [20, 30, 320], p: [8, 20, 270] },
  { text: "Fun is a feature.", color: "#CFF35E", tilt: 6, d: [470, 70, 330], t: [380, 60, 300], p: [50, 140, 250] },
  { text: "Small team, big care.", color: "#FFC2D4", tilt: -4, d: [860, 40, 380], t: [40, 200, 340], p: [0, 262, 300] },
  { text: "Show, don’t tell.", color: "#FFE27A", tilt: 5, d: [180, 280, 340], t: [420, 230, 300], p: [60, 384, 250] },
  {
    text: "Ship it, then twist it.",
    color: "#2D46F0",
    ink: "#fff",
    tilt: -6,
    d: [620, 300, 400],
    t: [120, 370, 360],
    p: [6, 506, 300],
  },
]

export function Values() {
  const board = useRef<HTMLDivElement>(null)
  const [stack, setStack] = useState(values.map((_, i) => i))
  return (
    <section className={styles.values}>
      <div className={styles.valuesHeading}>
        <h2 className="t-l">What we believe.</h2>
        <p className="t-body-l">Go on, drag them around.</p>
      </div>
      <div ref={board} className={styles.valueBoard}>
        {values.map((v, i) => (
          <motion.p
            key={v.text}
            className={`${styles.sticker} t-m`}
            drag
            dragConstraints={board}
            dragElastic={0.3}
            onPointerDown={() => setStack((s) => [...s.filter((n) => n !== i), i])}
            initial={{ rotate: v.tilt }}
            whileTap={{ scale: 1.06 }}
            transition={spring(110, 22)}
            style={
              {
                background: v.color,
                color: v.ink,
                zIndex: stack.indexOf(i),
                "--dl": `${v.d[0]}px`,
                "--dt": `${v.d[1]}px`,
                "--dw": `${v.d[2]}px`,
                "--tl": `${v.t[0]}px`,
                "--tt": `${v.t[1]}px`,
                "--tw": `${v.t[2]}px`,
                "--pl": `${v.p[0]}px`,
                "--pt": `${v.p[1]}px`,
                "--pw": `${v.p[2]}px`,
              } as CSSProperties
            }
          >
            {v.text}
          </motion.p>
        ))}
      </div>
    </section>
  )
}
