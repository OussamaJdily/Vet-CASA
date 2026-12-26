"use client"

import { motion } from "motion/react"
import styles from "./services.module.css"

export function ServicesHeader() {
  return (
    <section id="top" className={styles.header}>
      <div className={styles.headerInner}>
        <div className={styles.headerTitle}>
          <h1 className="t-xl">The menu.</h1>
          <motion.div
            className={styles.sticker}
            animate={{ rotate: 360 }}
            transition={{ duration: 24, ease: "linear", repeat: Infinity }}
          >
            <svg viewBox="0 0 200 200" role="img" aria-label="Baked fresh daily">
              <path
                fill="#CFF35E"
                d="M100 4l14 22 25-8 4 26 26 5-8 25 22 14-22 14 8 25-26 5-4 26-25-8-14 22-14-22-25 8-4-26-26-5 8-25L4 100l22-14-8-25 26-5 4-26 25 8z"
              />
              <g fill="#111" fontFamily="Bricolage Grotesque" fontWeight="700" fontSize="24" textAnchor="middle">
                <text x="100" y="94">
                  Baked
                </text>
                <text x="100" y="122">
                  fresh daily
                </text>
              </g>
            </svg>
          </motion.div>
        </div>
        <p className={`${styles.headerLead} t-body-l muted`}>
          Four things we cook really well. Order one dish, share a few, or go for the whole tasting menu.
        </p>
      </div>
    </section>
  )
}
