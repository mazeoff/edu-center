import type { GlobalConfig } from 'payload'

export const HomePage: GlobalConfig = {
    slug: 'home-page',
    label: 'Главная страница',
    access: {
        read: () => true,
        update: ({ req }) => Boolean(req.user),
    },
    fields: [
        {
            name: 'hero',
            label: 'Первый экран',
            type: 'group',
            fields: [
                {
                    name: 'image',
                    label: 'Изображение для первого экрана',
                    type: 'upload',
                    relationTo: 'media',
                },
                {
                    name: 'badge',
                    label: 'Подпись над заголовком',
                    type: 'text',
                },
                {
                    name: 'title',
                    label: 'Заголовок',
                    type: 'text',
                    required: true,
                },
                {
                    name: 'description',
                    label: 'Описание',
                    type: 'textarea',
                },
                {
                    name: 'buttonText',
                    label: 'Текст кнопки',
                    type: 'text',
                    defaultValue: 'Записаться на консультацию',
                },
            ],
        },
        {
            name: 'advantages',
            label: 'Наши преимущества',
            type: 'array',
            maxRows: 6,
            fields: [
                {
                    name: 'title',
                    label: 'Название',
                    type: 'text',
                    required: true,
                },
                {
                    name: 'description',
                    label: 'Описание',
                    type: 'textarea',
                },
                {
                    name: 'icon',
                    label: 'Иконка',
                    type: 'select',
                    defaultValue: 'users',
                    options: [
                        { label: 'Группа', value: 'users' },
                        { label: 'Образование', value: 'education' },
                        { label: 'Результат', value: 'target' },
                        { label: 'Поддержка', value: 'support' },
                    ],
                },
            ],
        },
        {
            name: 'directions',
            label: 'Направления подготовки',
            type: 'array',
            maxRows: 12,
            fields: [
                {
                    name: 'title',
                    label: 'Название',
                    type: 'text',
                    required: true,
                },
                {
                    name: 'description',
                    label: 'Описание',
                    type: 'textarea',
                },
            ],
        },
        {
            name: 'teachers',
            label: 'Преподаватели',
            type: 'group',
            fields: [
                {
                    name: 'title',
                    label: 'Заголовок',
                    type: 'text',
                    required: true,
                    defaultValue: 'Преподаватели, которые ведут к результату!',
                },
                {
                    name: 'description',
                    label: 'Описание',
                    type: 'textarea',
                },
                {
                    name: 'items',
                    label: 'Преподаватели',
                    type: 'relationship',
                    relationTo: 'teachers',
                    hasMany: true,
                    maxRows: 6,
                    filterOptions: {
                        isPublished: {
                            equals: true,
                        },
                    },
                },
            ],
        },
    ],
}
