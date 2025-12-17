import { CollectionConfig } from 'payload'

export const Service: CollectionConfig = {
  slug: 'services',
  admin: {
    useAsTitle: 'serviceName',
  },
  fields: [
    {
      type: 'text',
      name: 'serviceName',
      required: true,
    },
    {
      type: 'number',
      name: 'estimatedTime',
      required: true,
    },
    {
      type: 'number',
      name: 'price',
      required: true,
    },
    {
      type: 'number',
      name: 'memberPoints',
    },
    {
      name: 'isActive',
      type: 'checkbox',
    },
  ],
}
