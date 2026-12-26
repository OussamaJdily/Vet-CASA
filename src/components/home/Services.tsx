"use client"

import Image from "next/image"
import { AnimatePresence, motion } from "motion/react"
import { useState } from "react"
import { tween } from "@/lib/motion"
import { Icon } from "../Icon"
import { Reveal, SplitText } from "../Reveal"
import styles from "./Services.module.css"

const services = [
  {
    title: "Brand identity",
    color: "#111111",
    image: "/images/work/hollow-packaging.webp",
    text: "Names, logos and full systems with a twist you can spot from across the street.",
    chips: ["Naming", "Logo", "Guidelines", "Packaging"],
    short: ["Naming", "Logo", "Guidelines"],
  },
  {
    title: "Motion & film",
    color: "#2140E8",
    image: "/images/work/kinetica-stage.webp",
    text: "Launch films, idents and loops that make people stop scrolling mid‑thumb.",
    chips: ["Direction", "3D", "Edit", "Sound"],
    short: ["Direction", "3D", "Edit"],
  },
  {
    title: "Websites",
    color: "#FF4D1A",
    image: "/images/work/soft-shapes.webp",
    text: "Framer and Webflow sites that feel alive, load fast and are easy to update.",
    chips: ["UX", "Framer", "Webflow", "Motion"],
    short: ["UX", "Framer", "Motion"],
  },
  {
    title: "Campaigns",
    color: "#0F6B4C",
    image: "/images/work/campaign-tulips.webp",
    text: "Shoots, social and out‑of‑home ideas that people actually want to share.",
    chips: ["Shoots", "Social", "Out‑of‑home"],
    short: ["Shoots", "Social", "OOH"],
  },
]

const index = (i: number) => String(i + 1).padStart(2, "0")
const layout = { type: "spring", duration: 0.8, bounce: 0.12 } as const

export function Services() {
  return (
    <section id="services" className={styles.section}>
      <div className={styles.heading}>
        <SplitText text="Things we twist" className="t-xl fit" />
        <p className={`${styles.note} t-body muted balance`}>
          Four disciplines under one roof, so your brand, film and website finally speak the same language.
        </p>
      </div>
      <Accordion />
      <Stack />
    </section>
  )
}

function Accordion() {
  const [active, setActive] = useState(0)
  return (
    <Reveal className={styles.accordion} from={{ y: 60 }} amount={0.3} transition={tween(1.2, 0.1)}>
      {services.map((s, i) => {
        const on = i === active
        return (
          <motion.button
            key={s.title}
            type="button"
            className={styles.panel}
            aria-expanded={on}
            onHoverStart={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            initial={false}
            animate={{ flexGrow: on ? 100 : 0 }}
            transition={layout}
          >
            <span className={styles.photo}>
              <Image src={s.image} alt="" fill quality={85} sizes="800px" style={{ objectFit: "cover" }} />
            </span>
            <motion.span
              className={styles.fill}
              style={{ background: s.color }}
              initial={false}
              animate={{ opacity: on ? 0 : 1 }}
              transition={layout}
            />
            <motion.span
              className={styles.shade}
              initial={false}
              animate={{ opacity: on ? 1 : 0 }}
              transition={layout}
            />
            <span className={styles.top}>
              <span className="t-s">{index(i)}</span>
              <motion.span
                className={styles.plus}
                initial={false}
                animate={{ rotate: on ? 45 : 0 }}
                transition={layout}
              >
                <Icon name="plus" size={18} />
              </motion.span>
            </span>
            <span className={styles.bottom}>
              <span className={`${styles.title} ${on ? "t-m" : "t-s"}`}>{s.title}</span>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.span
                    key="copy"
                    className={styles.details}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0, transition: tween(0.6, 0.15) }}
                    exit={{ opacity: 0, transition: { duration: 0 } }}
                  >
                    <span className={`${styles.text} t-body`}>{s.text}</span>
                    <Chips items={s.chips} />
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
          </motion.button>
        )
      })}
    </Reveal>
  )
}

function Chips({ items }: { items: string[] }) {
  return (
    <span className={styles.chips}>
      {items.map((c) => (
        <span key={c} className={`${styles.chip} t-small`}>
          {c}
        </span>
      ))}
    </span>
  )
}

/** Tablet and phone version: sticky cards that pile up on scroll. */
function Stack() {
  return (
    <div className={styles.stack}>
      {services.map((s, i) => {
        const tilt = i % 2 === 0 ? -1.6 : 1.6
        return (
          <Reveal
            key={s.title}
            className={styles.card}
            style={{ background: s.color, top: [96, 110, 124, 138][i] }}
            from={{ y: 120, scale: 0.9, rotate: tilt * 4 }}
            rest={{ rotate: tilt }}
            amount={0.15}
            transition={tween(1.1)}
          >
            <Reveal className={styles.photo} from={{ scale: 1.35 }} amount={0.35} transition={tween(1.6, 0.25)}>
              <Image
                src={s.image}
                alt=""
                fill
                quality={85}
                sizes="(max-width: 809px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
              />
            </Reveal>
            <span className={styles.shade} />
            <Reveal className={styles.cardIndex} from={{ x: -20 }} amount={0.4} transition={tween(0.9, 0.6)}>
              <span className="t-s">{index(i)}</span>
            </Reveal>
            <Reveal className={styles.cardCopy} from={{ y: 36 }} amount={0.4} transition={tween(1, 0.7)}>
              <h3 className="t-m">{s.title}</h3>
              <p className={`${styles.text} t-body`}>{s.text}</p>
              <Chips items={s.short} />
            </Reveal>
          </Reveal>
        )
      })}
    </div>
  )
}
