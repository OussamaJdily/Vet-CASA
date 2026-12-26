"use client"

import Image from "next/image"
import { motion } from "motion/react"
import { spring } from "@/lib/motion"
import { PillButton } from "./PillButton"
import { Enter } from "./Reveal"
import styles from "./NotFoundScene.module.css"

export function NotFoundScene() {
  return (
    <section id="top" className={styles.section}>
      <Enter
        className={styles.photo}
        from={{ y: 60, scale: 0.9, rotate: -14 }}
        rest={{ rotate: -5 }}
        transition={spring(90, 18)}
      >
        <div className={styles.frame}>
          <Image
            src="/images/studio/holiday-card.webp"
            alt="Four people around a giant inflatable kringle"
            fill
            priority
            quality={85}
            sizes="380px"
            style={{ objectFit: "cover" }}
          />
        </div>
        <span className={`${styles.badge} t-s`}>404</span>
      </Enter>
      <h1 className={`${styles.title} t-l`}>
        {"This one got burnt.".split(" ").map((word, i, all) => (
          <span key={word}>
            <motion.span
              className="word"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={spring(120, 20, 0.35 + i * 0.05)}
            >
              {word}
            </motion.span>
            {i < all.length - 1 && " "}
          </span>
        ))}
      </h1>
      <p className={`${styles.text} t-body-l muted`}>
        The page you’re after isn’t in the oven anymore. Let’s get you back to something fresh.
      </p>
      <PillButton href="/">Back to the homepage</PillButton>
    </section>
  )
}
