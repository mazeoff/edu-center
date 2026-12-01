import Image from 'next/image'
import type { HomePage } from '@/payload-types'

import { Container } from '@/components/ui/Container/Container'
import { Button } from '@/components/ui/Button/Button'
import styles from './Hero.module.scss'

type HeroProps = {
    data: HomePage['hero']
}

export function Hero({ data }: HeroProps) {
    const { badge, title, description, buttonText, image } = data

    const media = image && typeof image === 'object' ? image : null

    return (
        <section className={styles.hero}>
            <Container>
                <div className={styles.grid}>
                    <div className={styles.content}>
                        {badge && <span className={styles.badge}>{badge}</span>}

                        <h1 className={styles.title}>{title}</h1>

                        {description && <p className={styles.description}>{description}</p>}

                        <div className={styles.actions}>
                            <Button href="#contacts">
                                {buttonText || 'Записаться на консультацию'}
                            </Button>
                        </div>

                        <div className={styles.features}>
                            <div>
                                <strong>4-8</strong>
                                <span>учеников в группе</span>
                            </div>
                            <div>
                                <strong>ОГЕ</strong>
                                <span>подготовка к экзаменам</span>
                            </div>
                            <div>
                                <strong>ЕГЭ</strong>
                                <span>подготовка к экзаменам</span>
                            </div>
                        </div>
                    </div>

                    {media?.url && (
                        <div className={styles.visual}>
                            <div className={styles.imageWrapper}>
                                <Image
                                    src={media.url}
                                    alt={media.alt || ''}
                                    fill
                                    priority
                                    sizes="(max-width: 900px) 100vw, 45vw"
                                    className={styles.image}
                                />
                            </div>
                            <div className={styles.decorativeCircle} />
                        </div>
                    )}
                </div>
            </Container>
        </section>
    )
}
