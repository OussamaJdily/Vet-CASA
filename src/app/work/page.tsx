import type { Metadata } from "next"
import { WorkIndex } from "@/components/work/WorkIndex"
import { WorkWall } from "@/components/work/WorkWall"
import { pageMeta } from "@/lib/site"

export const metadata: Metadata = pageMeta(
  "Work — Selected Projects by Kringle",
  "Identities, films, campaigns and websites by Kringle, from a cobalt skincare rebrand to a desert motorbike launch and a neon beauty campaign.",
  "/work",
  "/images/og/work.jpg",
)

export default function WorkPage() {
  return (
    <>
      <WorkIndex />
      <WorkWall />
    </>
  )
}
