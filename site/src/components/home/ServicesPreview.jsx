import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from '../Reveal'
import SectionHeading from '../SectionHeading'
import Button from '../Button'
import { serviceGroups } from '../../data/business'
import manicure from '../../assets/video/topcoat-4x5-poster.webp'
import pedicure from '../../assets/images/pedicure-suite.webp'
import enhancements from '../../assets/images/nails/gold-glitter-almond.webp'
import nailArt from '../../assets/images/nails/floral-leaf-almond.webp'

const servicePhotos = {
  manicures: manicure,
  pedicures: pedicure,
  enhancements,
  'nail-art': nailArt,
}

export default function ServicesPreview() {
  return (
    <section className="bg-sand py-10 md:py-14" aria-labelledby="services-title">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading id="services-title" title="Our Services" center headingClassName="font-bold">
            A quick look at what we offer. See the full menu for details on every service.
          </SectionHeading>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {serviceGroups.map((g, i) => (
            <Reveal key={g.id} delay={i * 80}>
              <Link
                to={`/services#${g.id}`}
                className="group relative isolate flex h-full min-h-56 flex-col justify-end overflow-hidden rounded-2xl bg-espresso p-6 text-cream shadow-sm transition-transform duration-300 ease-[var(--ease-out-soft)] hover:-translate-y-1"
              >
                <img src={servicePhotos[g.id]} alt="" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover" />
                <div className="absolute inset-0 -z-10 bg-linear-to-b from-espresso/45 via-espresso/75 to-espresso/95" />
                <h3 className="text-xl font-semibold">{g.title}</h3>
                <p className="mt-2 text-cream">{g.blurb}</p>
                <span className="mt-4 inline-flex items-center gap-1 font-medium text-champagne">
                  Learn more <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button to="/services" variant="dark">See Full Service Menu</Button>
        </div>
      </div>
    </section>
  )
}
