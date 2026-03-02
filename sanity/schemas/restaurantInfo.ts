import { defineField, defineType } from 'sanity'

export const restaurantInfo = defineType({
  name: 'restaurantInfo',
  title: 'Restaurant Info',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Restaurant Name', type: 'string' }),
    defineField({ name: 'tagline', title: 'Tagline', type: 'string' }),
    defineField({ name: 'phone', title: 'Phone Number', type: 'string' }),
    defineField({ name: 'phoneDisplay', title: 'Phone Display (formatted)', type: 'string' }),
    defineField({ name: 'addressLine1', title: 'Address Line 1', type: 'string' }),
    defineField({ name: 'addressLine2', title: 'Address Line 2 (City, Province, Postal)', type: 'string' }),
    defineField({ name: 'email', title: 'Email Address', type: 'string' }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      options: { hotspot: true },
    }),
  ],
  preview: {
    select: { title: 'name' },
  },
})
