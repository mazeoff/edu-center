import type { ReactNode } from 'react'
import styles from './Container.module.scss'
import clsx from 'clsx'

type ContainerProps = {
    children: ReactNode
    className?: string
}

export function Container(props: ContainerProps) {
    const { children, className } = props

    return <div className={clsx(styles.container, className)}>{children}</div>
}
