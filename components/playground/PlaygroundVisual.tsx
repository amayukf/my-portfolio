'use client'

import { Check, Code2, Copy, Cpu, Radio } from 'lucide-react'
import { useState } from 'react'
import type { PlaygroundItem } from '@/data/playground'

function CodeTerminal({
  code,
  year,
  allowCopy = false,
}: {
  code: string
  year: string
  allowCopy?: boolean
}) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // ignore clipboard restrictions
    }
  }

  return (
    <div className="bg-[#111113] p-4 text-left">
      <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] text-white/55">
        <span className="flex items-center gap-1.5 text-[#6B7EFF]">
          <Code2 size={12} />
          SNIPPET
        </span>
        <div className="flex items-center gap-2">
          {allowCopy && (
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-md border border-white/15 px-2 py-0.5 text-[10px] text-white/80 transition hover:border-[#6B7EFF] hover:text-white"
            >
              {copied ? <Check size={10} /> : <Copy size={10} />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          )}
          <span>{year}</span>
        </div>
      </div>
      <pre className="whitespace-pre-wrap break-words font-mono text-[11px] leading-relaxed text-[#E9E9EB]/90">
        <code>{code}</code>
      </pre>
    </div>
  )
}

export function PlaygroundVisual({
  item,
  inModal = false,
}: {
  item: PlaygroundItem
  inModal?: boolean
}) {
  if (item.previewType === 'code' && item.codeSnippet) {
    return (
      <div className="border-b border-[var(--border)]">
        <CodeTerminal code={item.codeSnippet} year={item.year} allowCopy={inModal} />
      </div>
    )
  }

  switch (item.id) {
    case 'transfer-tally':
      return (
        <div className="border-b border-[var(--border)] bg-[#0F172A] p-5 text-white">
          <div className="flex items-center justify-between font-mono text-[10px] text-[#38BDF8]">
            <span>RECEIPT OCR · DEDUP</span>
            <span>{item.year}</span>
          </div>
          <div className="mt-4 space-y-2 font-mono text-[10px]">
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2">
              <span className="text-white/90">Telebirr · TX8491</span>
              <span className="font-bold text-[#4ADE80]">VERIFIED</span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2">
              <span className="text-white/90">CBE · FT2604</span>
              <span className="font-bold text-[#FBBF24]">DUPLICATE SKIPPED</span>
            </div>
          </div>
        </div>
      )

    case 'stocksafe-pro':
      return (
        <div className="border-b border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center justify-between font-mono text-[10px] text-[var(--accent)]">
            <span>OFFLINE POS · INDEXEDDB</span>
            <span>{item.year}</span>
          </div>
          <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-3">
            <div className="flex items-center justify-between font-mono text-[10px] text-[var(--ink-muted)]">
              <span>QUAGGA2 SCAN</span>
              <span className="rounded bg-[#22C55E]/15 px-2 py-0.5 font-bold text-[#16A34A] dark:text-[#4ADE80]">
                LOCAL ONLY
              </span>
            </div>
            <div className="mt-2.5 flex h-8 items-center justify-center gap-1 rounded-lg bg-[#111113] px-3">
              {[2, 4, 1, 3, 2, 5, 1, 2, 4, 1, 3, 2].map((w, idx) => (
                <span
                  key={idx}
                  className="h-5 bg-white/85"
                  style={{ width: `${w * 2}px` }}
                />
              ))}
            </div>
          </div>
        </div>
      )

    case 'concept-master':
      return (
        <div className="border-b border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center justify-between font-mono text-[10px] text-[var(--accent)]">
            <span>GRADES 9–12 · AI TUTOR</span>
            <span>{item.year}</span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 font-mono text-[10px]">
            {['PHYSICS', 'CHEMISTRY', 'BIOLOGY', 'ENGLISH'].map((subj) => (
              <div
                key={subj}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-2 text-center font-semibold text-[var(--ink)]"
              >
                {subj}
              </div>
            ))}
          </div>
        </div>
      )

    case 'crypto-alert-bot':
      return (
        <div className="border-b border-[var(--border)] bg-[#111113] p-5 text-white">
          <div className="flex items-center justify-between font-mono text-[10px] text-[#6B7EFF]">
            <span>AIOGRAM · DEX ALERTS</span>
            <span>{item.year}</span>
          </div>
          <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 font-mono text-[10px]">
            <p className="text-white/60">/alert SOL &gt; threshold</p>
            <p className="mt-1.5 font-semibold text-[#4ADE80]">
              Telegram trigger armed · @ame_kt
            </p>
          </div>
        </div>
      )

    case 'granthunter':
      return (
        <div className="border-b border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center justify-between font-mono text-[10px] text-[var(--accent)]">
            <span>BUILDER GRANT RADAR</span>
            <span>{item.year}</span>
          </div>
          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-2 text-xs">
              <span className="font-semibold text-[var(--ink)]">Open Source &amp; Web3</span>
              <span className="font-mono text-[10px] text-[var(--accent)]">FILTER</span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-2 text-xs">
              <span className="font-semibold text-[var(--ink)]">Deadline Tracker</span>
              <span className="font-mono text-[10px] text-[var(--ink-subtle)]">NEXT.JS</span>
            </div>
          </div>
        </div>
      )

    case 'exit-exam-checker':
      return (
        <div className="border-b border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center justify-between font-mono text-[10px] text-[var(--ink-muted)]">
            <span>STUDENT RESULT LOOKUP</span>
            <span>{item.year}</span>
          </div>
          <div className="mt-4 flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-3">
            <span className="font-mono text-xs text-[var(--ink-muted)]">ID / Registration</span>
            <span className="rounded-full bg-[#2B45FF] px-3 py-1 font-mono text-[10px] font-bold text-white">
              CHECK
            </span>
          </div>
        </div>
      )

    case 'chat-webapp':
      return (
        <div className="border-b border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center justify-between font-mono text-[10px] text-[var(--accent)]">
            <span>SOCKET.IO · PRESENCE</span>
            <span>{item.year}</span>
          </div>
          <div className="mt-4 space-y-2 text-[11px]">
            <div className="w-4/5 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-2 text-[var(--ink)]">
              Realtime room synced
            </div>
            <div className="ml-auto w-3/4 rounded-xl bg-[#2B45FF] px-3 py-2 text-right text-white">
              ● Online · MongoDB
            </div>
          </div>
        </div>
      )

    case 'gifty-lotterybot':
      return (
        <div className="border-b border-[var(--border)] bg-[#141720] p-5 text-white">
          <div className="flex items-center justify-between font-mono text-[10px] text-[#6B7EFF]">
            <span>TELEGRAF · DRIZZLE ORM</span>
            <span>{item.year}</span>
          </div>
          <div className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 font-mono text-[10px]">
            <span>Wallet + Receipt Check</span>
            <span className="rounded bg-[#2B45FF] px-2 py-0.5 font-bold text-white">
              SQLite
            </span>
          </div>
        </div>
      )

    case 'mega-journal':
      return (
        <div className="border-b border-[var(--border)] bg-[#0E111A] p-5 text-white">
          <div className="flex items-center justify-between font-mono text-[10px] text-white/60">
            <span className="text-[#6B7EFF]">EQUITY &amp; EDGE LOG</span>
            <span>{item.year}</span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
              <span className="block font-mono text-[9px] text-white/50">AVG R:R</span>
              <span className="font-display mt-0.5 block text-lg font-black text-[#4ADE80]">
                1:2.4
              </span>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
              <span className="block font-mono text-[9px] text-white/50">DISCIPLINE</span>
              <span className="font-display mt-0.5 block text-lg font-black text-white">
                Log
              </span>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
              <span className="block font-mono text-[9px] text-white/50">SESSIONS</span>
              <span className="font-display mt-0.5 block text-lg font-black text-[#6B7EFF]">
                NY / LDN
              </span>
            </div>
          </div>
          <svg viewBox="0 0 320 84" className="mt-4 w-full" aria-hidden="true">
            <path
              d="M8 68 L48 58 L84 62 L126 38 L164 46 L212 22 L256 28 L312 10"
              fill="none"
              stroke="#2B45FF"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M8 68 L48 58 L84 62 L126 38 L164 46 L212 22 L256 28 L312 10 L312 80 L8 80 Z"
              fill="#2B45FF"
              fillOpacity="0.16"
            />
          </svg>
        </div>
      )

    case 'focus-auwc':
      return (
        <div className="border-b border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center justify-between font-mono text-[10px] text-[var(--accent)]">
            <span>CAMPUS FELLOWSHIP HUB</span>
            <span>{item.year}</span>
          </div>
          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-2.5">
              <div>
                <p className="text-xs font-bold text-[var(--ink)]">Weekly Fellowship</p>
                <p className="font-mono text-[10px] text-[var(--ink-muted)]">AUWC Main Hall</p>
              </div>
              <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent)]">
                WED
              </span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-2.5">
              <div>
                <p className="text-xs font-bold text-[var(--ink)]">New Student Guide</p>
                <p className="font-mono text-[10px] text-[var(--ink-muted)]">Small Groups &amp; Media</p>
              </div>
              <span className="font-mono text-[10px] text-[var(--ink-subtle)]">→</span>
            </div>
          </div>
        </div>
      )

    case 'horo-transport':
      return (
        <div className="border-b border-[var(--border)] bg-[#2B45FF] p-5 text-white">
          <div className="flex items-center justify-between font-mono text-[10px] text-white/75">
            <span>TRANSIT CONNECT · ROUTES</span>
            <span>{item.year}</span>
          </div>
          <div className="mt-4 rounded-xl bg-white/12 p-3.5 backdrop-blur-sm">
            <div className="flex items-center justify-between font-display text-base font-extrabold">
              <span>ADDIS</span>
              <span className="font-mono text-xs font-normal text-white/75">── BUS ──▶</span>
              <span>HORO</span>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-2.5 font-mono text-[10px] text-white/85">
              <span>DEP 06:30 EAT</span>
              <span>TERMINAL A</span>
              <span className="rounded bg-white px-1.5 py-0.5 font-bold text-[#2B45FF]">
                SEATS
              </span>
            </div>
          </div>
        </div>
      )

    case 'neuroui':
      return (
        <div className="border-b border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center justify-between font-mono text-[10px] text-[var(--accent)]">
            <span>PROMPT → JSX RUNTIME</span>
            <span>{item.year}</span>
          </div>
          <div className="mt-3.5 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-3">
            <p className="font-mono text-[10px] text-[var(--ink-muted)]">
              &gt; &quot;Pricing card with monthly toggle&quot;
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-[#111113] p-2.5 font-mono text-[9px] text-[#93C5FD]">
                &lt;PricingCard /&gt;
                <br />
                export default...
              </div>
              <div className="flex flex-col justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2.5">
                <span className="text-[10px] font-bold text-[var(--ink)]">Pro Plan</span>
                <span className="mt-2 inline-block w-fit rounded bg-[#2B45FF] px-2 py-0.5 text-[9px] font-semibold text-white">
                  Live Preview
                </span>
              </div>
            </div>
          </div>
        </div>
      )

    case 'school-management':
      return (
        <div className="border-b border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center justify-between font-mono text-[10px] text-[var(--ink-muted)]">
            <span>ATTENDANCE &amp; GRADEBOOK</span>
            <span>{item.year}</span>
          </div>
          <div className="mt-4 grid grid-cols-4 gap-1.5 font-mono text-[10px]">
            {['G11-A', '94%', 'PRESENT', 'SYNCED'].map((cell, idx) => (
              <div
                key={cell}
                className={`rounded-lg px-2 py-2 text-center font-semibold ${
                  idx === 2
                    ? 'bg-[#2B45FF]/15 text-[var(--accent)]'
                    : 'border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--ink)]'
                }`}
              >
                {cell}
              </div>
            ))}
          </div>
          <div className="mt-2.5 flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-2 text-[11px] text-[var(--ink-muted)]">
            <span>Term Roster · Ledger</span>
            <span className="font-mono text-[10px] text-[var(--accent)]">Django + React</span>
          </div>
        </div>
      )

    case 'lms-module':
      return (
        <div className="border-b border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center justify-between font-mono text-[10px] text-[var(--accent)]">
            <span>COURSE PLAYER · QUIZ</span>
            <span>{item.year}</span>
          </div>
          <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-3.5">
            <div className="flex items-center justify-between text-xs font-bold text-[var(--ink)]">
              <span>Module 03 · REST APIs</span>
              <span className="font-mono text-[10px] text-[var(--accent)]">3 / 4</span>
            </div>
            <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border)]">
              <div className="h-full w-3/4 rounded-full bg-[#2B45FF]" />
            </div>
            <div className="mt-3 flex gap-1.5 font-mono text-[10px]">
              <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 text-[var(--accent)]">
                TipTap Notes
              </span>
              <span className="rounded border border-[var(--border)] px-2 py-0.5 text-[var(--ink-muted)]">
                Timed Quiz
              </span>
            </div>
          </div>
        </div>
      )

    case 'coffee-telemetry-card':
      return (
        <div className="border-b border-[var(--border)] bg-[#1C1612] p-5 text-white">
          <div className="flex items-center justify-between font-mono text-[10px] text-[#FBBF24]">
            <span className="flex items-center gap-1.5">
              <Cpu size={12} />
              DRYING BED DELTA
            </span>
            <span>{item.year}</span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 font-mono">
            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-center">
              <span className="block text-[9px] text-white/50">BED A</span>
              <span className="text-sm font-bold text-[#4ADE80]">12.4%</span>
            </div>
            <div className="rounded-xl border border-[#F59E0B] bg-[#F59E0B]/15 p-2.5 text-center">
              <span className="block text-[9px] text-[#FCD34D]">BED B</span>
              <span className="text-sm font-bold text-white">19.8%</span>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-center">
              <span className="block text-[9px] text-white/50">DELTA</span>
              <span className="text-sm font-bold text-[#FBBF24]">+7.4%</span>
            </div>
          </div>
        </div>
      )

    case 'enboch-pathing':
      return (
        <div className="border-b border-[var(--border)] bg-[#0F1B17] p-5 text-white">
          <div className="flex items-center justify-between font-mono text-[10px] text-[#5EEAD4]">
            <span className="flex items-center gap-1.5">
              <Radio size={12} />
              VISION CLUSTER RADAR
            </span>
            <span>{item.year}</span>
          </div>
          <div className="relative mt-4 flex h-24 items-center justify-between overflow-hidden rounded-xl border border-[#243D34] bg-[#0B1512] px-4">
            <div className="rounded-lg border border-dashed border-[#5EEAD4] bg-[#2D6A4F]/40 px-3 py-2 font-mono text-[10px] text-[#5EEAD4]">
              ENBOCH MAT · 0.94
            </div>
            <div className="text-right font-mono text-[10px] text-white/75">
              <span className="block text-white font-bold">SOLAR PV</span>
              <span>CONVEYOR ON</span>
            </div>
          </div>
        </div>
      )

    default:
      return (
        <div className="border-b border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center justify-between font-mono text-[10px] text-[var(--accent)]">
            <span>{item.status ?? item.category}</span>
            <span>{item.year}</span>
          </div>
        </div>
      )
  }
}
