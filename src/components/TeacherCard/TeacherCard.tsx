import Image from 'next/image'
import clsx from 'clsx'
import styles from './TeacherCard.module.scss'
import { Teacher } from '@/payload-types'
import { UserRound } from 'lucide-react'

interface TeacherCardProps {
    teacher: Teacher
    className?: string
}

function TeacherConst(props: TeacherCardProps) {
    const { teacher, className } = props
    const { name, position, subject, photo, experience } = teacher

    const image = photo && typeof photo === 'object' ? photo : null

    return (
        <article className={clsx(styles.card, className)}>
            <div className={styles.photo}>
                {image?.url ? (
                    <Image
                        src={image.url}
                        alt={image.alt || name}
                        fill
                        sizes="(max-width: 600px) 100vw,
                               (max-width: 1024px) 50vw,
                               33vw"
                        className={styles.image}
                    />
                ) : (
                    <div className={styles.placeholder}>
                        <UserRound size={64} strokeWidth={1} />
                    </div>
                )}
            </div>

            <div className={styles.content}>
                {subject && <span className={styles.subject}>{subject}</span>}

                <h3 className={styles.name}>{name}</h3>

                <p className={styles.position}>{position}</p>

                {typeof experience === 'number' && (
                    <p className={styles.experience}>Стаж работы: {experience} лет</p>
                )}
            </div>
        </article>
    )
}

export default TeacherConst
