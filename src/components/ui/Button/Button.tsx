import Link from 'next/link'
import type { ReactNode } from 'react'
import styles from './Button.module.scss'
import clsx from 'clsx'

type ButtonProps = {
    children: ReactNode
    href: string
    variant?: 'primary' | 'secondary'
    className?: string
}

export function Button(props: ButtonProps) {
    const { children, href, variant = 'primary', className } = props

    return (
        <Link href={href} className={clsx(styles.button, styles[variant], className)}>
            {children}
        </Link>
    )
}
