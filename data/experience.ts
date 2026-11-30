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
    role: 'Founder & Lead',
    year: '2025 — Present',
    category: 'Community',
    detail:
      'Founded the campus developer club teaching beginners how to build and deploy real software using AI agents.',
  },
  {
    id: 'sda-ai-camp',
    name: 'Skills Development Agency (SDA) Industrial AI Camp',
    role: 'Applicant / Qualification Selection ([CONFIRM])',
    year: 'Nov 2026',
    category: 'AI',
    detail: 'Applied and entered qualification selection for industrial AI engineering training.',
  },
  {
    id: 'dev3pack',
    name: 'DEV3PACK Hackathon',
    role: 'SolStream Builder (Web / AI / Solana)',
    year: 'Nov 2026',
    category: 'AI',
    detail: 'Shipped SolStream — Solana devnet tipping with OBS SSE overlays and ElevenLabs voice.',
  },
  {
    id: 'ideeza-hackathon',
    name: 'IDEEZA Hackathon & Competition',
    role: 'Enboch Boat & Coffee Drying Monitor',
    year: '[CONFIRM]',
    category: 'AI',
    detail: 'Built autonomous water hyacinth boat prototype and IoT coffee drying-bed monitor.',
  },
  {
    id: 'insa-summer-camp',
    name: 'INSA Summer Camp',
    role: 'Mobile & Full-Stack Builder (Tegagn, Meketa)',
    year: 'Aug — Sep 2026',
    category: 'Mobile',
    detail: 'Built Tegagn service marketplace and Ethio Scam Shield (Meketa) offline SMS security app.',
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
    id: 'woliso-blood-prod',
    name: 'Woliso Blood Management',
    role: 'Full-Stack Engineer (Django + React 19)',
    year: 'Feb 2026',
    category: 'Web',
    detail: 'Engineered donor-dispatch and hospital scheduling platform deployed on Render.',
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
