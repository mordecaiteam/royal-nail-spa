import { Quote, PenLine } from 'lucide-react'
import Reveal from '../Reveal'
import SectionHeading from '../SectionHeading'
import Stars from '../Stars'
import ReviewLogos from '../ReviewLogos'
import Button from '../Button'
import BrandIcon from '../BrandIcon'
import { business, reviews } from '../../data/business'
import { useReducedMotion } from '../../hooks'
import peachFlower from '../../assets/images/nails/peach-flower.webp'
import goldGlitter from '../../assets/images/nails/gold-glitter-almond.webp'

const salonPhotos = {
  'Worth every dollar!': { src: peachFlower, alt: 'Peach almond nails with white floral art' },
  "Good both times I've come": { src: goldGlitter, alt: 'Sheer almond nails with gold glitter' },
}

function ReviewCard({ review, hidden }) {
  const photo = salonPhotos[review.text]
  return (
    <figure
      aria-hidden={hidden || undefined}
      className="flex w-[300px] shrink-0 flex-col rounded-2xl bg-cream/55 p-6 ring-1 ring-espresso/10 sm:w-[360px]"
    >
      <Quote className="size-6 text-gold" aria-hidden="true" />
      <blockquote className={`mt-3 text-base leading-relaxed text-espresso/90 ${photo ? '' : 'flex-1'}`}>"{review.text}"</blockquote>
      {photo && (
        <div className="mt-3 flex-1">
          <img src={photo.src} alt={photo.alt} loading="lazy" className="h-32 w-full rounded-lg object-cover sm:h-36" />
          <p className="mt-1 text-sm text-espresso/75">From the salon’s Instagram</p>
        </div>
      )}
      <figcaption className="mt-5 flex items-center justify-between gap-3 border-t border-espresso/15 pt-4">
        <span className="font-semibold text-espresso">{review.name}</span>
        <span className="inline-flex items-center gap-1.5 text-sm text-espresso/65">
          <BrandIcon name="google" className="size-3.5" /> via {review.source}
        </span>
      </figcaption>
    </figure>
  )
}

export default function Reviews() {
  const reduced = useReducedMotion()

  return (
    <section className="overflow-hidden bg-champagne pb-10 pt-5 md:pb-14 md:pt-6" aria-labelledby="reviews-title">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mb-5 flex flex-col gap-2 md:flex-row [&>div:first-child]:mb-0 md:items-center md:justify-between">
          <SectionHeading id="reviews-title" title="Guest Reviews" headingClassName="text-center font-bold md:text-left" />
          <div className="flex flex-wrap items-center justify-center gap-3 md:justify-end">
            <a
              href={business.googleReviews}
              target="_blank"
              rel="noopener noreferrer"
              className="relative -top-[0.125rem] flex items-center gap-3 text-espresso hover:underline"
            >
              <span className="text-3xl font-semibold">{business.rating}</span>
              <span>
                <Stars rating={business.rating} />
                <span className="text-sm text-espresso/70">{business.reviewCount} Google reviews</span>
              </span>
            </a>
            <ReviewLogos />
            <Button href={business.googleReview} variant="gold">
              <PenLine className="size-4" aria-hidden="true" /> Leave a Review
            </Button>
          </div>
        </Reveal>
      </div>

      {reduced ? (
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-5 px-5">
          {reviews.map((r) => <ReviewCard key={r.name} review={r} />)}
        </div>
      ) : (
        <Reveal className="relative [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div className="marquee-track flex w-max gap-5">
            {[0, 1].map((copy) =>
              [...reviews, ...reviews].map((r, i) => (
                <ReviewCard key={`${copy}-${i}`} review={r} hidden={copy === 1 || i >= reviews.length} />
              )),
            )}
          </div>
        </Reveal>
      )}
    </section>
  )
}
