import emblem from '../assets/logo/royal-emblem.webp'

/**
 * Horizontal logo lockup: the crown-and-wings emblem (transparent cut-out of the
 * supplied logo) beside a two-line wordmark.
 *   [emblem]  Royal
 *             Nails & Spa
 * Emblem source: media-src/royal-emblem.png (full-res cut-out).
 */
const sizes = {
  md: { emblem: 'h-11', royal: 'text-[1.65rem]', sub: 'text-[0.72rem]' },
  lg: { emblem: 'h-14', royal: 'text-[2.1rem]', sub: 'text-[0.8rem]' },
}

export default function BrandLogo({ size = 'md', className = '' }) {
  const z = sizes[size]
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <img src={emblem} alt="" width="198" height="132" className={`${z.emblem} w-auto shrink-0`} />
      <span className="flex flex-col leading-none text-espresso">
        <span className={`${z.royal} font-bold leading-[0.9]`}>Royal</span>
        <span className={`mt-1 ${z.sub} font-semibold uppercase tracking-[0.22em]`}>Nails &amp; Spa</span>
      </span>
    </span>
  )
}
