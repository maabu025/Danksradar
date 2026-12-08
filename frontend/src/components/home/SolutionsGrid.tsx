import Image from 'next/image'
import Link from 'next/link'

import { solutions } from '@/data/solutions'

/** Solution cards: a large picture with the text laid over it. Each card opens that solution's own page. */
export function SolutionsGrid({ limit }: { limit?: number }) {
  const list = limit ? solutions.slice(0, limit) : solutions
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s, i) => (
        <Link
          key={s.slug}
          href={`/solutions/${s.slug}`}
          className="group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-deep shadow-lg transition duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-deep/30"
        >
          {s.image && (
            <Image
              src={s.image}
              alt={s.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          )}

          {/* dark fade at the bottom so the white text stays readable on any photo */}
          <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/55 to-transparent" />

          {/* number badge */}
          <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold tracking-[0.15em] text-deep uppercase shadow backdrop-blur">
            Solution {String(i + 1).padStart(2, '0')}
          </span>

          {/* text over the picture */}
          <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-7">
            <span aria-hidden className="block h-1 w-10 rounded-full bg-orange transition-all duration-500 group-hover:w-16" />
            <h3 className="mt-3 text-xl leading-snug font-bold md:text-2xl">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/85">{s.summary}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-orange">
              Learn more <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </span>
          </div>
        </Link>
      ))}
    </div>
  )
}
