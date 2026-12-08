import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { HowWeWork } from '@/components/company/HowWeWork'
import { CtaBand } from '@/components/home/CtaBand'
import { ProductCard } from '@/components/products/ProductCard'
import { ButtonLink } from '@/components/ui/Button'
import { PageHero } from '@/components/ui/PageHero'
import { getSolution, solutions } from '@/data/solutions'
import { getProducts } from '@/lib/content'

type Props = { params: Promise<{ slug: string }> }

export const revalidate = 60

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getSolution((await params).slug)
  if (!s) return {}
  return {
    title: s.title,
    description: s.overview ?? s.summary,
    alternates: { canonical: `/solutions/${s.slug}` },
    openGraph: { title: s.title, description: s.overview ?? s.summary, images: s.image ? [s.image] : undefined },
  }
}

export default async function SolutionPage({ params }: Props) {
  const s = getSolution((await params).slug)
  if (!s) notFound()

  const index = solutions.findIndex((x) => x.slug === s.slug)
  const prev = solutions[(index - 1 + solutions.length) % solutions.length]
  const next = solutions[(index + 1) % solutions.length]
  const cats = s.productCategories ?? []
  const related = cats.length ? (await getProducts()).filter((p) => cats.includes(p.category)).slice(0, 4) : []

  return (
    <>
      <PageHero eyebrow={`Solution ${String(index + 1).padStart(2, '0')}`} title={s.title} highlight={s.title.split(' ').pop()} text={s.overview ?? s.summary} image={s.image} />

      <section className="section">
        <div className="container-page">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-deep/70">
            <Link href="/solutions" className="hover:text-purple">
              Solutions
            </Link>{' '}
            / <span className="text-deep">{s.title}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
            {/* everything included */}
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-purple uppercase">What&apos;s included</p>
              <h2 className="mt-2 text-2xl font-bold md:text-3xl">Features of this solution</h2>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {s.points.map((p, i) => (
                  <li key={p} className="card-fun flex gap-4 rounded-2xl border border-lav bg-white p-5">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-purple to-electric text-sm font-bold text-white shadow-md shadow-purple/30">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm leading-relaxed">{p}</span>
                  </li>
                ))}
              </ul>
              {s.note && <p className="mt-6 text-sm text-deep/60">{s.note}</p>}
            </div>

            {/* side panel */}
            <aside className="h-fit space-y-6 lg:sticky lg:top-28">
              {s.image && (
                <div className="img-zoom relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg">
                  <Image src={s.image} alt={s.title} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" />
                </div>
              )}
              {s.idealFor && (
                <div className="rounded-2xl bg-lav p-6">
                  <p className="text-xs font-semibold tracking-[0.2em] text-purple uppercase">Ideal for</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {s.idealFor.map((t) => (
                      <span key={t} className="rounded-full bg-white px-3 py-1 text-sm font-medium">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              <div className="rounded-2xl bg-deep p-6 text-white">
                <h3 className="text-lg font-bold">Want this for your fleet?</h3>
                <p className="mt-2 text-sm text-lav">We&apos;ll recommend the right devices and set everything up for you.</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <ButtonLink href="/request-a-demo">Request a demo</ButtonLink>
                  <ButtonLink href="/contact" variant="light">
                    Talk to us
                  </ButtonLink>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section bg-lav">
          <div className="container-page">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-purple uppercase">Products</p>
                <h2 className="mt-2 text-2xl font-bold md:text-3xl">Products for this solution</h2>
              </div>
              <Link href={`/products?category=${encodeURIComponent(cats[0])}`} className="link-slide text-sm font-semibold text-purple">
                See all {cats[0].toLowerCase()} →
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <HowWeWork />

      {/* previous / next solution */}
      <section className="pb-16 md:pb-24">
        <div className="container-page grid gap-4 sm:grid-cols-2">
          {[
            { s: prev, label: '← Previous solution', align: '' },
            { s: next, label: 'Next solution →', align: 'sm:text-right' },
          ].map(({ s: x, label, align }) => (
            <Link key={label} href={`/solutions/${x.slug}`} className={`card-fun rounded-2xl border border-lav bg-white p-6 ${align}`}>
              <span className="text-xs font-semibold tracking-[0.2em] text-purple uppercase">{label}</span>
              <span className="mt-2 block text-lg font-bold">
                {x.title}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  )
}
