import Link from 'next/link'
import Image from 'next/image'

const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'Order', href: '/#order' },
  { label: 'Location', href: '/#location' },
]

export default function Footer() {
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
              Authentic Japanese cuisine crafted with precision and passion.
              Toronto&apos;s premier sushi destination since 2015.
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
                  href="tel:+14165440777"
                  className="text-cream font-semibold hover:text-white text-sm transition-colors"
                >
                  (416) 544-0777
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@sushisupreme.ca"
                  className="text-cream font-semibold hover:text-white text-sm transition-colors"
                >
                  hello@sushisupreme.ca
                </a>
              </li>
              <li className="text-cream font-semibold text-sm leading-relaxed">
                513 Mt Pleasant Rd<br />
                Toronto, ON  M4S 2L3
              </li>
              <li className="text-cream font-semibold text-sm pt-1">Mon – Sun: 11am – 10pm</li>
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
