# Amayu Kaba — Portfolio

Personal portfolio for **Amayu Kaba** (`Ameyu Keba`), a 3rd-year Information Technology student at **Ambo University Woliso Campus** building web, mobile, and AI-integrated products.

Live site: [amayukf.app](https://www.amayukf.app)

## Stack

- **Framework:** Next.js (App Router, TypeScript strict)
- **Styling:** Tailwind CSS v4 (Light default `#E9E9EB` + Dark toggle, `#2B45FF` electric blue accent)
- **Typography:** `Inter Tight`, `Inter`, and `JetBrains Mono` via `next/font/google`
- **Motion:** Framer Motion, GSAP (+ ScrollTrigger), Lenis smooth scroll
- **Analytics:** `@vercel/analytics`

## Routes

- `/` (`01 WORK`) — 3D S-curve project ribbon on desktop, vertical swipe carousel on mobile, category filters (`ALL / WEB / MOBILE / AI / HARDWARE`)
- `/work/[slug]` — Individual case study pages (`Problem -> Solution -> Key features -> Stack -> What I learned`)
- `/playground` (`02 PLAYGROUND`) — Multi-column parallax masonry grid with lightbox inspection
- `/about` (`03 ABOUT`) — Filterable experience list, split display header, ranked technical stack (`Strong / Comfortable / Learning`), and build-time GitHub snapshot
- `/achievements` (`04 ACHIEVEMENTS`) — Single-slide interactive milestone player with progress bar
- `/contact` (`05 CONTACT`) — Live Addis Ababa clock, magnetic `SAY HELLO` CTA, copy-to-clipboard email, and validated contact form (`POST /api/contact`)
- `/resume.html` — Printable resume sheet

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `RESEND_API_KEY` | Optional (Recommended) | Resend API key for sending contact form emails |
| `CONTACT_FROM_EMAIL` | Optional | Verified sender address for Resend (defaults to `Portfolio <onboarding@resend.dev>`) |
| `CONTACT_TO_EMAIL` | Optional | Recipient inbox (defaults to `ameyukeba@gmail.com`) |
| `FORMSPREE_ENDPOINT` | Optional fallback | Formspree endpoint URL used if `RESEND_API_KEY` is not set |

## Adding Content Without Touching Components

- **Projects:** Add an entry to `projects` in `data/projects.ts` and place thumbnail/gallery assets under `public/images/projects/`.
- **Playground:** Append items to `playgroundItems` in `data/playground.ts`.
- **Experience:** Add entries to `experiences` in `data/experience.ts`.
- **Achievements / Testimonials:** Append items to `achievements` in `data/achievements.ts` (supports `type: 'achievement'` or `type: 'testimonial'`).

## Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
```
