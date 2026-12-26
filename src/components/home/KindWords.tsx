"use client"

import QuoteDeck from "../interactive/QuoteDeck"
import styles from "./KindWords.module.css"

const person = (name: string) => `/images/people/${name}.webp`

const quotes = [
  {
    quote:
      "They turned a sleepy swimwear label into the brand everyone screenshots. Sales doubled before summer even started.",
    name: "Inès Carvalho",
    role: "Brand Director, Maré Swim",
    image: person("ines"),
    color: "#FFE27A",
    ink: "#111111",
  },
  {
    quote: "Kringle doesn’t do safe. Our new identity had people queueing around the block on opening day.",
    name: "Theo Lindqvist",
    role: "Founder, Hollow Coffee",
    image: person("theo"),
    color: "#2D46F0",
    ink: "#FFFFFF",
  },
  {
    quote: "Four weeks, one campaign, three times the engagement. They think like strategists and play like artists.",
    name: "Margit Szabó",
    role: "CMO, Atelier Oro",
    image: person("margit"),
    color: "#CFF26A",
    ink: "#111111",
  },
  {
    quote: "The launch film they made still gets shared every single week. Pure, joyful craft from start to finish.",
    name: "Kenji Mori",
    role: "Creative Lead, Nightjar Records",
    image: person("kenji"),
    color: "#FF4D1A",
    ink: "#111111",
  },
  {
    quote: "Working with them felt like a creative holiday. We came back with a brand we’re genuinely proud of.",
    name: "Amara Okafor",
    role: "Co-founder, Sola Skin",
    image: person("amara"),
    color: "#FFC2D4",
    ink: "#111111",
  },
]

export function KindWords() {
  return (
    <section className={styles.section}>
      <div className={styles.layout}>
        <div className={styles.intro}>
          <h2 className="t-l">Kind words, said loudly.</h2>
          <p className="t-body-l muted">
            Every client gets a colour, a card and the last word. Flick one off the pile to read the next.
          </p>
        </div>
        <div className={styles.deck}>
          <QuoteDeck
            items={quotes}
            autoplay={6}
            quoteFont={{ fontFamily: '"Bricolage Grotesque", sans-serif', fontWeight: 600 }}
            bodyFont={{ fontFamily: '"Geist", sans-serif', fontWeight: 400 }}
            quoteSize={30}
            buttonColor="#FF4D1A"
            buttonInk="#111111"
            lineColor="rgba(17,17,17,0.18)"
            counterColor="#111111"
            style={{ width: "100%", height: "100%" }}
          />
        </div>
      </div>
    </section>
  )
}
