import Link from 'next/link'

import { categories } from '@/data/products'

import { ButtonLink } from '../ui/Button'
import { Card } from '../ui/Card'
import { ImagePlaceholder } from '../ui/ImagePlaceholder'
import { SectionHeader } from '../ui/SectionHeader'

// The three hardware families, then Radar 360 (our own platform) in place of "Fleet software"
const hardware = categories.filter((c) => ['GPS trackers', 'AI dashcams', 'Asset trackers'].includes(c))

const images: Record<string, string> = {
  // real device photos from our partners (Teltonika and Jimi IoT), grouped by category
  'GPS trackers': '/images/families/gps-trackers.jpg',
  'AI dashcams': '/images/families/ai-dashcams-v2.jpg',
  'Asset trackers': '/images/families/asset-trackers-v2.jpg',
}

const lines: Record<string, string> = {
  'GPS trackers': 'Live location for cars, trucks and bikes.',
  'AI dashcams': 'Video that spots risk on the road.',
  'Asset trackers': 'Long-battery tracking for trailers and goods.',
}

/** Products overview section (hardware families plus Radar 360) */
export function ProductsOverview() {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeader eyebrow="Products overview" title="Hardware for every vehicle" highlight="every vehicle" text="Devices from our partners that connect to Radar 360." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {hardware.map((c) => (
            <Link key={c} href={`/products?category=${encodeURIComponent(c)}`} className="block">
              <Card className="h-full">
                <ImagePlaceholder src={images[c]} alt={c} />
                <h3 className="mt-4 text-lg font-bold">{c}</h3>
                <p className="mt-1 text-sm text-deep/80">{lines[c]}</p>
                <span className="mt-3 inline-block text-sm font-semibold text-purple">View products →</span>
              </Card>
            </Link>
          ))}

          <Link href="/management-platforms/radar-360" className="block">
            <Card className="h-full">
              <ImagePlaceholder src="/images/platforms/radar360-card.jpg" alt="Radar 360 fleet management platform" />
              <h3 className="mt-4 text-lg font-bold">Radar 360</h3>
              <p className="mt-1 text-sm text-deep/80">Our own platform: run your whole fleet from one screen.</p>
              <span className="mt-3 inline-block text-sm font-semibold text-purple">Explore Radar 360 →</span>
            </Card>
          </Link>
        </div>
        <div className="mt-10">
          <ButtonLink href="/products">View all products &amp; services</ButtonLink>
        </div>
      </div>
    </section>
  )
}
