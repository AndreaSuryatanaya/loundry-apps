import type { CollectionConfig } from 'payload'

export const Admin: CollectionConfig = {
  slug: 'admins',
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  fields: [
    {
      type: 'text',
      name: 'fullName',
      label: 'Full Name',
      required: true,
    },
    // Email added by default
    // Add more fields as needed
  ],
}
