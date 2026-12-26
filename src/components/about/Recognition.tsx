"use client"

import { motion } from "motion/react"
import { spring } from "@/lib/motion"
import styles from "./about.module.css"

const awards = [
  ["Site of the Day", "Awwwards", "Kinetica Festival", "2025"],
  ["Silver, Branding", "ADC Europe", "Femme Moto", "2025"],
  ["Certificate of excellence", "Type Directors Club", "Lumen & Co", "2026"],
  ["Wood Pencil", "D&AD", "Hollow Coffee", "2024"],
  ["Packaging of the year", "The Dieline", "Maison Vermeil", "2025"],
]

export function Recognition() {
  return (
    <section className={styles.recognition}>
      <div className={styles.recognitionInner}>
        <h2 className="t-l">Shiny things on the shelf.</h2>
        <ul className={styles.awards}>
          {awards.map(([prize, by, project, year]) => (
            <motion.li key={prize} className={styles.award} whileHover={{ x: 10 }} transition={spring(110, 22)}>
              <span className={`${styles.prize} t-s`}>{prize}</span>
              <span className={`${styles.by} t-body muted`}>{by}</span>
              <span className={`${styles.forProject} t-body`}>{project}</span>
              <span className="t-body muted">{year}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
