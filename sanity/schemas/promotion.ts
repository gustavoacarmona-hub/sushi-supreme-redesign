import { defineField, defineType } from 'sanity'

export const promotion = defineType({
  name: 'promotion',
  title: 'Promotion',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      description: 'e.g. "10% Off All Pickup Orders"',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'discountPercentage',
      title: 'Discount Percentage',
      description: 'e.g. 10 for 10% off',
      type: 'number',
      validation: (r) => r.positive().max(100),
    }),
    defineField({
      name: 'conditions',
      title: 'Conditions / Fine Print',
      description: 'e.g. "Valid on pickup orders only. Cannot be combined with other offers."',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'isActive',
      title: 'Active',
      description: 'Uncheck to hide this promotion without deleting it',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'discountPercentage' },
    prepare(value: Record<string, string | number>) {
      return { title: String(value.title), subtitle: value.subtitle ? `${value.subtitle}% off` : '' }
    },
  },
})
