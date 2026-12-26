import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import { Footer } from "@/components/Footer"
import { Nav } from "@/components/Nav"
import { Providers } from "@/components/Providers"
import { pageMeta, site } from "@/lib/site"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...pageMeta(
    "Kringle — Creative Studio for Brands with a Twist",
    "Kringle is an independent creative studio for brand identity, motion and websites. Grab the ribbon, see the work and place your order.",
    "/",
    "/images/og/home.jpg",
  ),
}

export const viewport: Viewport = { themeColor: "#EFEDE8" }

const fonts = ["bricolage-600", "bricolage-700", "geist-400", "geist-500"]

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        {fonts.map((f) => (
          <link key={f} rel="preload" href={`/fonts/${f}.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" />
        ))}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <Providers>
          <Nav />
          <main className="page">{children}</main>
          <div className="reveal-space" id="contact" />
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
