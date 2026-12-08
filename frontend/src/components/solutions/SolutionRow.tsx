import Image from 'next/image'
import Link from 'next/link'

import type { Solution } from '@/types'

/** One solution on the Solutions page: picture on one side, a short summary and a link to its own page on the other. */
export function SolutionRow({ solution: s, index, flip }: { solution: Solution; index: number; flip?: boolean }) {
  const href = `/solutions/${s.slug}`
  return (
    <article id={s.slug} className="grid scroll-mt-28 items-center gap-8 md:grid-cols-2 lg:gap-14">
      <Link
        href={href}
        aria-label={s.title}
        className={`img-zoom relative block aspect-[4/3] overflow-hidden rounded-3xl bg-lav shadow-lg ${flip ? 'md:order-2' : ''}`}
      >
        {s.image && <Image src={s.image} alt={s.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />}
        <span className="absolute top-4 left-4 rounded-full bg-white/95 px-4 py-1.5 text-sm font-semibold text-purple shadow">
          Solution {String(index + 1).padStart(2, '0')}
        </span>
      </Link>
      <div data-reveal>
        <h2 className="text-2xl font-bold md:text-3xl">{s.title}</h2>
        <p className="mt-4 text-lg leading-relaxed text-deep/80">{s.overview ?? s.summary}</p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link
            href={href}
            className="btn-fun inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3 text-sm font-semibold text-white hover:bg-orange-dark"
          >
            View solution details <span aria-hidden>→</span>
          </Link>
          <span className="text-sm text-deep/60">{s.points.length} features included</span>
        </div>
      </div>
    </article>
  )
}
