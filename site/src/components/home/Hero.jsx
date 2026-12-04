import { Phone, Star } from 'lucide-react'
import Reveal from '../Reveal'
import Button from '../Button'
import ReviewLogos from '../ReviewLogos'
import { business } from '../../data/business'
import { useReducedMotion } from '../../hooks'
import videoWebm from '../../assets/video/hero-loop-4x5.webm'
import videoMp4 from '../../assets/video/hero-loop-4x5.mp4'
import videoPoster from '../../assets/video/hero-loop-4x5-poster.webp'
import stillImage from '../../assets/video/topcoat-4x5-poster.webp'

const mediaAlt = 'A clear top coat brushed onto a sheer pink manicure, then a warm towel set beside a pedicure basin'
const stillAlt = 'Glossy sheer pink manicure resting on a warm ivory towel'

/*
 * The video is the hero background.
 * - Below lg: it covers the whole hero (portrait screens crop very little of a 4:5 clip),
 *   with a solid espresso scrim so the text stays readable.
 * - lg and up: a 4:5 clip cannot fill a wide hero without heavy cropping, so it is shown
 *   whole at full hero height, flush to the right edge, and its left edge is masked into
 *   the champagne background so it still reads as a backdrop rather than a framed card.
 */
export default function Hero() {
  const reduced = useReducedMotion()

  return (
    <section
      className="relative isolate overflow-hidden bg-champagne"
      aria-labelledby="hero-title"
    >
      <div
        className="absolute inset-0 -z-10 lg:left-auto lg:aspect-[4/5] lg:[mask-image:linear-gradient(to_right,transparent,black_60%)]"
      >
        {reduced ? (
          <img src={stillImage} alt={stillAlt} className="size-full object-cover" />
        ) : (
          <video
            className="size-full object-cover"
            poster={videoPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label={mediaAlt}
          >
            <source src={videoWebm} type="video/webm" />
            <source src={videoMp4} type="video/mp4" />
          </video>
        )}
        {/* Readability scrim for the full-bleed layout only */}
        <div className="absolute inset-0 bg-espresso/60 lg:hidden" aria-hidden="true" />
      </div>

      <div className="mx-auto flex min-h-[calc(86svh-4.5rem)] max-w-6xl items-start px-5 pb-8 pt-7 md:items-center md:pb-12 lg:min-h-[min(calc(86svh-4.5rem),860px)] lg:py-12">
        <Reveal className="max-w-xl lg:max-w-[min(36rem,calc(100%-min(calc(86svh-4.5rem),860px)*0.8+6rem))]">
          <h1 id="hero-title" className="text-[2.3625rem] font-bold leading-[1.1] text-cream text-wrap-pretty md:text-[3.9375rem] lg:text-espresso">
            Royal treatment for your hands and feet
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-cream/90 md:text-lg lg:text-espresso">
            Manicures, pedicures, gel, and custom nail art in a calm, modern salon inside Smith Haven Mall, Lake Grove.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button href={business.phoneHref} variant="gold">
              <Phone className="size-4" aria-hidden="true" /> Book An Appointment
            </Button>
            <Button to="/services" variant="light" className="lg:border-espresso/60 lg:text-espresso">View Services</Button>
          </div>
          <div className="mt-3">
            <a
              href={business.googleReviews}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-sm text-cream/90 underline-offset-4 hover:text-cream hover:underline lg:text-espresso lg:hover:text-espresso"
            >
              <Star className="hero-rating-star size-5 shrink-0 fill-amber-300 text-amber-700" strokeWidth={1.25} aria-hidden="true" />
              <span>Rated {business.rating} with {business.reviewCount} reviews</span>
            </a>
            <ReviewLogos darkBelowLg className="mt-1" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
