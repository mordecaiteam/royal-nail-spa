export const business = {
  name: 'Royal Nails & Spa',
  street: '313 Smith Haven Mall, Suite E18',
  city: 'Lake Grove, NY 11755',
  landmark: 'Inside Smith Haven Mall, Long Island',
  phone: '(631) 313-4488',
  phoneHref: 'tel:+16313134488',
  instagram: 'https://www.instagram.com/royalnailspas/',
  tiktok: 'https://www.tiktok.com/@royal.nailsspa',
  googleMaps:
    'https://www.google.com/maps/search/?api=1&query=Royal+Nails+%26+Spa+Smith+Haven+Mall+Lake+Grove+NY&query_place_id=ChIJQx4x3jM56IkRN1Bqgy7H578',
  appleMaps:
    'https://maps.apple.com/?q=Royal+Nails+%26+Spa&address=313+Smith+Haven+Mall,+Lake+Grove,+NY+11755',
  mapEmbed:
    'https://www.google.com/maps?q=Royal+Nails+%26+Spa,+313+Smith+Haven+Mall,+Lake+Grove,+NY+11755&output=embed',
  googleReview: 'https://search.google.com/local/writereview?placeid=ChIJQx4x3jM56IkRN1Bqgy7H578',
  googleReviews: 'https://search.google.com/local/reviews?placeid=ChIJQx4x3jM56IkRN1Bqgy7H578',
  rating: 4.6,
  reviewCount: 504,
  hours: [
    ['Monday - Thursday', '10:00 AM - 8:00 PM'],
    ['Friday - Saturday', '10:00 AM - 9:00 PM'],
    ['Sunday', '11:00 AM - 7:00 PM'],
  ],
}

export const serviceGroups = [
  {
    id: 'manicures',
    title: 'Manicures',
    blurb: 'Shaping, cuticle care, and a flawless finish for hands that look cared for.',
    items: [
      ['Classic Manicure', 'Nail shaping, cuticle care, hand massage, and regular polish.'],
      ['Gel Manicure', 'Long-wear, high-shine gel color cured for a chip-resistant finish.'],
      ['Dip Powder', 'Lightweight, durable color with a natural feel.'],
      ['Polish Change', 'A quick refresh with your choice of color.'],
    ],
  },
  {
    id: 'pedicures',
    title: 'Pedicures',
    blurb: 'Relax in our spa chairs while we restore tired feet from heel to toe.',
    items: [
      ['Classic Pedicure', 'Warm soak, nail shaping, cuticle care, callus smoothing, and polish.'],
      ['Spa Pedicure', 'Everything in the classic plus exfoliating scrub, mask, and extended massage.'],
      ['Gel Pedicure', 'Our pedicure service finished with long-lasting gel color.'],
      ['Private Suite Pedicure', 'Our wood-paneled private room for friends, parties, and quiet time.'],
    ],
  },
  {
    id: 'enhancements',
    title: 'Nail Enhancements',
    blurb: 'Length, strength, and shape built to suit your style.',
    items: [
      ['Acrylic Full Set', 'Custom length and shape, finished with regular or gel color.'],
      ['Acrylic Fill', 'Maintenance for grown-out sets to keep them looking fresh.'],
      ['Gel Extensions', 'Flexible, natural-looking length without the bulk.'],
      ['Removal', 'Gentle soak-off of gel, dip, or acrylic.'],
    ],
  },
  {
    id: 'nail-art',
    title: 'Nail Art & Extras',
    blurb: 'From a simple French tip to fully custom designs by our artists.',
    items: [
      ['French Tips', 'Classic, colored, or micro French on any service.'],
      ['Custom Nail Art', 'Hand-painted designs, chrome, ombre, and gems.'],
      ['Paraffin Treatment', 'Warm wax wrap that leaves hands and feet soft.'],
      ['Massage Add-On', 'Extra time for a longer hand, foot, or leg massage.'],
    ],
  },
]

// Verified Google reviews, shown on the salon's Birdeye profile (Dec 2026).
// Per-review star ratings were not shown at the source, so only the overall rating gets stars.
export const reviews = [
  {
    name: 'Kelsey Shelly',
    text: "Renee and Evie are incredible artists! Helen and Mandy gave our group fantastic mani/pedis. Love that so many of their Gel colors have matching regular polish bottles. In all the times we've been here, every person has been kind, professional, and given great service! Thank you Royal Nails!",
    source: 'Google',
  },
  {
    name: 'Fran Scaglione',
    text: 'Had Ranee and she was a pleasure. She corrected any imperfections she saw! Her creativity made my nails look beautiful!',
    source: 'Google',
  },
  {
    name: 'Khrystal Marshall',
    text: 'Worth every dollar!',
    source: 'Google',
  },
  {
    name: 'Colleen Tyler',
    text: "Good both times I've come",
    source: 'Google',
  },
]
