import type { Metadata } from 'next'

import { CtaBand } from '@/components/home/CtaBand'
import { PartnerRow } from '@/components/partners/PartnerRow'
import { PageHero } from '@/components/ui/PageHero'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { getPartners } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Partners',
  description: 'Danksradar works with Teltonika, Jimi IoT and Wialon, global leaders in GPS tracking hardware and fleet management software.',
}

export const revalidate = 60

export default async function PartnersPage() {
  const partners = await getPartners()
  return (
    <>
      <PageHero eyebrow="Partners" title="Trusted technology partners" highlight="partners" text="We bring the world's leading telematics and video safety brands to Ghana, with local installation and support." image="/images/families/teltonika.jpg" />

      <section className="section">
        <div className="container-page">
          <SectionHeader eyebrow="Our partners" title="World-class technology, local support" highlight="local support" />
          <div className="space-y-16">
            {partners.map((p, i) => (
              <PartnerRow key={p.slug} partner={p} flip={i % 2 === 1} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
