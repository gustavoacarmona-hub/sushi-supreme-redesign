import { safeFetch } from '@/sanity/lib/client'
import { deliveryInfoQuery, restaurantInfoQuery } from '@/sanity/lib/queries'
import type { DeliveryInfo, RestaurantInfo } from '@/sanity/types'

const DEFAULT_PICKUP_FEATURES = [
  'Order ready in 20 – 30 minutes',
  'Freshly prepared to order',
  'Eco-friendly packaging',
  'Large party orders welcome',
]

const DEFAULT_DELIVERY_FEATURES = [
  'Available on UberEats & DoorDash',
  'Delivered within 45 minutes',
  'Minimum order $25',
  'Serving all of downtown Toronto',
]

function FeatureList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 mb-10">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-charcoal/70 text-sm">
          <div className="mt-1.5 w-1.5 h-1.5 bg-lime-400 rounded-full flex-shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  )
}

function CartIcon() {
  return (
    <svg className="w-5 h-5 text-crimson-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
      />
    </svg>
  )
}

function TruckIcon() {
  return (
    <svg className="w-5 h-5 text-crimson-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12"
      />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
      />
    </svg>
  )
}

export default async function DeliveryPickup() {
  const [deliveryInfo, restaurantInfo] = await Promise.all([
    safeFetch<DeliveryInfo>(deliveryInfoQuery),
    safeFetch<RestaurantInfo>(restaurantInfoQuery),
  ])

  const phone = restaurantInfo?.phone ?? '+14165440777'
  const phoneDisplay = restaurantInfo?.phoneDisplay ?? '(416) 544-0777'
  const telHref = `tel:${phone.replace(/\D/g, '').replace(/^(?!\+)/, '+')}`

  const pickupFeatures = deliveryInfo?.pickupFeatures?.length
    ? deliveryInfo.pickupFeatures
    : DEFAULT_PICKUP_FEATURES

  const deliveryFeatures = deliveryInfo?.deliveryFeatures?.length
    ? deliveryInfo.deliveryFeatures
    : DEFAULT_DELIVERY_FEATURES

  const pickupDescription = deliveryInfo?.pickupDescription
    ?? 'Call ahead and your order will be freshly prepared. Skip the wait — packaged and ready at the counter when you arrive.'

  const deliveryDescription = deliveryInfo?.deliveryDescription
    ?? 'We partner with major delivery platforms to bring Sushi Supreme straight to your door — fresh, fast, and packaged to keep every roll perfect.'

  const ubereatsUrl = deliveryInfo?.ubereatsUrl ?? '#'
  const doordashUrl = deliveryInfo?.doordashUrl ?? '#'

  return (
    <section id="order" className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="h-px w-8 bg-crimson-500" />
            <span className="text-crimson-500 text-[10px] tracking-[0.35em] uppercase">Order Today</span>
            <div className="h-px w-8 bg-crimson-500" />
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-crimson-700 mb-4">
            Takeout & Delivery
          </h2>
          <p className="text-charcoal/60 max-w-md mx-auto text-sm leading-relaxed">
            However you prefer to enjoy your meal, we make it effortless.
          </p>
        </div>

        {/* Two-column split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-neutral-200">
          {/* Takeout */}
          <div className="bg-cream p-10 md:p-14 lg:p-16">
            <div className="w-12 h-12 border border-crimson-500/25 flex items-center justify-center mb-8 bg-crimson-500/5">
              <CartIcon />
            </div>
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-charcoal mb-4">
              Takeout & Pickup
            </h3>
            <p className="text-charcoal/70 text-sm leading-relaxed mb-8">
              {pickupDescription}
            </p>
            <FeatureList items={pickupFeatures} />
            <a
              href={telHref}
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-crimson-500 hover:bg-crimson-300 text-white font-bold text-[11px] tracking-[0.18em] uppercase transition-colors duration-200"
            >
              <PhoneIcon />
              Call {phoneDisplay}
            </a>
          </div>

          {/* Delivery */}
          <div className="bg-cream p-10 md:p-14 lg:p-16">
            <div className="w-12 h-12 border border-crimson-500/25 flex items-center justify-center mb-8 bg-crimson-500/5">
              <TruckIcon />
            </div>
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-charcoal mb-4">
              Delivery
            </h3>
            <p className="text-charcoal/70 text-sm leading-relaxed mb-8">
              {deliveryDescription}
            </p>
            <FeatureList items={deliveryFeatures} />
            <div className="flex flex-wrap gap-3">
              <a
                href={ubereatsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-neutral-300 hover:border-crimson-300 text-charcoal/70 hover:text-crimson-300 text-[11px] font-semibold tracking-[0.18em] uppercase transition-all duration-200"
              >
                UberEats
              </a>
              <a
                href={doordashUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-neutral-300 hover:border-crimson-300 text-charcoal/70 hover:text-crimson-300 text-[11px] font-semibold tracking-[0.18em] uppercase transition-all duration-200"
              >
                DoorDash
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
