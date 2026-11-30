export type SkillTier = 'Strong' | 'Comfortable' | 'Learning'

export interface SkillGroup {
  tier: SkillTier
  summary: string
  items: {
    name: string
    context: string
  }[]
}

export const profile = {
  firstName: 'AMAYU',
  lastName: 'KABA',
  displayName: 'Amayu Kaba',
  fullName: 'Ameyu "Amayu" Keba',
  shortName: 'Amayu',
  role: 'Full-Stack & Mobile Developer',
  university: 'Ambo University Woliso Campus',
  academicYear: '3rd-year IT student',
  location: 'Woliso / Addis Ababa, Ethiopia',
  timezone: 'Africa/Addis_Ababa',
  avatar: 'https://avatars.githubusercontent.com/u/138348766?v=4',
  email: 'ameyukeba@gmail.com',
  github: 'https://github.com/amayukf',
  githubUsername: 'amayukf',
  linkedin: 'https://www.linkedin.com/in/ameyu-keba',
  telegram: 'https://t.me/ame_kt',
  telegramHandle: '@ame_kt',
  siteUrl: 'https://www.amayukf.app',
  resumeUrl: '/resume.html',
  statusText: 'online · say hi',
  openToWork: 'Internships, freelance & remote — from Ethiopia',
  heroBio:
    'I build web and mobile products end to end — and ship them. 3rd-year IT student at Ambo University Woliso Campus, building AI-integrated apps for real Ethiopian problems.',
  aboutStatement:
    'FULL-STACK & MOBILE DEVELOPER / BASED IN ETHIOPIA / BUILDING AI-POWERED PRODUCTS / REACT, NEXT.JS, FLUTTER, DJANGO, FASTAPI',
  aboutParagraphs: [
    'I am a 3rd-year Information Technology student at Ambo University Woliso Campus. I started building software by shipping practical tools for local gaps — hospital blood dispatch, offline SMS scam protection, bilingual medicine lookup, and campus platforms.',
    'Across web, mobile, and backend APIs, I take products from initial schema and UI layout to live deployment. I am looking for a software engineering internship or junior full-stack/mobile role where I can ship reliable code on an engineering team.',
  ],
  workingTogether: [
    'Available for software engineering internships, junior full-stack or Flutter roles, and focused freelance product builds.',
    'Based in Ethiopia (EAT, UTC+3) and comfortable working asynchronously with remote teams across time zones.',
  ],
} as const

export const skillGroups: SkillGroup[] = [
  {
    tier: 'Strong',
    summary: 'Daily production stack across web interfaces and backend APIs.',
    items: [
      { name: 'React & Next.js', context: 'App Router, SSR/ISR, accessible interactive UI' },
      { name: 'TypeScript', context: 'Strict domain modeling & end-to-end type safety' },
      { name: 'Tailwind CSS', context: 'Design systems, responsive layouts, custom theming' },
      { name: 'Python & Django / DRF', context: 'REST APIs, JWT auth, relational data models' },
      { name: 'Git & GitHub', context: 'Branch workflows, PR reviews, CI deployments' },
    ],
  },
  {
    tier: 'Comfortable',
    summary: 'Used across mobile, AI-integrated, and cloud-hosted deployments.',
    items: [
      { name: 'Flutter & Dart', context: 'Cross-platform Android apps & state management' },
      { name: 'FastAPI', context: 'Typed async Python endpoints & AI service wrappers' },
      { name: 'PostgreSQL & Supabase', context: 'Auth, row-level security, relational queries' },
      { name: 'Framer Motion & GSAP', context: '60fps choreography & scroll-linked motion' },
      { name: 'Vercel, Render & Netlify', context: 'Production deploys, env config, DNS' },
    ],
  },
  {
    tier: 'Learning',
    summary: 'Actively deepening through hackathons and current builds.',
    items: [
      { name: 'Solana & Web3 Tooling', context: 'Devnet tipping flows & wallet webhooks' },
      { name: 'IoT & Embedded Telemetry', context: 'Sensor monitoring prototypes via IDEEZA' },
      { name: 'System Design & Testing', context: 'Scalable queues, caching, E2E coverage' },
    ],
  },
]

export const navItems = [
  { code: '01', label: 'WORK', href: '/' },
  { code: '02', label: 'PLAYGROUND', href: '/playground' },
  { code: '03', label: 'ABOUT', href: '/about' },
  { code: '04', label: 'ACHIEVEMENTS', href: '/achievements' },
  { code: '05', label: 'CONTACT', href: '/contact' },
] as const
