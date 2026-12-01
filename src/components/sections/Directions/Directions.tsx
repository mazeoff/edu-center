import { ArrowUpRight } from 'lucide-react'

import type { HomePage } from '@/payload-types'
import { Container } from '@/components/ui/Container/Container'
import styles from './Directions.module.scss'

type DirectionsProps = {
    items: NonNullable<HomePage['directions']>
}

const variants = [styles.dark, styles.lime, styles.light, styles.blue]

export function Directions({ items }: DirectionsProps) {
    if (items.length === 0) return null

    return (
        <section className={styles.section}>
            <Container>
                <div className={styles.heading}>
                    <div>
                        <span className={styles.eyebrow}>Направления</span>

                        <h2 className={styles.title}>
                            Поможем подготовиться
                            <br />к следующему шагу
                        </h2>
                    </div>

                    <p className={styles.intro}>
                        Выберите направление, а мы поможем разобраться с программой и форматом
                        занятий.
                    </p>
                </div>

                <div className={styles.grid}>
                    {items.map((item, index) => (
                        <article
                            key={item.id ?? index}
                            className={[styles.card, variants[index % variants.length]].join(' ')}
                        >
                            <div className={styles.cardTop}>
                                <span className={styles.number}>
                                    {String(index + 1).padStart(2, '0')}
                                    {' / '}
                                </span>

                                <ArrowUpRight size={28} strokeWidth={1.5} aria-hidden="true" />
                            </div>

                            <div className={styles.cardContent}>
                                <h3>{item.title}</h3>

                                {item.description && <p>{item.description}</p>}
                            </div>
                        </article>
                    ))}
                </div>
            </Container>
        </section>
    )
}
