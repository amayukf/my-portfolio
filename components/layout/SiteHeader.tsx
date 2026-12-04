'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Mail, Moon, Send, Sun } from 'lucide-react'
import { navItems, profile } from '@/data/profile'
import { useAddisTime } from '@/lib/useAddisTime'
import { useTheme } from '@/components/providers/ThemeProvider'
import { usePageTransition } from '@/components/providers/TransitionProvider'
import { TransitionLink } from '@/components/ui/TransitionLink'

const MOBILE_SHORT_LABELS: Record<string, string> = {
  '/': 'Work',
  '/playground': 'Play',
  '/about': 'About',
  '/achievements': 'Awards',
  '/contact': 'Talk',
}

const SECTION_IDS: Record<string, string> = {
  '/': 'work',
  '/playground': 'playground',
  '/about': 'about',
  '/achievements': 'achievements',
  '/contact': 'contact',
}

export function SiteHeader() {
  const pathname = usePathname()
  const { theme, toggleTheme, mounted } = useTheme()
  const { navigate } = usePageTransition()
  const addisTime = useAddisTime()
  const [helloOpen, setHelloOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('/')
  const helloRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!helloOpen) return
    const onOutside = (e: MouseEvent) => {
      if (helloRef.current && !helloRef.current.contains(e.target as Node)) {
        setHelloOpen(false)
      }
    }
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setHelloOpen(false)
    }
    document.addEventListener('mousedown', onOutside)
    document.addEventListener('keydown', onEsc)
    return () => {
      document.removeEventListener('mousedown', onOutside)
      document.removeEventListener('keydown', onEsc)
    }
  }, [helloOpen])

  // Scroll-spy for unified one-page homepage ("/")
  useEffect(() => {
    if (pathname !== '/') return

    const targets = Object.entries(SECTION_IDS).map(([href, id]) => ({
      href,
      el: document.getElementById(id),
    }))

    const updateActive = () => {
      const marker = window.scrollY + window.innerHeight * 0.35
      let current = '/'
      for (const { href, el } of targets) {
        if (el && el.offsetTop <= marker) {
          current = href
        }
      }
      setActiveSection(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    return () => window.removeEventListener('scroll', updateActive)
  }, [pathname])

  const isNavActive = (href: string) => {
    if (pathname === '/') return activeSection === href
    if (href === '/') return pathname.startsWith('/work/')
    return pathname.startsWith(href)
  }

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: (typeof navItems)[number]
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return
    }
    e.preventDefault()
    setHelloOpen(false)

    const sectionId = SECTION_IDS[item.href]
    if (pathname === '/' && sectionId) {
      const el = document.getElementById(sectionId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        setActiveSection(item.href)
        return
      }
    }

    const targetHref = sectionId ? `/#${sectionId}` : item.href
    navigate(targetHref, { code: item.code, word: item.label })
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
          {/* Top-left: small round photo + Amayu + tiny blue superscript */}
          <TransitionLink
            href="/"
            onClick={(e) => {
              if (pathname === '/') {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }
            }}
            className="group flex min-w-0 items-center gap-2.5 rounded-full pr-2"
            aria-label="Amayu Kaba — Home"
          >
            <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[var(--border-strong)] transition-transform duration-200 group-hover:scale-105 group-hover:border-[var(--accent)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={profile.avatar}
                alt={profile.displayName}
                width={36}
                height={36}
                className="h-full w-full object-cover"
              />
            </span>
            <span className="flex items-start gap-1.5">
              <span className="font-display text-base font-bold tracking-tight text-[var(--ink)]">
                {profile.shortName}
              </span>
              <span className="hidden text-[10px] font-medium tracking-tight text-[var(--accent)] sm:inline">
                {profile.statusText}
              </span>
            </span>
          </TransitionLink>

          {/* Center nav (Desktop): WORK⁰¹ PLAYGROUND⁰² ABOUT⁰³ ACHIEVEMENTS⁰⁴ CONTACT⁰⁵ */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex xl:gap-7">
            {navItems.map((item) => {
              const active = isNavActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={`/#${SECTION_IDS[item.href]}`}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`relative flex items-start gap-0.5 py-1.5 text-[11px] font-semibold tracking-[0.09em] transition-colors ${
                    active
                      ? 'text-[var(--accent)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  <span>{item.label}</span>
                  <sup className="font-mono text-[9px] font-medium leading-none opacity-80">
                    {item.code}
                  </sup>
                  {active && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[var(--accent)]"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Top-right: Addis live time, dark toggle, Say hello pill */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div
              className="hidden items-center gap-1.5 font-mono text-[11px] text-[var(--ink-muted)] sm:flex"
              aria-label={`Local time in Addis Ababa: ${addisTime}`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              <span className="tabular-nums">Addis {addisTime}</span>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {mounted && theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <div ref={helloRef} className="relative">
              <button
                type="button"
                onClick={() => setHelloOpen((v) => !v)}
                aria-expanded={helloOpen}
                aria-haspopup="menu"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3.5 text-xs font-semibold text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] sm:px-4"
              >
                <span>Say hello</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </button>

              <AnimatePresence>
                {helloOpen && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-2 w-64 rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-2 shadow-xl"
                  >
                    <a
                      role="menuitem"
                      href={`mailto:${profile.email}`}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-medium text-[var(--ink)] transition hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
                    >
                      <span className="flex items-center gap-2">
                        <Mail size={14} />
                        <span>{profile.email}</span>
                      </span>
                      <ArrowUpRight size={13} />
                    </a>
                    <a
                      role="menuitem"
                      href={profile.telegram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-medium text-[var(--ink)] transition hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
                    >
                      <span className="flex items-center gap-2">
                        <Send size={14} />
                        <span>Telegram {profile.telegramHandle}</span>
                      </span>
                      <ArrowUpRight size={13} />
                    </a>
                    <div className="my-1 border-t border-[var(--border)]" />
                    <Link
                      role="menuitem"
                      href="/#contact"
                      onClick={(e) => handleNavClick(e, navItems[4])}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold text-[var(--accent)] transition hover:bg-[var(--accent-soft)]"
                    >
                      <span>Open Contact Form</span>
                      <ArrowUpRight size={13} />
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Bottom 1-Tap Tab Bar */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-3 bottom-3 z-50 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)]/92 p-1.5 shadow-xl backdrop-blur-lg lg:hidden"
      >
        <div className="grid grid-cols-5 gap-1">
          {navItems.map((item) => {
            const active = isNavActive(item.href)
            return (
              <Link
                key={item.href}
                href={`/#${SECTION_IDS[item.href]}`}
                onClick={(e) => handleNavClick(e, item)}
                className={`flex flex-col items-center justify-center rounded-full py-1.5 text-center transition ${
                  active
                    ? 'bg-[#2B45FF] text-white shadow-sm'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <span className="font-mono text-[9px] leading-none opacity-75">
                  {item.code}
                </span>
                <span className="mt-0.5 text-[11px] font-semibold leading-tight tracking-tight">
                  {MOBILE_SHORT_LABELS[item.href] ?? item.label}
                </span>
              </Link>
            )
          })}
        </div>
      </nav>
    </>
  )
}
