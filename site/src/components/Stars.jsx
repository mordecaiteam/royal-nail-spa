import { Star } from 'lucide-react'

// Gold stars with partial fill for ratings like 4.6
export default function Stars({ rating, className = 'size-5' }) {
  return (
    <div className="review-stars flex items-center gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, rating - i))
        return (
          <span key={i} className="relative inline-block">
            <Star className={`${className} text-[#795e2e]/25`} fill="currentColor" strokeWidth={0} />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <Star className={`${className} review-star text-[#ffdf45]`} fill="currentColor" stroke="#6b4811" strokeWidth={1.2} />
            </span>
          </span>
        )
      })}
    </div>
  )
}
