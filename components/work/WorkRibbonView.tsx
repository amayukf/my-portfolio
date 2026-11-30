'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUp, ArrowUpRight, FileText } from 'lucide-react'
import {
  projectFilters,
  projects,
  type ProjectCaseStudy,
  type ProjectFilter,
} from '@/data/projects'
import { profile } from '@/data/profile'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { usePageTransition } from '@/components/providers/TransitionProvider'
import { MobileFramesPreview } from '@/components/work/MobileFramesPreview'

function pad2(n: number) {
  return String(n).padStart(2, '0')
}

export function WorkRibbonView() {
  const reducedMotion = useReducedMotion()
  const { navigate } = usePageTransition()

  const [filter, setFilter] = useState<ProjectFilter>('ALL')
  const [activeIndex, setActiveIndex] = useState(0)
  const [smoothPos, setSmoothPos] = useState(0)

  const targetRef = useRef(0)
  const currentRef = useRef(0)
  const rafRef = useRef<number>(0)
  const wheelLockRef = useRef(0)
  const dragStartYRef = useRef<number | null>(null)

  const filteredProjects = useMemo<ProjectCaseStudy[]>(() => {
    if (filter === 'ALL') return projects
    return projects.filter((p) => p.categories.includes(filter))
  }, [filter])

  const filterCounts = useMemo<Record<ProjectFilter, number>>(() => {
    return {
      ALL: projects.length,
      WEB: projects.filter((p) => p.categories.includes('WEB')).length,
      MOBILE: projects.filter((p) => p.categories.includes('MOBILE')).length,
      AI: projects.filter((p) => p.categories.includes('AI')).length,
      HARDWARE: projects.filter((p) => p.categories.includes('HARDWARE')).length,
    }
  }, [])

  const isCircular = filteredProjects.length >= 5
  const activeProject = filteredProjects[activeIndex] ?? filteredProjects[0]

  const stepBy = useCallback(
    (delta: number) => {
      const len = filteredProjects.length
      if (len === 0) return
      if (isCircular) {
        const nextVirtual = targetRef.current + delta
        targetRef.current = nextVirtual
        setActiveIndex(((Math.round(nextVirtual) % len) + len) % len)
      } else {
        const clamped = Math.max(0, Math.min(len - 1, activeIndex + delta))
        targetRef.current = clamped
        setActiveIndex(clamped)
      }
    },
    [filteredProjects.length, isCircular, activeIndex]
  )

  const selectIndex = useCallback(
    (targetIdx: number) => {
      const len = filteredProjects.length
      if (len === 0) return
      const bounded = ((targetIdx % len) + len) % len
      if (isCircular) {
        let diff = bounded - activeIndex
        if (diff > len / 2) diff -= len
        if (diff < -len / 2) diff += len
        targetRef.current += diff
      } else {
        targetRef.current = bounded
      }
      setActiveIndex(bounded)
    },
    [filteredProjects.length, isCircular, activeIndex]
  )

  const handleFilterChange = (nextFilter: ProjectFilter) => {
    setFilter(nextFilter)
    setActiveIndex(0)
    targetRef.current = 0
    currentRef.current = 0
    setSmoothPos(0)
  }

  // Smooth spring/lerp loop for 3D S-curve ribbon
  useEffect(() => {
    if (reducedMotion) return

    let running = true
    const animate = () => {
      if (!running) return
      const diff = targetRef.current - currentRef.current
      if (Math.abs(diff) > 0.0008) {
        currentRef.current += diff * 0.14
        setSmoothPos(currentRef.current)
      } else if (currentRef.current !== targetRef.current) {
        currentRef.current = targetRef.current
        setSmoothPos(currentRef.current)
      }
      rafRef.current = window.requestAnimationFrame(animate)
    }

    rafRef.current = window.requestAnimationFrame(animate)
    return () => {
      running = false
      window.cancelAnimationFrame(rafRef.current)
    }
  }, [activeIndex, reducedMotion])

  const displayPos = reducedMotion ? activeIndex : smoothPos

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault()
        stepBy(1)
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault()
        stepBy(-1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [stepBy])

  const onWheelRibbon = (e: React.WheelEvent<HTMLDivElement>) => {
    const now = performance.now()
    if (now - wheelLockRef.current < 160) return
    if (Math.abs(e.deltaY) < 12) return
    wheelLockRef.current = now
    stepBy(e.deltaY > 0 ? 1 : -1)
  }

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return
    dragStartYRef.current = e.clientY
  }

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartYRef.current === null) return
    const delta = dragStartYRef.current - e.clientY
    dragStartYRef.current = null
    if (Math.abs(delta) > 36) {
      stepBy(delta > 0 ? 1 : -1)
    }
  }

  return (
    <section
      aria-label="Selected work showcase"
      className="relative flex min-h-[calc(100dvh-4rem)] flex-col justify-between px-4 pb-5 pt-4 sm:px-6 lg:h-[calc(100dvh-4rem)] lg:overflow-hidden lg:px-10 lg:pb-7 lg:pt-6"
    >
      {/* Top micro bio bar */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
        <p className="max-w-2xl text-xs leading-relaxed text-[var(--ink-muted)] sm:text-[13px]">
          {profile.heroBio}
        </p>
        <div className="flex items-center gap-3">
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-[11px] font-medium text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <FileText size={13} />
            <span>Resume</span>
            <ArrowUpRight size={12} />
          </a>
        </div>
      </div>

      {/* MOBILE NATURAL SCROLLABLE PROJECT FEED (< lg) */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-5 py-4 lg:hidden">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
            01 / SELECTED WORK ({pad2(filteredProjects.length)})
          </span>
          <span className="font-mono text-[11px] text-[var(--ink-subtle)]">
            Scroll to explore ↓
          </span>
        </div>

        {/* Filter pills right at top for easy thumb access */}
        <div
          role="tablist"
          aria-label="Filter mobile projects by category"
          className="flex flex-wrap items-center gap-1.5"
        >
          {projectFilters.map((tab) => {
            const active = filter === tab
            return (
              <button
                key={`mobile-${tab}`}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleFilterChange(tab)}
                className={`rounded-full px-3 py-1.5 font-mono text-[11px] font-semibold tracking-wider transition ${
                  active
                    ? 'bg-[var(--ink)] text-[var(--bg)]'
                    : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)]'
                }`}
              >
                <span>{tab}</span>
                <sup className="ml-0.5 text-[9px] opacity-65">{filterCounts[tab]}</sup>
              </button>
            )
          })}
        </div>

        <div className="space-y-4">
          {filteredProjects.map((project, idx) => (
            <TransitionLink
              key={`mobile-card-${project.slug}`}
              href={`/work/${project.slug}`}
              sectionMeta={{
                code: project.number,
                word: project.title.toUpperCase(),
              }}
              className="block overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] shadow-sm transition active:scale-[0.99]"
            >
              <div
                className={`relative w-full bg-[var(--surface)] ${
                  project.mobileFrames || project.thumbnail.endsWith('.svg')
                    ? 'aspect-[16/10]'
                    : 'aspect-[2/1]'
                }`}
              >
                {project.mobileFrames ? (
                  <MobileFramesPreview frames={project.mobileFrames} compact />
                ) : (
                  <Image
                    src={project.thumbnail}
                    alt={`${project.title} preview`}
                    fill
                    sizes="100vw"
                    className={
                      project.imageFit === 'contain'
                        ? 'bg-[#F5F5F6] object-contain object-center p-2'
                        : 'object-cover object-top'
                    }
                    priority={idx < 2}
                  />
                )}
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                    {project.number} · {project.categoryLabel}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--ink-subtle)]">
                    {project.launch}
                  </span>
                </div>

                <h2 className="font-display mt-1 text-xl font-extrabold tracking-tight text-[var(--ink)]">
                  {project.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {project.shortDescription}
                </p>

                <div className="mt-3 flex items-center justify-between border-t border-[var(--border)] pt-3">
                  <span className="text-[11px] font-medium text-[var(--ink-muted)]">
                    {project.role}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[var(--accent)]">
                    View project <ArrowUpRight size={13} />
                  </span>
                </div>
              </div>
            </TransitionLink>
          ))}
        </div>

        <TransitionLink
          href="/playground"
          sectionMeta={{ code: '02', word: 'PLAYGROUND' }}
          className="mt-2 flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-4 text-sm font-bold text-[var(--ink)]"
        >
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
              Up next · 02
            </span>
            <span className="font-display text-lg font-extrabold">Explore Playground</span>
          </div>
          <ArrowUpRight size={18} className="text-[var(--accent)]" />
        </TransitionLink>
      </div>

      {/* Main 3-Column Desktop Stage (lg+) */}
      <div className="mx-auto hidden w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-6 py-4 lg:grid lg:grid-cols-12 lg:gap-6 lg:py-0">
        {/* LEFT COLUMN: Active Project Metadata + Big Pale-Blue Counter */}
        <div className="order-2 flex h-full flex-col justify-between lg:order-1 lg:col-span-3 lg:py-6">
          <div className="space-y-5">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                01 / SELECTED WORK
              </span>
              <h1 className="sr-only">
                {profile.displayName} — Selected Software &amp; AI Projects
              </h1>
            </div>

            {activeProject && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.slug}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-2 gap-4 border-t border-[var(--border)] pt-4 lg:grid-cols-1 lg:gap-4"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-subtle)]">
                      Role
                    </p>
                    <p className="mt-1 text-xs font-medium text-[var(--ink)] sm:text-[13px]">
                      {activeProject.role}
                    </p>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-subtle)]">
                      Launch
                    </p>
                    <p className="mt-1 font-mono text-xs font-medium text-[var(--ink)] sm:text-[13px]">
                      {activeProject.launch}
                    </p>
                  </div>

                  <div className="col-span-2 lg:col-span-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-subtle)]">
                      Recognition &amp; Focus
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {activeProject.recognition.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ink-muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
          </div>

          {/* Bottom-left big pale-blue counter */}
          <div className="mt-6 flex items-baseline gap-2 lg:mt-0">
            <div className="relative overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={activeIndex}
                  initial={reducedMotion ? { opacity: 1 } : { y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={reducedMotion ? { opacity: 0 } : { y: -24, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display inline-block text-[clamp(3.25rem,6vw,5.25rem)] font-black leading-none tracking-[-0.05em] text-[#2B45FF]/25 tabular-nums dark:text-[#4B63FF]/35"
                >
                  {pad2(activeIndex + 1)}
                </motion.span>
              </AnimatePresence>
            </div>
            <span className="font-mono text-sm font-medium text-[var(--ink-subtle)] tabular-nums">
              / {pad2(filteredProjects.length)}
            </span>
          </div>
        </div>

        {/* CENTER COLUMN: Desktop 3D S-Curve Ribbon / Mobile Vertical Swipe Carousel */}
        <div className="order-1 lg:order-2 lg:col-span-5">
          {/* DESKTOP 3D RIBBON */}
          <div
            onWheel={onWheelRibbon}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            role="region"
            aria-label="3D curved project ribbon. Use mouse wheel, drag, or arrow keys to browse."
            className="relative hidden h-[520px] w-full select-none items-center justify-center overflow-visible lg:flex"
            style={{ perspective: '1350px' }}
          >
            <div
              className="relative flex h-full w-full items-center justify-center"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {filteredProjects.map((project, i) => {
                const len = filteredProjects.length
                let delta = i - displayPos
                if (isCircular && len > 0) {
                  delta = (((delta % len) + len) % len)
                  if (delta > len / 2) delta -= len
                }
                const absDelta = Math.abs(delta)
                if (absDelta > 2.4) return null

                const translateY = delta * 215
                const translateX = Math.sin(delta * 1.08) * 84
                const translateZ = -absDelta * 135
                const rotateX = Math.max(-40, Math.min(40, -delta * 15))
                const rotateY = Math.sin(delta * 0.9) * 14
                const scale = Math.max(0.68, 1 - absDelta * 0.15)
                const opacity = Math.max(0, 1 - absDelta * 0.36)
                const blurPx = reducedMotion ? 0 : Math.min(5, absDelta * 2.1)
                const isCenter = i === activeIndex

                return (
                  <button
                    key={project.slug}
                    type="button"
                    data-cursor-label={isCenter ? 'OPEN' : 'FOCUS'}
                    onClick={() => {
                      if (isCenter) {
                        navigate(`/work/${project.slug}`, {
                          code: project.number,
                          word: project.title.toUpperCase(),
                        })
                      } else {
                        selectIndex(i)
                      }
                    }}
                    aria-label={
                      isCenter
                        ? `Open case study for ${project.title}`
                        : `Focus project ${project.title}`
                    }
                    className={`group absolute w-[360px] xl:w-[410px] overflow-hidden rounded-2xl border text-left shadow-2xl transition-shadow duration-300 ${
                      isCenter
                        ? 'z-20 border-[var(--accent)]/60 ring-1 ring-[var(--accent)]/30'
                        : 'z-10 border-[var(--border)]'
                    }`}
                    style={{
                      transform: `translate3d(${translateX}px, ${translateY}px, ${translateZ}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`,
                      opacity,
                      filter: blurPx > 0.2 ? `blur(${blurPx.toFixed(1)}px)` : 'none',
                      zIndex: Math.round(30 - absDelta * 10),
                    }}
                  >
                    <div
                      className={`relative w-full bg-[var(--surface)] ${
                        project.mobileFrames || project.thumbnail.endsWith('.svg')
                          ? 'aspect-[16/10]'
                          : 'aspect-[2/1]'
                      }`}
                    >
                      {project.mobileFrames ? (
                        <MobileFramesPreview frames={project.mobileFrames} compact />
                      ) : (
                        <Image
                          src={project.thumbnail}
                          alt={`${project.title} preview`}
                          fill
                          sizes="(max-width: 1280px) 360px, 410px"
                          className={`transition-transform duration-500 group-hover:scale-[1.03] ${
                            project.imageFit === 'contain'
                              ? 'bg-[#F5F5F6] object-contain object-center p-2'
                              : 'object-cover object-top'
                          }`}
                          priority={i < 3}
                        />
                      )}
                      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/75 via-black/30 to-transparent px-4 py-3 text-white">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-white/85">
                          {project.number} · {project.categoryLabel}
                        </span>
                        {isCenter && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#2B45FF] px-2.5 py-0.5 text-[10px] font-semibold">
                            Open <ArrowUpRight size={11} />
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Stacked Project Titles List (Desktop) */}
        <div className="order-3 hidden h-full flex-col justify-center lg:flex lg:col-span-4 lg:pl-4">
          <div className="space-y-2.5">
            {filteredProjects.map((project, i) => {
              const isActive = i === activeIndex
              const distance = Math.abs(i - activeIndex)
              if (distance > 4 && filteredProjects.length > 7) return null

              return (
                <button
                  key={project.slug}
                  type="button"
                  onClick={() => {
                    if (isActive) {
                      navigate(`/work/${project.slug}`, {
                        code: project.number,
                        word: project.title.toUpperCase(),
                      })
                    } else {
                      selectIndex(i)
                    }
                  }}
                  className="group block w-full text-left transition-all duration-200"
                >
                  {isActive ? (
                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)]/80 p-4 shadow-sm">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
                        {project.categoryLabel}
                      </span>
                      <h2 className="font-display mt-1 text-2xl font-black leading-[1.02] tracking-[-0.04em] text-[var(--ink)] xl:text-[2rem]">
                        {project.title}
                      </h2>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--ink-muted)] sm:text-[13px]">
                        {project.shortDescription}
                      </p>
                    </div>
                  ) : (
                    <div className="flex items-baseline justify-between rounded-lg px-2 py-1 text-[var(--ink-subtle)] transition hover:text-[var(--ink)]">
                      <span
                        className={`font-display truncate font-bold tracking-tight transition-all ${
                          distance === 1
                            ? 'text-base opacity-80'
                            : 'text-sm opacity-50'
                        }`}
                      >
                        {project.title}
                      </span>
                      <span className="ml-3 shrink-0 font-mono text-[10px] opacity-60">
                        {project.number}
                      </span>
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Bottom Filter Bar + View Project CTA (Desktop) */}
      <div className="mx-auto hidden w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3 lg:flex">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1.5"
        >
          {projectFilters.map((tab) => {
            const active = filter === tab
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleFilterChange(tab)}
                className={`rounded-full px-3 py-1.5 font-mono text-[11px] font-semibold tracking-wider transition ${
                  active
                    ? 'bg-[var(--ink)] text-[var(--bg)]'
                    : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                }`}
              >
                <span>{tab}</span>
                <sup className="ml-0.5 text-[9px] opacity-65">{filterCounts[tab]}</sup>
              </button>
            )
          })}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-1.5 text-[11px] font-mono text-[var(--ink-subtle)] lg:flex">
            <button
              type="button"
              onClick={() => stepBy(-1)}
              disabled={!isCircular && activeIndex === 0}
              aria-label="Previous project"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-30"
            >
              <ArrowUp size={14} />
            </button>
            <button
              type="button"
              onClick={() => stepBy(1)}
              disabled={!isCircular && activeIndex === filteredProjects.length - 1}
              aria-label="Next project"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-30"
            >
              <ArrowDown size={14} />
            </button>
          </div>

          {activeProject && (
            <TransitionLink
              href={`/work/${activeProject.slug}`}
              sectionMeta={{
                code: activeProject.number,
                word: activeProject.title.toUpperCase(),
              }}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#2B45FF] px-5 text-xs font-semibold text-white shadow-md shadow-[#2B45FF]/20 transition hover:bg-[#1E36E0] sm:text-sm"
            >
              <span>View project</span>
              <ArrowUpRight size={15} />
            </TransitionLink>
          )}
        </div>
      </div>
    </section>
  )
}
