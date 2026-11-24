import type { HomePage } from '@/payload-types'
import { Container } from '@/components/ui/Container/Container'
import styles from './Advantages.module.scss'

type AdvantagesProps = {
    items: NonNullable<HomePage['advantages']>
}

export function Advantages({ items }: AdvantagesProps) {
    if (items.length === 0) return null

    return (
        <section className={styles.section}>
            <Container>
                <div className={styles.heading}>
                    <span className={styles.eyebrow}>Почему мы</span>

                    <h2>Почему выбирают нас</h2>
                </div>

                <div className={styles.grid}>
                    {items.map((item, index) => (
                        <article key={item.id ?? index} className={styles.card}>
                            <span className={styles.number}>
                                {String(index + 1).padStart(2, '0')}
                            </span>

                            <h3>{item.title}</h3>
                            {item.description && <p>{item.description}</p>}
                        </article>
                    ))}
                </div>
            </Container>
        </section>
    )
}
