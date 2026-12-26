"use client"

import { motion } from "motion/react"
import { EASE_LOOP, spring } from "@/lib/motion"
import { site } from "@/lib/site"
import { useMediaQuery } from "@/lib/useMediaQuery"
import OrderForm from "../interactive/OrderForm"
import { Enter } from "../Reveal"
import styles from "./contact.module.css"

const info = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "Phone", value: "+351 21 000 0000", href: "tel:+351210000000" },
  { label: "Studio", value: "Rua das Flores 28, Lisbon" },
  { label: "Hours", value: "Mon to Fri, 9:00 to 18:00" },
]

export function Order() {
  const phone = useMediaQuery("(max-width: 809.98px)")
  return (
    <section id="top" className={styles.order}>
      <div className={styles.heading}>
        <Enter className={styles.title} from={{ y: 40 }} transition={spring(110, 20, 0.1)}>
          <h1 className="t-xl">Let’s cook something.</h1>
        </Enter>
        <p className={`${styles.status} t-small`}>
          <motion.span
            className={styles.pulse}
            animate={{ opacity: [1, 0.4], scale: [1, 1.6] }}
            transition={{ duration: 0.9, ease: EASE_LOOP, repeat: Infinity, repeatType: "mirror" }}
          />
          We reply within one working day
        </p>
      </div>
      <Enter
        className={styles.ticket}
        from={{ y: 80, rotate: 4 }}
        rest={{ rotate: phone ? 0 : -1 }}
        transition={spring(110, 20, 0.35)}
      >
        <div className={styles.ticketHead}>
          <h2 className="t-s">Your order</h2>
          <p className="t-body muted">Fill in the blanks, we’ll do the baking</p>
        </div>
        <OrderForm
          recipient={site.email}
          // Point this at a form backend to receive orders directly instead of by email
          endpoint={process.env.NEXT_PUBLIC_ORDER_ENDPOINT ?? ""}
          subject="New project order"
          greeting="Hi Kringle, I’m"
          fromText="from"
          needText="We need a hand with"
          budgetText="and the budget is around"
          reachText="You can reach me at"
          namePlaceholder="your name"
          companyPlaceholder="company"
          emailPlaceholder="name@company.com"
          services={["a new brand", "a website", "a launch film", "a campaign", "a bit of everything"]}
          budgets={["under €10k", "€10k to €25k", "€25k to €50k", "€50k and up"]}
          noteTitle="Oh, and one more thing…"
          notePlaceholder="Deadlines, dreams, links, anything that helps."
          totalLabel="Total due today"
          totalText="€0.00, the first call is on us"
          buttonLabel="Place my order"
          pendingLabel="Sending…"
          successLabel="Order placed"
          errorLabel="Something went wrong, try again"
          successNote="Thanks! We’ll reply within one working day."
          missingNote="Fill in your name, the dish and your email first."
          displayFont="Bricolage Grotesque"
          bodyFont="Geist"
          ink="#111111"
          accent="#FF4D1A"
          muted="rgba(17, 17, 17, 0.6)"
          buttonText="#FFFFFF"
          errorColor="#D7263D"
        />
      </Enter>
      <dl className={styles.info}>
        {info.map((i) => (
          <div key={i.label}>
            <dt className="t-small">{i.label}</dt>
            <dd className="t-label">
              {i.href ? (
                <a href={i.href} className={`link ${styles.inkLink}`}>
                  {i.value}
                </a>
              ) : (
                i.value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
