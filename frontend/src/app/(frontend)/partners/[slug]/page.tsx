import type { Metadata } from 'next'
import type React from 'react'
import Image from 'next/image'
import { notFound } from 'next/navigation'

import { CountUp } from '@/components/fx/CountUp'
import { CtaBand } from '@/components/home/CtaBand'
import { PartnerCard } from '@/components/partners/PartnerCard'
import { PartnerLogo } from '@/components/partners/PartnerLogo'
import { PartnershipLevel } from '@/components/partners/PartnershipLevel'
import { Icon } from '@/components/solutions/icons'
import { ButtonLink } from '@/components/ui/Button'
import { getPartner, getPartners } from '@/lib/content'

type Props = { params: Promise<{ slug: string }> }

export const revalidate = 60

export async function generateStaticParams() {
  return (await getPartners()).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const partner = await getPartner((await params).slug)
  if (!partner) return {}
  const description = partner.about?.[0] ?? partner.summary
  return {
    title: `${partner.name}: our partner`,
    description,
    alternates: { canonical: `/partners/${partner.slug}` },
    openGraph: { title: partner.name, description, images: partner.image ? [partner.image] : undefined },
  }
}

const eyebrow = 'text-xs font-semibold tracking-[0.2em] text-purple uppercase'

export default async function PartnerPage({ params }: Props) {
  const partner = await getPartner((await params).slug)
  if (!partner) notFound()
  const others = (await getPartners()).filter((p) => p.slug !== partner.slug)
  const { name } = partner

  return (
    <>
      {/* banner */}
      <section className="relative overflow-hidden bg-deep text-white">
        {partner.image && <Image src={partner.image} alt="" fill priority sizes="100vw" className="object-cover object-right opacity-60" />}
        <div className="absolute inset-0 bg-gradient-to-r from-deep via-deep/90 to-deep/40" />
        <div aria-hidden className="absolute -top-24 right-[12%] h-80 w-80 animate-[float-glow_10s_ease-in-out_infinite] rounded-full bg-purple/40 blur-3xl" />
        <div aria-hidden className="absolute -bottom-20 left-[8%] h-64 w-64 animate-[float-glow_13s_ease-in-out_infinite_reverse] rounded-full bg-electric/25 blur-3xl" />

        <div className="container-page relative grid items-center gap-10 pt-16 pb-28 md:pt-24 md:pb-36 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <PartnershipLevel level={partner.level} />
            <h1 className="mt-5 text-4xl leading-tight font-bold md:text-6xl">{name}</h1>
            <p className="mt-5 max-w-2xl text-lg text-lav md:text-xl">{partner.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {partner.website && partner.slug !== 'wialon' && (
                <a
                  href={partner.website}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-fun inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-deep hover:bg-lav"
                >
                  Visit {name} <span aria-hidden>↗</span>
                </a>
              )}
              <ButtonLink href="/request-a-demo">Request a demo</ButtonLink>
            </div>
          </div>

          <div className="justify-self-start rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-md lg:justify-self-end">
            <PartnerLogo partner={partner} size="lg" showName={!partner.logo} />
            <p className="mt-4 text-center text-sm text-lav">Official Danksradar partner</p>
          </div>
        </div>
      </section>

      {/* key facts, overlapping the banner */}
      {partner.facts && (
        <section className="relative z-10 -mt-16 md:-mt-20">
          <div className="container-page">
            <dl className="grid grid-cols-2 gap-4 rounded-3xl bg-white p-4 shadow-2xl shadow-deep/15 md:grid-cols-4 md:p-6">
              {partner.facts.map((f) => (
                <div key={f.label} className="tile-fun rounded-2xl bg-lav/60 p-5 text-center">
                  <dd className="text-2xl font-bold text-purple md:text-3xl">{f.value}</dd>
                  <dt className="mt-1 text-sm text-deep/70">{f.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* about */}
      <section className="section">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div data-reveal>
            <p className={eyebrow}>About the company</p>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">Who {name} is</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-deep/80">
              {(partner.about ?? [partner.summary]).map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            {partner.highlights && (
              <ul className="mt-8 space-y-3">
                {partner.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-purple text-xs text-white" aria-hidden>
                      ✓
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="relative">
            {partner.image ? (
              <div className="img-zoom relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
                <Image src={partner.image} alt={`${name} products`} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              </div>
            ) : (
              partner.logo && (
                <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-3xl border border-lav bg-white shadow-xl">
                  <div aria-hidden className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-lav blur-2xl" />
                  <div className="relative h-1/3 w-2/3">
                    <Image src={partner.logo} alt={`${name} logo`} fill sizes="(max-width: 1024px) 70vw, 400px" className="object-contain" />
                  </div>
                </div>
              )
            )}
            {partner.stats && (
              <div className="relative -mt-12 ml-6 grid max-w-md grid-cols-2 gap-3 md:ml-10">
                {partner.stats.map((s) => (
                  <div key={s.label} className="rounded-2xl bg-deep p-5 text-white shadow-xl">
                    <p className="text-3xl font-bold text-electric">
                      <CountUp value={s.value} />
                    </p>
                    <p className="mt-1 text-xs text-lav">{s.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* what they offer */}
      {partner.offerings && (
        <section className="section bg-lav">
          <div className="container-page">
            <p className={eyebrow}>What they offer</p>
            <h2 className="mt-2 mb-10 text-3xl font-bold md:text-4xl">What {name} brings to your fleet</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {partner.offerings.map((o) => (
                <article key={o.title} className="card-fun group rounded-2xl border border-white bg-white p-6 shadow-sm">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-orange-dark to-orange text-white shadow-lg shadow-orange/30 transition-transform duration-300 group-hover:rotate-6">
                    <Icon name={o.icon} />
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{o.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-deep/75">{o.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* milestones */}
      {partner.milestones && (
        <section className="section">
          <div className="container-page">
            <p className={eyebrow}>Their story</p>
            <h2 className="mt-2 mb-12 text-3xl font-bold md:text-4xl">Milestones</h2>
            <ol
              className="relative grid gap-8 md:grid-cols-[repeat(var(--n),minmax(0,1fr))] md:gap-6"
              style={{ '--n': partner.milestones.length } as React.CSSProperties}
            >
              <span aria-hidden className="absolute top-5 right-0 left-0 hidden h-0.5 bg-gradient-to-r from-purple via-electric to-lav md:block" />
              {partner.milestones.map((m) => (
                <li key={m.year} className="relative" data-reveal>
                  <span className="relative grid h-10 w-10 place-items-center rounded-full bg-white ring-4 ring-purple">
                    <span className="h-3 w-3 rounded-full bg-electric" />
                  </span>
                  <p className="mt-5 text-2xl font-bold text-purple">{m.year}</p>
                  <p className="mt-1 text-deep/80">{m.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* what it means for customers */}
      {partner.forCustomers && (
        <section className="relative overflow-hidden bg-deep py-24 text-white md:py-32">
          {/* backdrop: fading grid + glows */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgb(255_255_255)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
          />
          <div aria-hidden className="pointer-events-none absolute -top-40 -right-20 h-[30rem] w-[30rem] animate-[float-glow_11s_ease-in-out_infinite] rounded-full bg-electric/30 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-24 h-[26rem] w-[26rem] animate-[float-glow_14s_ease-in-out_infinite_reverse] rounded-full bg-orange/20 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute top-1/3 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-purple/30 blur-3xl" />

          <div className="container-page relative">
            {/* partnership lockup */}
            <div className="flex items-center justify-center gap-4 md:gap-8">
              <div className="rounded-3xl border border-white/15 bg-white/10 p-2 shadow-2xl shadow-electric/20 backdrop-blur-md">
                <div className="grid h-16 w-16 place-items-center rounded-xl bg-white p-2 md:h-24 md:w-24">
                  <Image src="/logos/danksradar-icon-D.png" alt="Danksradar" width={96} height={96} className="h-full w-full object-contain" />
                </div>
              </div>
              <span aria-hidden className="relative grid h-12 w-12 place-items-center md:h-16 md:w-16">
                <span className="absolute inset-0 animate-ping rounded-full bg-orange/30" />
                <span className="relative grid h-full w-full place-items-center rounded-full bg-gradient-to-br from-orange-dark to-orange text-2xl font-bold shadow-lg shadow-orange/40 md:text-3xl">
                  ×
                </span>
              </span>
              <div className="rounded-3xl border border-white/15 bg-white/10 p-2 shadow-2xl shadow-electric/20 backdrop-blur-md">
                <PartnerLogo partner={partner} showName={!partner.logo} />
              </div>
            </div>

            <div className="mx-auto mt-10 max-w-3xl text-center">
              <p className="text-sm font-semibold tracking-[0.25em] text-orange uppercase">Danksradar × {name}</p>
              <h2 className="mt-4 text-4xl leading-tight font-bold md:text-5xl lg:text-6xl">
                What this partnership means{' '}
                <span className="bg-gradient-to-r from-orange via-electric to-lav bg-clip-text text-transparent">for you</span>
              </h2>
              <p className="mt-5 text-lg text-lav md:text-xl">
                {name}&apos;s proven technology, set up and supported by our team here in Ghana.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:mt-16 md:grid-cols-3">
              {partner.forCustomers.map((c, i) => (
                <div
                  key={c}
                  className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.1] to-white/[0.02] p-8 transition duration-300 hover:-translate-y-2 hover:border-electric/50 hover:shadow-2xl hover:shadow-electric/20 md:p-10"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -top-4 -right-2 text-[7rem] leading-none font-extrabold text-transparent opacity-40 transition-opacity duration-300 [-webkit-text-stroke:1.5px_rgb(59_163_224)] group-hover:opacity-80"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-orange-dark to-orange text-xl font-bold shadow-lg shadow-orange/30 transition-transform duration-300 group-hover:rotate-6" aria-hidden>
                    ✓
                  </span>
                  <p className="relative mt-6 text-lg leading-relaxed md:text-xl">{c}</p>
                  <span aria-hidden className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-orange to-electric transition-all duration-500 group-hover:w-full" />
                </div>
              ))}
            </div>

            <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
              <ButtonLink href="/contact">Talk to us about {name}</ButtonLink>
              <a
                href="/request-a-demo"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
              >
                Request a demo <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="section bg-lav">
          <div className="container-page">
            <h2 className="mb-8 text-2xl font-bold md:text-3xl">Our other partners</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((p) => (
                <PartnerCard key={p.slug} partner={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  )
}
