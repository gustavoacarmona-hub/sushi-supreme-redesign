import { defineField, defineType } from 'sanity'

export const deliveryInfo = defineType({
  name: 'deliveryInfo',
  title: 'Delivery Info',
  type: 'document',
  fields: [
    defineField({
      name: 'deliveryHours',
      title: 'Delivery Hours',
      description: 'e.g. "Daily 11am – 10pm"',
      type: 'string',
    }),
    defineField({
      name: 'minimumOrder',
      title: 'Minimum Order Amount ($)',
      type: 'number',
      validation: (r) => r.positive(),
    }),
    defineField({
      name: 'deliveryAreas',
      title: 'Delivery Areas',
      description: 'List of areas served',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'pickupDescription',
      title: 'Pickup Section Description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'pickupFeatures',
      title: 'Pickup Feature Points',
      description: 'Bullet points listed under Takeout & Pickup',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'deliveryDescription',
      title: 'Delivery Section Description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'deliveryFeatures',
      title: 'Delivery Feature Points',
      description: 'Bullet points listed under Delivery',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'ubereatsUrl',
      title: 'UberEats URL',
      type: 'url',
    }),
    defineField({
      name: 'doordashUrl',
      title: 'DoorDash URL',
      type: 'url',
    }),
  ],
  preview: {
    select: { title: 'deliveryHours' },
  },
})
