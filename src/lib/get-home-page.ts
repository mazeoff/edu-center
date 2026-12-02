import { getPayload } from 'payload'
import config from '@payload-config'

export async function getHomePage() {
    const payload = await getPayload({ config })

    return payload.findGlobal({
        slug: 'home-page',
        depth: 2,
        overrideAccess: false,
    })
}
