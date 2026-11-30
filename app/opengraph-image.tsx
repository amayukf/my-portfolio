import { ImageResponse } from 'next/og'

export const alt = 'Amayu Kaba — Full-Stack & Mobile Developer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#E9E9EB',
          color: '#111113',
          padding: '64px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 22,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#2B45FF',
            fontWeight: 700,
          }}
        >
          <span>AMAYU KABA · 01 WORK</span>
          <span>ETHIOPIA</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              fontSize: 82,
              fontWeight: 900,
              letterSpacing: '-0.04em',
              lineHeight: 0.96,
            }}
          >
            FULL-STACK &amp; MOBILE DEVELOPER
          </div>
          <div style={{ fontSize: 30, color: '#555864', maxWidth: 920 }}>
            React, Next.js, TypeScript, Flutter, Django &amp; FastAPI — building AI-integrated products end to end.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '2px solid rgba(17,17,19,0.12)',
            paddingTop: '24px',
            fontSize: 22,
            color: '#555864',
          }}
        >
          <span>amayukf.app</span>
          <span style={{ color: '#2B45FF', fontWeight: 700 }}>@amayukf</span>
        </div>
      </div>
    ),
    { ...size }
  )
}
