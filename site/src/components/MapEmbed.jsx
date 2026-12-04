import Button from './Button'
import BrandIcon from './BrandIcon'
import { business } from '../data/business'

export default function MapEmbed({ className = '' }) {
  return (
    <div className={className}>
      <div className="overflow-hidden rounded-2xl border border-sand bg-sand">
        <iframe
          title={`Map to ${business.name} at Smith Haven Mall`}
          src={business.mapEmbed}
          className="block h-80 w-full md:h-96"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button href={business.googleMaps} variant="gold">
          <BrandIcon name="google" className="size-4" /> Open in Google Maps
        </Button>
        <Button href={business.appleMaps} variant="outline">
          <BrandIcon name="apple" className="size-4" /> Open in Apple Maps
        </Button>
      </div>
    </div>
  )
}
