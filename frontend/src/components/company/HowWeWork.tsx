'use client'

import { useEffect, useRef, useState } from 'react'

import { steps } from '@/data/company'

import { SectionHeader } from '../ui/SectionHeader'

/**
 * "How we work": the six steps from the company profile.
 * On large screens the section stays pinned while you scroll: a timeline runs across the top and the
 * steps pop up one at a time beneath it, in a zig-zag. Once all six are showing, the page carries on scrolling as normal.
 * On phones (and for visitors who prefer less motion) the steps are simply shown in a list.
 */
export function HowWeWork({ className = '' }: { className?: string }) {
  const outer = useRef<HTMLElement>(null)
  const [pinned, setPinned] = useState(false) // true on large screens with motion allowed
  const [shown, setShown] = useState(steps.length) // how many steps are visible

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)')
    const update = () => setPinned(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!pinned) {
      setShown(steps.length)
      return
    }
    const onScroll = () => {
      const el = outer.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const travel = el.offsetHeight - window.innerHeight // how far the pinned part can scroll
      const progress = Math.min(1, Math.max(0, -rect.top / travel))
      // first step appears as soon as the section is pinned, the last one before it lets go
      setShown(Math.min(steps.length, Math.floor(progress * (steps.length + 0.5)) + (rect.top <= 1 ? 1 : 0)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pinned])

  return (
    <section
      ref={outer}
      data-no-reveal
      className={`relative ${className}`}
      // extra height = the scrolling room used to bring in each step
      style={pinned ? { height: `calc(100vh + ${steps.length * 45}vh)` } : undefined}
    >
      <div className={pinned ? 'sticky top-0 flex h-screen items-center' : 'section'}>
        <div className="container-page w-full pt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeader eyebrow="Our approach" title="How we work" highlight="we work" text="Six clear steps, from understanding your fleet to ongoing support." />
          </div>

          {pinned ? (
            /* timeline: a line across the top, a dot for each step, cards hanging below in a zig-zag */
            <div className="relative mt-4 h-[27rem]">
              {/* track and progress */}
              <div className="absolute top-5 right-28 left-0 h-1.5 rounded-full bg-lav">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-orange-dark to-orange transition-[width] duration-700 ease-out"
                  style={{ width: `${(Math.max(0, shown - 0.5) / steps.length) * 100}%` }}
                />
              </div>
              {/* counter at the end of the line */}
              <span className="absolute top-0 right-0 grid h-12 w-24 place-items-center rounded-full bg-deep text-sm font-bold text-white tabular-nums shadow-lg">
                {Math.max(1, shown)} / {steps.length}
              </span>

              <ol className="absolute inset-0 right-28">
                {steps.map((s, i) => {
                  const visible = i < shown
                  const low = i % 2 === 1 // every second card hangs lower
                  const left = ((i + 0.5) / steps.length) * 100
                  return (
                    <li key={s.title} className="absolute top-0" style={{ left: `${left}%` }}>
                      {/* dot on the line */}
                      <span
                        className={`absolute top-2 -translate-x-1/2 rounded-full border-4 border-white transition-all duration-500 ${
                          visible ? 'h-8 w-8 -translate-y-[0.6rem] bg-orange shadow-lg shadow-orange/40' : 'h-5 w-5 bg-lav'
                        }`}
                      />
                      {/* connector from the dot down to the card */}
                      <span
                        className={`absolute top-8 w-0.5 -translate-x-1/2 origin-top bg-gradient-to-b from-orange to-orange/20 transition-transform duration-500 ${
                          visible ? 'scale-y-100' : 'scale-y-0'
                        } ${low ? 'h-[10.5rem]' : 'h-8'}`}
                      />
                      {/* the card */}
                      <div
                        className={`card-fun absolute z-10 w-60 rounded-2xl border border-lav bg-white p-5 shadow-md transition-all delay-150 duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                          low ? 'top-[12.5rem]' : 'top-16'
                        } ${visible ? 'translate-y-0 scale-100 opacity-100' : 'pointer-events-none translate-y-8 scale-90 opacity-0'}`}
                        style={{ left: 0, marginLeft: i === 0 ? '-3rem' : i === steps.length - 1 ? '-12rem' : '-7.5rem' }}
                      >
                        <div className="flex items-center gap-3">
                          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-purple font-bold text-white shadow-lg shadow-purple/30">
                            {i + 1}
                          </span>
                          <h3 className="text-lg font-bold">{s.title}</h3>
                        </div>
                        <p className="mt-2 text-sm text-deep/80">{s.text}</p>
                      </div>
                    </li>
                  )
                })}
              </ol>
            </div>
          ) : (
            /* phones and reduced motion: a simple list */
            <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="card-fun flex gap-4 rounded-2xl border border-lav bg-white p-6">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-purple text-lg font-bold text-white shadow-lg shadow-purple/30">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">{s.title}</h3>
                    <p className="mt-1 text-sm text-deep/80">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  )
}
