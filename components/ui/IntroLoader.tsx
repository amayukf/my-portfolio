'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { profile } from '@/data/profile'

const NAME_TARGET = 'AMAYU KABA'
const GLYPHS = 'AXMK019#%*+=-'
const PIXEL_SHADES = ['#2B45FF', '#1D33D8', '#5268FF', '#8A9AFF', '#E9E9EB']

export function IntroLoader() {
  const reducedMotion = useReducedMotion()
  const [visible, setVisible] = useState(false)
  const [wiping, setWiping] = useState(false)
  const [displayText, setDisplayText] = useState(NAME_TARGET)

  const dismiss = useCallback(() => {
    try {
      window.sessionStorage.setItem('amayu_intro_seen', '1')
    } catch {
      // ignore storage errors
    }
    setVisible(false)
  }, [])

  useEffect(() => {
    if (reducedMotion) return
    try {
      if (window.sessionStorage.getItem('amayu_intro_seen') === '1') {
        return
      }
    } catch {
      // ignore
    }

    const showTimer = window.setTimeout(() => setVisible(true), 0)

    let frame = 0
    const totalFrames = 18
    const scrambleTimer = window.setInterval(() => {
      frame += 1
      const progress = frame / totalFrames
      setDisplayText(
        NAME_TARGET.split('')
          .map((ch, i) => {
            if (ch === ' ') return ' '
            if (i / NAME_TARGET.length < progress) return ch
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          })
          .join('')
      )
      if (frame >= totalFrames) {
        setDisplayText(NAME_TARGET)
        window.clearInterval(scrambleTimer)
      }
    }, 45)

    // Pixel-block wipe starts at ~1.35s, completes well under 2.5s
    const wipeTimer = window.setTimeout(() => setWiping(true), 1350)
    const doneTimer = window.setTimeout(() => dismiss(), 2300)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        dismiss()
      }
    }
    window.addEventListener('keydown', onKey)

    return () => {
      window.clearTimeout(showTimer)
      window.clearInterval(scrambleTimer)
      window.clearTimeout(wipeTimer)
      window.clearTimeout(doneTimer)
      window.removeEventListener('keydown', onKey)
    }
  }, [reducedMotion, dismiss])

  const blocks = useMemo(() => {
    return Array.from({ length: 48 }, (_, i) => ({
      id: i,
      color: PIXEL_SHADES[i % PIXEL_SHADES.length],
      delay: ((i * 19) % 12) * 0.032,
    }))
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-loader"
          role="dialog"
          aria-label="Site introduction"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={dismiss}
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-white px-4"
        >
          {/* Centered Portrait + Glitch-Assembled Name */}
          <motion.div
            animate={wiping ? { opacity: 0, scale: 0.96 } : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 flex flex-col items-center text-center"
          >
            <motion.div
              initial={{ scale: 0.78, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-[#2B45FF]/30 shadow-lg sm:h-24 sm:w-24"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={profile.avatar}
                alt={profile.displayName}
                className="h-full w-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ clipPath: 'inset(0 100% 0 0)' }}
              animate={{ clipPath: 'inset(0 0% 0 0)' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6"
            >
              <p className="font-display text-[clamp(2.25rem,9vw,6.25rem)] font-black uppercase leading-[0.95] tracking-[-0.05em] text-[#2B45FF]">
                {displayText}
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 0.45 }}
              className="mt-4 font-mono text-[11px] uppercase tracking-[0.24em] text-[#111113]"
            >
              Full-Stack &amp; Mobile · Ethiopia
            </motion.p>
          </motion.div>

          {/* Pixel-Block Wipe Overlay */}
          {wiping && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 grid grid-cols-8 grid-rows-6"
            >
              {blocks.map((block) => (
                <motion.div
                  key={block.id}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: [0, 1.05, 1, 0], opacity: [0, 1, 1, 0] }}
                  transition={{
                    duration: 0.72,
                    delay: block.delay,
                    times: [0, 0.35, 0.65, 1],
                    ease: [0.76, 0, 0.24, 1],
                  }}
                  style={{ backgroundColor: block.color }}
                />
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              dismiss()
            }}
            className="absolute bottom-6 right-6 z-30 rounded-full border border-black/15 bg-white/90 px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#111113] transition hover:border-[#2B45FF] hover:text-[#2B45FF]"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
