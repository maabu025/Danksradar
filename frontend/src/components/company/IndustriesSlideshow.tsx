'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'

import { industries } from '@/data/company'

import { SectionHeader } from '../ui/SectionHeader'

/** "Who we serve" as a sliding carousel: moves on its own, pauses on hover, swipe or use the arrows */
export function IndustriesSlideshow() {
  const track = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  const goTo = useCallback((i: number) => {
    const el = track.current
    if (!el) return
    const n = industries.length
    const index = ((i % n) + n) % n
    const card = el.children[index] as HTMLElement | undefined
    const first = el.children[0] as HTMLElement | undefined
    if (card && first) el.scrollTo({ left: card.offsetLeft - first.offsetLeft, behavior: 'smooth' })
  }, [])

  // keep the counter in step with swiping
  useEffect(() => {
    const el = track.current
    if (!el) return
    const onScroll = () => {
      const first = el.children[0] as HTMLElement | undefined
      if (!first) return
      const step = first.offsetWidth + 20
      setActive(Math.min(industries.length - 1, Math.round(el.scrollLeft / step)))
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  // move on by itself (stops at the end and starts again)
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => {
      const el = track.current
      if (!el) return
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8
      goTo(atEnd ? 0 : active + 1)
    }, 3500)
    return () => clearInterval(t)
  }, [active, paused, goTo])

  const arrow = 'grid h-11 w-11 place-items-center rounded-full bg-white text-deep shadow-md transition hover:scale-110 hover:bg-purple hover:text-white'

  return (
    <section id="industries" className="section scroll-mt-24 overflow-hidden bg-lav">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeader
            eyebrow="Who we serve"
            title="Industries we serve" highlight="we serve"
            text="We serve everyone from private car owners to large commercial and industrial fleets."
          />
          <div className="mb-8 flex items-center gap-3">
            <span className="mr-2 text-sm font-semibold text-deep/60 tabular-nums">
              {String(active + 1).padStart(2, '0')} / {industries.length}
            </span>
            <button type="button" aria-label="Previous industry" className={arrow} onClick={() => goTo(active - 1)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button type="button" aria-label="Next industry" className={arrow} onClick={() => goTo(active + 1)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <ul
          ref={track}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          className="group/list -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 py-8 [scrollbar-width:none] md:-mx-4 md:px-4 [&::-webkit-scrollbar]:hidden"
        >
          {industries.map((ind, i) => (
            <li
              key={ind.name}
              className="group relative aspect-[4/5] w-[80%] shrink-0 snap-start overflow-hidden rounded-3xl bg-slate-900 shadow-lg ring-0 ring-orange/70 transition duration-500 ease-out hover:z-10 hover:scale-[1.08] hover:shadow-2xl hover:shadow-slate-900/40 hover:ring-4 group-hover/list:[&:not(:hover)]:scale-95 group-hover/list:[&:not(:hover)]:opacity-60 sm:w-[46%] lg:w-[31%] xl:w-[23%]"
            >
              {ind.image && (
                <Image
                  src={ind.image}
                  alt=""
                  fill
                  quality={70}
                  sizes="(max-width: 640px) 80vw, (max-width: 1024px) 46vw, 25vw"
                  className="object-cover transition-[scale] duration-700 group-hover:scale-110"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-slate-900/5" />
              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
                <span className="h-1 w-10 rounded-full bg-orange shadow" aria-hidden />
                <span className="text-sm font-semibold text-white drop-shadow">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="text-xl leading-snug font-bold text-white">{ind.name}</h3>
                <p className="mt-2 text-sm text-white/80">{ind.text}</p>
                <span aria-hidden className="mt-4 block h-1 w-10 rounded-full bg-orange transition-all duration-500 group-hover:w-24" />
              </div>
            </li>
          ))}
        </ul>

        {/* progress bar */}
        <div className="mt-4 h-1 overflow-hidden rounded-full bg-white">
          <div
            className="h-full rounded-full bg-gradient-to-r from-purple to-electric transition-all duration-500"
            style={{ width: `${((active + 1) / industries.length) * 100}%` }}
          />
        </div>
      </div>
    </section>
  )
}
