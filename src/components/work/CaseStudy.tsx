"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "motion/react"
import { spring } from "@/lib/motion"
import { useMediaQuery } from "@/lib/useMediaQuery"
import type { Project } from "@/lib/projects"
import { Icon } from "../Icon"
import { Enter } from "../Reveal"
import { Ticker } from "../Ticker"
import styles from "./CaseStudy.module.css"

const MotionLink = motion.create(Link)

export function CaseStudy({ project: p, next }: { project: Project; next: Project }) {
  const narrow = useMediaQuery("(max-width: 1199.98px)")
  const colors = { background: p.color, color: p.ink }
  const facts = [
    ["Client", p.client],
    ["Year", p.year],
    ["Industry", p.category],
    ["We did", p.services],
  ]
  const shots = [
    { src: p.image2, size: styles.a },
    { src: p.image3, size: styles.b },
    { src: p.cover, size: styles.a },
    { src: p.image2, size: styles.c },
    { src: p.image3, size: styles.d },
    { src: p.cover, size: styles.c },
  ]
  return (
    <>
      <section id="top" className={styles.poster} style={colors}>
        <div className={styles.posterInner}>
          <div className={styles.intro}>
            <MotionLink
              href="/work"
              className={`${styles.back} t-label`}
              whileHover={{ x: -4 }}
              transition={spring(300, 24)}
            >
              <Icon name="arrowLeft" size={16} />
              All work
            </MotionLink>
            <Enter from={{ y: 50 }} transition={spring(100, 20, 0.15)}>
              <h1 className="t-xl">{p.name}</h1>
            </Enter>
            <p className="t-m">{p.summary}</p>
            <dl className={styles.ticket}>
              {facts.map(([k, v]) => (
                <div key={k} className={styles.cell}>
                  <dt className="t-small">{k}</dt>
                  <dd className="t-label">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className={styles.coverWrap}>
            <Enter
              className={styles.cover}
              from={{ y: 120, rotate: 14 }}
              rest={{ rotate: narrow ? 2 : 4 }}
              transition={spring(100, 20, 0.15)}
              whileHover={{ scale: 1.02, rotate: 1 }}
            >
              <Image
                src={p.cover}
                alt={p.name}
                fill
                priority
                quality={85}
                sizes="(max-width: 1199px) 100vw, 900px"
                style={{ objectFit: "cover" }}
              />
            </Enter>
          </div>
        </div>
      </section>

      <section className={styles.story}>
        {[
          ["The brief", p.brief],
          ["The twist", p.twist],
        ].map(([title, text]) => (
          <div key={title} className={styles.storyRow}>
            <h2 className={`${styles.storyTitle} t-s`}>
              <span className={styles.dot} style={{ background: p.color }} />
              {title}
            </h2>
            <p className={`${styles.storyText} t-m`}>{text}</p>
          </div>
        ))}
      </section>

      <section className={styles.gallery} aria-label="Project gallery">
        <Ticker className={styles.ticker} velocity={45} hoverFactor={0.2}>
          {shots.map((s, i) => (
            <div key={i} className={`${styles.shot} ${s.size}`} style={{ rotate: `${i % 2 === 0 ? -2 : 2}deg` }}>
              <Image
                src={s.src}
                alt=""
                fill
                quality={85}
                sizes="840px"
                draggable={false}
                style={{ objectFit: "cover" }}
              />
            </div>
          ))}
        </Ticker>
      </section>

      <section className={styles.quoteBand} style={colors}>
        <blockquote className={`${styles.quote} t-l balance`}>{p.quote}</blockquote>
        <dl className={styles.stats}>
          {p.stats.map((s) => (
            <div key={s.label} className={styles.stat}>
              <dd className="t-l">{s.value}</dd>
              <dt className="t-body">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.next}>
        <p className={`${styles.nextLabel} t-label muted`}>Next up</p>
        <MotionLink
          href={`/work/${next.slug}`}
          className={styles.nextRow}
          whileHover={{ x: 14 }}
          transition={spring(260, 24)}
        >
          <span className={styles.nextCover}>
            <Image src={next.cover} alt="" fill quality={85} sizes="180px" style={{ objectFit: "cover" }} />
          </span>
          <span className={`${styles.nextName} t-xl`}>{next.name}</span>
          <Icon name="arrowRight" size={56} className={styles.nextArrow} />
        </MotionLink>
      </section>
    </>
  )
}
