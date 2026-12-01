import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
    slug: 'media',
    access: {
        read: () => true,
        create: ({ req }) => Boolean(req.user),
        update: ({ req }) => Boolean(req.user),
        delete: ({ req }) => Boolean(req.user),
    },
    fields: [
        {
            name: 'alt',
            label: 'Описание изображения',
            type: 'text',
            required: true,
        },
    ],
    upload: {
        mimeTypes: ['image/*'],
    },
}
