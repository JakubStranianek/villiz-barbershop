'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import GalleryTabs from '../../components/GalleryTabs'

const reels = [
  { src: '/instaVideos/vb_02.mp4', poster: '/instaVideos/vb_02.jpg', title: 'Villiz Barbershop – reel 1' },
  { src: '/instaVideos/vb_03.mp4', poster: '/instaVideos/vb_03.jpg', title: 'Villiz Barbershop – reel 2' },
  { src: '/instaVideos/vb_04.mp4', poster: '/instaVideos/vb_04.jpg', title: 'Villiz Barbershop – reel 3' },
  { src: '/instaVideos/vb_05.mp4', poster: '/instaVideos/vb_05.jpg', title: 'Villiz Barbershop – reel 4' },
  { src: '/instaVideos/vb_06.mp4', poster: '/instaVideos/vb_06.jpg', title: 'Villiz Barbershop – reel 5' },
  { src: '/instaVideos/vb_07.mp4', poster: '/instaVideos/vb_07.jpg', title: 'Villiz Barbershop – reel 6' },
  { src: '/instaVideos/vb_08.mp4', poster: '/instaVideos/vb_08.jpg', title: 'Villiz Barbershop – reel 7' },
  { src: '/instaVideos/vb_14.mp4', poster: '/instaVideos/vb_14.jpg', title: 'Villiz Barbershop – reel 8' },
]

export default function InstaReels() {
  return (
    <main className="surface-concrete" style={{ minHeight: '100vh', paddingTop: '64px' }}>
      <div
        style={{
          borderBottom: '0.5px solid var(--line)',
          paddingBlock: '56px',
        }}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <span className="section-label">— Galéria</span>
          <h1
            className="font-display mt-3"
            style={{
              fontSize: 'clamp(36px, 6vw, 64px)',
              fontWeight: 700,
              lineHeight: 1.08,
              color: 'var(--cream)',
              maxWidth: '520px',
            }}
          >
            Insta Reels
          </h1>
          <p
            style={{
              marginTop: '16px',
              color: 'var(--muted)',
              fontWeight: 500,
              maxWidth: '440px',
              lineHeight: 1.7,
            }}
          >
            Krátke videá z Instagramu. Ďalšie nájdeš priamo na profile.
          </p>
          <Link
            href="https://www.instagram.com/villiz_barber"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex mt-5"
            style={{
              fontSize: '13px',
              letterSpacing: '0.04em',
              color: 'var(--gold)',
              fontWeight: 600,
            }}
          >
           Všetky novinky nájdeš na mojom instagrame&nbsp;<span className='underline'>@villiz_barber</span>.
          </Link>
          <GalleryTabs active="/galeria/reels" />
        </div>
      </div>

      <div className="section-separator" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reels.map((video, i) => (
            <motion.div
              key={video.src}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="overflow-hidden"
              style={{ borderRadius: '4px', border: '0.5px solid var(--line)', background: '#101010' }}
            >
              <video
                src={video.src}
                poster={video.poster}
                title={video.title}
                controls
                playsInline
                preload="none"
                style={{ width: '100%', aspectRatio: '9 / 16', objectFit: 'cover', display: 'block' }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  )
}
