"use client"

import Image from "next/image"
import { motion } from "motion/react"
import { EASE_LOOP, spring } from "@/lib/motion"
import { Reveal } from "../Reveal"
import styles from "./about.module.css"

export function StudioPhoto() {
  return (
    <section className={styles.studio}>
      <div className={styles.studioInner}>
        <Reveal className={styles.studioPhoto} from={{ y: 60, scale: 0.9 }} amount={0.1} transition={spring(70, 22)}>
          <Image
            src="/images/studio/holiday-card.webp"
            alt="The Kringle team climbing over a giant inflatable kringle"
            fill
            quality={85}
            sizes="(max-width: 1440px) 100vw, 1360px"
            style={{ objectFit: "cover" }}
          />
          <p className={`${styles.caption} t-small`}>
            Our 2025 holiday card. The kringle now lives in the meeting room.
          </p>
        </Reveal>
        <motion.div
          className={`${styles.badge} t-label`}
          initial={{ rotate: 10 }}
          animate={{ rotate: -14 }}
          transition={{ duration: 3, ease: EASE_LOOP, repeat: Infinity, repeatType: "mirror" }}
        >
          <span>Yes, it’s inflatable</span>
        </motion.div>
      </div>
    </section>
  )
}
