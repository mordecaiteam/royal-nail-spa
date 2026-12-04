import { useRef } from 'react'
import { Navigation, X } from 'lucide-react'
import Button from './Button'
import BrandIcon from './BrandIcon'
import { business } from '../data/business'

// Generic "Get Directions" opens a native dialog to choose Google Maps or Apple Maps.
export default function DirectionsButton({ variant = 'gold', className = '' }) {
  const ref = useRef(null)
  return (
    <>
      <Button variant={variant} className={className} onClick={() => ref.current?.showModal()}>
        <Navigation className="size-5" aria-hidden="true" />
        Get Directions
      </Button>
      <dialog
        ref={ref}
        aria-labelledby="directions-title"
        className="m-auto w-[min(92vw,380px)] rounded-2xl bg-cream p-6 text-espresso shadow-2xl"
        onClick={(e) => e.target === ref.current && ref.current.close()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 id="directions-title" className="text-xl font-semibold">Open directions in</h2>
          <button
            type="button"
            onClick={() => ref.current.close()}
            className="grid size-10 cursor-pointer place-items-center rounded-full hover:bg-sand"
            aria-label="Close"
          >
            <X className="size-5" />
          </button>
        </div>
        <div className="grid gap-3">
          <Button href={business.googleMaps} variant="gold" onClick={() => ref.current.close()}>
            <BrandIcon name="google" className="size-4" /> Google Maps
          </Button>
          <Button href={business.appleMaps} variant="dark" onClick={() => ref.current.close()}>
            <BrandIcon name="apple" className="size-4" /> Apple Maps
          </Button>
        </div>
      </dialog>
    </>
  )
}
