import { NextResponse } from 'next/server'
import { profile } from '@/data/profile'

interface ContactPayload {
  name?: string
  email?: string
  message?: string
  company_website?: string // honeypot
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  let body: ContactPayload
  try {
    body = (await request.json()) as ContactPayload
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  // Silently accept honeypot submissions to waste spam bots' time
  if (body.company_website && body.company_website.trim().length > 0) {
    return NextResponse.json({ ok: true })
  }

  const name = (body.name ?? '').trim()
  const email = (body.email ?? '').trim()
  const message = (body.message ?? '').trim()

  if (name.length < 2) {
    return NextResponse.json(
      { error: 'Please enter your name (at least 2 characters).' },
      { status: 400 }
    )
  }

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { error: 'Please enter a valid email address.' },
      { status: 400 }
    )
  }

  if (message.length < 10) {
    return NextResponse.json(
      { error: 'Please include a short message (at least 10 characters).' },
      { status: 400 }
    )
  }

  const resendKey = process.env.RESEND_API_KEY?.trim()
  const formspreeEndpoint = (
    process.env.FORMSPREE_ENDPOINT || process.env.VITE_FORMSPREE_ENDPOINT
  )?.trim()

  // 1. Prefer Resend if configured
  if (resendKey) {
    try {
      const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || profile.email
      const fromEmail =
        process.env.CONTACT_FROM_EMAIL?.trim() || 'Portfolio <onboarding@resend.dev>'

      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `Portfolio inquiry from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        }),
      })

      if (res.ok) {
        return NextResponse.json({ ok: true, provider: 'resend' })
      }
    } catch {
      // fall through to Formspree if configured
    }
  }

  // 2. Formspree-compatible endpoint
  if (formspreeEndpoint) {
    try {
      const res = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, message }),
      })

      if (res.ok) {
        return NextResponse.json({ ok: true, provider: 'formspree' })
      }
    } catch {
      return NextResponse.json(
        {
          error: `Could not reach the mail service right now. Please email ${profile.email} directly.`,
        },
        { status: 502 }
      )
    }
  }

  return NextResponse.json(
    {
      error: `Contact endpoint is not configured yet. Please email ${profile.email} directly.`,
    },
    { status: 503 }
  )
}
