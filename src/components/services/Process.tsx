"use client"

import { spring } from "@/lib/motion"
import { useMediaQuery } from "@/lib/useMediaQuery"
import { Reveal } from "../Reveal"
import styles from "./services.module.css"

const steps = [
  {
    week: "Week 1",
    title: "Knead",
    color: "#FFE27A",
    tilt: -3,
    text: "We dig into your business, your audience and the stuff that keeps you up at night.",
  },
  {
    week: "Week 2–3",
    title: "Shape",
    color: "#FFC2D4",
    tilt: 2,
    text: "Strategy and a big idea, shown as rough sketches you can poke holes in.",
  },
  {
    week: "Week 3–8",
    title: "Twist",
    color: "#CFF35E",
    tilt: -2,
    text: "The fun part. Design, film and code, with check-ins every single Friday.",
  },
  {
    week: "Launch",
    title: "Bake",
    color: "#FF4D1A",
    tilt: 3,
    text: "We ship it, measure it and stick around to keep it fresh and warm.",
  },
]

export function Process() {
  const phone = useMediaQuery("(max-width: 809.98px)")
  return (
    <section className={styles.process}>
      <h2 className={`${styles.processTitle} t-l`}>
        <span>How a kringle gets made.</span>
      </h2>
      <ol className={styles.steps}>
        {steps.map((s, i) => (
          <li key={s.title}>
            <Reveal
              key={phone ? "flat" : "tilted"}
              className={styles.step}
              style={{ background: s.color }}
              from={{ y: 60, rotate: phone ? 0 : s.tilt }}
              rest={{ rotate: phone ? 0 : s.tilt }}
              amount={0.2}
              transition={spring(120, 20, i * 0.08)}
              whileHover={{ scale: 1.04, rotate: 0, transition: spring(260, 18) }}
            >
              <div className={styles.stepTop}>
                <span className="t-l">{String(i + 1).padStart(2, "0")}</span>
                <span className="t-small">{s.week}</span>
              </div>
              <div className={styles.stepCopy}>
                <h3 className="t-m">{s.title}</h3>
                <p className="t-body">{s.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
