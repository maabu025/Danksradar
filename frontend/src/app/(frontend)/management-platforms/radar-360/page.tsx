import type { Metadata } from 'next'
import Link from 'next/link'

import { CtaBand } from '@/components/home/CtaBand'
import { DashboardMock } from '@/components/platforms/Radar360'
import { Icon } from '@/components/solutions/icons'
import { ButtonLink } from '@/components/ui/Button'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { radar360, radar360Details as d } from '@/data/radar360'

export const metadata: Metadata = {
  title: 'Radar 360 fleet management platform',
  description:
    'Radar 360 is Danksradar\u2019s own fleet management platform: live tracking, alerts, video, fuel and driver reports on one screen, built and supported in Ghana.',
  alternates: { canonical: '/management-platforms/radar-360' },
}

export default function Radar360Page() {
  return (
    <>
      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-deep pt-10 pb-20 text-white md:pb-28">
        <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 h-[30rem] w-[30rem] rounded-full bg-purple/40 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -right-32 -bottom-40 h-[28rem] w-[28rem] rounded-full bg-electric/25 blur-3xl" />
        <div className="container-page relative">
          <nav aria-label="Breadcrumb" className="text-sm text-lav">
            <Link href="/solutions#radar-360" className="hover:text-white">
              Solutions
            </Link>{' '}
            / <span className="text-white">Radar 360</span>
          </nav>
          <div className="mt-8 grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-orange px-4 py-1.5 text-xs font-semibold tracking-wide uppercase">
                <span className="h-2 w-2 animate-pulse rounded-full bg-white" /> Fleet management platform
              </span>
              <h1 className="mt-6 text-5xl font-bold md:text-7xl">
                Radar <span className="bg-gradient-to-r from-electric to-[#7dd3fc] bg-clip-text text-transparent">360</span>
              </h1>
              <p className="mt-4 text-2xl font-semibold text-lav">{radar360.tagline}</p>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
                Trackers and cameras collect the data. Radar 360 turns it into answers: where your vehicles are, what your drivers are doing,
                where your fuel is going and what needs your attention today.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/request-a-demo">Book a Radar 360 demo</ButtonLink>
                <ButtonLink href="#when" variant="light">
                  Do I need it?
                </ButtonLink>
              </div>
            </div>
            <DashboardMock />
          </div>
        </div>
      </section>

      {/* 2. Problems it solves */}
      <section className="section relative overflow-hidden bg-white">
        <div className="container-page">
          <SectionHeader
            eyebrow="The problems it solves"
            title="Every fleet headache, answered on one screen"
            highlight="one screen"
            text="These are the problems we hear most from fleet owners in Ghana, and how Radar 360 deals with each one."
          />
          <div className="grid gap-5 lg:grid-cols-2">
            {d.problems.map((p) => (
              <article key={p.problem} className="card-fun group grid overflow-hidden rounded-2xl border border-lav bg-white sm:grid-cols-[1fr_auto_1fr]">
                <div className="flex items-start gap-3 bg-[#fff4ec] p-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-orange-dark shadow-sm">
                    <Icon name={p.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-orange-dark uppercase">The problem</p>
                    <p className="mt-1 font-semibold text-deep">{p.problem}</p>
                  </div>
                </div>
                <div className="grid place-items-center bg-gradient-to-b from-[#fff4ec] to-lav px-3 py-2 sm:bg-gradient-to-r" aria-hidden>
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-deep text-white transition-transform duration-300 group-hover:translate-x-1">→</span>
                </div>
                <div className="bg-lav p-5">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-purple uppercase">With Radar 360</p>
                  <p className="mt-1 text-sm leading-relaxed text-deep/85">{p.answer}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What you get */}
      <section className="section bg-[#f5f8fb]">
        <div className="container-page">
          <SectionHeader
            eyebrow="What you get"
            title="What your business gets from Radar 360" highlight="Radar 360"
            text="One platform that turns every trip into information you can act on, so you lose less, spend less and know more."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {d.why.map((w) => (
              <article key={w.title} className="card-fun group rounded-2xl border border-lav bg-[#f5f8fb] p-6">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-orange-dark to-orange text-white shadow-md shadow-orange/30 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon name={w.icon} />
                </span>
                <h3 className="mt-4 text-lg font-bold text-deep">{w.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-deep/75">{w.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. When you need it */}
      <section id="when" className="section scroll-mt-24 bg-lav">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <SectionHeader
              eyebrow="When do you need it?"
              title="Sound familiar? It is time for Radar 360" highlight="Radar 360"
              text="If even two of these describe your business, a management platform will pay for itself quickly."
            />
            <ButtonLink href="/request-a-demo">Show me how it works</ButtonLink>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {d.whenNeeded.map((w) => (
              <li key={w} className="tile-fun flex items-start gap-3 rounded-2xl bg-white p-5 shadow-sm">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-orange text-sm font-bold text-white" aria-hidden>
                  ✓
                </span>
                <span className="text-sm leading-relaxed font-medium text-deep">{w}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Before and after */}
      <section className="section relative overflow-hidden bg-deep text-white">
        <div aria-hidden className="pointer-events-none absolute -top-32 left-1/3 h-96 w-96 rounded-full bg-electric/20 blur-3xl" />
        <div className="container-page relative">
          <SectionHeader light center eyebrow="Before and after" title="What changes when you switch on Radar 360" highlight="Radar 360" />
          <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-white/10">
            <div className="grid grid-cols-2 bg-white/[0.06] text-xs font-semibold tracking-[0.18em] uppercase">
              <p className="p-4 text-white/60 md:px-6">Without Radar 360</p>
              <p className="border-l border-white/10 p-4 text-orange md:px-6">With Radar 360</p>
            </div>
            {d.beforeAfter.map(([before, after]) => (
              <div key={before} className="grid grid-cols-2 border-t border-white/10 transition-colors hover:bg-white/[0.04]">
                <p className="flex items-start gap-3 p-4 text-sm text-white/60 md:px-6 md:text-base">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/10 text-xs" aria-hidden>✕</span>
                  {before}
                </p>
                <p className="flex items-start gap-3 border-l border-white/10 p-4 text-sm font-semibold md:px-6 md:text-base">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-orange text-xs text-white" aria-hidden>✓</span>
                  {after}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How it works */}
      <section className="section bg-white">
        <div className="container-page">
          <SectionHeader eyebrow="How it works" title="Up and running in three steps" highlight="three steps" center />
          <ol className="relative grid gap-6 md:grid-cols-3">
            <span aria-hidden className="absolute top-8 right-[16%] left-[16%] hidden h-0.5 bg-gradient-to-r from-orange via-electric to-purple md:block" />
            {d.steps.map((s, i) => (
              <li key={s.title} className="relative text-center">
                <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-deep text-white shadow-lg">
                  <Icon name={s.icon} className="h-7 w-7" />
                  <span className="absolute -top-2 -right-2 grid h-7 w-7 place-items-center rounded-full bg-orange text-xs font-bold">{i + 1}</span>
                </span>
                <h3 className="mt-5 text-lg font-bold text-deep">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-deep/75">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Features */}
      <section className="section relative overflow-hidden bg-deep text-white">
        <div aria-hidden className="pointer-events-none absolute -top-40 right-0 h-[28rem] w-[28rem] rounded-full bg-electric/25 blur-3xl" />
        <div className="container-page relative">
          <SectionHeader light eyebrow="Inside the platform" title="Everything in one place" highlight="one place" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {radar360.features.map((f) => (
              <article key={f.title} className="tile-fun group rounded-2xl border border-white/10 bg-white/[0.05] p-6 [--hover-bg:rgb(255_255_255/0.1)]">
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

      {/* 6. Who it is for + key facts */}
      <section className="section bg-white">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader eyebrow="Who it is for" title="Built for the way Ghana moves" highlight="Ghana moves" />
            <ul className="flex flex-wrap gap-2">
              {d.industries.map((i) => (
                <li key={i} className="rounded-full border border-lav bg-[#f5f8fb] px-4 py-2 text-sm font-medium text-deep">
                  {i}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-lav p-6 md:p-8">
            <h2 className="text-2xl font-bold text-deep">Radar 360 at a glance</h2>
            <dl className="mt-5 divide-y divide-deep/10">
              {d.facts.map((f) => (
                <div key={f.label} className="grid grid-cols-[8rem_1fr] gap-4 py-3 text-sm">
                  <dt className="font-semibold text-purple">{f.label}</dt>
                  <dd className="text-deep">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 7. Questions */}
      <section className="section bg-[#f5f8fb]">
        <div className="container-page max-w-3xl">
          <SectionHeader eyebrow="Questions" title="Common questions about Radar 360" highlight="Radar 360" center />
          <div className="space-y-3">
            {d.faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-lav bg-white p-5 shadow-sm open:shadow-md">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-deep">
                  {f.q}
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-lav text-purple transition-transform group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-deep/80">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
