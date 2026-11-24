import { Container } from '@/components/ui/Container/Container'
import { Button } from '@/components/ui/Button/Button'
import styles from './ContactCTA.module.scss'

export function ContactCTA() {
    return (
        <section id="contacts" className={styles.section}>
            <Container>
                <div className={styles.content}>
                    <h2>Готовы начать подготовку?</h2>

                    <p>
                        Свяжитесь с нами, чтобы узнать подробнее о направлениях и условиях обучения.
                    </p>

                    <Button href="/contacts">Связаться с центром</Button>
                </div>
            </Container>
        </section>
    )
}
