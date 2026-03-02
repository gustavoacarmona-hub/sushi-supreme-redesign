export const revalidate = 0

import Hero from '@/components/Hero'
import QuickInfo from '@/components/QuickInfo'
import PopularItems from '@/components/PopularItems'
import DeliveryPickup from '@/components/DeliveryPickup'
import Location from '@/components/Location'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Hero />
      <QuickInfo />
      <PopularItems />
      <DeliveryPickup />
      <Location />
      <Footer />
    </main>
  )
}
