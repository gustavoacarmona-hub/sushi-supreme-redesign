import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { schemaTypes } from './sanity/schemas'
import { apiVersion, dataset, projectId } from './sanity/env'

export default defineConfig({
  basePath: '/studio',
  projectId,
  dataset,
  title: 'Sushi Supreme',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Restaurant Info')
              .id('restaurantInfo')
              .child(
                S.document()
                  .schemaType('restaurantInfo')
                  .documentId('restaurantInfo')
              ),
            S.listItem()
              .title('Hours')
              .id('hours')
              .child(
                S.document()
                  .schemaType('hours')
                  .documentId('hours')
              ),
            S.listItem()
              .title('Hero Section')
              .id('heroSection')
              .child(
                S.document()
                  .schemaType('heroSection')
                  .documentId('heroSection')
              ),
            S.listItem()
              .title('Delivery Info')
              .id('deliveryInfo')
              .child(
                S.document()
                  .schemaType('deliveryInfo')
                  .documentId('deliveryInfo')
              ),
            S.divider(),
            S.documentTypeListItem('menuItem').title('Menu Items'),
            S.documentTypeListItem('lunchSpecial').title('Lunch Specials'),
            S.documentTypeListItem('promotion').title('Promotions'),
          ]),
    }),
  ],

  schema: {
    types: schemaTypes,
  },
})
