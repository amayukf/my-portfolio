export type ProjectFilter = 'ALL' | 'WEB' | 'MOBILE' | 'AI' | 'HARDWARE'

export type ProjectCategory = Exclude<ProjectFilter, 'ALL'>

export interface ProjectCaseStudy {
  slug: string
  number: string
  title: string
  categoryLabel: string
  categories: ProjectCategory[]
  shortDescription: string
  role: string
  launch: string
  teamContext: string
  recognition: string[]
  problem: string
  solution: string
  features: string[]
  stack: string[]
  learned: string[]
  github?: string
  isPrivateRepo?: boolean
  repoBadgeLabel?: string
  liveDemo?: string
  liveLabel?: string
  needsScreenshot: boolean
  needsLinks: boolean
  accentTint: string
  mockupVariant:
    | 'solstream'
    | 'fetena-hub'
    | 'enboch'
    | 'tegagn'
    | 'meketa'
    | 'tenaye'
    | 'coffee'
    | 'gifty'
    | 'blood'
    | 'shopease'
  thumbnail: string
  imageFit?: 'cover' | 'contain'
  mobileFrames?: {
    src: string
    label: string
  }[]
  gallery: {
    src: string
    caption: string
  }[]
}

export const projectFilters: ProjectFilter[] = ['ALL', 'WEB', 'MOBILE', 'AI', 'HARDWARE']

export const projects: ProjectCaseStudy[] = [
  {
    slug: 'solstream',
    number: '01',
    title: 'SolStream',
    categoryLabel: 'Web / AI / Web3',
    categories: ['WEB', 'AI'],
    shortDescription:
      'Non-custodial Solana tipping, real-time OBS SSE overlays, and ElevenLabs AI voice alerts for live streamers.',
    role: 'Full-Stack & Web3 Developer',
    launch: '2026',
    teamContext: 'DEV3PACK Solana Hackathon (Nov 2026 · 3rd Place)',
    recognition: ['Web', 'AI Voice', 'Web3', '3rd Place · DEV3PACK'],
    problem:
      'Streamers accepting crypto tips rarely get immediate, broadcast-ready audio/visual alerts that match traditional donation overlays without custodial friction.',
    solution:
      'Built a non-custodial Solana Devnet Anchor tipping flow (Blinks, QR, and tip page) wired to Supabase and a <10ms SSE OBS browser-source overlay that triggers ElevenLabs AI voice readouts.',
    features: [
      'Wallet-to-wallet Solana Devnet Anchor send_tip program (0% platform cut)',
      'Solana Blinks, QR, and tip page integration with verified on-chain events',
      'Real-time SSE OBS studio overlay (/overlay/[username]) with ElevenLabs TTS',
      'Supabase Postgres & Storage persistence for tip queue and audio clips',
    ],
    stack: ['Next.js', 'TypeScript', 'Solana Anchor', 'Supabase', 'ElevenLabs API'],
    learned: [
      'Managing asynchronous blockchain confirmation states cleanly in live UI overlays.',
      'Queuing SSE events and ElevenLabs audio playback in OBS browser sources without collisions.',
    ],
    github: 'https://github.com/amayukf/Solstream',
    liveDemo: 'https://solstream-six.vercel.app',
    needsScreenshot: false,
    needsLinks: false,
    accentTint: '#2B45FF',
    mockupVariant: 'solstream',
    thumbnail: '/images/projects/solstream-live.png',
    gallery: [
      { src: '/images/projects/solstream-live.png', caption: 'Live SolStream homepage & Devnet tip widget' },
      { src: '/images/projects/solstream-flow.svg', caption: 'Devnet transaction listener & ElevenLabs voice queue' },
    ],
  },
  {
    slug: 'fetena-hub',
    number: '02',
    title: 'Fetena Hub',
    categoryLabel: 'Web / EdTech',
    categories: ['WEB'],
    shortDescription:
      'Past examination archive and study platform built for Ambo University students, organized by stream and semester.',
    role: 'Full-Stack Developer',
    launch: '2026',
    teamContext: 'Ambo University Student Study Platform (Oct — Nov 2026)',
    recognition: ['Web', 'React 19', 'Ambo University', 'Cloudflare Pages'],
    problem:
      'University students spend hours chasing scattered PDFs and mismatched past exam papers across chat groups before midterms and finals.',
    solution:
      'Built Fetena Hub as a calm, structured archive organizing past exam papers by freshman/senior stream, year, and semester with instant course browsing and free sample previews.',
    features: [
      'Stream & semester course filter (Natural Science & Social Science)',
      'Structured course catalog with instant paper counts and sample previews',
      'Fast React 19 interface deployed on Cloudflare Pages for campus mobile speeds',
    ],
    stack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Cloudflare Pages'],
    learned: [
      'Designing calm information hierarchy so stressed students find the right course in seconds.',
      'Keeping initial bundle weight minimal for students on mobile data.',
    ],
    github: 'https://github.com/amayukf/Fetena-hub',
    liveDemo: 'https://fetenahub.pages.dev/',
    needsScreenshot: false,
    needsLinks: false,
    accentTint: '#0D5C46',
    mockupVariant: 'fetena-hub',
    thumbnail: '/images/projects/fetena-hub-live.png',
    gallery: [
      { src: '/images/projects/fetena-hub-live.png', caption: 'Live Fetena Hub homepage & semester course preview (fetenahub.pages.dev)' },
    ],
  },
  {
    slug: 'water-hyacinth-boat',
    number: '03',
    title: 'Water Hyacinth (Enboch) Boat',
    categoryLabel: 'Hardware / AI',
    categories: ['HARDWARE', 'AI'],
    shortDescription:
      'Solar-powered autonomous boat engineered to detect and collect invasive water hyacinth in Ethiopian lakes.',
    role: 'Hardware & AI Systems Builder',
    launch: '2026',
    teamContext: 'IDEEZA Hackathon Cohort 7 (Nov 2026 · 3rd Place)',
    recognition: ['Hardware', 'AI Vision', 'Solar', '3rd Place · IDEEZA'],
    problem:
      'Invasive water hyacinth (Enboch) chokes Ethiopian freshwater lakes such as Lake Tana and Lake Chamo, disrupting fishing, transport, and local ecosystems.',
    solution:
      'Designed an autonomous solar-powered surface craft in IDEEZA combining onboard vision detection for weed clusters with a mechanical collection conveyor.',
    features: [
      'Solar battery array sized for continuous daytime lake operation',
      'Vision-based cluster detection to steer toward dense hyacinth mats',
      'Front intake conveyor and holding bay for harvested biomass',
      'Telemetry link reporting battery level, GPS zone, and load capacity',
    ],
    stack: ['IDEEZA', 'Computer Vision', 'Embedded Control', 'Solar Power', 'Python'],
    learned: [
      'Translating ecological constraints on Ethiopian lakes into practical power and payload budgets.',
      'Coordinating mechanical CAD, power routing, and software detection pipelines under hackathon time limits.',
    ],
    github: undefined,
    repoBadgeLabel: 'Hardware on IDEEZA',
    liveDemo: 'https://www.ideeza.com/project/14535',
    liveLabel: 'View on IDEEZA',
    needsScreenshot: false,
    needsLinks: false,
    accentTint: '#1E6B52',
    mockupVariant: 'enboch',
    thumbnail: '/images/projects/enboch-live.png',
    imageFit: 'contain',
    gallery: [
      { src: '/images/projects/enboch-live.png', caption: 'IDEEZA 3D hardware render — solar twin-hull collector (ideeza.com/project/14535)' },
      { src: '/images/projects/enboch-arch.svg', caption: 'Solar power & collection conveyor system diagram' },
    ],
  },
  {
    slug: 'tegagn',
    number: '04',
    title: 'Tegagn (ጠጋኝ)',
    categoryLabel: 'Mobile / Web',
    categories: ['MOBILE', 'WEB'],
    shortDescription:
      'Service marketplace connecting Ethiopian households with vetted plumbers, electricians, and builders.',
    role: 'Mobile & Full-Stack Developer',
    launch: '2026',
    teamContext: 'INSA Summer Camp Project (Summer 2026)',
    recognition: ['Mobile', 'Web', 'INSA Camp', 'Marketplace'],
    problem:
      'Finding reliable plumbers, electricians, or masons in local neighborhoods relies mostly on word-of-mouth, with no clear pricing expectations or availability tracking.',
    solution:
      'Created Tegagn (ጠጋኝ), a dual mobile and web marketplace organizing local technicians by trade, location, and verified profile so households can request help quickly.',
    features: [
      'Category search across plumbing, electrical, masonry, and maintenance trades',
      'Technician onboarding profiles with service area and skill tags',
      'Job request flow with status tracking from request to completion',
      'Clean bilingual-friendly interface built for low-bandwidth mobile networks',
    ],
    stack: ['Flutter', 'React', 'TypeScript', 'REST API', 'PostgreSQL'],
    learned: [
      'Designing trust signals and simple status states for first-time marketplace users.',
      'Keeping mobile payloads lightweight for reliable use on 3G connections.',
    ],
    github: 'https://github.com/amayukf/Tegang',
    liveDemo: 'https://tegang.vercel.app',
    needsScreenshot: false,
    needsLinks: false,
    accentTint: '#2B45FF',
    mockupVariant: 'tegagn',
    thumbnail: '/images/projects/tegagn-live.jpg',
    gallery: [
      { src: '/images/projects/tegagn-live.jpg', caption: 'Live Tegagn web marketplace (tegang.vercel.app)' },
      { src: '/images/projects/tegagn-mobile.svg', caption: 'Mobile request tracking flow' },
    ],
  },
  {
    slug: 'ethio-scam-shield',
    number: '05',
    title: 'Ethio Scam Shield (Meketa)',
    categoryLabel: 'Mobile / AI',
    categories: ['MOBILE', 'AI'],
    shortDescription:
      'Offline-first SMS fraud detection, explainable AI, and bank receipt verification built in Flutter for Ethiopian mobile users.',
    role: 'Flutter & AI Developer',
    launch: '2026',
    teamContext: 'INSA Summer Camp Project (Summer 2026)',
    recognition: ['Mobile', 'Offline AI', 'INSA Camp', '43/43 Tests'],
    problem:
      'SMS phishing, fake prize alerts, and mobile-money impersonation target everyday phone users who often do not have active data connections to check suspicious links or receipts.',
    solution:
      'Built Meketa (መከታ) in Flutter 3.x to inspect incoming SMS messages offline with explainable risk scoring, paired with Gemini Flash analysis and live bank receipt verification.',
    features: [
      'Offline-first SMS fraud classification requiring zero mobile data',
      'Explainable risk breakdown highlighting suspicious sender IDs and urgency cues',
      'Live bank receipt verification alongside Gemini Flash AI checks',
      '43/43 automated test suite passing across Flutter mobile targets',
    ],
    stack: ['Flutter', 'Dart', 'Gemini Flash', 'On-Device NLP', 'Mobile Security'],
    learned: [
      'Balancing false-positive rates against recall when flagging financial SMS alerts.',
      'Combining fast local string heuristics with optional cloud verification.',
    ],
    github: 'https://github.com/amayukf/Meketa-scam-shield',
    liveDemo: undefined,
    needsScreenshot: false,
    needsLinks: false,
    accentTint: '#C83E2B',
    mockupVariant: 'meketa',
    thumbnail: '/images/projects/meketa-scamalert.png',
    mobileFrames: [
      { src: '/images/projects/meketa-dashboard.png', label: 'Home Dashboard' },
      { src: '/images/projects/meketa-scamalert.png', label: 'SMS Scam Alert' },
      { src: '/images/projects/meketa-history.png', label: 'Alert History' },
    ],
    gallery: [
      { src: '/images/projects/meketa-rules.svg', caption: 'On-device detection pipeline & alert states' },
    ],
  },
  {
    slug: 'tenaye-info',
    number: '06',
    title: 'Tenaye Info',
    categoryLabel: 'Web / AI',
    categories: ['WEB', 'AI'],
    shortDescription:
      'AI-powered medicine identification and information web app for Ethiopians in English and Amharic.',
    role: 'Full-Stack & AI Developer',
    launch: '[CONFIRM]',
    teamContext: 'Independent Product Build',
    recognition: ['Web', 'AI', 'Bilingual', 'Healthcare'],
    problem:
      'Patients often receive medication without clear instructions in a language they read comfortably, or struggle to verify dosage, side effects, and nearby pharmacy availability.',
    solution:
      'Built Tenaye Info as a bilingual English and Amharic web platform combining medicine photo upload, drug name search, a pharmacy locator, and a grounded AI Q&A assistant.',
    features: [
      'Medicine packaging photo upload for rapid drug identification',
      'Searchable medicine index in both English and Amharic (አማርኛ)',
      'Nearby pharmacy locator for practical access',
      'AI assistant explaining usage, precautions, and when to consult a pharmacist',
    ],
    stack: ['Next.js', 'TypeScript', 'Python', 'FastAPI', 'Vision AI'],
    learned: [
      'Designing responsible medical UX with clear disclaimers and source clarity.',
      'Handling Amharic Ge’ez script typography cleanly alongside English technical terms.',
    ],
    github: undefined,
    liveDemo: 'https://tenaye-info.onrender.com',
    needsScreenshot: false,
    needsLinks: true,
    accentTint: '#2B45FF',
    mockupVariant: 'tenaye',
    thumbnail: '/images/projects/tenaye-live.png',
    gallery: [
      { src: '/images/projects/tenaye-live.png', caption: 'Live Tenaye Info web app (tenaye-info.onrender.com)' },
      { src: '/images/projects/tenaye-chat.svg', caption: 'Pharmacy locator & Amharic AI guidance chat' },
    ],
  },
  {
    slug: 'coffee-drying-monitor',
    number: '07',
    title: 'Coffee Drying Monitor',
    categoryLabel: 'Hardware / IoT',
    categories: ['HARDWARE'],
    shortDescription:
      'Drying-bed sensor monitor for coffee washing stations tracking moisture, temperature, and uneven drying.',
    role: 'IoT & Interface Designer (Group)',
    launch: '2026',
    teamContext: 'IDEEZA Hackathon Group Project (Nov 2026)',
    recognition: ['Hardware', 'IoT', 'AgriTech', 'IDEEZA Hackathon'],
    problem:
      'At Ethiopian coffee washing stations, raised drying beds rely on manual checks; uneven moisture or overheating quietly degrades export cup quality.',
    solution:
      'Designed an IoT drying-bed monitor with IDEEZA that samples multi-zone bed moisture and temperature and raises alerts when sections dry unevenly.',
    features: [
      'Multi-point moisture and ambient temperature sensing across drying beds',
      'Automated uneven-drying threshold alerts for station operators',
      'Low-power sensor node layout built in IDEEZA for outdoor station use',
      'Batch timeline log correlating drying curves with lot quality',
    ],
    stack: ['IDEEZA', 'IoT Sensors', 'Telemetry UI', 'Embedded Systems'],
    learned: [
      'Designing practical alert thresholds around agricultural workflows rather than raw sensor dumps.',
      'Collaborating across hardware layout and operator-facing telemetry views.',
    ],
    github: undefined,
    repoBadgeLabel: 'Hardware on IDEEZA',
    liveDemo: 'https://www.ideeza.com/project/14322',
    liveLabel: 'View on IDEEZA',
    needsScreenshot: false,
    needsLinks: false,
    accentTint: '#7C4D2B',
    mockupVariant: 'coffee',
    thumbnail: '/images/projects/coffee-live.png',
    imageFit: 'contain',
    gallery: [
      { src: '/images/projects/coffee-live.png', caption: 'IDEEZA 3D hardware probe — coffee drying-bed monitor (ideeza.com/project/14322)' },
      { src: '/images/projects/coffee-node.svg', caption: 'IDEEZA sensor node & power layout' },
    ],
  },
  {
    slug: 'gifty-tech',
    number: '08',
    title: 'GiftyTech Ethiopia',
    categoryLabel: 'Web',
    categories: ['WEB'],
    shortDescription:
      'Production electronics and laptop storefront with a cinematic dark UI and 95+ Lighthouse score.',
    role: 'Frontend Engineer',
    launch: '2026',
    teamContext: 'Commercial Production Client (Jun 2026)',
    recognition: ['Web', 'Production', '95+ Lighthouse'],
    problem:
      'A local laptop and electronics retailer needed a credible, fast digital storefront capable of converting mobile shoppers and ranking cleanly in search.',
    solution:
      'Engineered a responsive React + TypeScript storefront with structured JSON-LD product/organization metadata, smooth motion, and direct inquiry channels.',
    features: [
      'Cinematic dark storefront UI with smooth 60fps transitions',
      '95+ Lighthouse performance and SEO with structured JSON-LD',
      'Product showcase organized for rapid mobile comparison',
      'Direct Telegram and contact conversion flows',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    learned: [
      'Maintaining high Lighthouse scores while shipping rich visual product sections.',
      'Structuring semantic markup and metadata for commercial local search visibility.',
    ],
    github: 'https://github.com/amayukf/gifty-tech',
    liveDemo: 'https://gifty-tech.vercel.app',
    needsScreenshot: false,
    needsLinks: false,
    accentTint: '#111113',
    mockupVariant: 'gifty',
    thumbnail: '/images/projects/gifty-live.jpg',
    gallery: [
      { src: '/images/projects/gifty-live.jpg', caption: 'Live GiftyTech Ethiopia storefront (gifty-tech.vercel.app)' },
    ],
  },
  {
    slug: 'addis-ababa-blood-management',
    number: '09',
    title: 'Addis Ababa Blood Management',
    categoryLabel: 'Web / Healthcare',
    categories: ['WEB'],
    shortDescription:
      'Full-stack blood donation network connecting donors with Addis Ababa regional drives, live impact tracking, and scheduling.',
    role: 'Full-Stack Developer',
    launch: '2026',
    teamContext: 'Full-Stack Healthcare Build (Feb 2026)',
    recognition: ['Full-stack', 'Django REST', 'React 19', 'Healthcare'],
    problem:
      'Regional blood centers needed a centralized workflow for donors to discover active Addis Ababa drives, schedule appointments, and track donation impact.',
    solution:
      'Built a decoupled Django REST API with JWT authentication paired with a React frontend supporting donor onboarding, blood tracking, and hospital scheduling.',
    features: [
      'Donor registration, impact tracking (+3 lives per donation), and scheduling',
      'JWT authentication with role-based access for Donors and Medical Admins',
      'Live regional blood drive discovery and station inventory tracking',
      'Deployed production frontend hosted on Cloudflare Pages',
    ],
    stack: ['React 19', 'Django REST', 'Python', 'JWT', 'PostgreSQL'],
    learned: [
      'Designing strict role boundaries between donor-facing endpoints and hospital admin routes.',
      'Structuring clear donation workflows that encourage repeat community participation.',
    ],
    github: undefined,
    isPrivateRepo: true,
    liveDemo: 'https://aablood.pages.dev/',
    needsScreenshot: false,
    needsLinks: false,
    accentTint: '#E11D48',
    mockupVariant: 'blood',
    thumbnail: '/images/projects/aablood-live.jpg',
    gallery: [
      { src: '/images/projects/aablood-live.jpg', caption: 'Live Addis Ababa Blood Management platform (aablood.pages.dev)' },
    ],
  },
  {
    slug: 'shopease',
    number: '10',
    title: 'ShopEase',
    categoryLabel: 'Mobile',
    categories: ['MOBILE'],
    shortDescription:
      'Cross-platform Flutter e-commerce mobile app consuming the Fake Store REST API.',
    role: 'Mobile Developer',
    launch: '2026',
    teamContext: 'Flutter Mobile Build (Aug 2026 · Riverpod + Fake Store API)',
    recognition: ['Mobile', 'Flutter', 'Riverpod', 'Dart'],
    problem:
      'Wanted a clean, responsive mobile commerce architecture implementing smooth category filtering, cart mutations, and resilient loading/error states in Flutter.',
    solution:
      'Developed ShopEase in Flutter and Dart using flutter_riverpod StateNotifier and AsyncValue patterns backed by the Fake Store API with structured product cards and real-time cart totals.',
    features: [
      'Riverpod StateNotifier cart and auth state with AsyncValue loading/error views',
      'Category tabs, product search, and responsive detail screens',
      'Asynchronous API error and retry handling for unreliable mobile networks',
    ],
    stack: ['Flutter', 'Dart', 'Riverpod', 'Fake Store API'],
    learned: [
      'Separating API repository layers cleanly from Flutter widget state with Riverpod.',
      'Enforcing single-source-of-truth AsyncValue states instead of raw loading flags.',
    ],
    github: 'https://github.com/amayukf/SHOPEASE',
    liveDemo: undefined,
    needsScreenshot: true,
    needsLinks: false,
    accentTint: '#2B45FF',
    mockupVariant: 'shopease',
    thumbnail: '/images/projects/shopease.svg',
    gallery: [
      { src: '/images/projects/shopease.svg', caption: 'ShopEase Flutter catalog & cart screens' },
    ],
  },
]
