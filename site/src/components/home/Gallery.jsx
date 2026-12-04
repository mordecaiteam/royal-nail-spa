import { useEffect, useRef } from 'react'
import Reveal from '../Reveal'
import SectionHeading from '../SectionHeading'
import BrandIcon from '../BrandIcon'
import Button from '../Button'
import { business } from '../../data/business'
import { useReducedMotion } from '../../hooks'
import floralLeaf from '../../assets/images/nails/floral-leaf-almond.webp'
import fruitPastel from '../../assets/images/nails/fruit-pastel-almond.webp'
import fallFloral from '../../assets/images/nails/fall-floral-almond.webp'
import goldGlitter from '../../assets/images/nails/gold-glitter-almond.webp'
import pumpkinPlaid from '../../assets/images/nails/pumpkin-plaid.webp'
import peachFlower from '../../assets/images/nails/peach-flower.webp'
import blackWhite from '../../assets/images/nails/black-white-art.webp'
import suite from '../../assets/images/pedicure-suite.webp'
import privateRoom from '../../assets/images/private-pedicure.webp'

// Salon videos: 4:5, muted, WebM with MP4 fallback and a poster each (src/assets/video/gallery).
const webm = import.meta.glob('../../assets/video/gallery/gallery-*.webm', { eager: true, import: 'default' })
const mp4 = import.meta.glob('../../assets/video/gallery/gallery-*.mp4', { eager: true, import: 'default' })
const posters = import.meta.glob('../../assets/video/gallery/gallery-*-poster.webp', { eager: true, import: 'default' })
const videoAlts = [
  'Stiletto nails with mixed hand-painted art and red accents',
  'Long nails with pink flowers and yellow French tips over a Royal Nails & Spa display',
  'Almond nails with bright neon French tips on a crystal display',
  'Almond nails with colorful art over a glowing shell light',
  'Long white and pink marbled stiletto nails over a Royal Nails & Spa display',
  'Soft pink almond nails with white hand-painted hearts',
  'Black and green almond nails with hand-painted designs',
]
const videos = videoAlts.map((alt, i) => {
  const base = `../../assets/video/gallery/gallery-${i + 1}`
  return { type: 'video', webm: webm[`${base}.webm`], mp4: mp4[`${base}.mp4`], poster: posters[`${base}-poster.webp`], alt }
})

// Nail photos are from the salon's own Instagram (@royalnailspas).
const slides = [
  { src: floralLeaf, alt: 'Almond nails with hand-painted leaves and flowers in green and pink' },
  { src: fruitPastel, alt: 'Almond nails with fruit and pastel designs over a Royal Nails & Spa display' },
  { src: fallFloral, alt: 'Fall almond nails with orange flowers and brown accents' },
  { src: goldGlitter, alt: 'Sheer almond nails with gold glitter over a lit crystal display' },
  { src: pumpkinPlaid, alt: 'Autumn nails with hand-painted pumpkins and plaid accents' },
  { src: peachFlower, alt: 'Soft peach almond nails with white flower art' },
  { src: blackWhite, alt: 'Short nails with mixed black, white, and red hand-painted art' },
  { src: suite, alt: 'Pedicure lounge seen through warm oak slats' },
  { src: privateRoom, alt: 'Private pedicure suite with two white throne chairs and wood walls' },
]

// Alternate photo, video, photo, video... then split into two rows.
const mixed = []
for (let i = 0; i < Math.max(slides.length, videos.length); i++) {
  if (slides[i]) mixed.push(slides[i])
  if (videos[i]) mixed.push(videos[i])
}
const half = Math.ceil(mixed.length / 2)
const galleryRows = [mixed.slice(0, half), mixed.slice(half)]

const tileClass = 'aspect-[4/5] w-[clamp(8rem,32vw,13.5rem)] shrink-0 rounded-xl bg-sand object-cover'

// Plays only while on screen, so the many marquee copies don't all decode at once.
function GalleryVideo({ item, decorative }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    const el = ref.current
    if (!el || reduced) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.play().catch(() => {})
      else el.pause()
    })
    io.observe(el)
    return () => io.disconnect()
  }, [reduced])
  return (
    <video
      ref={ref}
      className={tileClass}
      poster={item.poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={decorative ? undefined : item.alt}
      aria-hidden={decorative || undefined}
    >
      <source src={item.webm} type="video/webm" />
      <source src={item.mp4} type="video/mp4" />
    </video>
  )
}

function GalleryRow({ photos, reverse }) {
  return (
    <div className="overflow-hidden">
      <div className={reverse ? 'gallery-track gallery-track-reverse' : 'gallery-track'}>
        {[0, 1, 2, 3].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy > 0 || undefined}
            className="flex shrink-0 gap-3 pr-3 motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pr-0"
          >
            {photos.map((item, i) =>
              item.type === 'video' ? (
                <GalleryVideo key={i} item={item} decorative={copy > 0} />
              ) : (
                <img
                  key={i}
                  src={item.src}
                  alt={copy === 0 ? item.alt : ''}
                  loading="lazy"
                  decoding="async"
                  className={tileClass}
                />
              ),
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Gallery() {
  return (
    <section className="py-10 md:py-14" aria-labelledby="gallery-title">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading id="gallery-title" title="Gallery">
            Browse nail art and salon photos. Follow us for our newest sets.
          </SectionHeading>
          <div className="flex flex-wrap gap-3">
            <Button href={business.instagram} variant="outline">
              <BrandIcon name="instagram" className="size-4" /> Instagram
            </Button>
            <Button href={business.tiktok} variant="outline">
              <BrandIcon name="tiktok" className="size-4" /> TikTok
            </Button>
          </div>
        </Reveal>

        <Reveal className="mt-5 space-y-3">
          <GalleryRow photos={galleryRows[0]} />
          <GalleryRow photos={galleryRows[1]} reverse />
        </Reveal>
      </div>
    </section>
  )
}
