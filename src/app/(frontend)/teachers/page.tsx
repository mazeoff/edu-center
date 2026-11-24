import { getPayload } from 'payload'
import config from '@payload-config'

export default async function TeacherPage() {
    const payload = await getPayload({ config })

    const { docs: teachers } = await payload.find({
        collection: 'teachers',
        where: {
            isPublished: {
                equals: true,
            },
        },
        overrideAccess: false,
    })

    return (
        <main>
            <h1>Наши преподаватели</h1>

            {teachers.map((teacher) => (
                <article key={teacher.id}>
                    <h2>{teacher.name}</h2>
                    <p>{teacher.position}</p>
                    <p>Стаж: {teacher.experience} лет</p>
                    <p>{teacher.description}</p>
                </article>
            ))}
        </main>
    )
}
