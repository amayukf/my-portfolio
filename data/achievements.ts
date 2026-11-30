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
    date: '2025 — Present',
    outcome: 'Active Campus Initiative',
    confirmed: true,
    summary:
      'Started a student developer club on campus focused on moving beginners past tutorials into shipping and deploying real software with modern AI agent workflows.',
    highlights: [
      'Hands-on workshops taking students from Git basics to live web deployments',
      'Practical workflow coaching on pairing human engineering fundamentals with AI coding agents',
    ],
  },
  {
    id: 'sda-ai-camp',
    type: 'achievement',
    number: '02',
    category: 'Industrial AI Training',
    title: 'Skills Development Agency (SDA) Industrial AI Skills Camp',
    organization: 'Skills Development Agency (SDA)',
    date: 'Nov 2026',
    outcome: '[CONFIRM]',
    confirmed: false,
    summary:
      'Applied and entered qualification selection for the November 2026 Industrial AI Skills Camp focused on applied machine learning and production AI engineering.',
    highlights: [
      'Qualification selection stage completed in November 2026',
      'Final selection / cohort outcome pending confirmation ([CONFIRM])',
    ],
  },
  {
    id: 'ideeza-hackathon',
    type: 'achievement',
    number: '03',
    category: 'Hardware & AI Hackathon',
    title: 'IDEEZA Hackathon — Water Hyacinth (Enboch) Autonomous Boat',
    organization: 'IDEEZA',
    date: '[CONFIRM]',
    outcome: 'Result: [CONFIRM]',
    confirmed: false,
    summary:
      'Designed a solar-powered autonomous boat aimed at detecting and harvesting invasive water hyacinth (Enboch) across Ethiopian lakes such as Tana and Chamo.',
    highlights: [
      'Combined solar power budgeting, mechanical collection, and vision detection',
      'Followed up with an IoT Coffee Drying Monitor group competition build using IDEEZA',
    ],
    projectSlug: 'water-hyacinth-boat',
  },
  {
    id: 'dev3pack-hackathon',
    type: 'achievement',
    number: '04',
    category: 'Web3 & AI Hackathon',
    title: 'DEV3PACK Hackathon — SolStream Live Tipping & AI Voice',
    organization: 'DEV3PACK',
    date: 'Nov 2026',
    outcome: 'Result: [CONFIRM]',
    confirmed: false,
    summary:
      'Built SolStream on Solana devnet: non-custodial creator tipping tied to OBS SSE broadcast overlays and ElevenLabs synthesized voice alerts.',
    highlights: [
      'End-to-end Solana Anchor send_tip transaction tracking to <10ms OBS overlay',
      'Queued ElevenLabs voice readouts persisted with Supabase Postgres & Storage',
    ],
    projectSlug: 'solstream',
  },
  {
    id: 'insa-summer-camp',
    type: 'achievement',
    number: '05',
    category: 'Summer Engineering Camp',
    title: 'INSA Summer Camp — Tegagn & Ethio Scam Shield (Meketa)',
    organization: 'INSA Summer Camp',
    date: 'Aug — Sep 2026',
    outcome: 'Completed Camp Projects',
    confirmed: true,
    summary:
      'Shipped two Ethiopia-focused products during INSA summer camp: Tegagn (ጠጋኝ), a local trades marketplace, and Meketa, an offline Android SMS scam detector.',
    highlights: [
      'Tegagn: dual mobile/web marketplace connecting households with vetted local tradespeople',
      'Ethio Scam Shield (Meketa): zero-internet Android SMS phishing & scam protection',
    ],
    projectSlug: 'ethio-scam-shield',
  },
]
