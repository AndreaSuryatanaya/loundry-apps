import { CollectionConfig } from 'payload'

export const Order: CollectionConfig = {
  slug: 'orders',
  access: {
    read: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: 'orderNumber',
      type: 'text',
    },
    {
      name: 'customer',
      type: 'relationship',
      relationTo: 'customers',
      required: true,
    },
    {
      name: 'service',
      type: 'relationship',
      relationTo: 'services',
      hasMany: true,
      required: true,
    },
    {
      name: 'weight',
      type: 'number',
      required: true,
    },
    {
      name: 'totalPrice',
      type: 'number',
      required: true,
    },
    {
      name: 'estimatedCompleionTime',
      type: 'number',
      required: true,
    },
    {
      name: 'status',
      type: 'select',
      options: ['pending', 'in progress', 'completed', 'picked up'],
      required: true,
      defaultValue: 'pending',
    },
    {
      name: 'pointsEarned',
      type: 'number',
    },
    {
      name: 'createdBy',
      type: 'relationship',
      relationTo: 'workers',
      required: true,
    },
    {
      name: 'notes',
      type: 'textarea',
    },
  ],
}
