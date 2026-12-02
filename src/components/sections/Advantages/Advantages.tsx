import { UsersRound, GraduationCap, Target, HeartHandshake, type LucideIcon } from 'lucide-react'
import type { HomePage } from '@/payload-types'
import { Container } from '@/components/ui/Container/Container'
import styles from './Advantages.module.scss'
import clsx from 'clsx'

type AdvantagesProps = {
    items: NonNullable<HomePage['advantages']>
}

const icons: Record<string, LucideIcon> = {
    users: UsersRound,
    education: GraduationCap,
    target: Target,
    support: HeartHandshake,
}

export function Advantages({ items }: AdvantagesProps) {
    if (items.length === 0) return null

    return (
        <section className={styles.section}>
            <Container>
                <div className={styles.heading}>
                    <span className={styles.eyebrow}>Почему мы</span>

                    <h2 className={styles.title}>
                        Учиться может быть проще,
                        <br />
                        чем кажется.
                    </h2>
                </div>

                <div className={styles.grid}>
                    {items.map((item, index) => {
                        const Icon = icons[item.icon ?? 'users'] ?? UsersRound
                        const isFeatured =
                            index === 0 || (items.length % 2 === 0 && index === items.length - 1)

                        return (
                            <article
                                key={item.id ?? index}
                                className={clsx(styles.card, {
                                    [styles.featured]: isFeatured,
                                    [styles.accent]: index === 2,
                                })}
                            >
                                <div className={styles.cardTop}>
                                    <span className={styles.icon}>
                                        <Icon size={28} strokeWidth={1.75} />
                                    </span>

                                    <span className={styles.number}>
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                </div>

                                <div className={styles.cardContent}>
                                    <h3>{item.title}</h3>

                                    {item.description && <p>{item.description}</p>}
                                </div>
                            </article>
                        )
                    })}
                </div>
            </Container>
        </section>
    )
}
