import { groq } from 'next-sanity'

export const restaurantInfoQuery = groq`*[_type == "restaurantInfo"][0]`

export const hoursQuery = groq`*[_type == "hours"][0]`

export const heroSectionQuery = groq`*[_type == "heroSection"][0]`

export const menuItemsQuery = groq`*[_type == "menuItem"] | order(lower(category) asc, name asc)`

export const featuredMenuItemsQuery = groq`*[_type == "menuItem" && isFeatured == true] | order(name asc)`

export const lunchSpecialsQuery = groq`*[_type == "lunchSpecial"] | order(tier asc, name asc)`

export const activePromotionsQuery = groq`*[_type == "promotion" && isActive == true]`

export const deliveryInfoQuery = groq`*[_type == "deliveryInfo"][0]`
