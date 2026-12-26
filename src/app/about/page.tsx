import type { Metadata } from "next"
import { AboutHeader } from "@/components/about/AboutHeader"
import { Numbers } from "@/components/about/Numbers"
import { Recognition } from "@/components/about/Recognition"
import { StudioPhoto } from "@/components/about/StudioPhoto"
import { Team } from "@/components/about/Team"
import { Values } from "@/components/about/Values"
import { pageMeta } from "@/lib/site"

export const metadata: Metadata = pageMeta(
  "About — Meet the Studio Behind Kringle",
  "Kringle is a nine-person creative studio in Lisbon. Meet the bakers, see what we believe and the awards on our shelf.",
  "/about",
  "/images/og/about.jpg",
)

export default function AboutPage() {
  return (
    <>
      <AboutHeader />
      <StudioPhoto />
      <Numbers />
      <Values />
      <Team />
      <Recognition />
    </>
  )
}
