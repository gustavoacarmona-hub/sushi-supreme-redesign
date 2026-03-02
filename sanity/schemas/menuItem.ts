import { defineField, defineType } from 'sanity'

export const menuItem = defineType({
  name: 'menuItem',
  title: 'Menu Item',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Dish Name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 2 }),
    defineField({ name: 'price', title: 'Price ($)', type: 'number', validation: (r) => r.required().positive() }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      validation: (r) => r.required(),
      options: {
        list: [
          { title: 'Nigiri', value: 'nigiri' },
          { title: 'Signature Rolls', value: 'signature-rolls' },
          { title: 'Classic Rolls', value: 'classic-rolls' },
          { title: 'Sashimi', value: 'sashimi' },
          { title: 'Appetizers', value: 'appetizer' },
          { title: 'Cooked', value: 'cooked' },
          { title: 'Drinks', value: 'drinks' },
          { title: 'Dessert', value: 'dessert' },
        ],
      },
    }),
    defineField({
      name: 'photo',
      title: 'Food Photo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'isFeatured',
      title: 'Featured on Homepage',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'tag',
      title: 'Badge / Tag',
      description: 'Optional badge shown on the card, e.g. "Chef\'s Pick" or "Signature"',
      type: 'string',
    }),
    defineField({
      name: 'sortOrder',
      title: 'Sort Order',
      description: 'Lower numbers appear first within the same category',
      type: 'number',
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: 'Category, then Name',
      name: 'categoryName',
      by: [{ field: 'category', direction: 'asc' }, { field: 'name', direction: 'asc' }],
    },
  ],
  preview: {
    select: { title: 'name', subtitle: 'category', media: 'photo' },
    prepare(value: Record<string, string>) {
      const categoryLabels: Record<string, string> = {
        'nigiri': 'Nigiri',
        'signature-rolls': 'Signature Rolls',
        'classic-rolls': 'Classic Rolls',
        'sashimi': 'Sashimi',
        'appetizer': 'Appetizers',
        'cooked': 'Cooked',
        'drinks': 'Drinks',
        'dessert': 'Dessert',
      }
      return { title: value.title, subtitle: categoryLabels[value.subtitle] || value.subtitle }
    },
  },
})
