import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import { safeFetch } from '@/sanity/lib/client'
import { restaurantInfoQuery } from '@/sanity/lib/queries'
import type { RestaurantInfo } from '@/sanity/types'

export const revalidate = 0

export const metadata: Metadata = {
  title: 'Sushi Supreme | Premium Japanese Cuisine in Toronto',
  description:
    "Experience Toronto's finest sushi. Crafted with precision, served with passion. Order takeout or explore our full menu.",
  keywords: ['sushi', 'Toronto', 'Japanese restaurant', 'takeout', 'premium sushi'],
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const restaurantInfo = await safeFetch<RestaurantInfo>(restaurantInfoQuery)

  const phone = restaurantInfo?.phone ?? '+14165440777'
  const phoneDisplay = restaurantInfo?.phoneDisplay ?? '(416) 544-0777'

  return (
    <html lang="en">
      <body className="bg-neutral-950 text-white antialiased">
        <Navbar phone={phone} phoneDisplay={phoneDisplay} />
        {children}
      </body>
    </html>
  )
}
