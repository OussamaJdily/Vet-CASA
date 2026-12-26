import type { NextConfig } from "next"
import path from "node:path"

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  outputFileTracingRoot: path.resolve("."),
  images: {
    formats: ["image/webp"],
    qualities: [75, 85],
    deviceSizes: [390, 640, 828, 1080, 1440, 1920],
    minimumCacheTTL: 31536000,
  },
  async headers() {
    return [
      {
        source: "/fonts/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ]
  },
}

export default config
