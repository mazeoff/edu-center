import type { HomePage } from '@/payload-types'
import { Container } from '@/components/ui/Container/Container'
import styles from './Directions.module.scss'

type DirectionsProps = {
    items: NonNullable<HomePage['directions']>
}

export function Directions({ items }: DirectionsProps) {
    if (items.length === 0) return null

    return (
        <section className={styles.section}>
            <Container>
                <h2 className={styles.title}>Направления подготовки</h2>

                <div className={styles.grid}>
                    {items.map((item, index) => (
                        <article key={item.id ?? index} className={styles.card}>
                            <h3>{item.title}</h3>

                            {item.description && <p>{item.description}</p>}
                        </article>
                    ))}
                </div>
            </Container>
        </section>
    )
}
