import { Phone } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import { business, serviceGroups } from '../data/business'
import headerImg from '../assets/images/manicure-stations.webp'
import privateRoom from '../assets/images/private-pedicure.webp'

export default function Services() {
  return (
    <>
      <PageHeader title="Our Service Menu" image={headerImg}>
        Every service is done with sanitized tools and a lot of care. Prices vary by length, design, and add-ons,
        so give us a call for a quote.
      </PageHeader>

      <nav className="sticky top-18 z-40 border-b border-sand bg-cream/95 backdrop-blur" aria-label="Service categories">
        <ul className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-5 py-3">
          {serviceGroups.map((g) => (
            <li key={g.id} className="shrink-0">
              <a href={`#${g.id}`} className="inline-flex min-h-10 items-center rounded-full border border-sand px-4 text-sm font-medium hover:border-gold hover:text-gold">
                {g.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-6xl px-5 py-9 md:py-13">
        <div className="grid gap-14">
          {serviceGroups.map((g) => (
            <Reveal as="section" key={g.id} id={g.id} className="scroll-mt-36" aria-labelledby={`${g.id}-title`}>
              <div className="grid gap-6 md:grid-cols-[1fr_2fr]">
                <div>
                  <h2 id={`${g.id}-title`} className="text-3xl font-semibold">{g.title}</h2>
                  <p className="mt-3 text-espresso-soft">{g.blurb}</p>
                </div>
                <ul className="divide-y divide-sand rounded-2xl bg-white p-2 shadow-[0_1px_2px_rgba(42,36,32,0.06),0_8px_24px_-14px_rgba(42,36,32,0.2)]">
                  {g.items.map(([name, desc]) => (
                    <li key={name} className="flex flex-col gap-1 px-4 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                      <div>
                        <h3 className="font-semibold">{name}</h3>
                        <p className="text-espresso-soft">{desc}</p>
                      </div>
                      <span className="shrink-0 text-sm font-medium text-gold">Call for pricing</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <section className="bg-champagne" aria-labelledby="party-title">
        <Reveal className="mx-auto grid max-w-6xl items-center gap-7 px-5 py-9 md:grid-cols-2 md:py-13">
          <img src={privateRoom} alt="Private pedicure suite with two white chairs" loading="lazy" width="638" height="480"
            className="aspect-[4/3] w-full rounded-2xl object-cover" />
          <div>
            <h2 id="party-title" className="text-3xl font-semibold text-espresso">Book the private suite for groups and parties</h2>
            <p className="mt-4 text-espresso/85">
              Bridal parties, birthdays, or a day out with friends. Our private wood-paneled pedicure room keeps your group together.
              Call ahead and we will set it up.
            </p>
            <Button href={business.phoneHref} className="mt-6">
              <Phone className="size-4" aria-hidden="true" /> Call {business.phone}
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  )
}
