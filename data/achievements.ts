export interface AchievementSlide {
  id: string
  type: 'achievement' | 'testimonial'
  number: string
  category: string
  title: string
  organization: string
  date: string
  outcome: string
  confirmed: boolean
  summary: string
  highlights: string[]
  projectSlug?: string
  quote?: string
  author?: string
  authorRole?: string
  videoUrl?: string
}

export const achievements: AchievementSlide[] = [
  {
    id: 'auwc-dev-club',
    type: 'achievement',
    number: '01',
    category: 'Community Leadership',
    title: 'Founded Developer Club at Ambo University Woliso Campus',
    organization: 'Ambo University Woliso Campus',
    date: 'Oct 2025 — Present',
    outcome: 'Founder & Leader',
    confirmed: true,
    summary:
      'Founded the campus developer club in October 2025, guiding beginners from fundamentals into building and deploying real software using AI coding agents.',
    highlights: [
      'Hands-on sessions moving students past tutorials into live web deployments',
      'Teaching practical workflows combining software fundamentals with AI agents',
    ],
  },
  {
    id: 'ideeza-hackathon',
    type: 'achievement',
    number: '02',
    category: 'Hardware & AI Hackathon',
    title: 'IDEEZA Hackathon (Cohort 7) — Enboch Boat & Coffee Monitor',
    organization: 'IDEEZA',
    date: 'Nov 2026',
    outcome: '3rd Place · Certificate Available',
    confirmed: true,
    summary:
      'Placed 3rd in IDEEZA Hackathon Cohort 7 with a solar-powered autonomous water hyacinth (Enboch) collector boat, alongside an IoT Coffee Drying Monitor group project.',
    highlights: [
      'Combined solar power budgeting, mechanical intake design, and vision detection',
      'Built an IoT Coffee Drying Monitor group entry tracking bed moisture & temperature',
    ],
    projectSlug: 'water-hyacinth-boat',
  },
  {
    id: 'dev3pack-hackathon',
    type: 'achievement',
    number: '03',
    category: 'Web3 & AI Hackathon',
    title: 'DEV3PACK Hackathon — SolStream Live Tipping & AI Voice',
    organization: 'DEV3PACK',
    date: 'Nov 2026',
    outcome: '3rd Place',
    confirmed: true,
    summary:
      'Won 3rd place building SolStream on Solana devnet: non-custodial creator tipping wired to <10ms OBS SSE overlays and ElevenLabs synthesized voice alerts.',
    highlights: [
      'End-to-end Solana Anchor send_tip program to live OBS browser source',
      'Queued ElevenLabs voice readouts backed by Supabase Postgres & Storage',
    ],
    projectSlug: 'solstream',
  },
  {
    id: 'sda-ai-camp',
    type: 'achievement',
    number: '04',
    category: 'Industrial AI Training',
    title: 'Skills Development Agency (SDA) Industrial AI Skills Camp',
    organization: 'Skills Development Agency (SDA)',
    date: '21–23 Sep 2026 · Qualification Oct 2026',
    outcome: 'Completed Online Camp · Qualification Submitted',
    confirmed: true,
    summary:
      'Attended and completed the online Industrial AI Skills Camp (21–23 Sep 2026), then submitted CV and portfolio for qualification selection in October 2026.',
    highlights: [
      'Completed intensive 3-day online industrial AI sessions (21–23 Sep 2026)',
      'Submitted CV + portfolio package for qualification selection (Oct 2026)',
    ],
  },
  {
    id: 'insa-summer-camp',
    type: 'achievement',
    number: '05',
    category: 'Summer Engineering Camp',
    title: 'INSA Summer Camp — Tegagn & Ethio Scam Shield (Meketa)',
    organization: 'INSA Summer Camp',
    date: 'Summer 2026',
    outcome: 'Completed · Certificate Coming Soon',
    confirmed: true,
    summary:
      'Completed INSA Summer Camp 2026 by shipping two local-first products: Tegagn (ጠጋኝ), a trades marketplace, and Meketa, an offline-first Flutter SMS scam detector.',
    highlights: [
      'Tegagn: dual mobile/web marketplace connecting households with local technicians',
      'Meketa: offline-first SMS fraud detection & receipt check with 43/43 passing tests',
    ],
    projectSlug: 'ethio-scam-shield',
  },
  {
    id: 'cursor-hackathon',
    type: 'achievement',
    number: '06',
    category: 'AI Engineering Hackathon',
    title: 'Cursor Hackathon — 3rd Place Finish',
    organization: 'Cursor Hackathon',
    date: '2025',
    outcome: '3rd Place · Certificate Available',
    confirmed: true,
    summary:
      'Placed 3rd at the 2025 Cursor Hackathon, earning a podium finish and official certificate.',
    highlights: [
      'Rapid AI-assisted product build shipped under competition time limits',
      '3rd place certificate awarded (2025)',
    ],
  },
]
