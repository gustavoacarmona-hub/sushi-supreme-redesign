'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const NAV_LINKS = [
  { label: 'Menu', href: '/#menu' },
  { label: 'Order', href: '/#order' },
  { label: 'Location', href: '/#location' },
]

interface NavbarProps {
  phone?: string
  phoneDisplay?: string
}

export default function Navbar({ phone = '+14165440777', phoneDisplay = '(416) 544-0777' }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const telHref = phone.startsWith('tel:') ? phone : `tel:${phone.replace(/\D/g, '').replace(/^/, '+')}`

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || menuOpen
          ? 'bg-crimson-700/95 backdrop-blur-md border-b border-white/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo image + brand name */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <Image
              src="/images/logo.png"
              alt="Sushi Supreme"
              width={56}
              height={56}
              className="w-12 h-12 md:w-14 md:h-14 object-contain flex-shrink-0"
            />
            <div>
              <span className="font-serif text-lg md:text-xl font-bold tracking-widest text-white">
                SUSHI{' '}
              </span>
              <span className="font-serif text-lg md:text-xl font-bold tracking-widest text-white/80">
                SUPREME
              </span>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[11px] tracking-[0.22em] uppercase text-white/70 hover:text-white transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={telHref}
              className="px-6 py-2.5 bg-white hover:bg-cream text-crimson-700 text-[11px] font-bold tracking-[0.18em] uppercase transition-colors duration-200"
            >
              Call Now
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation"
            className="md:hidden flex flex-col items-end gap-1.5 p-1"
          >
            <span
              className={`block h-px bg-white transition-all duration-300 origin-center ${
                menuOpen ? 'w-6 rotate-45 translate-y-[5px]' : 'w-6'
              }`}
            />
            <span
              className={`block h-px bg-white transition-all duration-300 ${
                menuOpen ? 'w-6 -rotate-45 -translate-y-[3px]' : 'w-4'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? 'max-h-72 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="border-t border-white/10 px-5 py-6 space-y-1 bg-crimson-700">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 px-4 text-sm text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={telHref}
            className="block mt-4 py-3 px-4 text-center bg-white text-crimson-700 text-sm font-bold tracking-widest uppercase"
          >
            {phoneDisplay}
          </a>
        </div>
      </div>
    </nav>
  )
}
