import { CollectionConfig } from 'payload'

export const Worker: CollectionConfig = {
  slug: 'workers',
  admin: {
    useAsTitle: 'fullName',
  },
  auth: true,
  fields: [
    {
      type: 'text',
      name: 'fullName',
      required: true,
    },
    {
      type: 'date',
      name: 'joinDate',
      defaultValue: () => new Date(),
      required: true,
    },
  ],
}
