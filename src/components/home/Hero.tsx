"use client"

import { motion } from "motion/react"
import { EASE_LOOP, tween } from "@/lib/motion"
import { ribbonImages } from "@/lib/site"
import { useMediaQuery } from "@/lib/useMediaQuery"
import { Icon } from "../Icon"
import TwistRibbon from "../interactive/TwistRibbon"
import { Enter } from "../Reveal"
import styles from "./Hero.module.css"

export function Hero() {
  const phone = useMediaQuery("(max-width: 809.98px)")
  return (
    <section id="top" className={styles.hero}>
      <h1 className="sr-only">Kringle, creative studio for brands with a twist</h1>
      <div
        className={styles.ribbon}
        role="img"
        aria-label="A twisting ribbon of portraits looping around the Kringle wordmark"
      >
        <TwistRibbon
          images={ribbonImages}
          wordmark="kringle"
          fontFamily="Bricolage Grotesque"
          fontWeight={700}
          wordmarkColor="#111111"
          wordmarkSize={0.78}
          background="#EFEDE8"
          ribbonWidth={0.86}
          cardShape={0.75}
          gap={0.06}
          corners={0.06}
          twists={2}
          depth={1.15}
          speed={0.35}
          twistDrift={0.25}
          backFace="image"
          backColor="#111111"
          shading={0.45}
          fog={0.35}
          tilt={1}
          drag
          scrollBoost={1}
          scrollMotion={1}
          intro
          orientation={phone ? "vertical" : "auto"}
          style={{ width: "100%", height: "100%" }}
        />
      </div>
      <Enter className={styles.footer} from={{ y: 16 }} transition={tween(1.2, 3)}>
        <p className={`${styles.pitch} t-body-l balance`}>
          Brand, motion and digital for companies that refuse to be forgettable.
        </p>
        <div className={`${styles.hint} t-label`}>
          <Icon name="grab" size={18} />
          Drag to pull the ribbon
        </div>
        <div className={`${styles.cue} t-label muted`}>
          Scroll to explore
          <motion.span
            className={styles.cueIcon}
            animate={{ y: [0, 4] }}
            transition={{ duration: 1.4, ease: EASE_LOOP, repeat: Infinity, repeatType: "mirror" }}
          >
            <Icon name="arrowDown" size={16} />
          </motion.span>
        </div>
      </Enter>
    </section>
  )
}
