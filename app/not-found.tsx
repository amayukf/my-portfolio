import { ArrowLeft } from 'lucide-react'
import { TransitionLink } from '@/components/ui/TransitionLink'

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[calc(100dvh-4rem)] max-w-[1440px] flex-col items-start justify-center px-4 py-16 sm:px-6 lg:px-10">
      <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
        404 / NOT FOUND
      </span>
      <h1 className="font-display mt-3 text-[clamp(3rem,10vw,7rem)] font-black leading-[0.92] tracking-[-0.05em] text-[var(--ink)]">
        Page not found.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
        The route you requested does not exist or moved during the portfolio redesign.
      </p>
      <TransitionLink
        href="/"
        sectionMeta={{ code: '01', word: 'WORK' }}
        className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-[#2B45FF] px-6 text-xs font-semibold text-white transition hover:bg-[#1E36E0]"
      >
        <ArrowLeft size={15} />
        <span>Back to Work</span>
      </TransitionLink>
    </section>
  )
}
