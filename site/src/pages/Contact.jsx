import { Phone, MapPin, Clock } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import BrandIcon from '../components/BrandIcon'
import MapEmbed from '../components/MapEmbed'
import DirectionsButton from '../components/DirectionsButton'
import { business } from '../data/business'
import headerImg from '../assets/images/manicure-floor.webp'

export default function Contact() {
  return (
    <>
      <PageHeader title="Contact Us" image={headerImg}>
        We would love to see you. Call to book or walk in anytime during business hours. You will find us inside Smith Haven Mall in Lake Grove.
      </PageHeader>

      <div className="mx-auto grid max-w-6xl gap-7 px-5 py-9 md:grid-cols-[1fr_1.4fr] md:py-13">
        <Reveal className="grid content-start gap-8">
          <section aria-labelledby="call-title">
            <h2 id="call-title" className="flex items-center gap-2 text-2xl font-semibold">
              <Phone className="size-5 text-gold" aria-hidden="true" /> Call Us
            </h2>
            <a href={business.phoneHref} className="mt-2 inline-block text-xl text-espresso-soft hover:text-gold">{business.phone}</a>
          </section>

          <section aria-labelledby="address-title">
            <h2 id="address-title" className="flex items-center gap-2 text-2xl font-semibold">
              <MapPin className="size-5 text-gold" aria-hidden="true" /> Address
            </h2>
            <p className="mt-2 text-espresso-soft">{business.street}<br />{business.city}</p>
            <div className="mt-4"><DirectionsButton variant="dark" /></div>
          </section>

          <section aria-labelledby="hours-title">
            <h2 id="hours-title" className="flex items-center gap-2 text-2xl font-semibold">
              <Clock className="size-5 text-gold" aria-hidden="true" /> Hours
            </h2>
            <dl className="mt-2 grid max-w-sm gap-1">
              {business.hours.map(([d, h]) => (
                <div key={d} className="flex flex-wrap justify-between gap-x-4">
                  <dt className="font-medium">{d}</dt>
                  <dd className="whitespace-nowrap text-espresso-soft">{h}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="social-title">
            <h2 id="social-title" className="text-2xl font-semibold">Follow Us</h2>
            <div className="mt-3 flex flex-wrap gap-3">
              <Button href={business.instagram} variant="outline"><BrandIcon name="instagram" className="size-4" /> @royalnailspas</Button>
              <Button href={business.tiktok} variant="outline"><BrandIcon name="tiktok" className="size-4" /> @royal.nailsspa</Button>
            </div>
          </section>
        </Reveal>

        <Reveal delay={100}>
          <section aria-labelledby="map-title">
            <h2 id="map-title" className="mb-4 text-2xl font-semibold">Map</h2>
            <MapEmbed />
          </section>
        </Reveal>
      </div>
    </>
  )
}
