import type { Metadata } from 'next'
import { AchievementsView } from '@/components/achievements/AchievementsView'

export const metadata: Metadata = {
  title: 'Achievements',
  description:
    'Hackathons, campus developer club leadership, summer engineering camps, and milestones by Amayu Kaba.',
}

export default function AchievementsPage() {
  return <AchievementsView />
}
