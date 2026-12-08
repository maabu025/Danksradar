import type { Metadata } from 'next'

import { HowWeWork } from '@/components/company/HowWeWork'
import { IndustriesSlideshow } from '@/components/company/IndustriesSlideshow'
import { CtaBand } from '@/components/home/CtaBand'
import { HeroSlideshow } from '@/components/home/HeroSlideshow'
import { Radar360Summary } from '@/components/platforms/Radar360Summary'
import { Gains } from '@/components/solutions/Gains'
import { PainPoints } from '@/components/solutions/PainPoints'
import { SolutionRow } from '@/components/solutions/SolutionRow'
import { SupportSuite } from '@/components/solutions/SupportSuite'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { solutions } from '@/data/solutions'

export const metadata: Metadata = {
  title: 'Solutions',
  description:
    'Ten solutions, from basic GPS tracking to AI video safety, fuel monitoring, asset and cargo tracking, warehouse safety and industrial telematics, across West Africa.',
}

const slides = [
  { tagline: 'Everything that moves, on your radar.', alt: 'Vehicles from many industries tracked on one map', image: '/images/hero/sol1.jpg' },
  { tagline: 'Safer drivers. Lower costs.', alt: 'Driver score and monthly safety results', image: '/images/hero/sol2.jpg' },
]

export default function SolutionsPage() {
  return (
    <>
      <HeroSlideshow slides={slides} />

      {/* 1. our solutions */}
      <section className="bg-[#eef6ff] pt-16 pb-16 md:pt-24 md:pb-24">
        <div className="container-page space-y-20 md:space-y-28">
          <SectionHeader
            eyebrow="Our solutions"
            title="Ten solutions, from basic tracking to industrial telematics" highlight="industrial telematics"
            text="From basic tracking to advanced AI video and industrial telematics, our solutions cover vehicles, drivers, equipment, cargo and people."
          />
          {solutions.map((s, i) => (
            <SolutionRow key={s.slug} solution={s} index={i} flip={i % 2 === 1} />
          ))}
        </div>
      </section>

      {/* our own management platform, with a link to its details page */}
      <Radar360Summary />

      {/* 2. problems  3. what you get */}
      <PainPoints />
      <Gains />

      {/* 4. support  5. who we serve  6. our approach */}
      <SupportSuite />
      <IndustriesSlideshow />
      <HowWeWork />
      <CtaBand />
    </>
  )
}
