import type { Metadata } from "next"
import { NotFoundScene } from "@/components/NotFoundScene"

export const metadata: Metadata = {
  title: "Page Not Found — Kringle",
  description: "This page got burnt. Head back to the Kringle homepage and find something fresh.",
}

export default function NotFound() {
  return <NotFoundScene />
}
