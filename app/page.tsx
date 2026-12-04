import { getGitHubSnapshot } from '@/lib/github'
import { HomeHero } from '@/components/home/HomeHero'
import { WorkRibbonView } from '@/components/work/WorkRibbonView'
import { PlaygroundView } from '@/components/playground/PlaygroundView'
import { AboutView } from '@/components/about/AboutView'
import { AchievementsView } from '@/components/achievements/AchievementsView'
import { ContactView } from '@/components/contact/ContactView'

export default async function HomePage() {
  const github = await getGitHubSnapshot('amayukf')

  return (
    <div>
      <HomeHero />

      <div id="work" className="scroll-mt-16 border-t border-[var(--border)]">
        <WorkRibbonView />
      </div>

      <div id="playground" className="scroll-mt-16 border-t border-[var(--border)]">
        <PlaygroundView embedded />
      </div>

      <div id="about" className="scroll-mt-16 border-t border-[var(--border)]">
        <AboutView github={github} embedded />
      </div>

      <div id="achievements" className="scroll-mt-16 border-t border-[var(--border)]">
        <AchievementsView />
      </div>

      <div id="contact" className="scroll-mt-16 border-t border-[var(--border)]">
        <ContactView />
      </div>
    </div>
  )
}
