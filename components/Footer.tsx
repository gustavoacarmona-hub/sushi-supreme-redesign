import Link from 'next/link'
import Image from 'next/image'
import { safeFetch } from '@/sanity/lib/client'
import { restaurantInfoQuery, hoursQuery } from '@/sanity/lib/queries'
import type { RestaurantInfo, HoursDoc } from '@/sanity/types'

const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'Order', href: '/#order' },
  { label: 'Location', href: '/#location' },
]

export default async function Footer() {
  const [restaurantInfo, hours] = await Promise.all([
    safeFetch<RestaurantInfo>(restaurantInfoQuery),
    safeFetch<HoursDoc>(hoursQuery),
  ])

  const phone = restaurantInfo?.phone ?? '+14165440777'
  const phoneDisplay = restaurantInfo?.phoneDisplay ?? '(416) 544-0777'
  const email = restaurantInfo?.email ?? 'hello@sushisupreme.ca'
  const addressLine1 = restaurantInfo?.addressLine1 ?? '513 Mt Pleasant Rd'
  const addressLine2 = restaurantInfo?.addressLine2 ?? 'Toronto, ON  M4S 2L3'
  const tagline = restaurantInfo?.tagline ?? "Authentic Japanese cuisine crafted with precision and passion. Toronto's premier sushi destination since 2015."
  const telHref = `tel:${phone.replace(/\D/g, '').replace(/^(?!\+)/, '+')}`
  const hoursSummary = hours?.summary ?? 'Mon – Sun: 11am – 10pm'

  return (
    <footer className="bg-crimson-700 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-14">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <Image
                src="/images/logo.png"
                alt="Sushi Supreme logo"
                width={56}
                height={56}
                className="w-14 h-14 object-contain flex-shrink-0"
              />
              <div>
                <span className="font-serif text-2xl font-bold tracking-widest text-white">SUSHI </span>
                <span className="font-serif text-2xl font-bold tracking-widest text-white">SUPREME</span>
              </div>
            </div>
            <p className="text-cream font-semibold text-sm leading-relaxed max-w-xs">
              {tagline}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-[10px] tracking-[0.25em] uppercase text-white font-semibold mb-6">
              Navigation
            </h4>
            <ul className="space-y-3">
              {NAV.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-cream font-semibold hover:text-white text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[10px] tracking-[0.25em] uppercase text-white font-semibold mb-6">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={telHref}
                  className="text-cream font-semibold hover:text-white text-sm transition-colors"
                >
                  {phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${email}`}
                  className="text-cream font-semibold hover:text-white text-sm transition-colors"
                >
                  {email}
                </a>
              </li>
              <li className="text-cream font-semibold text-sm leading-relaxed">
                {addressLine1}<br />
                {addressLine2}
              </li>
              <li className="text-cream font-semibold text-sm pt-1">{hoursSummary}</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-cream font-semibold text-xs">
            &copy; {new Date().getFullYear()} Sushi Supreme. All rights reserved.
          </p>
          <p className="text-cream font-semibold text-xs">Toronto, Ontario, Canada</p>
        </div>
      </div>
    </footer>
  )
}
