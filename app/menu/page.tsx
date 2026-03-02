import Link from 'next/link'
import Footer from '@/components/Footer'
import type { Metadata } from 'next'
import { safeFetch } from '@/sanity/lib/client'
import { menuItemsQuery } from '@/sanity/lib/queries'
import type { MenuItem as SanityMenuItemType } from '@/sanity/types'

export const revalidate = 0

export const metadata: Metadata = {
  title: 'Menu | Sushi Supreme Toronto',
  description: 'Explore our full menu of premium sushi, nigiri, sashimi, and Japanese appetizers.',
}

// Category display names and their order
const CATEGORY_CONFIG: Record<string, { label: string; order: number }> = {
  'nigiri':          { label: 'Nigiri',          order: 1 },
  'signature-rolls': { label: 'Signature Rolls', order: 2 },
  'classic-rolls':   { label: 'Classic Rolls',   order: 3 },
  'sashimi':         { label: 'Sashimi',          order: 4 },
  'appetizer':       { label: 'Appetizers',       order: 5 },
  'cooked':          { label: 'Cooked',           order: 6 },
  'drinks':          { label: 'Drinks',           order: 7 },
  'dessert':         { label: 'Dessert',          order: 8 },
}

// Fallback hardcoded menu data used until Sanity is populated
const FALLBACK_CATEGORIES = [
  {
    name: 'Nigiri',
    items: [
      { name: 'Salmon Nigiri', description: 'Atlantic salmon over hand-pressed rice', price: '$6' },
      { name: 'Tuna Nigiri', description: 'Yellowfin tuna over hand-pressed rice', price: '$7' },
      { name: 'Yellowtail Nigiri', description: 'Hamachi over hand-pressed rice', price: '$7' },
      { name: 'Shrimp Nigiri', description: 'Poached tiger shrimp over rice', price: '$5' },
      { name: 'Scallop Nigiri', description: 'Hokkaido scallop with yuzu zest', price: '$8' },
      { name: 'Eel Nigiri', description: 'Glazed freshwater eel, teriyaki', price: '$8' },
    ],
  },
  {
    name: 'Signature Rolls',
    items: [
      { name: 'Dragon Roll', description: 'Shrimp tempura, avocado, salmon, citrus ponzu', price: '$18' },
      { name: 'Volcano Roll', description: 'Spicy tuna, jalapeño, cucumber, sriracha aioli', price: '$16' },
      { name: 'Toronto Roll', description: 'Smoked salmon, cream cheese, cucumber, dill', price: '$15' },
      { name: 'Rainbow Roll', description: 'California base topped with 5 assorted fish', price: '$19' },
      { name: 'Black Dragon', description: 'Unagi, avocado, black tobiko, house sauce', price: '$21' },
    ],
  },
  {
    name: 'Classic Rolls',
    items: [
      { name: 'California Roll', description: 'Crab, avocado, cucumber', price: '$10' },
      { name: 'Spicy Tuna Roll', description: 'Tuna, sriracha, cucumber', price: '$12' },
      { name: 'Philly Roll', description: 'Salmon, cream cheese, cucumber', price: '$12' },
      { name: 'Avocado Roll', description: 'Fresh avocado, sesame', price: '$8' },
      { name: 'Cucumber Roll', description: 'Japanese cucumber, sesame oil', price: '$7' },
    ],
  },
  {
    name: 'Sashimi',
    items: [
      { name: 'Salmon Sashimi (5 pc)', description: 'Premium Atlantic salmon', price: '$15' },
      { name: 'Tuna Sashimi (5 pc)', description: 'Yellowfin tuna', price: '$17' },
      { name: 'Yellowtail Sashimi (5 pc)', description: 'Hamachi from Japan', price: '$16' },
      { name: 'Sashimi Deluxe (15 pc)', description: "Chef's selection of premium cuts", price: '$38' },
    ],
  },
  {
    name: 'Appetizers',
    items: [
      { name: 'Edamame', description: 'Steamed salted soybeans', price: '$5' },
      { name: 'Miso Soup', description: 'Traditional dashi, silken tofu, wakame', price: '$4' },
      { name: 'Gyoza (6 pc)', description: 'Pan-fried pork & vegetable dumplings, ponzu', price: '$10' },
      { name: 'Agedashi Tofu', description: 'Crispy tofu in dashi broth, bonito flakes', price: '$9' },
      { name: 'Takoyaki (6 pc)', description: 'Octopus balls, okonomiyaki sauce, mayo', price: '$11' },
    ],
  },
  {
    name: 'Drinks',
    items: [
      { name: 'Sake (180ml)', description: 'House warm or cold sake', price: '$10' },
      { name: 'Japanese Whisky', description: 'Toki, served neat or on the rocks', price: '$14' },
      { name: 'Ramune Soda', description: 'Assorted flavours, Japanese soft drink', price: '$4' },
      { name: 'Green Tea', description: 'Premium sencha, hot or iced', price: '$3' },
    ],
  },
]

type SanityMenuItem = SanityMenuItemType

function buildCategoriesFromSanity(items: SanityMenuItem[]) {
  // Group items by category
  const grouped: Record<string, SanityMenuItem[]> = {}
  for (const item of items) {
    if (!grouped[item.category]) grouped[item.category] = []
    grouped[item.category].push(item)
  }

  // Sort categories by configured order
  const categoryKeys = Object.keys(grouped).sort((a, b) => {
    const aOrder = CATEGORY_CONFIG[a]?.order ?? 99
    const bOrder = CATEGORY_CONFIG[b]?.order ?? 99
    return aOrder - bOrder
  })

  return categoryKeys.map((cat) => ({
    name: CATEGORY_CONFIG[cat]?.label ?? cat,
    items: grouped[cat].map((item) => ({
      name: item.name,
      description: item.description ?? '',
      price: `$${item.price}`,
    })),
  }))
}

function DownloadIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  )
}

export default async function MenuPage() {
  const sanityItems = await safeFetch<SanityMenuItem[]>(menuItemsQuery)

  const CATEGORIES = sanityItems && sanityItems.length > 0
    ? buildCategoriesFromSanity(sanityItems)
    : FALLBACK_CATEGORIES

  return (
    <>
      <main className="min-h-screen bg-cream">
        {/* Hero banner */}
        <section className="relative pt-28 pb-20 md:pt-36 md:pb-24 text-center overflow-hidden">
          {/* Subtle background */}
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
              <span className="text-crimson-500 text-[10px] tracking-[0.35em] uppercase">Our Offerings</span>
              <div className="h-px w-8 bg-crimson-500" />
            </div>

            <h1 className="font-serif text-4xl md:text-6xl font-bold text-crimson-700 mb-6">
              The Menu
            </h1>
            <p className="text-charcoal/70 text-sm md:text-base leading-relaxed mb-10">
              Freshly crafted daily with the finest available ingredients. Our kitchen sources
              premium fish from trusted suppliers to ensure every bite meets our standard of excellence.
            </p>

            {/* PDF CTA */}
            <a
              href="/menu.pdf"
              download
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-crimson-500 hover:bg-crimson-300 text-white font-bold text-[11px] tracking-[0.2em] uppercase transition-colors duration-200"
            >
              <DownloadIcon />
              Download PDF Menu
            </a>
          </div>
        </section>

        {/* Divider */}
        <div className="border-t border-neutral-200" />

        {/* Menu categories */}
        <section className="py-20 md:py-28 max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-16">
            {CATEGORIES.map((category) => (
              <div key={category.name}>
                {/* Category header */}
                <div className="flex items-center gap-4 mb-8">
                  <h2 className="font-serif text-2xl font-bold text-crimson-700 whitespace-nowrap">
                    {category.name}
                  </h2>
                  <div className="h-px flex-1 bg-neutral-200" />
                </div>

                {/* Items */}
                <div className="space-y-0">
                  {category.items.map((item, i) => (
                    <div
                      key={item.name}
                      className={`flex justify-between items-start gap-6 py-4 ${
                        i < category.items.length - 1 ? 'border-b border-neutral-200' : ''
                      }`}
                    >
                      <div className="flex-1">
                        <p className="text-charcoal text-sm font-medium mb-1">{item.name}</p>
                        <p className="text-charcoal/60 text-sm leading-relaxed">{item.description}</p>
                      </div>
                      <span className="text-crimson-500 text-sm font-semibold flex-shrink-0">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom note */}
          <div className="mt-20 pt-10 border-t border-neutral-200 text-center">
            <p className="text-charcoal/70 text-sm mb-2">
              Prices subject to change. Please inform us of any allergies.
            </p>
            <p className="text-charcoal/70 text-sm">
              HST not included. Gratuity at your discretion.
            </p>
          </div>

          {/* Back home */}
          <div className="mt-12 text-center">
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
