import googleReviews from '../assets/google-review-logo.webp'
import googleReviewsLight from '../assets/google-review-logo-light.webp'
import yelp from '../assets/yelp-logo.webp'
import yelpLight from '../assets/yelp-logo-light.webp'

/**
 * Google Reviews and Yelp marks on a transparent background.
 * `darkBelowLg`: the spot is dark below the lg breakpoint (the hero's video scrim),
 * so use the white-text versions there and the original dark-text versions from lg up.
 */
function Logo({ src, lightSrc, alt, w, h, darkBelowLg }) {
  const size = 'h-8 w-auto sm:h-9'
  if (!darkBelowLg) return <img src={src} alt={alt} width={w} height={h} className={size} />
  return (
    <>
      <img src={lightSrc} alt={alt} width={w} height={h} className={`${size} lg:hidden`} />
      <img src={src} alt={alt} width={w} height={h} className={`${size} hidden lg:block`} />
    </>
  )
}

export default function ReviewLogos({ darkBelowLg = false, className = '' }) {
  return (
    <span className={`flex w-fit shrink-0 items-center gap-4 ${className}`}>
      <Logo src={googleReviews} lightSrc={googleReviewsLight} alt="Google Reviews" w={320} h={128} darkBelowLg={darkBelowLg} />
      <Logo src={yelp} lightSrc={yelpLight} alt="Yelp" w={240} h={92} darkBelowLg={darkBelowLg} />
    </span>
  )
}
