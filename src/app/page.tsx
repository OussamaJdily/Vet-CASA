import { Hero } from "@/components/home/Hero"
import { KindWords } from "@/components/home/KindWords"
import { Manifesto } from "@/components/home/Manifesto"
import { SelectedWork } from "@/components/home/SelectedWork"
import { Services } from "@/components/home/Services"

export default function HomePage() {
  return (
    <>
      <Hero />
      <Manifesto />
      <SelectedWork />
      <Services />
      <KindWords />
    </>
  )
}
