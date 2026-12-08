import type { Metadata } from 'next'
import { Suspense } from 'react'

import { CtaBand } from '@/components/home/CtaBand'
import { HeroSlideshow } from '@/components/home/HeroSlideshow'
import { ProductRequestForm } from '@/components/forms/ProductRequestForm'
import { ProductCatalog } from '@/components/products/ProductCatalog'
import { getPartners, getProducts } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Products & Services',
  description: 'GPS trackers, AI dashcams, asset trackers and fleet software for every kind of fleet.',
}

const slides = [
  { tagline: 'Devices built for African roads.', alt: 'GPS tracker, AI dashcam and asset tracker', image: '/images/hero/prod1.jpg' },
  { tagline: 'Hardware and software that work together.', alt: 'Tracker connected to the fleet platform and phone app', image: '/images/hero/prod2.jpg' },
]

export const revalidate = 60

export default async function ProductsPage() {
  const [products, partners] = await Promise.all([getProducts(), getPartners()])
  return (
    <>
      <HeroSlideshow slides={slides} />
      <section className="section relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-electric/10 blur-3xl" />
        <div className="container-page relative">
          <div className="mb-10 grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-purple uppercase">Our catalogue</p>
              <h2 className="mt-2 text-3xl font-bold md:text-5xl">
                Products &amp; <span className="text-grad-light">Services</span>
              </h2>
            </div>
            <p className="text-deep/75 lg:pb-2">
              Genuine devices from Teltonika and Jimi IoT, plus the services that make them work: installation, fuel setup, training
              and support. Pick a category or search for what you need.
            </p>
          </div>
          {/* Suspense is needed because the filters read the address bar */}
          {/* data-no-reveal: no scroll animation here, the catalogue is filled in after the page loads */}
          <div data-no-reveal>
            <Suspense>
              <ProductCatalog products={products} partners={partners} />
            </Suspense>
          </div>
        </div>
      </section>

      {/* why buy from us */}
      <section className="section relative overflow-hidden bg-deep text-white">
        <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-orange/15 blur-3xl" />
        <div className="container-page relative">
          <p className="text-xs font-semibold tracking-[0.2em] text-electric uppercase">Every device comes with</p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">
            More than a box: <span className="text-grad">a working solution</span>
          </h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'Genuine partner devices', text: 'Original Teltonika and Jimi IoT hardware, supplied through our partnerships.' },
              { title: 'Professional installation', text: 'Fitted and configured by our technicians, with minimal downtime.' },
              { title: 'Warranty handled locally', text: 'Manufacturer-backed warranty and service, managed through us in Ghana.' },
              { title: 'Ready for Radar 360', text: 'Every device connects to our platform, so you see it all on one screen.' },
            ].map((b, n) => (
              <li key={b.title} className="tile-fun rounded-2xl border border-white/10 bg-white/[0.05] p-6 [--hover-bg:rgb(255_255_255/0.1)]">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-orange-dark to-orange text-sm font-bold text-white shadow-lg shadow-orange/30" aria-hidden>
                  {String(n + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 text-lg font-bold">{b.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* request a product that is not in the catalogue */}
      <section id="request-a-product" className="section relative overflow-hidden bg-lav">
        <div aria-hidden className="pointer-events-none absolute -top-32 -right-24 h-96 w-96 rounded-full bg-electric/10 blur-3xl" />
        <div className="container-page relative grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-purple uppercase">Can&apos;t find it?</p>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">
              Still searching for the right solution? <span className="text-grad-light">Talk to us today.</span>
            </h2>
            <p className="mt-4 text-deep/75">
              Our partners make far more devices, sensors and accessories than we show here. Tell us what you need and we will
              check availability, price and delivery for you.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-deep/80">
              {[
                'Other Teltonika and Jimi IoT models and accessories',
                'Sensors, cameras, relays and driver ID readers',
                'A setup for a special vehicle, site or project',
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-orange text-[11px] font-bold text-white" aria-hidden>
                    ✓
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-[#d5dde8] bg-white p-6 shadow-xl shadow-deep/5 md:p-8">
            <ProductRequestForm />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
