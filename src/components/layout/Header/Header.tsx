import Link from 'next/link'
import { Container } from '@/components/ui/Container/Container'
import styles from './Header.module.scss'

const navigation = [
    { title: 'О центре', href: '/about' },
    { title: 'Команда', href: '/teachers' },
    { title: 'Документы', href: '/documents' },
    { title: 'Контакты', href: '/contacts' },
]

export function Header() {
    return (
        <header className={styles.header}>
            <Container>
                <div className={styles.inner}>
                    <Link href="/" className={styles.logo}>
                        100 баллов<span>.</span> и точка
                    </Link>

                    <nav aria-label="Основная навигация">
                        <ul className={styles.navigation}>
                            {navigation.map((item) => (
                                <li key={item.href}>
                                    <Link href={item.href}>{item.title}</Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </Container>
        </header>
    )
}
