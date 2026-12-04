'use client'

import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react'
import { profile } from '@/data/profile'

export function HomeHero() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="mx-auto max-w-[1440px] px-4 pb-10 pt-8 sm:px-6 sm:pb-14 sm:pt-12 lg:px-10 lg:pb-16 lg:pt-14"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: Who I Am */}
        <div className="order-2 lg:order-1 lg:col-span-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2B45FF]" />
            <span>{profile.openToWork}</span>
          </div>

          <h1 className="font-display mt-4 text-[clamp(2.5rem,6.5vw,5.25rem)] font-black leading-[0.94] tracking-[-0.05em] text-[var(--ink)]">
            {profile.displayName}
            <span className="block text-[var(--accent)]">{profile.role}.</span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base lg:text-[17px]">
            {profile.heroBio}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('work')}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#2B45FF] px-6 text-xs font-semibold text-white shadow-md shadow-[#2B45FF]/20 transition hover:bg-[#1E36E0] sm:text-sm"
            >
              <span>Explore work</span>
              <ArrowDown size={15} />
            </button>

            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-5 text-xs font-semibold text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] sm:text-sm"
            >
              <FileText size={15} />
              <span>Resume</span>
              <ArrowUpRight size={14} />
            </a>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex h-11 items-center gap-1.5 px-3 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)] transition hover:text-[var(--accent)]"
            >
              <span>Contact</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>

        {/* Right: Portrait Card */}
        <div className="order-1 flex items-center gap-4 lg:order-2 lg:col-span-4 lg:justify-end">
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-[#2B45FF]/40 shadow-xl sm:h-32 sm:w-32 lg:h-48 lg:w-48">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile.avatar}
              alt={profile.displayName}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="lg:hidden">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
              {profile.academicYear}
            </p>
            <p className="mt-1 text-xs text-[var(--ink-muted)]">{profile.university}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
