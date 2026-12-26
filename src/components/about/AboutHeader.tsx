"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "motion/react"
import { useState } from "react"
import { spring } from "@/lib/motion"
import { useMediaQuery } from "@/lib/useMediaQuery"
import { AnchorLink } from "../AnchorLink"
import { Icon } from "../Icon"
import { Enter } from "../Reveal"
import styles from "./about.module.css"

const MotionLink = motion.create(Link)

export function AboutHeader() {
  return (
    <section id="top" className={styles.header}>
      <div className={styles.headerInner}>
        <div className={styles.headerCopy}>
          <Enter from={{ y: 40 }} transition={spring(110, 20, 0.2)}>
            <h1 className="t-xl">We bend brands, not rules.</h1>
          </Enter>
          <p className={`${styles.headerLead} t-body-l muted`}>
            Kringle is a nine-person studio in Lisbon. We make identities, films and websites for brands that would
            rather be remembered than liked by everyone.
          </p>
          <div className={styles.buttons}>
            <MotionLink
              href="/work"
              className={`${styles.button} ${styles.dark} t-label`}
              whileHover={{ scale: 1.04 }}
              transition={spring(110, 20)}
            >
              See the work
              <Icon name="arrowUpRight" size={16} />
            </MotionLink>
            <motion.span whileHover={{ scale: 1.04 }} transition={spring(110, 20)}>
              <AnchorLink to="team" className={`${styles.button} ${styles.outline} t-label`}>
                Meet the bakers
                <Icon name="arrowDown" size={16} />
              </AnchorLink>
            </motion.span>
          </div>
        </div>
        <Enter className={styles.deckWrap} from={{ scale: 0.8, rotate: -8 }} transition={spring(110, 20)}>
          <SnapshotDeck />
        </Enter>
      </div>
    </section>
  )
}

const snapshots = [
  { src: "/images/studio/oven.webp", stacked: [170, 100, -7], spread: [0, 130, -16], compact: [0, 120, -14] },
  { src: "/images/studio/bretzel.webp", stacked: [190, 94, 4], spread: [118, 92, -5], compact: [56, 96, -5] },
  { src: "/images/people/rita.webp", stacked: [176, 104, -3], spread: [242, 92, 6], compact: [112, 96, 5] },
  { src: "/images/studio/holiday-card.webp", stacked: [186, 96, 6], spread: [360, 130, 16], compact: [168, 120, 14] },
]

function SnapshotDeck() {
  const compact = useMediaQuery("(max-width: 809.98px)")
  const [open, setOpen] = useState(false)
  const transition = spring(180, 18)
  return (
    <motion.div
      className={styles.deck}
      onHoverStart={() => setOpen(true)}
      onHoverEnd={() => setOpen(false)}
      onTap={() => setOpen((v) => !v)}
    >
      {snapshots.map((s) => {
        const [x, y, rotate] = compact ? s.compact : open ? s.spread : s.stacked
        return (
          <motion.div
            key={s.src}
            className={styles.snapshot}
            initial={false}
            animate={{ x, y, rotate }}
            transition={transition}
          >
            <Image src={s.src} alt="" fill quality={85} sizes="450px" style={{ objectFit: "cover" }} />
          </motion.div>
        )
      })}
      <motion.span
        className={`${styles.deckHint} t-small`}
        initial={false}
        animate={{ y: open ? -30 : 0, opacity: open ? 0 : 1, rotate: -4 }}
        transition={transition}
      >
        Hover to spread
      </motion.span>
    </motion.div>
  )
}
