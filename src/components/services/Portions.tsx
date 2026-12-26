"use client"

import Link from "next/link"
import { motion } from "motion/react"
import { spring } from "@/lib/motion"
import { Icon } from "../Icon"
import styles from "./services.module.css"

const MotionLink = motion.create(Link)

const portions = [
  {
    title: "Snack",
    sub: "A two-week sprint",
    price: "from €6k",
    items: ["One focused problem", "Daily updates in Slack", "Ready-to-use files"],
  },
  {
    title: "Full batch",
    sub: "A project, start to finish",
    price: "from €25k",
    hot: true,
    items: ["Strategy, design and build", "A team of four to six", "Launch support included"],
  },
  {
    title: "Bakery club",
    sub: "A monthly retainer",
    price: "from €5k a month",
    items: ["Design on tap", "Priority turnaround", "Cancel any month"],
  },
]

export function Portions() {
  return (
    <section className={styles.portions}>
      <h2 className={`${styles.portionsTitle} t-l`}>Pick your portion.</h2>
      <div className={styles.portionGrid}>
        {portions.map((p) => (
          <article key={p.title} className={`${styles.portion} ${p.hot ? styles.hot : ""}`}>
            <div className={styles.portionHead}>
              <h3 className="t-m">{p.title}</h3>
              <p className={`t-body ${p.hot ? "" : "muted"}`}>{p.sub}</p>
            </div>
            <p className="t-s">{p.price}</p>
            <ul className={styles.checks}>
              {p.items.map((it) => (
                <li key={it} className="t-body">
                  <Icon name="check" size={18} />
                  {it}
                </li>
              ))}
            </ul>
            <MotionLink
              href="/contact"
              className={`${styles.order} t-label`}
              aria-label={`Order this: ${p.title}`}
              whileHover={{ scale: 1.02 }}
              transition={spring(300, 24)}
            >
              Order this
              <Icon name="arrowUpRight" size={18} />
            </MotionLink>
          </article>
        ))}
      </div>
    </section>
  )
}
