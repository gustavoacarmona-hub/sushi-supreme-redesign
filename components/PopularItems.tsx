import Link from 'next/link'
import Image from 'next/image'
import { safeFetch } from '@/sanity/lib/client'
import { featuredMenuItemsQuery } from '@/sanity/lib/queries'
import { urlFor } from '@/sanity/lib/image'
import type { MenuItem, SanityImage } from '@/sanity/types'

interface DisplayItem {
  _id: string
  name: string
  description: string
  price: number
  tag: string | null
  photo: SanityImage | null
  localImage: string | null
}

// Fallback items shown when no featured items exist in Sanity yet
const FALLBACK_ITEMS: DisplayItem[] = [
  {
    _id: 'fallback-1',
    name: 'Dragon Roll',
    description: 'Shrimp tempura, avocado & cucumber topped with fresh salmon, citrus ponzu',
    price: 18,
    tag: "Chef's Pick",
    photo: null,
    localImage: '/images/dragon-roll.jpg',
  },
  {
    _id: 'fallback-2',
    name: 'Omakase Platter',
    description: "Chef's daily selection of 12 premium nigiri — the full experience",
    price: 52,
    tag: 'Signature',
    photo: null,
    localImage: '/images/platter.jpg',
  },
  {
    _id: 'fallback-3',
    name: 'Spicy Tuna Roll',
    description: 'Fresh yellowfin tuna, sriracha aioli, crispy cucumber, toasted sesame',
    price: 15,
    tag: null,
    photo: null,
    localImage: '/images/spicy-tuna-roll.jpg',
  },
  {
    _id: 'fallback-4',
    name: 'Sashimi Trio',
    description: 'Premium cuts of salmon, tuna, and yellowtail — 6 pieces each',
    price: 28,
    tag: null,
    photo: null,
    localImage: '/images/sashimi-trio.jpg',
  },
]

export default async function PopularItems() {
  const sanityItems = await safeFetch<MenuItem[]>(featuredMenuItemsQuery)

  // Use Sanity data if available, otherwise fall back to hardcoded items
  const items: DisplayItem[] = sanityItems && sanityItems.length > 0
    ? sanityItems.map((item) => ({
        _id: item._id,
        name: item.name,
        description: item.description ?? '',
        price: item.price,
        tag: item.tag ?? null,
        photo: item.photo ?? null,
        localImage: null,
      }))
    : FALLBACK_ITEMS

  return (
    <section id="menu" className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="h-px w-8 bg-crimson-500" />
            <span className="text-crimson-500 text-[10px] tracking-[0.35em] uppercase">Fan Favourites</span>
            <div className="h-px w-8 bg-crimson-500" />
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-crimson-700 mb-4">
            Popular Items
          </h2>
          <p className="text-charcoal/60 max-w-md mx-auto text-sm leading-relaxed">
            Handcrafted daily with the freshest ingredients, sourced from trusted suppliers.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item) => {
            const imageSrc = item.photo
              ? urlFor(item.photo).width(600).height(600).url()
              : item.localImage ?? '/images/dragon-roll.jpg'

            return (
              <article key={item._id} className="group">
                {/* Photo card */}
                <div className="relative h-64 overflow-hidden border border-neutral-200 mb-4 transition-all duration-300 group-hover:border-crimson-500/40 group-hover:shadow-lg bg-cream">
                  <Image
                    src={imageSrc}
                    alt={item.name}
                    fill
                    className="object-contain object-center"
                  />

                  {/* Dark overlay on hover */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />

                  {/* Tag */}
                  {item.tag && (
                    <div className="absolute top-3 left-3 bg-crimson-500/90 backdrop-blur-sm px-2 py-0.5">
                      <span className="text-white text-[9px] font-bold tracking-[0.2em] uppercase">
                        {item.tag}
                      </span>
                    </div>
                  )}

                  {/* Price */}
                  <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm border border-white/10 px-2.5 py-1">
                    <span className="text-white text-sm font-semibold">${item.price}</span>
                  </div>
                </div>

                <h3 className="font-serif text-lg font-semibold text-charcoal mb-1.5 group-hover:text-crimson-300 transition-colors duration-200">
                  {item.name}
                </h3>
                <p className="text-charcoal/60 text-sm leading-relaxed">{item.description}</p>
              </article>
            )
          })}
        </div>

        {/* See full menu */}
        <div className="text-center mt-14">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 text-crimson-500 hover:text-crimson-300 text-[11px] tracking-[0.25em] uppercase font-semibold transition-colors border-b border-crimson-500/30 hover:border-crimson-300 pb-1"
          >
            View Full Menu
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
