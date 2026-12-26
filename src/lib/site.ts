import type { Metadata } from "next"

export const site = {
  name: "Kringle",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "hello@kringle.design",
}

export const navLinks = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
]

export const socials = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Behance", href: "https://behance.net" },
  { label: "Dribbble", href: "https://dribbble.com" },
]

const ribbon = (n: string) => `/images/ribbon/${n}.webp`

export const ribbonImages = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14"].map(ribbon)
export const trailImages = ["01", "05", "02", "09", "13", "08", "12", "10", "03", "04", "07", "15"].map(ribbon)

export function pageMeta(title: string, description: string, path: string, image: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, title, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  }
}
