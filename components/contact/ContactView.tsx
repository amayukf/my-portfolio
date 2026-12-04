'use client'

import { useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Loader2, Send } from 'lucide-react'
import { profile } from '@/data/profile'
import { useAddisTime } from '@/lib/useAddisTime'

interface FieldErrors {
  name?: string
  email?: string
  message?: string
}

export function ContactView() {
  const reducedMotion = useReducedMotion()
  const formRef = useRef<HTMLFormElement>(null)
  const magneticRef = useRef<HTMLButtonElement>(null)

  const addisTime = useAddisTime()
  const [copied, setCopied] = useState(false)
  const [magOffset, setMagOffset] = useState({ x: 0, y: 0 })

  // Form state
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [serverError, setServerError] = useState('')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const handleMagneticMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reducedMotion || e.pointerType === 'touch' || !magneticRef.current) return
    const rect = magneticRef.current.getBoundingClientRect()
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.28
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.28
    setMagOffset({ x: dx, y: dy })
  }

  const resetMagnetic = () => setMagOffset({ x: 0, y: 0 })

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' })
    const nameInput = formRef.current?.querySelector<HTMLInputElement>('#contact-name')
    nameInput?.focus()
  }

  const validate = (): boolean => {
    const errors: FieldErrors = {}
    if (name.trim().length < 2) {
      errors.name = 'Please enter your name (at least 2 characters).'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = 'Please enter a valid email address.'
    }
    if (message.trim().length < 10) {
      errors.message = 'Please write at least 10 characters so I know how to help.'
    }
    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setServerError('')
    if (!validate()) return

    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          company_website: honeypot,
        }),
      })
      const data = (await res.json()) as { ok?: boolean; error?: string }
      if (!res.ok || !data.ok) {
        setStatus('error')
        setServerError(
          data.error || `Something went wrong. Please email ${profile.email} directly.`
        )
        return
      }
      setStatus('success')
      setName('')
      setEmail('')
      setMessage('')
      setFieldErrors({})
    } catch {
      setStatus('error')
      setServerError(`Network error. You can email me directly at ${profile.email}.`)
    }
  }

  return (
    <section
      aria-label="Contact Amayu Kaba"
      className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-12"
    >
      {/* Top Status Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-5">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
            05 / CONTACT
          </span>
          <h2 className="sr-only">Contact Amayu Kaba</h2>
          <p className="mt-1.5 font-mono text-xs text-[var(--ink-muted)] sm:text-sm">
            It&apos;s <span className="font-semibold text-[var(--ink)] tabular-nums">{addisTime}</span> in Addis, so I&apos;m probably coding.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#2B45FF] px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
            Open to work
          </span>
          <span className="text-xs font-medium text-[var(--ink-muted)]">
            {profile.openToWork}
          </span>
        </div>
      </div>

      {/* Giant Split LET'S ... [SAY HELLO] ... TALK */}
      <div className="my-10 flex flex-col items-center justify-between gap-6 border-b border-[var(--border)] py-8 sm:my-14 sm:flex-row sm:py-12">
        <span
          aria-hidden="true"
          className="font-display select-none text-[clamp(3.25rem,12vw,10rem)] font-black leading-[0.85] tracking-[-0.06em] text-[var(--ink)]"
        >
          LET&apos;S
        </span>

        <button
          ref={magneticRef}
          type="button"
          onClick={scrollToForm}
          onPointerMove={handleMagneticMove}
          onPointerLeave={resetMagnetic}
          style={{
            transform: `translate3d(${magOffset.x}px, ${magOffset.y}px, 0)`,
          }}
          className="flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-full bg-[#2B45FF] text-center text-white shadow-xl shadow-[#2B45FF]/25 transition-transform duration-150 ease-out hover:scale-105 hover:bg-[#1E36E0] sm:h-36 sm:w-36"
        >
          <span className="font-display text-xs font-extrabold uppercase tracking-wider sm:text-sm">
            SAY HELLO
          </span>
          <ArrowUpRight size={18} className="mt-1" />
        </button>

        <span
          aria-hidden="true"
          className="font-display select-none text-[clamp(3.25rem,12vw,10rem)] font-black leading-[0.85] tracking-[-0.06em] text-[var(--ink)]"
        >
          TALK
        </span>
      </div>

      {/* Bottom 3 Columns: Social / Email / Working together */}
      <div className="grid grid-cols-1 gap-8 border-b border-[var(--border)] pb-12 md:grid-cols-3">
        {/* Col 1: Social */}
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-subtle)]">
            Social
          </p>
          <div className="mt-4 flex flex-col items-start gap-2.5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-2xl font-black uppercase tracking-tight text-[var(--accent)] underline decoration-2 underline-offset-4 transition hover:opacity-75"
            >
              GitHub ↗
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-2xl font-black uppercase tracking-tight text-[var(--accent)] underline decoration-2 underline-offset-4 transition hover:opacity-75"
            >
              LinkedIn ↗
            </a>
            <a
              href={profile.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-2xl font-black uppercase tracking-tight text-[var(--accent)] underline decoration-2 underline-offset-4 transition hover:opacity-75"
            >
              Telegram ↗
            </a>
          </div>
        </div>

        {/* Col 2: Email + Copy Toast */}
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-subtle)]">
            Email
          </p>
          <div className="mt-4 space-y-3">
            <a
              href={`mailto:${profile.email}`}
              className="block break-all font-display text-xl font-bold tracking-tight text-[var(--ink)] transition hover:text-[var(--accent)] sm:text-2xl"
            >
              {profile.email}
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-mono text-xs font-medium text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {copied ? <Check size={14} className="text-[#2B45FF]" /> : <Copy size={14} />}
              <span>{copied ? 'Copied email' : 'Copy email'}</span>
            </button>
          </div>
        </div>

        {/* Col 3: Working together */}
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-subtle)]">
            Working together
          </p>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--ink-muted)]">
            {profile.workingTogether.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
            Direct Message
          </p>
          <h2 className="font-display mt-2 text-3xl font-black tracking-[-0.04em] text-[var(--ink)]">
            Send a note
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
            Share details about an internship, junior role, or product you want built. Messages go straight to my inbox.
          </p>
        </div>

        <div className="lg:col-span-8">
          <form
            ref={formRef}
            noValidate
            onSubmit={handleSubmit}
            className="space-y-5 rounded-3xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 sm:p-8"
          >
            {/* Honeypot anti-spam field */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="company_website">Website</label>
              <input
                id="company_website"
                name="company_website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    if (fieldErrors.name) setFieldErrors((f) => ({ ...f, name: undefined }))
                  }}
                  placeholder="Your name"
                  aria-invalid={Boolean(fieldErrors.name)}
                  className={`h-12 w-full rounded-xl border bg-[var(--surface)] px-4 text-sm text-[var(--ink)] outline-none transition ${
                    fieldErrors.name
                      ? 'border-red-500'
                      : 'border-[var(--border)] focus:border-[var(--accent)]'
                  }`}
                />
                {fieldErrors.name && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-500">
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (fieldErrors.email) setFieldErrors((f) => ({ ...f, email: undefined }))
                  }}
                  placeholder="you@company.com"
                  aria-invalid={Boolean(fieldErrors.email)}
                  className={`h-12 w-full rounded-xl border bg-[var(--surface)] px-4 text-sm text-[var(--ink)] outline-none transition ${
                    fieldErrors.email
                      ? 'border-red-500'
                      : 'border-[var(--border)] focus:border-[var(--accent)]'
                  }`}
                />
                {fieldErrors.email && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-500">
                    {fieldErrors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value)
                  if (fieldErrors.message) setFieldErrors((f) => ({ ...f, message: undefined }))
                }}
                placeholder="Tell me about the team, role, or project scope..."
                aria-invalid={Boolean(fieldErrors.message)}
                className={`w-full resize-none rounded-xl border bg-[var(--surface)] p-4 text-sm text-[var(--ink)] outline-none transition ${
                  fieldErrors.message
                    ? 'border-red-500'
                    : 'border-[var(--border)] focus:border-[var(--accent)]'
                }`}
              />
              {fieldErrors.message && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-red-500">
                  {fieldErrors.message}
                </p>
              )}
            </div>

            {status === 'error' && serverError && (
              <div
                role="alert"
                className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-600 dark:text-red-400"
              >
                {serverError}
              </div>
            )}

            {status === 'success' && (
              <div
                role="status"
                className="rounded-xl border border-[#2B45FF]/30 bg-[var(--accent-soft)] px-4 py-3 text-xs font-medium text-[var(--accent)]"
              >
                Message sent. Thanks for reaching out — I will reply to your email shortly.
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--ink)] px-7 text-xs font-semibold uppercase tracking-wider text-[var(--bg)] transition hover:opacity-85 disabled:opacity-60"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    <span>Send message</span>
                  </>
                )}
              </button>

              <span className="font-mono text-[11px] text-[var(--ink-subtle)]">
                Or ping {profile.telegramHandle} on Telegram
              </span>
            </div>
          </form>
        </div>
      </div>

      {/* Copy-to-clipboard Floating Toast */}
      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#111113] px-4 py-2.5 font-mono text-xs text-white shadow-xl dark:bg-[#2B45FF]"
          >
            <Check size={14} />
            <span>Copied {profile.email}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
