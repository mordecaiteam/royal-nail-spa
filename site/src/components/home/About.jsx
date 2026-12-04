import { Paintbrush, ShieldCheck, Armchair } from 'lucide-react'
import Reveal from '../Reveal'
import SectionHeading from '../SectionHeading'
import floor from '../../assets/images/manicure-floor.webp'

const points = [
  { icon: Paintbrush, title: 'Skilled nail artists', text: 'From clean classics to detailed custom art.' },
  { icon: ShieldCheck, title: 'Clean and careful', text: 'Sanitized tools and stations for every guest.' },
  { icon: Armchair, title: 'Room to relax', text: 'Spa pedicure chairs and a private suite for groups.' },
]

export default function About() {
  return (
    <section className="py-10 md:py-14" aria-labelledby="about-title">
      <div className="mx-auto grid max-w-6xl items-center gap-7 px-5 md:grid-cols-2">
        <Reveal>
          <img
            src={floor}
            alt="Bright manicure floor with white tufted chairs and a gold winged-heart emblem"
            width="1000"
            height="750"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-[0_20px_50px_-20px_rgba(42,36,32,0.45)]"
          />
        </Reveal>
        <Reveal delay={100}>
          <div>
            <SectionHeading id="about-title" title="About Royal Nails & Spa" headingClassName="text-left font-bold">
              A little luxury in the middle of your day: Royal Nails & Spa is a full-service nail salon at Smith Haven Mall. Our team brings care,
              precision, and creativity to every set, in a space designed around warm oak, soft white leather,
              and gold accents. Stop in between errands or make an afternoon of it with friends.
            </SectionHeading>
          </div>
          <Reveal as="ul" className="about-points grid gap-5">
            {points.map(({ icon: Icon, title, text }, index) => (
              <li key={title} className="flex gap-4">
                <span className={`grid size-11 shrink-0 place-items-center rounded-full bg-sand text-gold ${index === 1 ? 'order-last ml-auto' : ''}`}>
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="text-espresso-soft">{text}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </Reveal>
      </div>
    </section>
  )
}
