import type { MetadataRoute } from "next"

import { site } from "@/lib/site"

// Add every public page here.
const paths = ["/"]

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: new URL(path, site.url).href }))
}
