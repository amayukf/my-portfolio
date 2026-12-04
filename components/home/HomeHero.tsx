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
        <div className="order-2 lg:order-1 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.15em]">
            <span className="text-[var(--ink-subtle)]">FULL-STACK · MOBILE · AI</span>
            <span className="inline-flex items-center gap-1.5 text-[var(--accent)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              <span>{profile.openToWork}</span>
            </span>
          </div>

          <h1 className="font-display mt-5 text-[clamp(2.6rem,6.5vw,5.25rem)] font-black leading-[0.94] tracking-[-0.05em] text-[var(--ink)]">
            {profile.displayName}
            <span className="font-editorial mt-1 block text-[clamp(2rem,5vw,4.15rem)] font-normal italic leading-[1.02] text-[var(--ink-muted)]">
              {profile.role}.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base lg:text-[17px]">
            {profile.heroBio}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('work')}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--ink)] px-6 text-xs font-semibold text-[var(--bg)] transition hover:opacity-85 sm:text-sm"
            >
              <span>Explore work</span>
              <ArrowDown size={15} />
            </button>

            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-transparent px-5 text-xs font-semibold text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] sm:text-sm"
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

        {/* Right: Editorial Framed Portrait with Corner Brackets */}
        <div className="order-1 flex flex-col items-start lg:order-2 lg:col-span-5 lg:items-end">
          <div className="relative p-2.5">
            {/* Corner crop brackets */}
            <span aria-hidden="true" className="absolute left-0 top-0 h-4 w-4 border-l border-t border-[var(--border-strong)]" />
            <span aria-hidden="true" className="absolute right-0 top-0 h-4 w-4 border-r border-t border-[var(--border-strong)]" />
            <span aria-hidden="true" className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-[var(--border-strong)]" />
            <span aria-hidden="true" className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-[var(--border-strong)]" />

            <div className="relative h-36 w-36 overflow-hidden bg-[var(--surface)] sm:h-48 sm:w-48 lg:h-64 lg:w-64">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={profile.avatar}
                alt={profile.displayName}
                className="h-full w-full object-cover grayscale transition duration-500 hover:grayscale-0"
              />
            </div>
          </div>

          <div className="mt-2.5 flex w-full max-w-[164px] items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-subtle)] sm:max-w-[212px] lg:max-w-[276px]">
            <span>{profile.displayName}</span>
            <span>Ethiopia</span>
          </div>
        </div>
      </div>
    </section>
  )
}
