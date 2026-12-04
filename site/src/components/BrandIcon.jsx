import { siInstagram, siTiktok, siGoogle, siApple } from 'simple-icons'

const icons = { instagram: siInstagram, tiktok: siTiktok, google: siGoogle, apple: siApple }

export default function BrandIcon({ name, className = 'size-5' }) {
  const icon = icons[name]
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d={icon.path} />
    </svg>
  )
}
