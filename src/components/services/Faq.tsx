"use client"

import { AnimatePresence, motion } from "motion/react"
import { useId, useState } from "react"
import { spring } from "@/lib/motion"
import { site } from "@/lib/site"
import { Icon } from "../Icon"
import styles from "./services.module.css"

const faqs = [
  [
    "How long does a project take?",
    "Most identities take six to ten weeks. Websites take four to eight. Sprints are exactly two weeks, promise.",
  ],
  [
    "Do you work with startups?",
    "Yes, and with big companies too. We care more about how brave you are than how big you are.",
  ],
  [
    "Can you work with our in-house team?",
    "Absolutely. We often build the system and then hand it over with training, files and a cheat sheet.",
  ],
  [
    "What does it cost?",
    "Prices on the menu are starting points. After a short call we send a fixed quote, so there are no surprises.",
  ],
  [
    "Where are you based?",
    "Lisbon, with people in Berlin and Barcelona. We work with clients everywhere over video and very good coffee.",
  ],
]

export function Faq() {
  return (
    <section className={styles.faq}>
      <div className={styles.faqInner}>
        <div className={styles.faqIntro}>
          <h2 className="t-l">Questions, answered.</h2>
          <p className="t-body-l muted">Still curious? Ask us anything at {site.email}.</p>
        </div>
        <div className={styles.faqList}>
          {faqs.map(([q, a]) => (
            <Item key={q} question={q} answer={a} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Item({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const transition = spring(300, 30)
  return (
    <div className={styles.faqItem}>
      <h3>
        <button
          type="button"
          className={`${styles.faqButton} t-s`}
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          <span>{question}</span>
          <motion.span
            className={styles.faqIcon}
            initial={false}
            animate={{ rotate: open ? 45 : 0, backgroundColor: open ? "#ff4d1a" : "rgba(17, 17, 17, 0.06)" }}
            transition={transition}
          >
            <Icon name="plus" size={18} />
          </motion.span>
        </button>
      </h3>
      <div id={id}>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              className={styles.faqAnswer}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={transition}
            >
              <p className="t-body muted">{answer}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
