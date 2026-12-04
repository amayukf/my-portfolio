'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { playgroundItems, type PlaygroundItem } from '@/data/playground'
import { PlaygroundVisual } from '@/components/playground/PlaygroundVisual'

type PlaygroundFilter = 'ALL' | PlaygroundItem['category']

const FILTERS: PlaygroundFilter[] = ['ALL', 'Product', 'Prototype', 'Code', 'Hardware', 'UI Study']

function PlaygroundCard({
  item,
  onSelect,
}: {
  item: PlaygroundItem
  onSelect: (item: PlaygroundItem) => void
}) {
  return (
    <button
      type="button"
      data-cursor-label="VIEW"
      onClick={() => onSelect(item)}
      className="group block w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] text-left transition duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/60 hover:shadow-lg"
    >
      <PlaygroundVisual item={item} />

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
              {item.category}
            </span>
            <h2 className="font-display mt-0.5 text-lg font-extrabold tracking-tight text-[var(--ink)] group-hover:text-[var(--accent)]">
              {item.title}
            </h2>
          </div>
          <ArrowUpRight
            size={15}
            className="mt-1 shrink-0 text-[var(--ink-subtle)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
          />
        </div>

        <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
          {item.summary}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {item.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink-muted)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </button>
  )
}

export function PlaygroundView({ embedded = false }: { embedded?: boolean }) {
  const reducedMotion = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)
  const [filter, setFilter] = useState<PlaygroundFilter>('ALL')
  const [showAll, setShowAll] = useState(false)
  const [selected, setSelected] = useState<PlaygroundItem | null>(null)
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const sync = () => setIsDesktop(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const filteredItems = useMemo(() => {
    if (filter === 'ALL') return playgroundItems
    return playgroundItems.filter((item) => item.category === filter)
  }, [filter])

  const visibleItems = useMemo(() => {
    if (!embedded || showAll) return filteredItems
    return filteredItems.slice(0, 3)
  }, [embedded, showAll, filteredItems])

  const counts = useMemo(() => {
    const map: Record<PlaygroundFilter, number> = {
      ALL: playgroundItems.length,
      Product: 0,
      Prototype: 0,
      Code: 0,
      Hardware: 0,
      'UI Study': 0,
    }
    playgroundItems.forEach((item) => {
      map[item.category] += 1
    })
    return map
  }, [])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const col1Y = useTransform(scrollYProgress, [0, 1], [0, -24])
  const col2Y = useTransform(scrollYProgress, [0, 1], [14, -48])
  const col3Y = useTransform(scrollYProgress, [0, 1], [0, -18])

  const columns = useMemo(() => {
    const c1: PlaygroundItem[] = []
    const c2: PlaygroundItem[] = []
    const c3: PlaygroundItem[] = []
    visibleItems.forEach((item, i) => {
      if (i % 3 === 0) c1.push(item)
      else if (i % 3 === 1) c2.push(item)
      else c3.push(item)
    })
    return [c1, c2, c3].filter((col) => col.length > 0)
  }, [visibleItems])

  const selectedIndex = selected
    ? filteredItems.findIndex((x) => x.id === selected.id)
    : -1

  useEffect(() => {
    if (!selected) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
      if (e.key === 'ArrowRight' && filteredItems.length > 0) {
        const next = filteredItems[(selectedIndex + 1) % filteredItems.length]
        setSelected(next)
      }
      if (e.key === 'ArrowLeft' && filteredItems.length > 0) {
        const prev =
          filteredItems[(selectedIndex - 1 + filteredItems.length) % filteredItems.length]
        setSelected(prev)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected, selectedIndex, filteredItems])

  return (
    <section
      ref={containerRef}
      aria-label="Playground experiments"
      className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-12"
    >
      {/* Header Row with Big Pale Counter + Paragraph */}
      <div className="grid grid-cols-1 items-end gap-6 border-b border-[var(--border)] pb-6 lg:grid-cols-12">
        <div className="flex items-baseline gap-4 lg:col-span-6">
          <span className="font-display text-[clamp(4.5rem,11vw,8.5rem)] font-black leading-[0.85] tracking-[-0.06em] text-[#2B45FF]/20 tabular-nums dark:text-[#4B63FF]/30">
            {String(filteredItems.length).padStart(2, '0')}
          </span>
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
              02 / PLAYGROUND
            </span>
            {embedded ? (
              <h2 className="font-display mt-1 text-3xl font-black tracking-[-0.04em] text-[var(--ink)] sm:text-4xl">
                Experiments &amp; Prototypes
              </h2>
            ) : (
              <h1 className="font-display mt-1 text-3xl font-black tracking-[-0.04em] text-[var(--ink)] sm:text-4xl">
                Experiments &amp; Prototypes
              </h1>
            )}
          </div>
        </div>

        <p className="max-w-xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base lg:col-span-6 lg:justify-self-end">
          A space where I try ideas fast — some become products, others stay here as part of the process.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter playground experiments"
        className="mt-5 flex flex-wrap items-center gap-1.5"
      >
        {FILTERS.map((tab) => {
          const active = filter === tab
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(tab)}
              className={`rounded-full px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition ${
                active
                  ? 'bg-[var(--ink)] text-[var(--bg)]'
                  : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
              }`}
            >
              <span>{tab}</span>
              <sup className="ml-0.5 text-[9px] opacity-65">{counts[tab]}</sup>
            </button>
          )
        })}
      </div>

      {/* 3-Column Parallax Masonry Grid */}
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {columns.map((col, colIdx) => {
          const yMotion =
            !reducedMotion && isDesktop && columns.length === 3 && visibleItems.length > 3
              ? colIdx === 0
                ? col1Y
                : colIdx === 1
                  ? col2Y
                  : col3Y
              : undefined

          return (
            <motion.div
              key={`${filter}-${colIdx}`}
              style={yMotion ? { y: yMotion } : undefined}
              className="flex flex-col gap-5"
            >
              {col.map((item) => (
                <PlaygroundCard key={item.id} item={item} onSelect={setSelected} />
              ))}
            </motion.div>
          )
        })}
      </div>

      {embedded && filteredItems.length > 3 && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-6 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ink)] shadow-sm transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            {showAll
              ? 'Show top 3 ↑'
              : `See all ${filteredItems.length} experiments ↓`}
          </button>
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface-elevated)] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 px-6 pt-6 sm:px-8 sm:pt-7">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--accent)]">
                    {selected.category} · {selected.year}
                  </span>
                  <h2 className="font-display mt-1 text-2xl font-black tracking-tight text-[var(--ink)] sm:text-3xl">
                    {selected.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close lightbox"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="mt-5 overflow-hidden border-t border-[var(--border)]">
                <PlaygroundVisual item={selected} inModal />
              </div>

              <div className="p-6 sm:px-8 sm:pb-7">
                <p className="text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                  {selected.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {selected.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-xs text-[var(--ink)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-[var(--border)] pt-5">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSelected(
                          filteredItems[
                            (selectedIndex - 1 + filteredItems.length) % filteredItems.length
                          ]
                        )
                      }
                      aria-label="Previous experiment"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <ArrowLeft size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelected(filteredItems[(selectedIndex + 1) % filteredItems.length])
                      }
                      aria-label="Next experiment"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <ArrowRight size={15} />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {selected.liveUrl && (
                      <a
                        href={selected.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#2B45FF] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1E36E0]"
                      >
                        <span>Live demo</span>
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                    {selected.repoUrl && (
                      <a
                        href={selected.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <span>Repository</span>
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
