'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

interface SectionMeta {
  code: string
  word: string
}

interface TransitionContextValue {
  navigate: (href: string, customMeta?: SectionMeta) => void
  isTransitioning: boolean
}

const TransitionContext = createContext<TransitionContextValue>({
  navigate: () => {},
  isTransitioning: false,
})

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*+'

function getMetaForHref(href: string): SectionMeta {
  if (href === '/') return { code: '01', word: 'WORK' }
  if (href.startsWith('/playground')) return { code: '02', word: 'PLAYGROUND' }
  if (href.startsWith('/about')) return { code: '03', word: 'ABOUT' }
  if (href.startsWith('/achievements')) return { code: '04', word: 'ACHIEVEMENTS' }
  if (href.startsWith('/contact')) return { code: '05', word: 'CONTACT' }
  if (href.startsWith('/work/')) return { code: '01', word: 'CASE STUDY' }
  return { code: '01', word: 'AMAYU' }
}

function ScrambleWord({ word, active }: { word: string; active: boolean }) {
  const [display, setDisplay] = useState(word)

  useEffect(() => {
    if (!active) return
    let frame = 0
    const totalFrames = 14
    const interval = window.setInterval(() => {
      frame += 1
      const progress = frame / totalFrames
      const next = word
        .split('')
        .map((char, idx) => {
          if (char === ' ') return ' '
          if (idx / word.length < progress) return char
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
        })
        .join('')
      setDisplay(next)
      if (frame >= totalFrames) {
        setDisplay(word)
        window.clearInterval(interval)
      }
    }, 28)

    return () => window.clearInterval(interval)
  }, [word, active])

  return <span>{display}</span>
}

export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const reducedMotion = useReducedMotion()

  const [phase, setPhase] = useState<'idle' | 'cover' | 'reveal'>('idle')
  const [meta, setMeta] = useState<SectionMeta>({ code: '01', word: 'WORK' })
  const timersRef = useRef<number[]>([])

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((t) => window.clearTimeout(t))
    timersRef.current = []
  }, [])

  useEffect(() => clearTimers, [clearTimers])

  const navigate = useCallback(
    (href: string, customMeta?: SectionMeta) => {
      if (href === pathname) return

      clearTimers()

      if (reducedMotion) {
        router.push(href)
        window.scrollTo({ top: 0, behavior: 'auto' })
        return
      }

      const nextMeta = customMeta ?? getMetaForHref(href)
      setMeta(nextMeta)
      setPhase('cover')

      // Route push right as blue card covers viewport (~380ms)
      const t1 = window.setTimeout(() => {
        router.push(href)
        const hashIdx = href.indexOf('#')
        if (hashIdx !== -1) {
          const id = href.slice(hashIdx + 1)
          window.setTimeout(() => {
            document.getElementById(id)?.scrollIntoView({ behavior: 'instant' as ScrollBehavior })
          }, 80)
        } else {
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
        }
      }, 360)

      // Hold ~550ms then lift away with wavy edge
      const t2 = window.setTimeout(() => {
        setPhase('reveal')
      }, 760)

      // Total transition <= 1.32s
      const t3 = window.setTimeout(() => {
        setPhase('idle')
      }, 1320)

      timersRef.current = [t1, t2, t3]
    },
    [pathname, router, reducedMotion, clearTimers]
  )

  const value = useMemo(
    () => ({
      navigate,
      isTransitioning: phase !== 'idle',
    }),
    [navigate, phase]
  )

  return (
    <TransitionContext.Provider value={value}>
      {children}

      <AnimatePresence>
        {phase !== 'idle' && (
          <motion.div
            key="route-wipe"
            aria-hidden="true"
            initial={{ y: '100%' }}
            animate={
              phase === 'cover'
                ? { y: '0%' }
                : { y: '-115%' }
            }
            exit={{ opacity: 0 }}
            transition={{
              duration: phase === 'cover' ? 0.34 : 0.56,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="pointer-events-none fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#2B45FF] text-white"
          >
            {/* Top subtle edge when entering */}
            <div className="flex flex-col items-center px-6 text-center">
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 0.85, y: 0 }}
                transition={{ duration: 0.22, delay: 0.12 }}
                className="font-mono text-xs tracking-[0.26em] text-white/80 sm:text-sm"
              >
                {meta.code}
              </motion.span>
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.24, delay: 0.1 }}
                className="font-display mt-3 text-[clamp(2.5rem,11vw,8rem)] font-black uppercase leading-none tracking-[-0.04em] text-white"
              >
                <ScrambleWord word={meta.word} active={phase === 'cover'} />
              </motion.div>
            </div>

            {/* Bottom wavy SVG edge lifting away on exit */}
            <svg
              viewBox="0 0 1440 140"
              preserveAspectRatio="none"
              className="absolute -bottom-[118px] left-0 h-[120px] w-full fill-[#2B45FF]"
            >
              <motion.path
                initial={{
                  d: 'M0,0 L1440,0 L1440,35 Q1080,120 720,45 T0,65 Z',
                }}
                animate={
                  phase === 'reveal'
                    ? { d: 'M0,0 L1440,0 L1440,120 Q1080,15 720,115 T0,95 Z' }
                    : { d: 'M0,0 L1440,0 L1440,25 Q1080,95 720,35 T0,55 Z' }
                }
                transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
              />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>
    </TransitionContext.Provider>
  )
}

export function usePageTransition() {
  return useContext(TransitionContext)
}
