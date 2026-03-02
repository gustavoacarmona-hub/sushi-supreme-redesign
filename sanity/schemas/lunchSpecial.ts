import { defineField, defineType } from 'sanity'

export const lunchSpecial = defineType({
  name: 'lunchSpecial',
  title: 'Lunch Special',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name / Code',
      description: 'e.g. "Sushi A"',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      description: 'What comes in this combo, e.g. "Salmon Roll and California Roll"',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'price',
      title: 'Price ($)',
      type: 'number',
      validation: (r) => r.required().positive(),
    }),
    defineField({
      name: 'tier',
      title: 'Tier (1 = lower price, 2 = higher price)',
      type: 'number',
      validation: (r) => r.required().integer().positive(),
      initialValue: 1,
    }),
    defineField({
      name: 'includes',
      title: 'Includes',
      description: 'e.g. "Served with Soup and Salad"',
      type: 'string',
      initialValue: 'Served with Soup and Salad',
    }),
    defineField({
      name: 'availabilityDays',
      title: 'Availability Days',
      description: 'e.g. "Available Mon – Sun · 11am – 3pm"',
      type: 'string',
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'image',
      options: { hotspot: true },
    }),
  ],
  orderings: [
    {
      title: 'Tier, then Name',
      name: 'tierName',
      by: [{ field: 'tier', direction: 'asc' }, { field: 'name', direction: 'asc' }],
    },
  ],
  preview: {
    select: { title: 'name', subtitle: 'price', media: 'photo' },
    prepare(value: Record<string, string | number>) {
      return { title: String(value.title), subtitle: value.subtitle ? `$${value.subtitle}` : '' }
    },
  },
})
