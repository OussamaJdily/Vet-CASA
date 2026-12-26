"use client"

import Image from "next/image"
import { motion } from "motion/react"
import { spring } from "@/lib/motion"
import { Reveal } from "../Reveal"
import styles from "./about.module.css"

const hover = { whileHover: { scale: 1.02, rotate: -1.5 }, transition: spring(110, 20) }

export function Numbers() {
  return (
    <section className={styles.numbers}>
      <h2 className={`${styles.wide} t-l fit`}>The kringle, by numbers.</h2>
      <div className={styles.bento}>
        <motion.div className={`${styles.tile} ${styles.years}`} {...hover}>
          <p className="t-s">years of bending brands</p>
          <div className={styles.yearsBottom}>
            <Reveal from={{ y: 60 }} transition={spring(110, 20)}>
              <p className={styles.big}>12</p>
            </Reveal>
            <ul className={styles.milestones}>
              {["2014 · two desks, one oven", "2019 · first big award", "2026 · nine bakers"].map((m) => (
                <li key={m} className="t-small">
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
        <motion.div className={`${styles.tile} ${styles.brands}`} {...hover}>
          <p className="t-xl">140+</p>
          <p className="t-body">brands served, from corner bakeries to airlines</p>
        </motion.div>
        <motion.div className={`${styles.tile} ${styles.dog}`} {...hover}>
          <Image
            src="/images/studio/bretzel.webp"
            alt="Bretzel, the studio dachshund"
            fill
            quality={85}
            sizes="(max-width: 809px) 100vw, 480px"
            style={{ objectFit: "cover" }}
          />
          <div className={styles.dogCard}>
            <p className="t-s">1 studio dog</p>
            <p className="t-small muted">Bretzel. Head of morale, eats crusts.</p>
          </div>
        </motion.div>
        <motion.div className={`${styles.tile} ${styles.humans}`} {...hover}>
          <div className={styles.humansTop}>
            <p className="t-xl">9</p>
            <div className={styles.avatars}>
              {["rita", "jonas", "maeve", "pablo"].map((n) => (
                <span key={n}>
                  <Image
                    src={`/images/people/${n}.webp`}
                    alt=""
                    fill
                    quality={85}
                    sizes="40px"
                    style={{ objectFit: "cover" }}
                  />
                </span>
              ))}
            </div>
          </div>
          <p className="t-body">humans speaking six languages, badly in two</p>
        </motion.div>
      </div>
    </section>
  )
}
