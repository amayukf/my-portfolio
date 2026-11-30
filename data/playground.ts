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
    id: 'exam-papers-platform',
    title: 'Fetena Hub (Exam Papers Platform)',
    category: 'Product',
    year: '2026',
    summary:
      'Past examination archive and study platform for Ambo University students built with React 19 and hosted on Cloudflare Pages.',
    stack: ['React 19', 'TypeScript', 'Cloudflare Pages'],
    aspect: 'square',
    previewType: 'ui',
    status: 'Live Archive',
    repoUrl: 'https://github.com/amayukf/Fetena-hub',
    liveUrl: 'https://fetenahub.pages.dev/',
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
