import Image from 'next/image'

import { radar360 } from '@/data/radar360'

import { Icon } from '../solutions/icons'
import { ButtonLink } from '../ui/Button'

/** Drawn dashboard used until real Radar 360 screenshots are ready */
export function DashboardMock() {
  const vehicles = [
    { x: 22, y: 38, delay: '0s' },
    { x: 58, y: 24, delay: '1.2s' },
    { x: 70, y: 66, delay: '2.1s' },
    { x: 38, y: 72, delay: '0.6s' },
  ]
  return (
    <div className="relative rounded-3xl border border-white/15 bg-white/[0.06] p-3 shadow-2xl shadow-black/40 backdrop-blur" aria-hidden>
      {/* window bar */}
      <div className="flex items-center gap-2 px-2 pb-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] text-lav">
          <Image src="/logos/danksradar-icon-dark.png" alt="" width={16} height={16} className="h-4 w-4 rounded" />
          radar360.danksradar.com
        </span>
      </div>

      <div className="grid grid-cols-[64px_1fr] overflow-hidden rounded-2xl bg-[#0a1626]">
        {/* side menu */}
        <div className="flex flex-col items-center gap-4 border-r border-white/10 py-4 text-lav/70">
          {['pin', 'video', 'drop', 'steering', 'chart'].map((n, i) => (
            <span key={n} className={`grid h-9 w-9 place-items-center rounded-xl ${i === 0 ? 'bg-electric text-white' : ''}`}>
              <Icon name={n} className="h-5 w-5" />
            </span>
          ))}
        </div>

        <div className="space-y-3 p-3">
          {/* numbers */}
          <div className="grid grid-cols-3 gap-3">
            {[
              ['Vehicles online', '48'],
              ['Alerts today', '7'],
              ['Fuel saved', '12%'],
            ].map(([l, v]) => (
              <div key={l} className="rounded-xl bg-white/[0.06] p-3">
                <p className="text-[10px] text-lav/70">{l}</p>
                <p className="text-xl font-bold text-white">{v}</p>
              </div>
            ))}
          </div>

          {/* map */}
          <div className="relative h-56 overflow-hidden rounded-xl bg-[#12243b] md:h-64">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
              <path d="M0 40 C 25 35, 40 55, 60 45 S 90 30, 100 38" stroke="rgb(59 163 224 / 0.5)" strokeWidth="1.2" fill="none" />
              <path d="M15 100 C 25 70, 35 60, 45 40 S 60 10, 65 0" stroke="rgb(255 255 255 / 0.15)" strokeWidth="1" fill="none" />
              <path d="M0 75 C 30 70, 55 80, 100 65" stroke="rgb(255 255 255 / 0.12)" strokeWidth="1" fill="none" />
              <path d="M80 100 C 75 80, 72 60, 85 0" stroke="rgb(255 255 255 / 0.1)" strokeWidth="0.8" fill="none" />
            </svg>
            {/* radar sweep */}
            <div className="absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 animate-spin rounded-full bg-[conic-gradient(from_0deg,rgb(59_163_224/0.35),transparent_25%)] [animation-duration:6s]" />
            {vehicles.map((v) => (
              <span key={v.delay} className="absolute" style={{ left: `${v.x}%`, top: `${v.y}%` }}>
                <span className="absolute -inset-2 animate-ping rounded-full bg-electric/50" style={{ animationDelay: v.delay }} />
                <span className="relative block h-3 w-3 rounded-full border-2 border-white bg-electric" />
              </span>
            ))}
          </div>

          {/* alerts */}
          <div className="space-y-2">
            {[
              ['Harsh braking', 'GT-4521-24 · 2 min ago'],
              ['Left geofence: Obuasi yard', 'AS-2210-23 · 9 min ago'],
            ].map(([t, m]) => (
              <div key={t} className="flex items-center justify-between rounded-xl bg-white/[0.06] px-3 py-2">
                <span className="text-xs font-semibold text-white">{t}</span>
                <span className="text-[10px] text-lav/70">{m}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/** Our own platform, shown on the Solutions page; its button opens the Radar 360 details page */
export function Radar360({ asPageTitle = false }: { asPageTitle?: boolean }) {
  const Title = asPageTitle ? 'h1' : 'h2'
  const r = radar360
  return (
    <section id="radar-360" className="relative scroll-mt-24 overflow-hidden bg-deep py-20 text-white md:py-28">
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 h-[30rem] w-[30rem] rounded-full bg-purple/40 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-32 -bottom-40 h-[28rem] w-[28rem] rounded-full bg-electric/25 blur-3xl" />

      <div className="container-page relative">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            
            <Title className="mt-6 text-5xl font-bold md:text-7xl">
              Radar <span className="bg-gradient-to-r from-electric to-[#7dd3fc] bg-clip-text text-transparent">360</span>
            </Title>
            <p className="mt-4 text-2xl font-semibold text-lav">{r.tagline}</p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">{r.intro}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {r.benefits.map((b) => (
                <li key={b} className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm">
                  ✓ {b}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/request-a-demo">Book a Radar 360 demo</ButtonLink>
              <ButtonLink href="/management-platforms/radar-360" variant="light">
                See platform details →
              </ButtonLink>
            </div>
          </div>

          <DashboardMock />
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {r.features.map((f) => (
            <article
              key={f.title}
              className="tile-fun group rounded-2xl border border-white/10 bg-white/[0.05] p-6 [--hover-bg:rgb(255_255_255/0.1)]"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-purple to-electric text-white shadow-lg shadow-purple/40 transition-transform duration-300 group-hover:rotate-6">
                <Icon name={f.icon} />
              </span>
              <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/70">{f.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
