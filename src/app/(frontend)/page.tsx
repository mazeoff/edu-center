import { getHomePage } from '@/lib/get-home-page'
import { Hero } from '@/components/sections/Hero/Hero'
import { Advantages } from '@/components/sections/Advantages/Advantages'
import { Directions } from '@/components/sections/Directions/Directions'
import { ContactCTA } from '@/components/sections/ContactCTA/ContactCTA'
import Teachers from '@/components/sections/Teachers/Teachers'

export const dynamic = 'force-dynamic'

export default async function Home() {
    const page = await getHomePage()

    return (
        <main>
            <Hero data={page.hero} />

            <Advantages items={page.advantages ?? []} />

            <Directions items={page.directions ?? []} />

            <Teachers data={page.teachers} />

            <ContactCTA />
        </main>
    )
}
