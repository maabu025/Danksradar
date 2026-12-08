import Image from 'next/image'
import Link from 'next/link'

import { radar360 } from '@/data/radar360'

import { ButtonLink } from '../ui/Button'

/** Short Radar 360 introduction for the Solutions page. The full story is on /management-platforms/radar-360. */
export function Radar360Summary() {
  const points = ['Every vehicle live on one map', 'Instant theft, fuel and safety alerts', 'Video, driver and fuel reports in one place']
  return (
    <section id="radar-360" className="scroll-mt-24 bg-[#eef6ff] pb-16 md:pb-24">
      <div className="container-page">
        <div className="group relative grid overflow-hidden rounded-[2rem] bg-deep text-white shadow-2xl shadow-deep/20 lg:grid-cols-[1fr_1.1fr]">
          <div aria-hidden className="pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full bg-electric/25 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -right-24 -bottom-32 h-80 w-80 rounded-full bg-orange/20 blur-3xl" />

          <div className="relative p-8 md:p-12">
            <p className="text-xs font-semibold tracking-[0.2em] text-electric uppercase">Our own management platform</p>
            <h2 className="mt-3 text-4xl font-bold md:text-5xl">
              Radar <span className="text-grad">360</span>
            </h2>
            <p className="mt-3 text-xl font-semibold text-lav">{radar360.tagline}</p>
            <p className="mt-4 max-w-lg text-white/75">
              All ten solutions come together in Radar 360, the platform where you watch your fleet, get alerts and see your reports.
            </p>
            <ul className="mt-6 space-y-2.5">
              {points.map((p) => (
                <li key={p} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-orange text-xs" aria-hidden>
                    ✓
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/management-platforms/radar-360">Explore Radar 360 →</ButtonLink>
              <ButtonLink href="/request-a-demo" variant="light">
                Book a demo
              </ButtonLink>
            </div>
          </div>

          <Link href="/management-platforms/radar-360" className="relative block min-h-72 overflow-hidden" aria-label="Explore Radar 360">
            <Image
              src="/images/platforms/radar360-card.jpg"
              alt="Radar 360 dashboard on a laptop and phone"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-deep via-deep/20 to-transparent lg:via-deep/10" />
            <span className="absolute right-5 bottom-5 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-deep shadow-lg transition-transform duration-300 group-hover:-translate-y-1">
              See what it can do →
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
