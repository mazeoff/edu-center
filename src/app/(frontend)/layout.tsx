import React from 'react'
import { Manrope } from 'next/font/google'
import './styles.css'
import './globals.scss'
import { Header } from '@/components/layout/Header/Header'

const manrope = Manrope({
    subsets: ['latin', 'cyrillic'],
    display: 'swap',
    variable: '--font-manrope',
})

export default async function RootLayout(props: { children: React.ReactNode }) {
    const { children } = props

    return (
        <html lang="ru" className={manrope.variable}>
            <body>
                <Header />
                <main>{children}</main>
            </body>
        </html>
    )
}
