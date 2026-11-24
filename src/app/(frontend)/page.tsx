import { getHomePage } from '@/lib/get-home-page'
import { Hero } from '@/components/sections/Hero/Hero'
import { Advantages } from '@/components/sections/Advantages/Advantages'
import { Directions } from '@/components/sections/Directions/Directions'
import { ContactCTA } from '@/components/sections/ContactCTA/ContactCTA'

export const dynamic = 'force-dynamic'

export default async function Home() {
    const page = await getHomePage()

    return (
        <main>
            <Hero
                badge={page.hero.badge}
                title={page.hero.title}
                description={page.hero.description}
                buttonText={page.hero.buttonText}
            />

            <Advantages items={page.advantages ?? []} />

            <Directions items={page.directions ?? []} />

            <ContactCTA />
        </main>
    )
}
