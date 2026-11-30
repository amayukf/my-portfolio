'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, ExternalLink } from 'lucide-react'
import type { ProjectCaseStudy } from '@/data/projects'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { MobileFramesPreview } from '@/components/work/MobileFramesPreview'

const TICK_COUNT = 22

export function CaseStudyView({
  project,
  nextProject,
}: {
  project: ProjectCaseStudy
  nextProject: ProjectCaseStudy
}) {
  const [scrollRatio, setScrollRatio] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      if (docHeight <= 0) {
        setScrollRatio(0)
        return
      }
      setScrollRatio(Math.min(1, Math.max(0, window.scrollY / docHeight)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const activeTick = Math.round(scrollRatio * (TICK_COUNT - 1))

  return (
    <article className="relative mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      {/* Top Back Bar */}
      <div className="mb-8 flex items-center justify-between border-b border-[var(--border)] pb-4">
        <TransitionLink
          href="/"
          sectionMeta={{ code: '01', word: 'WORK' }}
          className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ink)] transition hover:text-[var(--accent)]"
        >
          <ArrowLeft size={15} />
          <span>Back to work</span>
        </TransitionLink>

        <span className="font-mono text-xs text-[var(--ink-subtle)]">
          CASE STUDY · {project.number}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Sticky Left Meta Column */}
        <aside className="lg:col-span-3">
          <div className="space-y-4 lg:sticky lg:top-20">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                {project.categoryLabel}
              </span>
              <h1 className="font-display mt-1.5 text-2xl font-black leading-[1.0] tracking-[-0.04em] text-[var(--ink)] sm:text-3xl">
                {project.title}
              </h1>
            </div>

            <div className="space-y-3.5 border-t border-[var(--border)] pt-4 text-sm">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-subtle)]">
                  About
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-[var(--ink-muted)]">
                  {project.shortDescription}
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-subtle)]">
                  Team / Context
                </p>
                <p className="mt-1 text-[13px] font-medium text-[var(--ink)]">
                  {project.teamContext}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-subtle)]">
                    Launch
                  </p>
                  <p className="mt-1 font-mono text-[13px] text-[var(--ink)]">
                    {project.launch}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-subtle)]">
                    Role
                  </p>
                  <p className="mt-1 text-[13px] text-[var(--ink)]">{project.role}</p>
                </div>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-subtle)]">
                  Stack
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-subtle)]">
                  Links
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.liveDemo ? (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#2B45FF] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#1E36E0]"
                    >
                      <ExternalLink size={13} />
                      <span>{project.liveLabel ?? 'Live demo'}</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center rounded-full border border-[var(--border)] px-3 py-1.5 font-mono text-[11px] text-[var(--ink-subtle)]">
                      Live demo [CONFIRM]
                    </span>
                  )}

                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <Code2 size={13} />
                      <span>Source code</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center rounded-full border border-[var(--border)] px-3 py-1.5 font-mono text-[11px] text-[var(--ink-subtle)]">
                      {project.repoBadgeLabel ?? (project.isPrivateRepo ? 'Private repo' : 'Repo [CONFIRM]')}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Center Narrow Column: Stacked Mockups + Case Study Narrative */}
        <div className="space-y-12 lg:col-span-8">
          <div className="mx-auto max-w-3xl space-y-6">
            {project.mobileFrames && (
              <figure className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] shadow-sm">
                <MobileFramesPreview frames={project.mobileFrames} />
                <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-[var(--border)] px-4 py-2.5 font-mono text-[11px] text-[var(--ink-muted)]">
                  <span>{project.title} — Mobile UI Screens</span>
                  <span className="shrink-0">Figma / App screens</span>
                </figcaption>
              </figure>
            )}
            {project.gallery.map((item, idx) => (
              <figure
                key={item.src}
                className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] shadow-sm"
              >
                <div
                  className={`relative w-full bg-[var(--surface)] ${
                    item.src.endsWith('.svg') ? 'aspect-[3/2]' : 'aspect-[2/1]'
                  }`}
                >
                  <Image
                    src={item.src}
                    alt={item.caption}
                    fill
                    sizes="(max-width: 1024px) 100vw, 768px"
                    className={
                      project.imageFit === 'contain' && !item.src.endsWith('.svg')
                        ? 'bg-[#F5F5F6] object-contain object-center p-3'
                        : 'object-cover object-top'
                    }
                    priority={idx === 0}
                  />
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-[var(--border)] px-4 py-2.5 font-mono text-[11px] text-[var(--ink-muted)]">
                  <span>{item.caption}</span>
                  <span className="shrink-0">
                    {item.src.endsWith('.svg') ? 'Device mockup preview' : 'Live screenshot'}
                  </span>
                </figcaption>
              </figure>
            ))}

            {/* Narrative Sections: Problem -> Solution -> Key features -> Stack -> What I learned */}
            <section className="space-y-10 border-t border-[var(--border)] pt-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                  01 / Problem
                </p>
                <p className="mt-2.5 text-base leading-relaxed text-[var(--ink)] sm:text-lg">
                  {project.problem}
                </p>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                  02 / Solution
                </p>
                <p className="mt-2.5 text-base leading-relaxed text-[var(--ink-muted)] sm:text-[17px]">
                  {project.solution}
                </p>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                  03 / Key features
                </p>
                <ul className="mt-3 space-y-2.5">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--ink)]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                  04 / Stack
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                  05 / What I learned
                </p>
                <ul className="mt-3 space-y-2.5">
                  {project.learned.map((item) => (
                    <li
                      key={item}
                      className="text-sm leading-relaxed text-[var(--ink-muted)] sm:text-[15px]"
                    >
                      — {item}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Action Buttons + Next Project */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-8">
              <div className="flex flex-wrap gap-3">
                {project.liveDemo && (
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-[#2B45FF] px-5 text-xs font-semibold text-white transition hover:bg-[#1E36E0]"
                  >
                    <span>{project.liveLabel ?? 'Live demo'}</span>
                    <ArrowUpRight size={15} />
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-5 text-xs font-semibold text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <Code2 size={15} />
                    <span>Source code</span>
                  </a>
                )}
              </div>

              <TransitionLink
                href={`/work/${nextProject.slug}`}
                sectionMeta={{
                  code: nextProject.number,
                  word: nextProject.title.toUpperCase(),
                }}
                className="group inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ink)] transition hover:text-[var(--accent)]"
              >
                <span>Next: {nextProject.title}</span>
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </TransitionLink>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Thin Tick-Mark Scroll Indicator */}
        <div className="hidden lg:col-span-1 lg:flex lg:justify-end">
          <nav
            aria-label="Case study scroll progress"
            className="sticky top-28 flex h-[60vh] flex-col items-end justify-between py-4"
          >
            {Array.from({ length: TICK_COUNT }, (_, idx) => {
              const isMajor = idx % 5 === 0
              const isCurrent = idx === activeTick
              const passed = idx <= activeTick
              return (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Jump to ${Math.round((idx / (TICK_COUNT - 1)) * 100)}% of case study`}
                  onClick={() => {
                    const maxScroll = document.documentElement.scrollHeight - window.innerHeight
                    window.scrollTo({
                      top: (idx / (TICK_COUNT - 1)) * Math.max(0, maxScroll),
                      behavior: 'smooth',
                    })
                  }}
                  className="group flex h-3 w-8 items-center justify-end"
                >
                  <span
                    className={`block h-[2px] rounded-full transition-all duration-150 group-hover:bg-[#2B45FF] ${
                      isCurrent
                        ? 'w-7 bg-[#2B45FF]'
                        : passed
                          ? isMajor
                            ? 'w-4 bg-[var(--ink)]/55'
                            : 'w-2.5 bg-[var(--ink)]/30'
                          : isMajor
                            ? 'w-4 bg-[var(--border-strong)]'
                            : 'w-2 bg-[var(--border)]'
                    }`}
                  />
                </button>
              )
            })}
          </nav>
        </div>
      </div>
    </article>
  )
}
