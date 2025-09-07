import type { MetadataRoute } from 'next'

;() => {
  ;({
    rules: {
      userAgent: undefined,
      allow: undefined,
      disallow: undefined,
      crawlDelay: undefined,
    },
    sitemap: undefined,
    host: undefined,
  }) satisfies MetadataRoute.Robots
}
