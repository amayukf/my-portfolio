'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { useReducedMotion } from 'framer-motion'

const subscribePointer = (cb: () => void) => {
  const mq = window.matchMedia('(pointer: coarse)')
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

export function CustomCursor() {
  const reducedMotion = useReducedMotion()
  const cursorRef = useRef<HTMLDivElement>(null)
  const isFinePointer = useSyncExternalStore(
    subscribePointer,
    () => !window.matchMedia('(pointer: coarse)').matches,
    () => false
  )
  const enabled = Boolean(isFinePointer && !reducedMotion)
  const [hovered, setHovered] = useState(false)
  const [cursorLabel, setCursorLabel] = useState<string | null>(null)
  const [pressed, setPressed] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!enabled) return

    let targetX = window.innerWidth / 2
    let targetY = window.innerHeight / 2
    let currentX = targetX
    let currentY = targetY
    let rafId = 0

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX
      targetY = e.clientY
      setVisible(true)
      const target = e.target as HTMLElement | null
      const labeledEl = target?.closest<HTMLElement>('[data-cursor-label]')
      setCursorLabel(labeledEl?.dataset.cursorLabel ?? null)
      const interactive = Boolean(
        labeledEl ||
          target?.closest('a, button, input, textarea, [role="button"], [data-interactive="true"]')
      )
      setHovered(interactive)
    }

    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)
    const onLeave = () => setVisible(false)

    const tick = () => {
      currentX += (targetX - currentX) * 0.22
      currentY += (targetY - currentY) * 0.22
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`
      }
      rafId = window.requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.addEventListener('mouseleave', onLeave)
    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[95] -ml-5 -mt-5 transition-opacity duration-150"
      style={{ opacity: visible ? 1 : 0 }}
    >
      {cursorLabel ? (
        <div
          className={`flex h-10 items-center justify-center rounded-full bg-[#2B45FF] px-3.5 font-mono text-[10px] font-bold uppercase tracking-widest text-white shadow-lg transition-transform duration-150 ${
            pressed ? 'scale-90' : 'scale-100'
          }`}
        >
          {cursorLabel}
        </div>
      ) : (
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-200 ease-out ${
            hovered
              ? 'scale-110 border border-[#2B45FF] bg-[#2B45FF]/15'
              : 'scale-[0.26] bg-[#2B45FF]'
          } ${pressed ? 'scale-75' : ''}`}
        />
      )}
    </div>
  )
}
