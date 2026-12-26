"use client"

import Image from "next/image"
import { motion } from "motion/react"
import { spring } from "@/lib/motion"
import styles from "./services.module.css"

const dishes = [
  {
    title: "Brand identity",
    image: "/images/work/hollow-packaging.webp",
    ring: "#FF4D1A",
    lines: [
      ["Naming", "from €4k"],
      ["Logo and identity system", "from €12k"],
      ["Brand guidelines", "from €6k"],
      ["Packaging", "from €8k"],
    ],
  },
  {
    title: "Motion & film",
    image: "/images/work/kinetica-stage.webp",
    ring: "#2D46F0",
    lines: [
      ["Launch film", "from €15k"],
      ["Logo animation", "from €3k"],
      ["Social loops", "from €5k"],
      ["3D product shots", "from €7k"],
    ],
  },
  {
    title: "Websites",
    image: "/images/work/soft-shapes.webp",
    ring: "#CFF35E",
    lines: [
      ["Framer website", "from €9k"],
      ["Webflow website", "from €12k"],
      ["Landing page", "from €4k"],
      ["Care plan", "€900 a month"],
    ],
  },
  {
    title: "Campaigns",
    image: "/images/work/campaign-tulips.webp",
    ring: "#FFC2D4",
    lines: [
      ["Campaign idea", "from €8k"],
      ["Photo shoot", "from €10k"],
      ["Social content", "€4k a month"],
      ["Out-of-home", "from €12k"],
    ],
  },
]

export function MenuBoard() {
  return (
    <section className={styles.board}>
      <div className={styles.boardHeading}>
        <h2 className="t-l">Today’s specials</h2>
        <p className={`${styles.boardNote} t-body`}>Prices are starting points. Every project is cooked to order.</p>
      </div>
      <div className={styles.dishes}>
        {dishes.map((d, i) => (
          <motion.article
            key={d.title}
            className={styles.dish}
            whileHover={{ scale: 1.01, rotate: i % 2 === 0 ? -1 : 1 }}
            transition={spring(260, 22)}
          >
            <header className={styles.dishHead}>
              <span className={styles.dishPhoto} style={{ "--stroke": `3px solid ${d.ring}` } as React.CSSProperties}>
                <Image src={d.image} alt="" fill quality={85} sizes="72px" style={{ objectFit: "cover" }} />
              </span>
              <div>
                <p className="t-small muted">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="t-m">{d.title}</h3>
              </div>
            </header>
            <dl className={styles.lines}>
              {d.lines.map(([name, price]) => (
                <div key={name} className={styles.line}>
                  <dt className="t-body-l">{name}</dt>
                  <span className={styles.leader} aria-hidden="true" />
                  <dd className="t-label">{price}</dd>
                </div>
              ))}
            </dl>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
