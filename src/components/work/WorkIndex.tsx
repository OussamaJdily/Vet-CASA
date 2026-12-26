"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "motion/react"
import { spring } from "@/lib/motion"
import { projects } from "@/lib/projects"
import styles from "./WorkIndex.module.css"

const MotionLink = motion.create(Link)
const transition = spring(260, 26)

export function WorkIndex() {
  return (
    <>
      <section id="top" className={styles.header}>
        <div className={styles.headerInner}>
          <h1 className="t-xl">
            Work<span className={styles.count}>(06)</span>
          </h1>
          <p className={`${styles.lead} t-body-l muted`}>
            Brands we’ve bent into better shapes. Hover a name for a quick peek, or click in for the whole story.
          </p>
        </div>
      </section>
      <section className={styles.index}>
        <ul className={styles.list}>
          {projects.map((p) => (
            <li key={p.slug} className={styles.item}>
              <MotionLink
                href={`/work/${p.slug}`}
                className={styles.row}
                initial="rest"
                animate="rest"
                whileHover="hover"
                whileFocus="hover"
              >
                <motion.span
                  className={styles.dot}
                  style={{ background: p.color }}
                  variants={{ rest: { width: 0 }, hover: { width: 18 } }}
                  transition={transition}
                />
                <h2 className={`${styles.name} t-m`}>{p.name}</h2>
                <span className={`${styles.category} t-body muted`}>{p.category}</span>
                <span className="t-body muted">{p.year}</span>
                <motion.span
                  className={styles.peek}
                  aria-hidden="true"
                  variants={{
                    rest: { opacity: 0, scale: 0.6, rotate: 10 },
                    hover: { opacity: 1, scale: 1, rotate: -5 },
                  }}
                  transition={transition}
                >
                  <Image src={p.cover} alt="" fill quality={85} sizes="420px" style={{ objectFit: "cover" }} />
                </motion.span>
              </MotionLink>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
