"use client"

import Image from "next/image"
import { motion } from "motion/react"
import { spring } from "@/lib/motion"
import { Reveal } from "../Reveal"
import styles from "./about.module.css"

const team = [
  {
    id: "rita",
    name: "Rita Calado",
    role: "Founder & creative director",
    line: "Has eaten a kringle in 31 countries.",
    tilt: -2,
  },
  { id: "jonas", name: "Jonas Weber", role: "Design director", line: "Owns 40 identical blue jackets.", tilt: 2 },
  { id: "maeve", name: "Maeve O’Connell", role: "Motion lead", line: "Animates faster than she types.", tilt: -1.5 },
  { id: "pablo", name: "Pablo Ferrer", role: "Head of web", line: "Ships on Fridays. On purpose.", tilt: 1.5 },
]

export function Team() {
  return (
    <section id="team" className={styles.team}>
      <div className={styles.teamHeading}>
        <h2 className="t-l">The bakers.</h2>
        <p className="t-body-l muted">
          Nine people, four of them pictured, all of them slightly obsessed with kringles.
        </p>
      </div>
      <div className={styles.people}>
        {team.map((m, i) => (
          <Reveal key={m.id} from={{ y: 50 }} transition={spring(110, 22, i * 0.08)}>
            <motion.article
              className={styles.person}
              whileHover={{ y: -8, rotate: m.tilt }}
              transition={spring(110, 22)}
            >
              <div className={styles.portrait}>
                <Image
                  src={`/images/people/${m.id}.webp`}
                  alt={m.name}
                  fill
                  quality={85}
                  sizes="(max-width: 1199px) 50vw, 325px"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className={styles.personCopy}>
                <h3 className="t-s">{m.name}</h3>
                <p className="t-body muted">{m.role}</p>
                <p className="t-small">{m.line}</p>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
