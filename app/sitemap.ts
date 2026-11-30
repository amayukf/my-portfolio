import type { MetadataRoute } from 'next'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = profile.siteUrl
  const now = new Date()

  const staticRoutes = ['', '/playground', '/about', '/achievements', '/contact'].map(
    (route) => ({
      url: `${base}${route}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: route === '' ? 1 : 0.8,
    })
  )

  const workRoutes = projects.map((project) => ({
    url: `${base}/work/${project.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [...staticRoutes, ...workRoutes]
}
