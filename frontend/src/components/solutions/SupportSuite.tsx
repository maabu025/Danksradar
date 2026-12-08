import Image from 'next/image'

import { supportFeatured, supportSuite } from '@/data/solutionsPage'

import { SectionHeader } from '../ui/SectionHeader'
import { Icon } from './icons'

/** 4. The people and services behind every solution */
export function SupportSuite() {
  const f = supportFeatured
  return (
    <section className="section relative overflow-hidden bg-deep">
      <div aria-hidden className="pointer-events-none absolute -top-40 right-0 h-[30rem] w-[30rem] rounded-full bg-electric/25 blur-3xl" />

      <div className="container-page relative">
        <SectionHeader
          light
          eyebrow="Our support suite"
          title="More than devices: a team behind every vehicle" highlight="every vehicle"
          text="Every solution comes with the people and services that keep it working, from the day we install it."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {/* featured: 24/7 centre */}
          <article className="card-fun relative min-h-[22rem] overflow-hidden rounded-3xl border border-white/10 lg:row-span-3">
            <Image src={f.image} alt="Monitoring agent with a headset beside a live tracking map" fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover object-[30%_center]" />
            <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/70 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-orange px-3 py-1 text-xs font-semibold text-white">
                <span className="h-2 w-2 animate-pulse rounded-full bg-white" /> Always on
              </span>
              <h3 className="mt-4 text-2xl font-bold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/80">{f.text}</p>
            </div>
          </article>

          <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-3">
            {supportSuite.map((s) => (
              <li
                key={s.title}
                className="tile-fun group rounded-2xl border border-[#cfd7e2] bg-[#e3e8ef] p-6 shadow-sm transition-colors hover:border-[#7dd3fc]"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-orange-dark to-orange text-white shadow-md shadow-orange/30 transition-transform duration-300 group-hover:scale-110">
                  <Icon name={s.icon} />
                </span>
                <h3 className="mt-4 font-bold text-deep">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-deep/75">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
