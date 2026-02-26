import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'Sushi Supreme | Premium Japanese Cuisine in Toronto',
  description:
    "Experience Toronto's finest sushi. Crafted with precision, served with passion. Order takeout or explore our full menu.",
  keywords: ['sushi', 'Toronto', 'Japanese restaurant', 'takeout', 'premium sushi'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-neutral-950 text-white antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  )
}
