import { useState } from 'react'
import logo from '../assets/logo/royal-logo.webp'

function shouldPlay() {
  return typeof window !== 'undefined'
    && window.location.pathname === '/'
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Decorative intro over the homepage.
 * The page renders underneath right away; the overlay ignores pointer events,
 * is hidden from assistive tech, holds nothing focusable, and unmounts when its fade ends.
 * Timing, color and logo size live in index.css under "Splash screen".
 */
export default function SplashScreen() {
  const [visible, setVisible] = useState(shouldPlay)

  if (!visible) return null

  return (
    <div
      className="splash"
      aria-hidden="true"
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) setVisible(false)
      }}
    >
      <div className="splash-logo">
        <img src={logo} alt="" width="368" height="368" decoding="sync" />
      </div>
    </div>
  )
}
