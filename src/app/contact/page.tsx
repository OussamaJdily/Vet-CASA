import type { Metadata } from "next"
import { Order } from "@/components/contact/Order"
import { OtherWays } from "@/components/contact/OtherWays"
import { pageMeta } from "@/lib/site"

export const metadata: Metadata = pageMeta(
  "Contact — Start a Project with Kringle",
  "Fill in the blanks and tell us about your brand, website or film. Email, phone and studio address included. We reply within one working day.",
  "/contact",
  "/images/og/contact.jpg",
)

export default function ContactPage() {
  return (
    <>
      <Order />
      <OtherWays />
    </>
  )
}
