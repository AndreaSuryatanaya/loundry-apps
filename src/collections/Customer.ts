import { CollectionConfig } from 'payload'

export const Customer: CollectionConfig = {
  slug: 'customers',
  admin: {
    useAsTitle: 'name',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'phone',
      type: 'text',
      required: true,
    },
    {
      name: 'memberPoints',
      type: 'number',
      defaultValue: 0,
    },
    {
      name: 'totalOrders',
      type: 'number',
    },
    {
      name: 'registeredAt',
      type: 'date',
      defaultValue: () => new Date(),
    },
  ],
}
