"use client"

import Link from "next/link"
import { motion } from "motion/react"
import { spring } from "@/lib/motion"
import { navLinks, site, socials, trailImages } from "@/lib/site"
import { useMediaQuery } from "@/lib/useMediaQuery"
import { AnchorLink } from "./AnchorLink"
import { Icon } from "./Icon"
import ImageTrail from "./interactive/ImageTrail"
import LoopText from "./interactive/LoopText"
import styles from "./Footer.module.css"

const MotionLink = motion.create(Link)

export function Footer() {
  const phone = useMediaQuery("(max-width: 809.98px)")
  return (
    <footer className={styles.footer}>
      <ImageTrail
        images={trailImages}
        size={phone ? 130 : 200}
        spacing={phone ? 70 : 110}
        lifetime={1.4}
        rotation={10}
        radius={14}
        style={{ position: "absolute", inset: 0, zIndex: 0 }}
      />
      <div className={styles.top}>
        <div className={styles.contact}>
          <p className={`${styles.dim} t-small`}>Got an idea?</p>
          <a href={`mailto:${site.email}`} className={`${styles.link} t-s`}>
            {site.email}
          </a>
        </div>
        <ul className={styles.socials}>
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className={`${styles.link} t-label`}>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.knot}>
        <div className={styles.loop} aria-hidden="true">
          <LoopText
            text="Let’s twist something new ✦ hello@kringle.design ✦ "
            href=""
            bandColor="#FF4D1A"
            textColor="#111111"
            font={{ fontFamily: '"Inter", sans-serif', fontWeight: 400 }}
            fontSize={34}
            bandWidth={66}
            speed={60}
            hoverBoost={3}
            scrollBoost={1}
            direction="forward"
            orientation={phone ? "vertical" : "auto"}
            style={{ width: "100%", height: "100%" }}
          />
        </div>
        <MotionLink
          href="/contact"
          className={`${styles.center} t-label`}
          whileHover={{ scale: 1.08, rotate: -6 }}
          transition={spring(300, 22)}
        >
          <Icon name="arrowUpRight" size={26} />
          Start a project
        </MotionLink>
      </div>
      <div className={styles.bottom}>
        <p className={`${styles.dim} t-small`}>© 2026 Kringle Studio</p>
        <nav className={styles.nav} aria-label="Footer">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className={`${styles.link} t-label`}>
              {l.label}
            </Link>
          ))}
        </nav>
        <AnchorLink to="top" className={`${styles.link} t-small`}>
          Back to top ↑
        </AnchorLink>
      </div>
    </footer>
  )
}
