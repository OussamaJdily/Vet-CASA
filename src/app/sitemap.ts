import type { MetadataRoute } from "next"
import { projects } from "@/lib/projects"
import { site } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/work", "/services", "/about", "/contact", ...projects.map((p) => `/work/${p.slug}`)].map((path) => ({
    url: new URL(path, site.url).toString(),
  }))
}
