import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, Phone, X } from 'lucide-react'
import BrandLogo from './BrandLogo'
import { business } from '../data/business'

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact Us' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // Close after navigation
  useEffect(() => setOpen(false), [pathname])

  // Close on Escape
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const linkClass = ({ isActive }) =>
    `relative py-2 text-base text-espresso underline-offset-4 hover:underline ${
      isActive ? 'underline' : ''
    }`

  return (
    <header className="sticky top-0 z-50 bg-champagne">
      <nav className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <Link to="/" className="flex min-h-11 items-center" aria-label={`${business.name} home`}>
          <BrandLogo />
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end className={linkClass}>{l.label}</NavLink>
            </li>
          ))}
          <li>
            <a
              href={business.phoneHref}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gold px-5 font-medium text-white transition-[background-color,transform] duration-200 hover:bg-[#6b501f] active:scale-[0.97]"
            >
              <Phone className="size-4" aria-hidden="true" /> Call to Book
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="grid size-11 cursor-pointer place-items-center rounded-full text-espresso hover:bg-espresso/10 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {/* Mobile overlay: positioned absolutely so page content never shifts */}
      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] bg-espresso/60 transition-opacity duration-200 md:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setOpen(false)}
      >
        <div
          className={`border-t border-espresso/15 bg-champagne px-5 pb-6 pt-2 shadow-xl transition-transform duration-300 ease-[var(--ease-out-soft)] ${
            open ? 'translate-y-0' : '-translate-y-3'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <ul className="flex flex-col">
            {navLinks.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end
                  tabIndex={open ? 0 : -1}
                  className={({ isActive }) =>
                    `flex min-h-12 items-center border-b border-espresso/15 text-lg text-espresso underline-offset-4 ${isActive ? 'underline' : ''}`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <a
            href={business.phoneHref}
            tabIndex={open ? 0 : -1}
            className="mt-5 flex min-h-12 items-center justify-center gap-2 rounded-full bg-gold font-medium text-white"
          >
            <Phone className="size-4" aria-hidden="true" /> Call {business.phone}
          </a>
        </div>
      </div>
    </header>
  )
}
