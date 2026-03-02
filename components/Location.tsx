import { safeFetch } from '@/sanity/lib/client'
import { restaurantInfoQuery, hoursQuery } from '@/sanity/lib/queries'
import type { RestaurantInfo, HoursDoc } from '@/sanity/types'

function MapEmbed({ address }: { address: string }) {
  const encodedAddress = encodeURIComponent(address)
  return (
    <div className="relative h-80 lg:h-full min-h-72 overflow-hidden">
      <iframe
        title="Sushi Supreme location"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2885.5!2d-79.3876!3d43.6978!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b338b0e6de3e5%3A0x8f0e0d6cbb8d2e7d!2s513%20Mt%20Pleasant%20Rd%2C%20Toronto%2C%20ON%20M4S%202L3!5e0!3m2!1sen!2sca!4v1700000000000!5m2!1sen!2sca"
        width="100%"
        height="100%"
        style={{ border: 0, minHeight: '320px' }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="w-full h-full"
      />
      {/* "Open in Maps" overlay link */}
      <div className="absolute bottom-0 left-0 right-0 bg-neutral-950/80 backdrop-blur-sm border-t border-neutral-800 px-5 py-3 flex items-center justify-between">
        <p className="text-white/60 text-xs">{address}</p>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-crimson-500 text-xs hover:text-crimson-300 transition-colors"
        >
          Open in Maps →
        </a>
      </div>
    </div>
  )
}

export default async function Location() {
  const [restaurantInfo, hours] = await Promise.all([
    safeFetch<RestaurantInfo>(restaurantInfoQuery),
    safeFetch<HoursDoc>(hoursQuery),
  ])

  const addressLine1 = restaurantInfo?.addressLine1 ?? '513 Mt Pleasant Rd'
  const addressLine2 = restaurantInfo?.addressLine2 ?? 'Toronto, ON  M4S 2L3'
  const phone = restaurantInfo?.phone ?? '+14165440777'
  const phoneDisplay = restaurantInfo?.phoneDisplay ?? '(416) 544-0777'
  const email = restaurantInfo?.email ?? 'hello@sushisupreme.ca'
  const telHref = `tel:${phone.replace(/\D/g, '').replace(/^(?!\+)/, '+')}`

  const regularHours: string[] = hours?.regularHours?.length
    ? hours.regularHours
    : ['Mon – Thu: 11am – 9:30pm', 'Fri – Sat: 11am – 10:30pm', 'Sun: 12pm – 9pm']

  const mapAddress = `${addressLine1}, ${addressLine2}`

  const DETAILS = [
    {
      label: 'Address',
      lines: [addressLine1, addressLine2],
      href: null,
      icon: (
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
        </svg>
      ),
    },
    {
      label: 'Hours',
      lines: regularHours,
      href: null,
      icon: (
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      label: 'Phone',
      lines: [phoneDisplay],
      href: telHref,
      icon: (
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
        </svg>
      ),
    },
    {
      label: 'Email',
      lines: [email],
      href: `mailto:${email}`,
      icon: (
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
        </svg>
      ),
    },
  ]

  return (
    <section id="location" className="py-24 md:py-32 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="h-px w-8 bg-crimson-500" />
            <span className="text-crimson-500 text-[10px] tracking-[0.35em] uppercase">Find Us</span>
            <div className="h-px w-8 bg-crimson-500" />
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-white">Location</h2>
        </div>

        {/* Map + Info */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-px bg-neutral-800">
          {/* Map */}
          <div className="lg:col-span-3">
            <MapEmbed address={mapAddress} />
          </div>

          {/* Info panel */}
          <div className="lg:col-span-2 bg-crimson-700 p-10 md:p-12 flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-2xl font-bold text-white mb-10">Visit Us</h3>

              <div className="space-y-8">
                {DETAILS.map((detail) => (
                  <div key={detail.label} className="flex gap-4">
                    <div className="w-10 h-10 border border-white/20 flex items-center justify-center flex-shrink-0 bg-white/5">
                      {detail.icon}
                    </div>
                    <div>
                      <p className="text-white/50 text-[10px] tracking-[0.25em] uppercase mb-1.5">
                        {detail.label}
                      </p>
                      {detail.href ? (
                        <a
                          href={detail.href}
                          className="text-white hover:text-white transition-colors text-sm leading-relaxed"
                        >
                          {detail.lines[0]}
                        </a>
                      ) : (
                        detail.lines.map((line, i) => (
                          <p
                            key={i}
                            className={`text-sm leading-relaxed ${i === 0 ? 'text-white' : 'text-white/60'}`}
                          >
                            {line}
                          </p>
                        ))
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 pt-10 border-t border-white/20">
              <a
                href={telHref}
                className="block w-full py-4 bg-white hover:bg-cream text-crimson-700 text-center font-bold text-[11px] tracking-[0.2em] uppercase transition-colors duration-200"
              >
                Call for Takeout
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
