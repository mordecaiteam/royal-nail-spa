import { Phone, Clock, MapPin } from 'lucide-react'
import Reveal from '../Reveal'
import SectionHeading from '../SectionHeading'
import Button from '../Button'
import DirectionsButton from '../DirectionsButton'
import { business } from '../../data/business'

export default function VisitUs() {
  return (
    <section className="bg-sand py-10 md:py-14" aria-labelledby="visit-title">
      <Reveal className="mx-auto grid max-w-6xl gap-7 px-5 md:grid-cols-[1.2fr_1fr] md:items-center">
        <div>
          <SectionHeading id="visit-title" title="Visit Us at Smith Haven Mall" headingClassName="text-left font-bold">
            Walk-ins are welcome, and a quick call helps us save you a seat. We are open seven days a week.
          </SectionHeading>
          <div className="flex flex-wrap gap-3">
            <Button href={business.phoneHref} variant="gold">
              <Phone className="size-4" aria-hidden="true" /> {business.phone}
            </Button>
            <DirectionsButton variant="dark" />
          </div>
        </div>
        <div className="rounded-2xl bg-cream p-6 shadow-[0_8px_24px_-12px_rgba(42,36,32,0.25)]">
          <p className="flex gap-3">
            <MapPin className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
            <span className="font-bold">
              {business.street}
              <br />
              {business.city}
            </span>
          </p>
          <div className="mt-5 flex gap-3">
            <Clock className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
            <dl className="grid w-full gap-1">
              {business.hours.map(([d, h]) => (
                <div key={d} className="flex flex-wrap justify-between gap-x-4">
                  <dt className="font-bold">{d}</dt>
                  <dd className="whitespace-nowrap text-espresso-soft">{h}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
