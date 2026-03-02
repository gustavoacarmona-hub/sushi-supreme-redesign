// TypeScript types for Sanity document fields

export interface SanityImage {
  _type: 'image'
  asset: { _ref: string; _type: 'reference' }
  hotspot?: { x: number; y: number; height: number; width: number }
  crop?: { top: number; bottom: number; left: number; right: number }
}

export interface RestaurantInfo {
  _id?: string
  name?: string
  tagline?: string
  phone?: string
  phoneDisplay?: string
  addressLine1?: string
  addressLine2?: string
  email?: string
  logo?: SanityImage
}

export interface DayHours {
  open?: string
  close?: string
  closed?: boolean
}

export interface HoursDoc {
  _id?: string
  summary?: string
  regularHours?: string[]
  lunchHoursNote?: string
  monday?: DayHours
  tuesday?: DayHours
  wednesday?: DayHours
  thursday?: DayHours
  friday?: DayHours
  saturday?: DayHours
  sunday?: DayHours
  specialHours?: Array<{ label?: string; hours?: string }>
}

export interface HeroSection {
  _id?: string
  eyebrowText?: string
  headline?: string
  tagline?: string
  backgroundImage?: SanityImage
  primaryButtonLabel?: string
  secondaryButtonLabel?: string
  tertiaryButtonLabel?: string
}

export interface MenuItem {
  _id: string
  name: string
  description?: string
  price: number
  category: string
  photo?: SanityImage
  isFeatured?: boolean
  tag?: string
  sortOrder?: number
}

export interface LunchSpecial {
  _id: string
  name: string
  description?: string
  price: number
  tier: number
  includes?: string
  availabilityDays?: string
  photo?: SanityImage
}

export interface Promotion {
  _id: string
  title: string
  description?: string
  discountPercentage?: number
  conditions?: string
  isActive?: boolean
}

export interface DeliveryInfo {
  _id?: string
  deliveryHours?: string
  minimumOrder?: number
  deliveryAreas?: string[]
  pickupFeatures?: string[]
  deliveryFeatures?: string[]
  pickupDescription?: string
  deliveryDescription?: string
  ubereatsUrl?: string
  doordashUrl?: string
}
