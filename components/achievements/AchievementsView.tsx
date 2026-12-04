'use client'

import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote } from 'lucide-react'
import { achievements } from '@/data/achievements'
import { TransitionLink } from '@/components/ui/TransitionLink'

export function AchievementsView() {
  const reducedMotion = useReducedMotion()
  const [index, setIndex] = useState(0)

  const current = achievements[index]
  const nextItem = achievements[(index + 1) % achievements.length]
  const progress = ((index + 1) / achievements.length) * 100

  const goPrev = useCallback(() => {
    setIndex((i) => (i - 1 + achievements.length) % achievements.length)
  }, [])

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % achievements.length)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goNext()
      if (e.key === 'ArrowLeft') goPrev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [goNext, goPrev])

  return (
    <section
      aria-label="Achievements and milestones"
      className="mx-auto flex min-h-[calc(100dvh-4rem)] max-w-[1440px] flex-col justify-between px-4 py-8 sm:px-6 lg:px-10 lg:py-12"
    >
      {/* Top Meta & Progress Bar */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
              04 / ACHIEVEMENTS
            </span>
            <h2 className="sr-only">Achievements, Hackathons &amp; Leadership</h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-1 sm:flex" role="tablist" aria-label="Jump to achievement">
              {achievements.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Achievement ${item.number}: ${item.title}`}
                  onClick={() => setIndex(i)}
                  className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                    i === index
                      ? 'bg-[#2B45FF] text-white'
                      : 'text-[var(--ink-subtle)] hover:text-[var(--ink)]'
                  }`}
                >
                  {item.number}
                </button>
              ))}
            </div>

            <span className="font-mono text-sm font-semibold text-[var(--ink)] tabular-nums">
              {current.number} / {String(achievements.length).padStart(2, '0')}
            </span>
          </div>
        </div>

        <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-[var(--border)]">
          <motion.div
            className="h-full bg-[#2B45FF]"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ duration: reducedMotion ? 0.01 : 0.35, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>

      {/* Main Single-Item Player */}
      <div className="my-10 flex-1">
        <AnimatePresence mode="wait">
          <motion.article
            key={current.id}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-8 rounded-3xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 shadow-sm sm:p-10 lg:grid-cols-12 lg:p-14"
          >
            <div className="flex flex-col justify-between lg:col-span-4">
              <div>
                <span className="inline-flex rounded-full bg-[var(--accent-soft)] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {current.category}
                </span>

                <div className="mt-6 space-y-3 text-sm">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-subtle)]">
                      Organization
                    </p>
                    <p className="mt-0.5 font-medium text-[var(--ink)]">
                      {current.organization}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-subtle)]">
                      Date
                    </p>
                    <p className="mt-0.5 font-mono text-[var(--ink)]">{current.date}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-subtle)]">
                      Outcome
                    </p>
                    <p
                      className={`mt-0.5 font-mono text-xs font-semibold ${
                        current.confirmed ? 'text-[var(--ink)]' : 'text-[var(--accent)]'
                      }`}
                    >
                      {current.outcome}
                    </p>
                  </div>
                </div>
              </div>

              {current.projectSlug && (
                <div className="mt-8">
                  <TransitionLink
                    href={`/work/${current.projectSlug}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent)] underline underline-offset-4"
                  >
                    <span>Open related case study</span>
                    <ArrowUpRight size={14} />
                  </TransitionLink>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between lg:col-span-8 lg:border-l lg:border-[var(--border)] lg:pl-12">
              {current.type === 'testimonial' && current.quote ? (
                <div>
                  <Quote size={28} className="text-[var(--accent)]" />
                  <blockquote className="font-display mt-4 text-2xl font-bold leading-snug tracking-tight text-[var(--ink)] sm:text-4xl">
                    &ldquo;{current.quote}&rdquo;
                  </blockquote>
                  <p className="mt-6 text-sm font-semibold text-[var(--ink)]">
                    {current.author} · <span className="text-[var(--ink-muted)]">{current.authorRole}</span>
                  </p>
                </div>
              ) : (
                <div>
                  <h2 className="font-display text-2xl font-black leading-[1.04] tracking-[-0.04em] text-[var(--ink)] sm:text-4xl lg:text-5xl">
                    {current.title}
                  </h2>
                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
                    {current.summary}
                  </p>

                  <ul className="mt-7 space-y-2.5 border-t border-[var(--border)] pt-6">
                    {current.highlights.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-3 text-sm text-[var(--ink)] sm:text-[15px]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2B45FF]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.article>
        </AnimatePresence>
      </div>

      {/* Bottom Controls + Up Next Preview */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous achievement"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next achievement"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#2B45FF] text-white transition hover:bg-[#1E36E0]"
          >
            <ArrowRight size={16} />
          </button>
        </div>

        <button
          type="button"
          onClick={goNext}
          className="group flex items-center gap-3 text-right"
        >
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-subtle)]">
              Up next
            </span>
            <span className="font-display text-sm font-bold text-[var(--ink)] transition group-hover:text-[var(--accent)] sm:text-base">
              {nextItem.number} · {nextItem.title}
            </span>
          </div>
          <ArrowRight
            size={15}
            className="shrink-0 text-[var(--ink-subtle)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent)]"
          />
        </button>
      </div>
    </section>
  )
}
