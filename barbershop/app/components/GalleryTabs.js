'use client'
import Link from 'next/link'

const tabs = [
  { href: '/galeria', label: 'Fotky' },
  { href: '/galeria/videa', label: 'Videá' },
  { href: '/galeria/reels', label: 'Insta Reels' },
]

const idleStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  padding: '8px 24px',
  fontSize: '12px',
  letterSpacing: '0.06em',
  color: 'var(--muted)',
  border: '0.5px solid var(--line)',
  borderRadius: '2px',
  transition: 'color 0.2s, border-color 0.2s',
}

export default function GalleryTabs({ active }) {
  return (
    <div className="flex flex-wrap gap-3 mt-8">
      {tabs.map((tab) =>
        tab.href === active ? (
          <Link key={tab.href} href={tab.href} className="btn-primary" style={{ fontSize: '12px', padding: '8px 24px' }}>
            {tab.label}
          </Link>
        ) : (
          <Link
            key={tab.href}
            href={tab.href}
            style={idleStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'var(--gold)'
              e.currentTarget.style.borderColor = 'var(--line-strong)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'var(--muted)'
              e.currentTarget.style.borderColor = 'var(--line)'
            }}
          >
            {tab.label}
          </Link>
        )
      )}
    </div>
  )
}
