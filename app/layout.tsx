import type { Metadata, Viewport } from 'next'
import { Instrument_Serif, Inter, Inter_Tight, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { profile } from '@/data/profile'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider'
import { TransitionProvider } from '@/components/providers/TransitionProvider'
import { IntroLoader } from '@/components/ui/IntroLoader'
import { CustomCursor } from '@/components/ui/CustomCursor'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SiteFooter } from '@/components/layout/SiteFooter'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800', '900'],
  variable: '--font-inter-tight',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: 'Amayu Kaba — Full-Stack & Mobile Developer',
    template: '%s — Amayu Kaba',
  },
  description:
    'Amayu Kaba (Ameyu Keba) — 3rd-year IT student at Ambo University Woliso Campus building AI-integrated web and mobile products with React, Next.js, TypeScript, Flutter, Django, and FastAPI.',
  keywords: [
    'Amayu Kaba',
    'Ameyu Keba',
    'Full-Stack Developer Ethiopia',
    'Mobile Developer',
    'React',
    'Next.js',
    'TypeScript',
    'Flutter',
    'Python',
    'Django',
    'FastAPI',
    'Ambo University Woliso Campus',
  ],
  authors: [{ name: profile.displayName, url: profile.siteUrl }],
  creator: profile.displayName,
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: profile.siteUrl,
    siteName: 'Amayu Kaba Portfolio',
    title: 'Amayu Kaba — Full-Stack & Mobile Developer',
    description:
      'Building web, mobile, and AI-integrated products end to end from Ethiopia.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Amayu Kaba — Full-Stack & Mobile Developer',
    description:
      'React, Next.js, TypeScript, Flutter, Django, and FastAPI — shipping real products from Ethiopia.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#E9E9EB' },
    { media: '(prefers-color-scheme: dark)', color: '#0C0D10' },
  ],
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.displayName,
  alternateName: 'Ameyu Keba',
  email: profile.email,
  url: profile.siteUrl,
  image: profile.avatar,
  jobTitle: 'Full-Stack & Mobile Developer',
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: profile.university,
  },
  knowsAbout: [
    'React',
    'Next.js',
    'TypeScript',
    'Flutter',
    'Dart',
    'Python',
    'Django',
    'FastAPI',
    'PostgreSQL',
    'Supabase',
  ],
  sameAs: [profile.github, profile.linkedin, profile.telegram],
}

const themeBootScript = `
(function(){
  try {
    if (localStorage.getItem('amayu-theme') === 'dark') {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${interTight.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <SmoothScrollProvider>
            <TransitionProvider>
              <IntroLoader />
              <CustomCursor />
              <SiteHeader />
              <main className="min-h-dvh pb-24 pt-16 lg:pb-0">{children}</main>
              <SiteFooter />
              {process.env.VERCEL ? <Analytics /> : null}
            </TransitionProvider>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
