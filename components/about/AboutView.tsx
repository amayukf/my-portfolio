'use client'

import { useMemo, useState } from 'react'
import { ArrowUpRight, FileText, GitBranch, Star } from 'lucide-react'
import { experienceFilters, experiences, type ExperienceCategory } from '@/data/experience'
import { profile, skillGroups } from '@/data/profile'
import type { GitHubSnapshot } from '@/lib/github'
import { TransitionLink } from '@/components/ui/TransitionLink'

export function AboutView({
  github,
  embedded = false,
}: {
  github: GitHubSnapshot
  embedded?: boolean
}) {
  const [filter, setFilter] = useState<ExperienceCategory>('All')
  const [showAllExp, setShowAllExp] = useState(false)
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const filteredExperiences = useMemo(() => {
    if (filter === 'All') return experiences
    return experiences.filter((item) => item.category === filter)
  }, [filter])

  const visibleExperiences = useMemo(() => {
    if (!embedded || showAllExp || filter !== 'All') return filteredExperiences
    return filteredExperiences.slice(0, 4)
  }, [embedded, showAllExp, filter, filteredExperiences])

  return (
    <section
      aria-label="About Amayu Kaba"
      className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-12"
    >
      {/* Top Row: Left Experience List + Top-Right Blue Statement */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
        {/* Left: Filterable Experience List */}
        <div className="order-2 lg:order-1 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
              03 / EXPERIENCE
            </span>
            <div
              role="tablist"
              aria-label="Filter experience"
              className="flex flex-wrap gap-1"
            >
              {experienceFilters.map((cat) => {
                const active = filter === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(cat)}
                    className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition ${
                      active
                        ? 'bg-[var(--ink)] text-[var(--bg)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--accent)]'
                    }`}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>
          </div>

          <ul className="divide-y divide-[var(--border)]">
            {visibleExperiences.map((item) => {
              const isHovered = hoveredId === item.id
              return (
                <li
                  key={item.id}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="group py-3 transition-colors"
                >
                  <div className="flex items-baseline justify-between gap-4 text-xs sm:text-[13px]">
                    <span
                      className={`min-w-0 flex-1 font-medium transition-colors ${
                        isHovered ? 'text-[var(--accent)]' : 'text-[var(--ink)]'
                      }`}
                    >
                      {item.name} — <span className="text-[var(--ink-muted)]">{item.role}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-[var(--ink-subtle)]">
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                    {item.detail}
                  </p>
                </li>
              )
            })}
          </ul>

          {embedded && filter === 'All' && filteredExperiences.length > 4 && (
            <button
              type="button"
              onClick={() => setShowAllExp((v) => !v)}
              className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {showAllExp
                ? 'Show less ↑'
                : `See all ${filteredExperiences.length} experiences ↓`}
            </button>
          )}
        </div>

        {/* Top-Right: Short Uppercase Blue Statement + Say hello */}
        <div className="order-1 flex flex-col items-start justify-between gap-6 lg:order-2 lg:col-span-6 lg:items-end lg:text-right">
          <div className="max-w-lg">
            <h2 className="sr-only">About Amayu Kaba</h2>
            <p className="font-display text-lg font-extrabold uppercase leading-[1.15] tracking-[-0.02em] text-[var(--accent)] sm:text-2xl">
              {profile.aboutStatement}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 text-xs font-semibold text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <FileText size={14} />
              <span>Resume</span>
              <ArrowUpRight size={13} />
            </a>
            <TransitionLink
              href="/contact"
              sectionMeta={{ code: '05', word: 'CONTACT' }}
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#2B45FF] px-5 text-xs font-semibold text-white transition hover:bg-[#1E36E0]"
            >
              <span>Say hello</span>
              <ArrowUpRight size={14} />
            </TransitionLink>
          </div>
        </div>
      </div>

      {/* Center Split Giant Name + Centered Round Portrait */}
      <div className="my-12 flex items-center justify-between gap-2 overflow-hidden border-y border-[var(--border)] py-8 sm:my-16 sm:gap-4 sm:py-12">
        <span
          aria-hidden="true"
          className="font-display min-w-0 select-none text-[clamp(1.75rem,8.5vw,9.5rem)] font-black leading-[0.88] tracking-[-0.05em] text-[var(--ink)]/12"
        >
          {profile.firstName}
        </span>

        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[var(--accent)]/40 shadow-xl sm:h-28 sm:w-28 md:h-36 md:w-36">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profile.avatar}
            alt={profile.displayName}
            className="h-full w-full object-cover"
          />
        </div>

        <span
          aria-hidden="true"
          className="font-display min-w-0 select-none text-right text-[clamp(1.75rem,8.5vw,9.5rem)] font-black leading-[0.88] tracking-[-0.05em] text-[var(--ink)]/12"
        >
          {profile.lastName}
        </span>
      </div>

      {/* Below: 2 Short Paragraphs Left + Elsewhere Links Right */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
            Who I am &amp; how I work
          </h2>
          {profile.aboutParagraphs.map((para) => (
            <p
              key={para.slice(0, 24)}
              className="max-w-2xl text-base leading-relaxed text-[var(--ink)] sm:text-[17px]"
            >
              {para}
            </p>
          ))}
        </div>

        <div className="lg:col-span-5 lg:flex lg:flex-col lg:items-end lg:text-right">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-subtle)]">
            Elsewhere
          </h2>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 lg:flex-col lg:items-end lg:gap-y-2.5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-lg font-bold uppercase tracking-tight text-[var(--accent)] underline decoration-2 underline-offset-4 transition hover:opacity-75"
            >
              GitHub ↗
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-lg font-bold uppercase tracking-tight text-[var(--accent)] underline decoration-2 underline-offset-4 transition hover:opacity-75"
            >
              LinkedIn ↗
            </a>
            <a
              href={profile.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-lg font-bold uppercase tracking-tight text-[var(--accent)] underline decoration-2 underline-offset-4 transition hover:opacity-75"
            >
              Telegram ↗
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="font-display text-lg font-bold uppercase tracking-tight text-[var(--accent)] underline decoration-2 underline-offset-4 transition hover:opacity-75"
            >
              Email ↗
            </a>
          </div>
        </div>
      </div>

      {/* Grouped Ranked Skills (Strong / Comfortable / Learning) */}
      <div className="mt-14 border-t border-[var(--border)] pt-10">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
            Technical Stack — Ranked by Fluency
          </h2>
          <span className="font-mono text-[11px] text-[var(--ink-subtle)]">
            Strong / Comfortable / Learning
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.tier}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-black tracking-tight text-[var(--ink)]">
                  {group.tier}
                </h3>
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    group.tier === 'Strong'
                      ? 'bg-[#2B45FF]'
                      : group.tier === 'Comfortable'
                        ? 'bg-[#2B45FF]/55'
                        : 'bg-[#2B45FF]/25'
                  }`}
                />
              </div>
              <p className="mt-1.5 text-xs text-[var(--ink-muted)]">{group.summary}</p>

              <ul className="mt-5 space-y-3 border-t border-[var(--border)] pt-4">
                {group.items.map((skill) => (
                  <li key={skill.name}>
                    <p className="text-sm font-semibold text-[var(--ink)]">{skill.name}</p>
                    <p className="text-xs text-[var(--ink-muted)]">{skill.context}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Honest Open Source Strip (only rendered when live GitHub API succeeds at build/ISR) */}
      {github.available && (
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6 py-4">
          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
              Open Source
            </span>
            <span className="text-[var(--ink-muted)]">
              Building on GitHub since {github.memberSince}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-[var(--ink)]">
            <span className="inline-flex items-center gap-1.5">
              <GitBranch size={14} className="text-[var(--accent)]" />
              {github.publicRepos} public repos
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Star size={14} className="text-[var(--accent)]" />
              {github.totalStars} stars
            </span>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--accent)] underline"
            >
              @{github.username} ↗
            </a>
          </div>
        </div>
      )}
    </section>
  )
}
