import { Link } from 'react-router-dom'
import { MapPin, Phone, Clock } from 'lucide-react'
import BrandLogo from './BrandLogo'
import BrandIcon from './BrandIcon'
import { business } from '../data/business'
import { navLinks } from './Navbar'

export default function Footer() {
  return (
    <footer className="bg-champagne text-espresso">
      <div className="mx-auto max-w-6xl px-5 py-8 md:py-10">
        <div className="flex flex-col gap-6 md:flex-row md:justify-between">
          <div>
            <BrandLogo size="lg" />
            <p className="mt-3 text-sm text-espresso/75">{business.landmark}</p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:gap-16">
            <div>
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-espresso">Quick Links</h2>
              <ul className="space-y-1">
                {navLinks.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="inline-flex min-h-10 items-center text-base text-espresso/85 hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-espresso">Visit Us</h2>
              <ul className="space-y-3 text-base text-espresso/85">
                <li className="flex gap-2">
                  <MapPin className="mt-1 size-4 shrink-0 text-espresso" aria-hidden="true" />
                  <a href={business.googleMaps} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {business.street}<br />{business.city}
                  </a>
                </li>
                <li className="flex gap-2">
                  <Phone className="mt-1 size-4 shrink-0 text-espresso" aria-hidden="true" />
                  <a href={business.phoneHref} className="hover:underline">{business.phone}</a>
                </li>
                <li className="flex gap-2">
                  <Clock className="mt-1 size-4 shrink-0 text-espresso" aria-hidden="true" />
                  <span>Open 7 days</span>
                </li>
              </ul>
              <div className="mt-4 flex gap-2">
                <a href={business.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                  className="grid size-11 place-items-center rounded-full border border-espresso/25 hover:border-espresso hover:underline">
                  <BrandIcon name="instagram" className="size-5" />
                </a>
                <a href={business.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok"
                  className="grid size-11 place-items-center rounded-full border border-espresso/25 hover:border-espresso hover:underline">
                  <BrandIcon name="tiktok" className="size-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-espresso/15 pt-4 text-sm text-espresso/65 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {business.name}. All rights reserved.</p>
          <div className="flex gap-5">
            <Link to="/privacy" className="hover:underline">Privacy Policy</Link>
            <Link to="/terms" className="hover:underline">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
