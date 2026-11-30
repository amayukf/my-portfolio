import type { Metadata } from 'next'
import { getGitHubSnapshot } from '@/lib/github'
import { AboutView } from '@/components/about/AboutView'

export const metadata: Metadata = {
  title: 'About',
  description:
    'About Amayu Kaba — 3rd-year IT student at Ambo University Woliso Campus, experience timeline, and technical stack.',
}

export default async function AboutPage() {
  const github = await getGitHubSnapshot('amayukf')
  return <AboutView github={github} />
}
