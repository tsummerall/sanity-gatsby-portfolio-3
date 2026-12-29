import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {colorInput} from '@sanity/color-input'
import {
  orderableDocumentListDeskItem,
  orderRankField,
} from '@sanity/orderable-document-list'
import schemaTypes from './schemas/index.js'

const rankedTypes = new Set(['category', 'sampleProject'])

export default defineConfig({
  name: 'jennie-portfolio',
  title: 'Jennie Portfolio',
  projectId: 'n6i4f16f',
  dataset: 'production',
  plugins: [
    structureTool({
      structure: (S, context) =>
        S.list()
          .title('Content')
          .items([
            S.listItem().singleton('siteSettings').title('Settings'),
            S.documentTypeListItem('sampleProject').title('Projects'),
            orderableDocumentListDeskItem({
              type: 'sampleProject',
              title: 'Reorder projects',
              S,
              context,
            }),
            S.documentTypeListItem('person').title('People'),
            S.documentTypeListItem('category').title('Categories'),
            orderableDocumentListDeskItem({
              type: 'category',
              title: 'Reorder categories',
              S,
              context,
            }),
          ]),
    }),
    colorInput(),
  ],
  schema: {
    // The modern orderable-list plugin uses the Studio schema context for
    // initial ranks. Keep field names and content shapes exactly as before.
    types: (previousTypes, context) => [
      ...previousTypes,
      ...schemaTypes.map((type) =>
        rankedTypes.has(type.name)
          ? {
              ...type,
              fields: type.fields.map((field) =>
                field.name === 'orderRank'
                  ? orderRankField({type: type.name, context})
                  : field,
              ),
            }
          : type,
      ),
    ],
  },
  document: {
    singletons: ['siteSettings'],
    actions: (previous, context) =>
      context.schemaType === 'siteSettings'
        ? previous.filter(
            ({action}) => !['delete', 'duplicate', 'unpublish'].includes(action),
          )
        : previous,
  },
})
