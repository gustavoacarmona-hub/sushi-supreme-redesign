import { safeFetch } from '@/sanity/lib/client'
import { restaurantInfoQuery, hoursQuery } from '@/sanity/lib/queries'
import type { RestaurantInfo, HoursDoc } from '@/sanity/types'

export default async function QuickInfo() {
  const [restaurantInfo, hours] = await Promise.all([
    safeFetch<RestaurantInfo>(restaurantInfoQuery),
    safeFetch<HoursDoc>(hoursQuery),
  ])

  const phone = restaurantInfo?.phone ?? '+14165440777'
  const phoneDisplay = restaurantInfo?.phoneDisplay ?? '(416) 544-0777'
  const telHref = `tel:${phone.replace(/\D/g, '').replace(/^(?!\+)/, '+')}`
  const addressLine1 = restaurantInfo?.addressLine1 ?? '513 Mt Pleasant Rd'
  const addressLine2 = restaurantInfo?.addressLine2 ?? 'Toronto, ON M4S 2L3'
  const address = `${addressLine1}, ${addressLine2.split(',')[0] || ''}`
  const hoursSummary = hours?.summary ?? 'Mon – Sun: 11am – 10pm'

  const INFO_ITEMS = [
    {
      label: 'Takeout Orders',
      value: phoneDisplay,
      href: telHref,
      icon: (
        <svg className="w-5 h-5 text-crimson-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
          />
        </svg>
      ),
    },
    {
      label: 'Hours',
      value: hoursSummary,
      icon: (
        <svg className="w-5 h-5 text-crimson-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      label: 'Location',
      value: address.trim().replace(/,\s*$/, ''),
      icon: (
        <svg className="w-5 h-5 text-crimson-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
        </svg>
      ),
    },
  ]

  return (
    <section className="bg-cream border-y border-neutral-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {INFO_ITEMS.map((item, i) => (
            <div
              key={item.label}
              className={`flex items-center gap-4 py-6 md:py-7 px-4 md:px-10 ${
                i < INFO_ITEMS.length - 1 ? 'border-b md:border-b-0 md:border-r border-neutral-200' : ''
              } ${i === 0 ? 'md:pl-0' : ''} ${i === INFO_ITEMS.length - 1 ? 'md:pr-0' : ''}`}
            >
              {/* Icon ring */}
              <div className="w-10 h-10 rounded-full border border-crimson-500/25 flex items-center justify-center flex-shrink-0 bg-crimson-500/5">
                {item.icon}
              </div>

              <div>
                <p className="text-neutral-500 text-[10px] tracking-[0.25em] uppercase mb-0.5">
                  {item.label}
                </p>
                {'href' in item && item.href ? (
                  <a
                    href={item.href}
                    className="text-charcoal font-medium hover:text-crimson-500 transition-colors text-sm"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-charcoal font-medium text-sm">{item.value}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
