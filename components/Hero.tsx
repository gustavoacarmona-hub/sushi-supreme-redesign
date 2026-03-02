import Link from 'next/link'
import Image from 'next/image'
import { safeFetch } from '@/sanity/lib/client'
import { heroSectionQuery, restaurantInfoQuery } from '@/sanity/lib/queries'
import { urlFor } from '@/sanity/lib/image'
import type { HeroSection, RestaurantInfo } from '@/sanity/types'

export default async function Hero() {
  const [hero, restaurantInfo] = await Promise.all([
    safeFetch<HeroSection>(heroSectionQuery),
    safeFetch<RestaurantInfo>(restaurantInfoQuery),
  ])

  const phone = restaurantInfo?.phone ?? '+14165440777'
  const phoneDisplay = restaurantInfo?.phoneDisplay ?? '(416) 544-0777'
  const telHref = `tel:${phone.replace(/\D/g, '').replace(/^(?!\+)/, '+')}`

  const eyebrowText = hero?.eyebrowText ?? "Toronto's Finest Japanese Cuisine"
  const tagline = hero?.tagline ?? 'Crafted with precision. Served with passion.\nAuthentic Japanese cuisine in the heart of Toronto.'
  const primaryLabel = hero?.primaryButtonLabel ?? 'Call for Takeout'
  const secondaryLabel = hero?.secondaryButtonLabel ?? 'View Full Menu'
  const tertiaryLabel = hero?.tertiaryButtonLabel ?? 'Lunch Specials'

  const bgImageSrc = hero?.backgroundImage
    ? urlFor(hero.backgroundImage).width(1920).height(1080).url()
    : '/images/hero.jpg'

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">

      {/* ── Full-screen background image ── */}
      <div className="absolute inset-0">
        <Image
          src={bgImageSrc}
          alt="Sushi Supreme dining experience"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-neutral-950/50" />
        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 via-transparent to-neutral-950/20" />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 text-center px-5 max-w-5xl mx-auto pt-24 pb-16">

        {/* Eyebrow label */}
        <div className="flex items-center justify-center gap-4 mb-10">
          <div className="h-px w-10 bg-crimson-500" />
          <span
            className="text-crimson-300 text-[14px] tracking-[0.35em] uppercase font-bold"
            style={{ textShadow: '-0.5px -0.5px 0 #fff, 0.5px -0.5px 0 #fff, -0.5px 0.5px 0 #fff, 0.5px 0.5px 0 #fff' }}
          >
            {eyebrowText}
          </span>
          <div className="h-px w-10 bg-crimson-500" />
        </div>

        {/* Logo + brand name */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-0 mb-8">
          <Image
            src="/images/logo.png"
            alt="Sushi Supreme logo"
            width={256}
            height={256}
            className="w-48 h-48 lg:w-64 lg:h-64 object-contain flex-shrink-0 lg:-mt-1 lg:-ml-2"
            priority
          />
          <h1 className="font-serif font-bold leading-[1.0] text-center lg:text-left lg:-ml-3">
            <span className="block text-5xl sm:text-7xl md:text-8xl lg:text-[88px] text-white">
              Sushi
            </span>
            <span className="block text-5xl sm:text-7xl md:text-8xl lg:text-[88px] text-crimson-300">
              Supreme
            </span>
          </h1>
        </div>

        {/* Sub-headline */}
        <p className="text-white text-base md:text-lg font-semibold leading-relaxed max-w-xl mx-auto mb-12 text-balance drop-shadow-md whitespace-pre-line">
          {tagline}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={telHref}
            className="w-full sm:w-auto px-10 py-4 bg-crimson-500 hover:bg-crimson-300 text-white font-bold text-[11px] tracking-[0.2em] uppercase transition-all duration-200 hover:shadow-[0_0_30px_rgba(217,17,90,0.4)]"
          >
            <span className="flex items-center justify-center gap-2.5">
              <PhoneIcon />
              {primaryLabel}
            </span>
          </a>

          <Link
            href="/menu"
            className="w-full sm:w-auto px-10 py-4 border border-white/50 hover:border-cream text-white/80 hover:text-cream font-semibold text-[11px] tracking-[0.2em] uppercase transition-all duration-200"
          >
            {secondaryLabel}
          </Link>

          <Link
            href="/lunch-specials"
            className="w-full sm:w-auto px-10 py-4 border border-white/50 hover:border-cream text-white/80 hover:text-cream font-semibold text-[11px] tracking-[0.2em] uppercase transition-all duration-200"
          >
            {tertiaryLabel}
          </Link>
        </div>

        {/* Phone number display */}
        <p className="mt-8 text-white/40 text-sm tracking-widest">
          <a href={telHref} className="hover:text-crimson-300 transition-colors">
            {phoneDisplay}
          </a>
        </p>
      </div>

      {/* ── Scroll indicator ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
        <span className="text-[9px] tracking-[0.4em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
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
