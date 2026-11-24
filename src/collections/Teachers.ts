import type { CollectionConfig } from 'payload'

export const Teachers: CollectionConfig = {
    slug: 'teachers',
    labels: {
        singular: 'Преподаватель',
        plural: 'Преподаватели',
    },
    admin: {
        useAsTitle: 'name',
        defaultColumns: ['name', 'position', 'experience'],
    },
    access: {
        read: () => true,
        create: ({ req }) => Boolean(req.user),
        update: ({ req }) => Boolean(req.user),
        delete: ({ req }) => Boolean(req.user),
    },
    fields: [
        {
            name: 'name',
            label: 'ФИО',
            type: 'text',
            required: true,
        },
        {
            name: 'position',
            label: 'Должность',
            type: 'text',
            required: true,
        },
        {
            name: 'description',
            label: 'Описание',
            type: 'textarea',
        },
        {
            name: 'experience',
            label: 'Стаж работы',
            type: 'number',
            min: 0,
        },
        {
            name: 'isPublished',
            label: 'Показывать на сайте',
            type: 'checkbox',
            defaultValue: false,
        },
    ],
}
