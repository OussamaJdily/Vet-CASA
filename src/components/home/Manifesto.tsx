"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "motion/react"
import { EASE, tween } from "@/lib/motion"
import { Icon } from "../Icon"
import { Reveal } from "../Reveal"
import styles from "./Manifesto.module.css"

type Token = { word: string; delay: number } | { image: string; delay: number }

const tokens: Token[] = [
  { word: "We", delay: 0 },
  { image: "/images/work/iridescent.webp", delay: 0.06 },
  { word: "twist", delay: 0.12 },
  { word: "ideas", delay: 0.18 },
  { word: "into", delay: 0.24 },
  { word: "brands", delay: 0.3 },
  { image: "/images/work/maison-chess.webp", delay: 0.36 },
  { word: "that", delay: 0.42 },
  { word: "people", delay: 0.48 },
  { word: "can’t", delay: 0.54 },
  { word: "stop", delay: 0.6 },
  { image: "/images/work/bloom.webp", delay: 0.66 },
  { word: "talking", delay: 0.72 },
  { word: "about.", delay: 0.78 },
]

const view = { once: false, amount: 0.5 }
const char = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)", transition: { duration: 1, ease: EASE } },
  shown: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, ease: EASE } },
}

export function Manifesto() {
  return (
    <section id="studio" className={styles.section}>
      <h2 className={`${styles.statement} t-l`}>
        <span className="sr-only">We twist ideas into brands that people can’t stop talking about.</span>
        {tokens.map((t, i) =>
          "word" in t ? (
            <motion.span
              key={i}
              aria-hidden="true"
              className="word"
              initial="hidden"
              whileInView="shown"
              viewport={view}
              variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.05, delayChildren: t.delay } } }}
            >
              {[...t.word].map((c, j) => (
                <motion.span key={j} className="char" variants={char}>
                  {c}
                </motion.span>
              ))}
            </motion.span>
          ) : (
            <motion.span
              key={i}
              aria-hidden="true"
              className={styles.pill}
              initial={{ opacity: 0, scale: 0.4, rotate: -12 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={view}
              transition={{ type: "spring", duration: 1.1, bounce: 0.35, delay: t.delay }}
            >
              <Image
                src={t.image}
                alt=""
                fill
                sizes="150px"
                quality={85}
                style={{ objectFit: "cover", objectPosition: "50% 40%" }}
              />
            </motion.span>
          ),
        )}
      </h2>
      <Reveal className={styles.intro} from={{ y: 24 }} transition={tween(1.2, 0.3)}>
        <p className={`${styles.copy} t-body-l muted`}>
          Kringle is an independent studio of designers, directors and developers. We build identities, films and
          websites with a little bend in them — the kind people screenshot and send to a friend.
        </p>
        <Link href="/about" className={`${styles.meet} t-s`}>
          Meet the studio
          <span className={styles.circle}>
            <Icon name="arrowUpRight" size={20} />
          </span>
        </Link>
      </Reveal>
    </section>
  )
}
