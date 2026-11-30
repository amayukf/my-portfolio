'use client'

import Image from 'next/image'

interface MobileFrame {
  src: string
  label: string
}

export function MobileFramesPreview({
  frames,
  compact = false,
}: {
  frames: MobileFrame[]
  compact?: boolean
}) {
  return (
    <div
      className={`grid h-full w-full grid-cols-3 items-center bg-[#111113] ${
        compact ? 'gap-2.5 px-4 py-3' : 'gap-4 p-5 sm:gap-6 sm:p-8'
      }`}
    >
      {frames.slice(0, 3).map((frame, i) => (
        <div key={frame.src} className="flex flex-col items-center">
          <div
            className={`relative aspect-[9/19] w-full overflow-hidden rounded-[14px] border border-white/15 bg-[#F8FAFC] shadow-xl ${
              compact ? '' : 'sm:rounded-[22px]'
            } ${i === 1 && !compact ? '-translate-y-1.5 ring-1 ring-[#2B45FF]/50' : ''}`}
          >
            <Image
              src={frame.src}
              alt={frame.label}
              fill
              sizes={compact ? '120px' : '220px'}
              className="object-contain object-top"
            />
          </div>
          {!compact && (
            <span className="mt-2.5 text-center font-mono text-[10px] uppercase tracking-wider text-white/70 sm:text-[11px]">
              {frame.label}
            </span>
          )}
        </div>
      ))}
    </div>
  )
}
