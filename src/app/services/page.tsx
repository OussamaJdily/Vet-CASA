import type { Metadata } from "next"
import { Faq } from "@/components/services/Faq"
import { MenuBoard } from "@/components/services/MenuBoard"
import { Portions } from "@/components/services/Portions"
import { Process } from "@/components/services/Process"
import { ServicesHeader } from "@/components/services/ServicesHeader"
import { pageMeta } from "@/lib/site"

export const metadata: Metadata = pageMeta(
  "Services & Pricing — Kringle Studio",
  "Brand identity, motion and film, websites and campaigns. See our menu with starting prices, how a project gets made, project formats and FAQs.",
  "/services",
  "/images/og/services.jpg",
)

export default function ServicesPage() {
  return (
    <>
      <ServicesHeader />
      <MenuBoard />
      <Process />
      <Portions />
      <Faq />
    </>
  )
}
