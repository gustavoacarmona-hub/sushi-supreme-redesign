import Link from 'next/link'
import Footer from '@/components/Footer'
import type { Metadata } from 'next'
import { safeFetch } from '@/sanity/lib/client'
import { lunchSpecialsQuery, hoursQuery } from '@/sanity/lib/queries'
import type { LunchSpecial, HoursDoc } from '@/sanity/types'

export const revalidate = 0

export const metadata: Metadata = {
  title: 'Lunch Specials | Sushi Supreme Toronto',
  description: 'Affordable lunch specials served with soup and salad. Available daily at Sushi Supreme, 513 Mt Pleasant Rd, Toronto.',
}

// Fallback data used until Sanity is populated
const FALLBACK_TIER_ONE = {
  price: '$11.50',
  note: 'Served with Soup and Salad',
  items: [
    { code: 'Sushi A', description: 'Salmon Roll and California Roll' },
    { code: 'Sushi B', description: 'Dynamite Roll and Avocado Roll' },
    { code: 'Sushi C', description: 'Sweet Potato Avocado Roll and Avocado Cucumber Roll' },
    { code: 'Sushi D', description: 'Spicy Salmon Roll and Avocado Roll' },
    { code: 'Sushi E', description: 'Grilled Salmon Roll and Mango Roll' },
    { code: 'Sushi F', description: 'Crunchy Spicy Salmon Roll and Avocado Roll' },
    { code: 'Sushi G', description: 'Salmon Avocado Roll and Avocado Cucumber Roll' },
  ],
}

const FALLBACK_TIER_TWO = {
  price: '$14.50',
  note: 'Served with Soup and Salad',
  items: [
    { code: 'Sushi H', description: 'Crunchy California Roll and Toronto Roll' },
    { code: 'Sushi I', description: 'Crunchy Spicy Salmon and Crunchy Spicy Tuna' },
    { code: 'Sushi J', description: 'Crunchy Spicy California Roll, 3 pcs Salmon Nigiri and 2 pcs Snapper Nigiri' },
    { code: 'Sushi K', description: 'Green Dragon Roll and 3 pcs Salmon Nigiri' },
    { code: 'Sushi L', description: 'Red Dragon Roll and 4 pcs California Roll' },
    { code: 'Sushi M', description: 'California Roll and Salmon Pizza' },
    { code: 'Sushi N', description: '3 pcs Salmon Nigiri, 3 pcs Snapper Nigiri, 2 pcs Butter Fish Nigiri' },
  ],
}

interface TierData {
  price: string
  note: string
  items: { code: string; description: string }[]
}

function TierSection({ tier }: { tier: TierData }) {
  return (
    <div>
      {/* Tier header */}
      <div className="flex items-center gap-4 mb-2">
        <h2 className="font-serif text-2xl font-bold text-crimson-700 whitespace-nowrap">
          Sushi — {tier.price}
        </h2>
        <div className="h-px flex-1 bg-neutral-200" />
      </div>
      <p className="text-charcoal/50 text-xs tracking-[0.2em] uppercase mb-8">{tier.note}</p>

      {/* Items */}
      <div className="space-y-0">
        {tier.items.map((item, i) => (
          <div
            key={item.code}
            className={`flex justify-between items-start gap-6 py-4 ${
              i < tier.items.length - 1 ? 'border-b border-neutral-200' : ''
            }`}
          >
            <div className="flex-1">
              <p className="text-charcoal text-sm font-semibold mb-1">{item.code}</p>
              <p className="text-charcoal/60 text-sm leading-relaxed">{item.description}</p>
            </div>
            <span className="text-crimson-500 text-sm font-semibold flex-shrink-0">{tier.price}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

type SanityLunchSpecial = LunchSpecial

export default async function LunchSpecialsPage() {
  const [sanitySpecials, hours] = await Promise.all([
    safeFetch<SanityLunchSpecial[]>(lunchSpecialsQuery),
    safeFetch<HoursDoc>(hoursQuery),
  ])

  const lunchHoursNote = hours?.lunchHoursNote ?? 'Available Mon – Sun · 11am – 3pm'

  // Build tier data from Sanity or fall back to hardcoded
  let tierOne: TierData
  let tierTwo: TierData

  if (sanitySpecials && sanitySpecials.length > 0) {
    const tier1Items = sanitySpecials.filter((s) => s.tier === 1)
    const tier2Items = sanitySpecials.filter((s) => s.tier === 2)

    const tier1Price = tier1Items[0]?.price ? `$${tier1Items[0].price.toFixed(2)}` : '$11.50'
    const tier2Price = tier2Items[0]?.price ? `$${tier2Items[0].price.toFixed(2)}` : '$14.50'
    const tier1Note = tier1Items[0]?.includes ?? 'Served with Soup and Salad'
    const tier2Note = tier2Items[0]?.includes ?? 'Served with Soup and Salad'

    tierOne = {
      price: tier1Price,
      note: tier1Note,
      items: tier1Items.map((s) => ({ code: s.name, description: s.description ?? '' })),
    }
    tierTwo = {
      price: tier2Price,
      note: tier2Note,
      items: tier2Items.map((s) => ({ code: s.name, description: s.description ?? '' })),
    }
  } else {
    tierOne = FALLBACK_TIER_ONE
    tierTwo = FALLBACK_TIER_TWO
  }

  return (
    <>
      <main className="min-h-screen bg-cream">
        {/* Hero banner */}
        <section className="relative pt-28 pb-20 md:pt-36 md:pb-24 text-center overflow-hidden">
          <div className="absolute inset-0">
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: 'radial-gradient(circle, #8C0303 1px, transparent 1px)',
                backgroundSize: '36px 36px',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-cream" />
          </div>

          <div className="relative z-10 max-w-2xl mx-auto px-5">
            <div className="flex items-center justify-center gap-4 mb-5">
              <div className="h-px w-8 bg-crimson-500" />
              <span className="text-crimson-500 text-[10px] tracking-[0.35em] uppercase">Available Daily</span>
              <div className="h-px w-8 bg-crimson-500" />
            </div>

            <h1 className="font-serif text-4xl md:text-6xl font-bold text-crimson-700 mb-6">
              Lunch Specials
            </h1>
            <p className="text-charcoal/70 text-sm md:text-base leading-relaxed mb-4">
              Enjoy two great-value sushi combos, each served with miso soup and fresh salad.
              Choose from our selection of hand-rolled classics — perfect for a satisfying midday meal.
            </p>
            <p className="text-charcoal/50 text-xs tracking-widest uppercase">
              {lunchHoursNote}
            </p>
          </div>
        </section>

        {/* Divider */}
        <div className="border-t border-neutral-200" />

        {/* Menu tiers */}
        <section className="py-20 md:py-28 max-w-3xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="space-y-16">
            <TierSection tier={tierOne} />
            {tierTwo.items.length > 0 && <TierSection tier={tierTwo} />}
          </div>

          {/* Footer note */}
          <div className="mt-20 pt-10 border-t border-neutral-200 text-center">
            <p className="text-charcoal/60 text-sm mb-2">
              Prices subject to change. Please inform us of any allergies.
            </p>
            <p className="text-charcoal/60 text-sm">
              HST not included. Lunch specials available during lunch hours only.
            </p>
          </div>

          {/* Nav links */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 text-crimson-500 hover:text-crimson-300 text-[11px] tracking-[0.25em] uppercase font-semibold transition-colors border-b border-crimson-500/30 hover:border-crimson-300 pb-1"
            >
              View Full Menu
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-crimson-500 hover:text-crimson-300 text-[11px] tracking-[0.25em] uppercase font-semibold transition-colors border-b border-crimson-500/30 hover:border-crimson-300 pb-1"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
              </svg>
              Back to Home
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
