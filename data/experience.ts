export type ExperienceCategory = 'All' | 'Web' | 'Mobile' | 'AI' | 'Community'

export interface ExperienceItem {
  id: string
  name: string
  role: string
  year: string
  category: Exclude<ExperienceCategory, 'All'>
  detail: string
}

export const experienceFilters: ExperienceCategory[] = [
  'All',
  'Web',
  'Mobile',
  'AI',
  'Community',
]

export const experiences: ExperienceItem[] = [
  {
    id: 'auwc-dev-club',
    name: 'Ambo University Woliso Campus Developer Club',
    role: 'Founder & Leader',
    year: 'Oct 2025 — Present',
    category: 'Community',
    detail:
      'Founded the campus developer club in 2025, teaching beginners to build and deploy real software with AI agents.',
  },
  {
    id: 'dev3pack',
    name: 'DEV3PACK Hackathon',
    role: '3rd Place · SolStream (Web / AI / Solana)',
    year: 'Nov 2026',
    category: 'AI',
    detail:
      'Placed 3rd shipping SolStream — non-custodial Solana devnet tipping with OBS SSE overlays and ElevenLabs voice.',
  },
  {
    id: 'ideeza-hackathon',
    name: 'IDEEZA Hackathon (Cohort 7)',
    role: '3rd Place · Enboch Boat & Coffee Drying Monitor',
    year: 'Nov 2026',
    category: 'AI',
    detail:
      'Placed 3rd with the autonomous solar water hyacinth boat (certificate available) and built the Coffee Drying Monitor group project.',
  },
  {
    id: 'sda-ai-camp',
    name: 'Skills Development Agency (SDA) Industrial AI Skills Camp',
    role: 'Camp Graduate & Qualification Applicant',
    year: 'Sep — Oct 2026',
    category: 'AI',
    detail:
      'Attended and completed the online camp (21–23 Sep 2026) and submitted CV + portfolio for qualification selection (Oct 2026).',
  },
  {
    id: 'insa-summer-camp',
    name: 'INSA Summer Camp',
    role: 'Mobile & Full-Stack Builder (Tegagn, Meketa)',
    year: 'Summer 2026',
    category: 'Mobile',
    detail:
      'Completed summer camp building Tegagn service marketplace and Ethio Scam Shield (Meketa) offline SMS security app.',
  },
  {
    id: 'gifty-tech-prod',
    name: 'GiftyTech Ethiopia',
    role: 'Frontend Engineer (Production)',
    year: 'Jun 2026',
    category: 'Web',
    detail: 'Designed and deployed commercial electronics storefront scoring 95+ on Lighthouse.',
  },
  {
    id: 'addis-ababa-blood-prod',
    name: 'Addis Ababa Blood Management',
    role: 'Full-Stack Engineer (Django + React 19)',
    year: 'Feb 2026',
    category: 'Web',
    detail: 'Engineered regional blood donor dispatch and hospital scheduling platform deployed at aablood.pages.dev.',
  },
  {
    id: 'cursor-hackathon',
    name: 'Cursor Hackathon',
    role: '3rd Place (Certificate)',
    year: '2025',
    category: 'AI',
    detail: 'Earned 3rd place recognition and certificate at the 2025 Cursor Hackathon.',
  },
  {
    id: 'open-source-github',
    name: 'Open Source (@amayukf)',
    role: 'Independent Builder',
    year: 'Jul 2023 — Present',
    category: 'Web',
    detail: 'Building and shipping web, mobile, and Python repositories in public on GitHub.',
  },
]
