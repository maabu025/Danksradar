'use client'

import { useEffect, useRef, useState, type MouseEvent } from 'react'

/* ------------------------------------------------------------------
   "Ghana, live on our radar": an animated map of Ghana with a radar
   sweeping from our Obuasi base, vehicles moving along the main
   highways and a simulated live-alert feed. Pure SVG and CSS.
   ------------------------------------------------------------------ */

// Ghana outline and towns, projected onto a 280 x 400 box
const GHANA =
  'M34.2 18 L72 19.2 L108 18 L144 18 L168 14.4 L195 10.2 L206.4 18 L226.2 60 L222 84 L219 102 L237 150 L234 180 L247.8 222 L240 252 L235.8 264 L249 288 L276 312 L264 324 L234 333 L204 342 L174 357 L144 372 L108 379.2 L84 393 L60 387 L18 372 L27 342 L9 306 L27 270 L21 240 L48 198 L54 180 L42 138 L39 108 L45 78 L33 42 Z'

const towns = [
  { name: 'Accra', x: 192.6, y: 342, label: 'right' },
  { name: 'Tema', x: 204, y: 337.8 },
  { name: 'Kumasi', x: 106.8, y: 276.6, label: 'left' },
  { name: 'Obuasi', x: 103.8, y: 306, hq: true },
  { name: 'Takoradi', x: 98.4, y: 382.2, label: 'left' },
  { name: 'Cape Coast', x: 129, y: 371.4 },
  { name: 'Tamale', x: 153, y: 114, label: 'right' },
  { name: 'Ho', x: 232.2, y: 282, label: 'right' },
  { name: 'Sunyani', x: 64.2, y: 237.6, label: 'left' },
  { name: 'Koforidua', x: 188.4, y: 312.6 },
  { name: 'Bolgatanga', x: 153, y: 30.6, label: 'right' },
  { name: 'Tarkwa', x: 84.6, y: 360 },
] as const

// main highways (smooth curves between towns)
const routes = [
  { id: 'r-accra-kumasi', d: 'M192.6 342 Q190 322 188.4 312.6 Q150 290 106.8 276.6', dur: 9 },
  { id: 'r-kumasi-north', d: 'M106.8 276.6 Q112 200 153 114 Q158 70 153 30.6', dur: 14 },
  { id: 'r-west-mines', d: 'M98.4 382.2 Q80 372 84.6 360 Q96 330 103.8 306 Q106 290 106.8 276.6', dur: 8 },
  { id: 'r-tema-ho', d: 'M204 337.8 Q222 312 232.2 282', dur: 6 },
  { id: 'r-coast', d: 'M192.6 342 Q160 362 129 371.4 Q112 378 98.4 382.2', dur: 8 },
  { id: 'r-kumasi-sunyani', d: 'M106.8 276.6 Q82 262 64.2 237.6', dur: 6 },
]

// vehicles: which route, how long a trip takes, start offset, direction
const vehicles = [
  { route: 'r-accra-kumasi', dur: 9, begin: 0 },
  { route: 'r-accra-kumasi', dur: 11, begin: 4, reverse: true },
  { route: 'r-kumasi-north', dur: 14, begin: 1 },
  { route: 'r-kumasi-north', dur: 16, begin: 7, reverse: true },
  { route: 'r-west-mines', dur: 8, begin: 2, alert: true },
  { route: 'r-tema-ho', dur: 6, begin: 0.5 },
  { route: 'r-coast', dur: 8, begin: 3, reverse: true },
  { route: 'r-coast', dur: 10, begin: 6 },
  { route: 'r-kumasi-sunyani', dur: 6, begin: 2.5, reverse: true },
]

// simulated alerts that scroll through the feed
const events = [
  { icon: '📍', text: 'Truck arrived at Tema Port, on time', place: 'Tema', tone: 'ok' },
  { icon: '⚠️', text: 'Harsh braking detected', place: 'Accra–Kasoa road', tone: 'warn' },
  { icon: '🛡️', text: 'After-hours movement blocked', place: 'Obuasi yard', tone: 'alert' },
  { icon: '⛽', text: 'Fuel level normal after refill', place: 'Tarkwa', tone: 'ok' },
  { icon: '🚚', text: 'Cocoa load on schedule to the port', place: 'Kumasi → Takoradi', tone: 'ok' },
  { icon: '🔔', text: 'Speeding alert sent to driver', place: 'N1 Highway', tone: 'warn' },
  { icon: '✅', text: 'Driver score 96/100 this week', place: 'Kumasi route', tone: 'ok' },
  { icon: '📡', text: 'Tracker back online', place: 'Tamale', tone: 'ok' },
] as const

const toneDot = { ok: 'bg-emerald-400', warn: 'bg-amber-400', alert: 'bg-orange' } as const

export function LiveRadar() {
  const [tick, setTick] = useState(0)
  const card = useRef<HTMLDivElement>(null)

  // add a new event to the feed every few seconds
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setTick((n) => n + 1), 2600)
    return () => clearInterval(t)
  }, [])

  const feed = [0, 1, 2, 3].map((i) => events[(tick + events.length - i) % events.length])

  // gentle 3D tilt that follows the mouse
  const onMove = (e: MouseEvent) => {
    const el = card.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(1100px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`
  }
  const onLeave = () => {
    if (card.current) card.current.style.transform = 'perspective(1100px) rotateY(0deg) rotateX(0deg)'
  }

  return (
    <section className="relative overflow-hidden bg-deep py-20 text-white md:py-28" data-no-reveal>
      {/* starfield + fading grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgb(255_255_255)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_75%)]"
      />
      <div aria-hidden className="pointer-events-none absolute -top-32 -left-24 h-[28rem] w-[28rem] rounded-full bg-electric/20 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 -bottom-32 h-[26rem] w-[26rem] rounded-full bg-orange/15 blur-3xl" />

      <div className="container-page relative grid items-center gap-14 lg:grid-cols-[5fr_6fr]">
        {/* ---------- left: story + live feed ---------- */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-electric uppercase">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Live view
          </span>
          <h2 className="mt-5 text-4xl leading-tight font-bold md:text-6xl">
            Ghana, live on{' '}
            <span className="bg-gradient-to-r from-orange via-[#ffb067] to-electric bg-clip-text text-transparent">our radar</span>.
          </h2>
          <p className="mt-5 max-w-xl text-lg text-white/75">
            From the port of Tema to the far north, every tracked vehicle shows up as a living dot. The moment something needs attention, you
            know, and so do we.
          </p>

          <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur md:p-5">
            <div className="mb-3 flex items-center justify-between px-1 text-xs text-white/50">
              <span className="font-semibold tracking-[0.15em] uppercase">Live alerts</span>
              <span>Simulated feed</span>
            </div>
            <ul className="space-y-2" aria-live="off">
              {feed.map((ev, i) => (
                <li
                  key={`${tick}-${i}`}
                  className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-all duration-500 ${
                    i === 0 ? 'animate-[slide-in_.6s_cubic-bezier(.22,1,.36,1)_both] bg-white/10' : 'bg-white/[0.03]'
                  }`}
                  style={{ opacity: 1 - i * 0.2 }}
                >
                                    <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">{ev.text}</span>
                    <span className="block text-xs text-white/55">{ev.place}</span>
                  </span>
                  <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${toneDot[ev.tone]}`} />
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap gap-2 text-sm">
            {['Coast to the far north', 'Live updates', '24/7 response from Obuasi'].map((c) => (
              <span key={c} className="rounded-full border border-white/15 px-4 py-1.5 text-white/80">
                {c}
              </span>
            ))}
          </div>
        </div>

        {/* ---------- right: the map ---------- */}
        <div className="relative mx-auto w-full max-w-[560px]" onMouseMove={onMove} onMouseLeave={onLeave}>
          <div
            ref={card}
            className="relative aspect-[7/10] overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(ellipse_at_40%_75%,rgb(59_163_224/0.18),transparent_60%)] shadow-2xl shadow-black/50 transition-transform duration-300 ease-out will-change-transform"
          >
            {/* radar sweep from Obuasi */}
            <div
              aria-hidden
              className="pointer-events-none absolute aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 animate-[spin_7s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,rgb(242_113_28/0.32),rgb(242_113_28/0.08)_12%,transparent_22%)]"
              style={{ left: `${(103.8 / 280) * 100}%`, top: `${(306 / 400) * 100}%` }}
            />

            <svg viewBox="0 0 280 400" className="relative h-full w-full" role="img" aria-label="Animated map of Ghana showing tracked vehicles on the main highways">
              <defs>
                <clipPath id="lr-ghana">
                  <path d={GHANA} />
                </clipPath>
                <pattern id="lr-dots" width="6" height="6" patternUnits="userSpaceOnUse">
                  <circle cx="3" cy="3" r="0.9" fill="rgb(255 255 255 / 0.22)" />
                </pattern>
                <linearGradient id="lr-road" x1="0" x2="1">
                  <stop offset="0" stopColor="#3ba3e0" />
                  <stop offset="1" stopColor="#f2711c" />
                </linearGradient>
                <filter id="lr-glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="2.2" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* country: dotted fill and glowing border */}
              <path d={GHANA} fill="rgb(59 163 224 / 0.06)" />
              <rect width="280" height="400" fill="url(#lr-dots)" clipPath="url(#lr-ghana)" />
              <path d={GHANA} fill="none" stroke="#3ba3e0" strokeWidth="1.4" strokeLinejoin="round" filter="url(#lr-glow)" opacity="0.9" />

              {/* highways */}
              {routes.map((r) => (
                <g key={r.id}>
                  <path id={r.id} d={r.d} fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="2.4" strokeLinecap="round" />
                  <path d={r.d} fill="none" stroke="url(#lr-road)" strokeWidth="1.2" strokeLinecap="round" strokeDasharray="3 5" opacity="0.8">
                    <animate attributeName="stroke-dashoffset" from="0" to="-32" dur="2s" repeatCount="indefinite" />
                  </path>
                </g>
              ))}

              {/* radar rings around Obuasi */}
              {[0, 1.3, 2.6].map((b) => (
                <circle key={b} cx="103.8" cy="306" r="4" fill="none" stroke="#f2711c" strokeWidth="1">
                  <animate attributeName="r" from="4" to="70" dur="3.9s" begin={`${b}s`} repeatCount="indefinite" />
                  <animate attributeName="opacity" from="0.7" to="0" dur="3.9s" begin={`${b}s`} repeatCount="indefinite" />
                </circle>
              ))}

              {/* moving vehicles */}
              {vehicles.map((v, i) => (
                <g key={i} filter="url(#lr-glow)">
                  <circle r={v.alert ? 3.6 : 2.8} fill={v.alert ? '#f2711c' : '#ffffff'} stroke={v.alert ? '#ffd2b0' : '#3ba3e0'} strokeWidth="1.2">
                    {v.alert && <animate attributeName="r" values="3;4.6;3" dur="1s" repeatCount="indefinite" />}
                  </circle>
                  <animateMotion
                    dur={`${v.dur}s`}
                    begin={`${v.begin}s`}
                    repeatCount="indefinite"
                    rotate="auto"
                    {...(v.reverse ? { keyPoints: '1;0', keyTimes: '0;1', calcMode: 'linear' } : {})}
                  >
                    <mpath href={`#${v.route}`} />
                  </animateMotion>
                </g>
              ))}

              {/* towns */}
              {towns.map((t) => (
                <g key={t.name}>
                  <circle cx={t.x} cy={t.y} r={'hq' in t ? 4.2 : 2.2} fill={'hq' in t ? '#f2711c' : '#bfe3f7'} />
                  {'label' in t && (
                    <text
                      x={t.label === 'left' ? t.x - 6 : t.x + 6}
                      y={t.y + 3}
                      textAnchor={t.label === 'left' ? 'end' : 'start'}
                      className="fill-white/70 text-[9px] font-semibold"
                    >
                      {t.name}
                    </text>
                  )}
                </g>
              ))}

              {/* HQ tag */}
              <g transform="translate(112 318)">
                <rect width="74" height="18" rx="9" fill="#f2711c" />
                <text x="37" y="12.5" textAnchor="middle" className="fill-white text-[8.5px] font-bold">
                  Obuasi HQ
                </text>
              </g>
            </svg>

            {/* corner readouts */}
            <div className="pointer-events-none absolute top-4 left-4 rounded-xl border border-white/10 bg-deep/70 px-3 py-2 text-[11px] text-white/70 backdrop-blur">
              <span className="block font-semibold text-white">Radar 360</span>
              Fleet overview · Ghana
            </div>
            <div className="pointer-events-none absolute right-4 bottom-4 flex items-center gap-2 rounded-xl border border-white/10 bg-deep/70 px-3 py-2 text-[11px] text-white/70 backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> {vehicles.length} vehicles moving
            </div>
          </div>
          <p className="mt-3 text-center text-xs text-white/40">Illustration of the Radar 360 live map. Positions are simulated.</p>
        </div>
      </div>
    </section>
  )
}
