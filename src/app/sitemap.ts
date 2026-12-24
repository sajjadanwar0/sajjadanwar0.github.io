import type { MetadataRoute } from 'next'

import { papers } from '@/data/papers'
import { navigation, site } from '@/data/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '/',
    ...navigation.map((item) => item.href),
    ...papers.map((paper) => `/publications/${paper.slug}/`),
  ].map((path) => ({ url: `${site.url}${path}` }))
}
