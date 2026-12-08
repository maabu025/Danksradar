import Image from 'next/image'

import { gains } from '@/data/solutionsPage'

import { SectionHeader } from '../ui/SectionHeader'

/** 2. What customers get from Danksradar (each card answers the problem with the same number) */
export function Gains() {
  return (
    <section className="section bg-lav">
      <div className="container-page">
        <SectionHeader
          eyebrow="What you get"
          title="With Danksradar, every problem has an answer" highlight="an answer"
          text="Each card below answers the problem with the same number above."
        />

        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {gains.map((g, i) => (
            <li key={g.title} className="card-fun group overflow-hidden rounded-2xl border border-white bg-white shadow-sm">
              <div className="relative aspect-[8/5] overflow-hidden">
                <Image
                  src={g.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-cover transition-[scale] duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-purple shadow">
                  Fixes {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold">{g.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-deep/75">{g.text}</p>
                <span aria-hidden className="mt-5 block h-1 w-10 rounded-full bg-gradient-to-r from-orange-dark to-orange transition-all duration-500 group-hover:w-full" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
