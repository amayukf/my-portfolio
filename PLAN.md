# Portfolio Redesign Plan

## Audit Summary (Existing Codebase)
- **Framework & Build**: Vite 8 + React 19 SPA (`src/App.tsx`), TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`), Framer Motion 12, Lucide React.
- **Routing**: Single-page scroll with hash anchors (`#about`, `#projects`, `#skills`, `#analytics`, `#contact`).
- **Styling**: Dark-only (`#0a0a0a`) glassmorphism cards with DM Sans font.
- **Data & Content**: Monolithic `src/data/portfolio.ts` containing profile info, old placeholder/outdated projects (`NeuroUI`, `EduHub`, `Trading Performance Analytics`, `IdentityCheck`), hard-coded GitHub metrics, and broken external image widgets (`github-readme-activity-graph`, `mshots`).
- **Assets & SEO**: `public/favicon.svg`, `public/resume.html`, `public/robots.txt`, `public/sitemap.xml`, JSON-LD Person schema in `index.html`, and Formspree ID in `.env`.

## Keep
- **Identity & Real Links**: `Amayu Kaba` (Ameyu Keba), `ameyukeba@gmail.com`, `github.com/amayukf`, `linkedin.com/in/ameyu-keba`, `t.me/ame_kt`, canonical domain `https://www.amayukf.app`.
- **Profile Photo**: Existing GitHub avatar (`https://avatars.githubusercontent.com/u/138348766?v=4`) with local cached fallback.
- **Real Projects & Links**: `GiftyTech Ethiopia` (`gifty-tech.vercel.app`, `github.com/amayukf/gifty-tech`) and `Woliso Blood Management` (`blood-donation-frontend-rxfc.onrender.com`, `github.com/amayukf/2blood-donation-management-system`).
- **Assets & Config**: `public/resume.html` (upgraded styling, preserved route `/resume.html`), `public/favicon.svg`, Formspree endpoint from `.env`, SEO metadata & Person JSON-LD schema.

## Rewrite / Migrate
- **Framework**: Migrate from Vite SPA to **Next.js (App Router)** with strict TypeScript, Tailwind CSS v4, Framer Motion, GSAP (+ ScrollTrigger), Lenis smooth scroll, and `@vercel/analytics`.
- **Typography & Palette**: `Inter Tight` + `Inter` + `JetBrains Mono` via `next/font/google`. Light mode default (`#E9E9EB` canvas, `#111113` ink, `#2B45FF` electric blue accent) with persistent top-right Light/Dark theme toggle.
- **Global Shell & Transitions**:
  - Persistent top bar (avatar + "Amayu", numbered nav `WORK⁰¹`–`CONTACT⁰⁵`, live Addis Ababa clock, theme toggle, "Say hello ↗" quick action).
  - Custom dot cursor (disabled on touch and reduced-motion).
  - Once-per-session glitch-assemble intro loader with pixel-block wipe (<= 2.5s, skippable).
  - Full-screen `#2B45FF` wavy SVG edge route transitions (`< 1.4s`) with `prefers-reduced-motion` fallback.
- **Data Layer (`/data/*.ts`)**: Split into typed `data/profile.ts`, `data/projects.ts`, `data/playground.ts`, `data/experience.ts`, `data/achievements.ts`, and `lib/github.ts` (build-time GitHub API fetch with graceful fallback).
- **Pages**:
  - `/` (`01 WORK`): Desktop CSS 3D S-curve project ribbon + category filters (`ALL / WEB / MOBILE / AI / HARDWARE`) + mobile vertical swipe carousel + local device-mockup thumbnails.
  - `/work/[slug]`: Sticky metadata case study layout, tick-mark scroll indicator, Problem -> Solution -> Key features -> Stack -> What I learned.
  - `/playground` (`02 PLAYGROUND`): Multi-column parallax masonry grid with lightbox modal.
  - `/about` (`03 ABOUT`): Filterable experience list, split giant `AMAYU` / `KABA` display with centered portrait, grouped ranked skills (`Strong / Comfortable / Learning`), and honest Open Source strip.
  - `/achievements` (`04 ACHIEVEMENTS`): Interactive single-slide player with progress bar, `"01 / 05"` counter, prev/next controls, and `[CONFIRM]` markers where outcomes are pending.
  - `/contact` (`05 CONTACT`): Split `LET'S` / `TALK` with magnetic `SAY HELLO ↗`, live Addis status, 3-column details + copy-email toast, and validated contact form backed by `POST /api/contact` (Resend + Formspree fallback + honeypot).
- **SEO**: Next.js Metadata API, dynamic `opengraph-image.tsx`, `app/sitemap.ts`, `app/robots.ts`, and JSON-LD `Person` schema.

## Delete
- Vite build files (`vite.config.ts`, `index.html`, `src/main.tsx`, `src/App.tsx`, `tsconfig.app.json`, `tsconfig.node.json`, `dist/`).
- Old dark-glassmorphism sections (`Hero.tsx`, `GitHubAnalytics.tsx` with broken external widgets, `GlassCard.tsx`, `MouseGlow.tsx`, `TypeWriter.tsx`, `AnimatedCounter.tsx`, `SectionHeading.tsx`).
- Unconfirmed/outdated featured project cards (`NeuroUI` moved to Playground; `EduHub`, `Trading Performance Analytics`, `IdentityCheck` removed).
- Hard-coded GitHub stats and `mshots` screenshot proxy calls.
