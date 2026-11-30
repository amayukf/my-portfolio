export interface PlaygroundItem {
  id: string
  title: string
  category: 'Product' | 'Prototype' | 'Code' | 'Hardware' | 'UI Study'
  year: string
  summary: string
  stack: string[]
  aspect: 'tall' | 'square' | 'wide'
  previewType: 'ui' | 'code' | 'diagram'
  codeSnippet?: string
  accent?: string
  status?: string
  repoUrl?: string
  liveUrl?: string
}

export const playgroundItems: PlaygroundItem[] = [
  {
    id: 'transfer-tally',
    title: 'Transfer Tally',
    category: 'Product',
    year: '2026',
    summary:
      'Mobile-first PWA for Ethiopian cafe cashiers to scan Telebirr, CBE, Awash, and Dashen receipts with Gemini AI and catch duplicate payments.',
    stack: ['Next.js', 'TypeScript', 'Gemini AI', 'PWA'],
    aspect: 'tall',
    previewType: 'ui',
    status: 'Live PWA',
    repoUrl: 'https://github.com/amayukf/transfer-tally',
    liveUrl: 'https://transfer-tally.vercel.app',
  },
  {
    id: 'stocksafe-pro',
    title: 'StockSafe Pro V2',
    category: 'Product',
    year: '2026',
    summary:
      '100% offline-first inventory and POS PWA running locally in-browser with IndexedDB (Dexie.js) and Quagga2 camera barcode scanning.',
    stack: ['JavaScript', 'Dexie.js', 'Quagga2', 'PWA'],
    aspect: 'square',
    previewType: 'ui',
    status: 'Offline PWA',
    repoUrl: 'https://github.com/amayukf/stocksafe-pro',
  },
  {
    id: 'concept-master',
    title: 'ConceptMaster',
    category: 'Product',
    year: '2026',
    summary:
      'AI-powered study platform for Ethiopian Grades 9–12 covering Physics, Chemistry, Biology, and English on low-bandwidth mobile connections.',
    stack: ['TypeScript', 'AI Tutor', 'Low-Bandwidth'],
    aspect: 'square',
    previewType: 'ui',
    status: 'EdTech Build',
    repoUrl: 'https://github.com/amayukf/concept-master',
  },
  {
    id: 'crypto-alert-bot',
    title: 'Crypto Alert Bot',
    category: 'Prototype',
    year: '2026',
    summary:
      'Telegram bot built with Python and Aiogram delivering real-time decentralized exchange analytics and custom price alerts.',
    stack: ['Python', 'Aiogram', 'Telegram API'],
    aspect: 'wide',
    previewType: 'ui',
    status: 'Bot + Web',
    repoUrl: 'https://github.com/amayukf/crypto-aleert-bot',
    liveUrl: 'https://crypto-aleert-bot.vercel.app',
  },
  {
    id: 'granthunter',
    title: 'GrantHunter',
    category: 'Product',
    year: '2026',
    summary:
      'Next.js & TypeScript web application for discovering, filtering, and tracking builder grants and funding opportunities.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    aspect: 'square',
    previewType: 'ui',
    status: 'Live Web App',
    repoUrl: 'https://github.com/amayukf/GrantHunter',
    liveUrl: 'https://granthunter-seven.vercel.app/',
  },
  {
    id: 'exit-exam-checker',
    title: 'Exit Exam Checker',
    category: 'Prototype',
    year: '2026',
    summary:
      'Fast React + Vite utility built for Ethiopian university students to look up exit exam results cleanly on mobile.',
    stack: ['React', 'Vite', 'JavaScript'],
    aspect: 'wide',
    previewType: 'ui',
    status: 'Student Utility',
    repoUrl: 'https://github.com/amayukf/exit-exam-checker',
    liveUrl: 'https://exit-exam-checker.vercel.app',
  },
  {
    id: 'chat-webapp',
    title: 'Real-Time Chat WebApp',
    category: 'Prototype',
    year: '2026',
    summary:
      'Group chat application with instant Socket.IO messaging, live online presence indicators, and MongoDB persistence.',
    stack: ['React', 'Socket.IO', 'Express', 'MongoDB'],
    aspect: 'square',
    previewType: 'ui',
    status: 'Live on Render',
    repoUrl: 'https://github.com/amayukf/chat-webapp',
    liveUrl: 'https://chat-webapp-uf9r.onrender.com/',
  },
  {
    id: 'gifty-lotterybot',
    title: 'Gifty Lottery Bot',
    category: 'Prototype',
    year: '2026',
    summary:
      'Automated Telegram lottery bot featuring wallet balances, registration, and deposit screenshot verification built with Telegraf and Drizzle ORM.',
    stack: ['TypeScript', 'Telegraf', 'Drizzle ORM', 'SQLite'],
    aspect: 'square',
    previewType: 'ui',
    status: 'Telegram Bot',
    repoUrl: 'https://github.com/amayukf/gifty_lotterybot',
    liveUrl: 'https://t.me/giftylotterybot',
  },
  {
    id: 'mega-journal',
    title: 'MEGA JOURNAL',
    category: 'Product',
    year: '2026',
    summary:
      'Data-driven trading performance journal built with Vanilla JS, Express, MongoDB, and Chart.js to log trades, R:R edges, and drawdown leaks.',
    stack: ['JavaScript', 'Node.js', 'MongoDB', 'Chart.js'],
    aspect: 'tall',
    previewType: 'ui',
    accent: '#2B45FF',
    status: 'Live Web App',
    repoUrl: 'https://github.com/amayukf/trading-perfomance',
    liveUrl: 'https://mega-trading.vercel.app',
  },
  {
    id: 'focus-auwc',
    title: 'FOCUS AUWC Website',
    category: 'Product',
    year: '2026',
    summary:
      'Campus student fellowship hub built for Ambo University Woliso Campus with weekly schedules and mobile-first resources.',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    aspect: 'square',
    previewType: 'ui',
    status: 'Campus Web Build',
  },
  {
    id: 'horo-transport',
    title: 'Horo Transport (Transit Connect)',
    category: 'Prototype',
    year: '2025',
    summary:
      'Inter-city bus & route lookup interface designed around clear departure windows, seat availability, and local terminals.',
    stack: ['Flutter', 'FastAPI', 'Maps'],
    aspect: 'wide',
    previewType: 'ui',
    accent: '#2B45FF',
    status: 'Mobility Concept',
  },
  {
    id: 'neuroui',
    title: 'NeuroUI',
    category: 'Product',
    year: '2026',
    summary:
      'AI React component synthesizer pairing prompt-to-UI generation with an embedded Sandpack + Monaco live preview runtime.',
    stack: ['Next.js', 'Sandpack', 'Monaco'],
    aspect: 'tall',
    previewType: 'ui',
    status: 'Live Prototype',
    repoUrl: 'https://github.com/amayukf/NeuroUI',
    liveUrl: 'https://neuroui.onrender.com/',
  },
  {
    id: 'school-management',
    title: 'School Management App',
    category: 'Product',
    year: '2025',
    summary:
      'Attendance, gradebook, and parent-notice workflow built to replace paper ledgers for local schools.',
    stack: ['Django', 'React', 'PostgreSQL'],
    aspect: 'square',
    previewType: 'ui',
    status: 'System Build',
  },
  {
    id: 'lms-module',
    title: 'LMS Course Module',
    category: 'UI Study',
    year: '2025',
    summary:
      'Modular course player with rich-text lesson blocks, timed quizzes, and assignment uploads.',
    stack: ['React', 'Supabase', 'TipTap'],
    aspect: 'square',
    previewType: 'ui',
    status: 'UI Component Study',
  },
  {
    id: 'meketa-classifier',
    title: 'Meketa Offline SMS Scorer',
    category: 'Code',
    year: '2025',
    summary:
      'Zero-network heuristic + lightweight token scorer flagging mobile-money impersonation & urgency traps on Android.',
    stack: ['Kotlin', 'Python', 'NLP'],
    aspect: 'tall',
    previewType: 'code',
    codeSnippet: `fun scoreSmsRisk(body: String, sender: String): RiskResult {
  val normalized = body.lowercase().trim()
  val hits = scamSignals.filter { it.regex.containsMatchIn(normalized) }
  val unknownShortcode = !trustedSenders.contains(sender)
  val score = (hits.sumOf { it.weight } + if (unknownShortcode) 25 else 0).coerceAtMost(100)
  return RiskResult(score = score, reasons = hits.map { it.label })
}`,
  },
  {
    id: 'solstream-obs-queue',
    title: 'SolStream Voice Queue',
    category: 'Code',
    year: '2026',
    summary:
      'Sequential audio queue preventing overlapping ElevenLabs tip readouts inside OBS browser sources.',
    stack: ['TypeScript', 'Solana', 'ElevenLabs'],
    aspect: 'wide',
    previewType: 'code',
    codeSnippet: `async function enqueueAlert(tip: SolanaTipEvent) {
  queue.push(tip)
  if (isPlaying) return
  while (queue.length > 0) {
    const next = queue.shift()!
    isPlaying = true
    await playOverlayAndSpeech(next.sender, next.solAmount, next.audioUrl)
  }
  isPlaying = false
}`,
  },
  {
    id: 'coffee-telemetry-card',
    title: 'Coffee Bed Uneven-Drying Alert',
    category: 'Hardware',
    year: '2025',
    summary:
      'Sensor delta logic comparing moisture probes across raised washing-station beds to trigger turn reminders.',
    stack: ['IDEEZA', 'IoT', 'Telemetry'],
    aspect: 'square',
    previewType: 'diagram',
    status: 'Hardware Sketch',
  },
  {
    id: 'tenaye-bilingual-card',
    title: 'Tenaye Bilingual Label Parser',
    category: 'Code',
    year: '2025',
    summary:
      'FastAPI route structuring medicine OCR output into synchronized English & Amharic dosage cards.',
    stack: ['FastAPI', 'Python', 'Vision AI'],
    aspect: 'square',
    previewType: 'code',
    codeSnippet: `@router.post("/identify", response_model=MedicineCard)
async def identify_medicine(image: UploadFile, lang: Literal["en", "am"] = "am"):
    raw_text = await vision_extract(await image.read())
    match = await lookup_formulary(raw_text)
    return format_bilingual_card(match, primary_lang=lang)`,
  },
  {
    id: 'enboch-pathing',
    title: 'Enboch Lake Cluster Grid',
    category: 'Hardware',
    year: '2025',
    summary:
      'Solar budget vs. conveyor duty-cycle sketch for autonomous lake hyacinth collection passes.',
    stack: ['IDEEZA', 'Solar', 'Vision'],
    aspect: 'wide',
    previewType: 'diagram',
    status: 'Competition Sketch',
  },
  {
    id: 'django-jwt-dispatch',
    title: 'Blood Dispatch Role Guard',
    category: 'Code',
    year: '2025',
    summary:
      'DRF permission class isolating hospital station dispatch actions from public donor profiles.',
    stack: ['Django REST', 'JWT', 'Python'],
    aspect: 'square',
    previewType: 'code',
    codeSnippet: `class IsMedicalStationStaff(BasePermission):
    def has_permission(self, request, view):
        return bool(
            request.user
            and request.user.is_authenticated
            and request.user.role in ("STATION_ADMIN", "DISPATCHER")
        )`,
  },
]
