'use client'

import { usePathname } from 'next/navigation'
import { profile } from '@/data/profile'

export function SiteFooter() {
  const pathname = usePathname()

  // Keep "/" as a locked full-viewport 100dvh 3D ribbon stage without footer scroll
  if (pathname === '/') return null

  return (
    <footer className="mx-auto mt-10 max-w-[1440px] border-t border-[var(--border)] px-4 py-6 sm:px-6 lg:px-10">
      <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-[var(--ink-muted)]">
        <span>
          © {new Date().getFullYear()} {profile.displayName} · {profile.university}
        </span>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-[var(--accent)]"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-[var(--accent)]"
          >
            LinkedIn
          </a>
          <a
            href={profile.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-[var(--accent)]"
          >
            Telegram
          </a>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-[var(--accent)]"
          >
            Resume
          </a>
        </div>
      </div>
    </footer>
  )
}
