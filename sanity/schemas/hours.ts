import { defineField, defineType } from 'sanity'

const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] as const

export const hours = defineType({
  name: 'hours',
  title: 'Hours',
  type: 'document',
  fields: [
    // Quick display string used in the top info bar and footer
    defineField({
      name: 'summary',
      title: 'Hours Summary',
      description: 'Short summary shown in the info bar, e.g. "Mon – Sun: 11am – 10pm"',
      type: 'string',
    }),
    // Array of display strings for the Location panel (grouped ranges)
    defineField({
      name: 'regularHours',
      title: 'Regular Hours (display lines)',
      description: 'Each entry is one display line, e.g. "Mon – Thu: 11am – 9:30pm"',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    // Lunch hours note shown on lunch-specials page
    defineField({
      name: 'lunchHoursNote',
      title: 'Lunch Hours Note',
      description: 'Shown on lunch specials page, e.g. "Available Mon – Sun · 11am – 3pm"',
      type: 'string',
    }),
    // Individual day hours for granular control
    ...days.map((day) =>
      defineField({
        name: day,
        title: day.charAt(0).toUpperCase() + day.slice(1),
        type: 'object',
        fields: [
          defineField({ name: 'open', title: 'Opening Time', type: 'string' }),
          defineField({ name: 'close', title: 'Closing Time', type: 'string' }),
          defineField({ name: 'closed', title: 'Closed This Day', type: 'boolean', initialValue: false }),
        ],
      })
    ),
    // Special / holiday hours
    defineField({
      name: 'specialHours',
      title: 'Special / Holiday Hours',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'label', title: 'Label (e.g. Christmas Day)', type: 'string' }),
            defineField({ name: 'hours', title: 'Hours or "Closed"', type: 'string' }),
          ],
        },
      ],
    }),
  ],
  preview: {
    select: { title: 'summary' },
  },
})
