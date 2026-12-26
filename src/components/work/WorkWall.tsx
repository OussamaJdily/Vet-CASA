"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "motion/react"
import { spring } from "@/lib/motion"
import { projects, type Project } from "@/lib/projects"
import { Icon } from "../Icon"
import styles from "./WorkWall.module.css"

const MotionLink = motion.create(Link)
const transition = spring(220, 28)

export function WorkWall() {
  return (
    <section className={styles.section}>
      <h2 className={`${styles.title} t-l`}>Up close.</h2>
      <div className={styles.columns}>
        {[projects.slice(0, 3), projects.slice(3)].map((group, i) => (
          <div key={i} className={styles.column}>
            {group.map((p) => (
              <Card key={p.slug} project={p} />
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

function Card({ project: p }: { project: Project }) {
  return (
    <MotionLink href={`/work/${p.slug}`} className={styles.card} initial="rest" animate="rest" whileHover="hover">
      <div className={styles.media}>
        <motion.div
          className={styles.photo}
          variants={{ rest: { scale: 1 }, hover: { scale: 1.06 } }}
          transition={transition}
        >
          <Image
            src={p.cover}
            alt={p.name}
            fill
            quality={85}
            sizes="(max-width: 809px) 100vw, 660px"
            style={{ objectFit: "cover" }}
          />
        </motion.div>
        <motion.span
          className={`${styles.tag} t-label`}
          style={{ background: p.color, color: p.ink }}
          variants={{ rest: { opacity: 0, y: 14 }, hover: { opacity: 1, y: 0 } }}
          transition={transition}
        >
          See the case
          <Icon name="arrowUpRight" size={16} />
        </motion.span>
      </div>
      <div className={styles.meta}>
        <div className={styles.copy}>
          <h3 className="t-s">{p.name}</h3>
          <p className="t-body muted">{p.summary}</p>
        </div>
        <span className="t-body muted">{p.year}</span>
      </div>
    </MotionLink>
  )
}
