import type { MetadataRoute } from "next"
import { SITE_URL } from "@/app/_data/site"

// Everything is public, AI crawlers included.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", SITE_URL).href,
  }
}
