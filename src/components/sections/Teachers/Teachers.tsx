import TeacherCard from '@/components/TeacherCard/TeacherCard'
import { Container } from '@/components/ui/Container/Container'
import { HomePage, Teacher } from '@/payload-types'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button/Button'
import styles from './Teachers.module.scss'

interface TeachersProps {
    data: HomePage['teachers']
}

function Teachers({ data }: TeachersProps) {
    if (!data) return null

    const teachers = (data.items ?? []).filter(
        (item): item is Teacher =>
            item !== null && typeof item === 'object' && item.isPublished === true,
    )

    if (teachers.length === 0) return null

    return (
        <section className={styles.section}>
            <Container>
                <div className={styles.header}>
                    <span className={styles.eyebrow}>Наша команда</span>

                    <h2 className={styles.title}>{data.title}</h2>

                    {data.description && <p className={styles.description}>{data.description}</p>}
                </div>

                <div className={styles.grid}>
                    {teachers.map((teacher) => (
                        <TeacherCard key={teacher.id} teacher={teacher} />
                    ))}
                </div>

                <div className={styles.footer}>
                    <Button href="/teachers" variant="primary" className={styles.button}>
                        Все преподаватели
                        <ArrowRight size={20} aria-hidden="true" />
                    </Button>
                </div>
            </Container>
        </section>
    )
}

export default Teachers
