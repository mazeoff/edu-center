import Link from 'next/link'

import { Container } from '@/components/ui/Container/Container'
import { Button } from '@/components/ui/Button/Button'

import styles from './Header.module.scss'

const navigation = [
    { label: 'О центре', href: '/about' },
    { label: 'Преподаватели', href: '/teachers' },
    { label: 'Документы', href: '/documents' },
    { label: 'Контакты', href: '/contacts' },
]

export function Header() {
    return (
        <header className={styles.header}>
            <Container>
                <div className={styles.inner}>
                    <Link
                        href="/"
                        className={styles.logo}
                        aria-label="100 баллов и точка — на главную"
                    >
                        <span className={styles.logoTitle}>
                            100 баллов<span className={styles.logoDot}>.</span>
                        </span>

                        <span className={styles.logoSubtitle}>и точка</span>
                    </Link>

                    <nav className={styles.desktopNav} aria-label="Основная навигация">
                        <ul className={styles.navList}>
                            {navigation.map(({ href, label }) => (
                                <li key={href}>
                                    <Link href={href}>{label}</Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className={styles.desktopAction}>
                        <Button href="/contacts">Записаться</Button>
                    </div>

                    <details className={styles.mobileMenu}>
                        <summary
                            className={styles.menuToggle}
                            aria-label="Открыть или закрыть меню"
                        >
                            <span className={styles.menuIcon}>
                                <span />
                                <span />
                                <span />
                            </span>
                        </summary>

                        <nav className={styles.mobileNav} aria-label="Мобильная навигация">
                            <ul>
                                {navigation.map(({ href, label }) => (
                                    <li key={href}>
                                        <Link href={href}>{label}</Link>
                                    </li>
                                ))}
                            </ul>

                            <Button href="/contacts">Записаться на консультацию</Button>
                        </nav>
                    </details>
                </div>
            </Container>
        </header>
    )
}
