import { defineField, defineType } from 'sanity'

export const heroSection = defineType({
  name: 'heroSection',
  title: 'Hero Section',
  type: 'document',
  fields: [
    defineField({
      name: 'eyebrowText',
      title: 'Eyebrow Text',
      description: 'Small label above the headline, e.g. "Toronto\'s Finest Japanese Cuisine"',
      type: 'string',
    }),
    defineField({
      name: 'headline',
      title: 'Main Headline',
      description: 'The large restaurant name / main headline',
      type: 'string',
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline',
      description: 'Sub-headline below the logo, e.g. "Crafted with precision. Served with passion."',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'backgroundImage',
      title: 'Background Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'primaryButtonLabel',
      title: 'Primary Button Label',
      description: 'e.g. "Call for Takeout"',
      type: 'string',
    }),
    defineField({
      name: 'secondaryButtonLabel',
      title: 'Secondary Button Label',
      description: 'e.g. "View Full Menu"',
      type: 'string',
    }),
    defineField({
      name: 'tertiaryButtonLabel',
      title: 'Tertiary Button Label',
      description: 'e.g. "Lunch Specials"',
      type: 'string',
    }),
  ],
  preview: {
    select: { title: 'headline', media: 'backgroundImage' },
  },
})
