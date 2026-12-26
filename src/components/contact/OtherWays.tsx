"use client"

import { motion } from "motion/react"
import { spring } from "@/lib/motion"
import { useMediaQuery } from "@/lib/useMediaQuery"
import styles from "./contact.module.css"

const ways = [
  {
    title: "Join the bakery",
    color: "#CFF35E",
    tilt: -2,
    text: "We hire designers, animators and developers a couple of times a year.",
    link: "jobs@kringle.design",
  },
  {
    title: "Press and talks",
    color: "#FFC2D4",
    tilt: 1.5,
    text: "Interviews, podcasts, panels and the occasional workshop.",
    link: "press@kringle.design",
  },
  {
    title: "Just coffee",
    color: "#FFE27A",
    tilt: -1,
    text: "In Lisbon? Drop by on a Friday afternoon. We have kringles.",
    place: "Rua das Flores 28",
  },
]

export function OtherWays() {
  const phone = useMediaQuery("(max-width: 809.98px)")
  return (
    <section className={styles.ways}>
      <h2 className={`${styles.waysTitle} t-l`}>Other ways in.</h2>
      <div className={styles.waysGrid}>
        {ways.map((w) => (
          <motion.article
            key={w.title}
            className={styles.way}
            style={{ background: w.color }}
            initial={{ rotate: w.tilt }}
            animate={{ rotate: phone ? 0 : w.tilt }}
            whileHover={{ scale: 1.03, rotate: 0 }}
            transition={spring(110, 22)}
          >
            <div className={styles.wayCopy}>
              <h3 className="t-m">{w.title}</h3>
              <p className="t-body">{w.text}</p>
            </div>
            <p className="t-label">
              {w.link ? (
                <a href={`mailto:${w.link}`} className="link">
                  {w.link}
                </a>
              ) : (
                w.place
              )}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
