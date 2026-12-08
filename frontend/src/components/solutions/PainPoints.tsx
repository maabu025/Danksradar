import Image from 'next/image'

import { painPoints } from '@/data/solutionsPage'

import { SectionHeader } from '../ui/SectionHeader'

/** 1. The problems people face without visibility (light section, so it stands apart from the dark hero) */
export function PainPoints() {
  return (
    <section className="section relative overflow-hidden bg-white">
      {/* soft glows */}
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 h-[28rem] w-[28rem] rounded-full bg-lav blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-32 -bottom-40 h-[26rem] w-[26rem] rounded-full bg-electric/10 blur-3xl" />

      <div className="container-page relative">
        <SectionHeader
          eyebrow="The problem"
          title="Running vehicles and assets without visibility is costly" highlight="is costly"
          text="These are the problems we hear about every week from fleet owners, transport companies and private car owners."
        />

        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {painPoints.map((p, i) => (
            <li
              key={p.title}
              className="tile-fun group relative overflow-hidden rounded-2xl border border-lav bg-[#f5f8fb] shadow-sm transition-colors hover:border-[#7dd3fc]"
            >
              <div className="relative aspect-[8/5] overflow-hidden">
                <Image
                  src={p.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-cover transition-[scale] duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-bold text-orange-dark shadow">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-deep">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-deep/75">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
