import React from 'react'
import './styles.css'
import './globals.scss'
import { Header } from '@/components/layout/Header/Header'

export default async function RootLayout(props: { children: React.ReactNode }) {
    const { children } = props

    return (
        <html lang="en">
            <body>
                <Header />
                <main>{children}</main>
            </body>
        </html>
    )
}
