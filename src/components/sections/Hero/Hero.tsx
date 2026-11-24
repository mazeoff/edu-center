import { Container } from '@/components/ui/Container/Container'
import { Button } from '@/components/ui/Button/Button'
import styles from './Hero.module.scss'

type HeroProps = {
    badge?: string | null
    title: string
    description?: string | null
    buttonText?: string | null
}

export function Hero(props: HeroProps) {
    const { badge, title, description, buttonText } = props

    return (
        <section className={styles.hero}>
            <Container>
                <div className={styles.content}>
                    {badge && <span className={styles.badge}>{badge}</span>}

                    <h1 className={styles.title}>{title}</h1>

                    {description && <p className={styles.description}>{description}</p>}

                    <Button href="#contacts">{buttonText || 'Записаться на консультацию'}</Button>
                </div>
            </Container>
        </section>
    )
}
