'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useMemo, useState } from 'react'

import { categories } from '@/data/products'
import type { Partner, Product } from '@/types'

import { ProductCard } from './ProductCard'

/** Search bar, category chips with counts, then the product grid */
export function ProductCatalog({ products }: { products: Product[]; partners?: Partner[] }) {
  const params = useSearchParams()
  const router = useRouter()
  const [query, setQuery] = useState('')
  const category = params.get('category') ?? 'all'

  const setCategory = (value: string) => {
    const next = new URLSearchParams(params.toString())
    if (value === 'all') next.delete('category')
    else next.set('category', value)
    router.replace(`/products${next.size ? `?${next}` : ''}`, { scroll: false })
  }

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: products.length }
    for (const p of products) c[p.category] = (c[p.category] ?? 0) + 1
    return c
  }, [products])

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter(
      (p) =>
        (category === 'all' || p.category === category) &&
        (!q || `${p.name} ${p.summary} ${p.category} ${p.features.join(' ')}`.toLowerCase().includes(q)),
    )
  }, [products, query, category])

  return (
    <>
      {/* toolbar */}
      <div className="sticky top-20 z-20 -mx-2 mb-8 rounded-3xl border border-lav bg-white/85 p-3 shadow-lg shadow-deep/5 backdrop-blur-md md:p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <label className="relative block lg:w-80 lg:shrink-0">
            <span className="sr-only">Search products</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-deep/40" aria-hidden>
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="search"
              placeholder="Search trackers, dashcams, services…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-12 w-full rounded-full border border-deep/10 bg-[#f5f8fb] pr-5 pl-12 text-sm outline-none transition focus:border-purple focus:bg-white focus:ring-2 focus:ring-electric/30"
            />
          </label>

          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:pb-0" role="tablist" aria-label="Filter by category">
            {['all', ...categories].map((c) => {
              const active = c === category
              return (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(c)}
                  className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
                    active ? 'bg-deep text-white shadow-lg shadow-deep/25' : 'bg-[#f5f8fb] text-deep hover:-translate-y-0.5 hover:bg-lav'
                  }`}
                >
                  {c === 'all' ? 'All' : c}
                  <span className={`rounded-full px-2 py-0.5 text-xs tabular-nums ${active ? 'bg-orange text-white' : 'bg-white text-deep/60'}`}>
                    {counts[c] ?? 0}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <p className="mb-5 text-sm text-deep/60" aria-live="polite">
        Showing <span className="font-semibold text-deep">{shown.length}</span> {shown.length === 1 ? 'item' : 'items'}
        {category !== 'all' && (
          <>
            {' '}in <span className="font-semibold text-deep">{category}</span>
          </>
        )}
      </p>

      {shown.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {shown.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-deep/15 bg-[#f5f8fb] p-12 text-center">
          <p className="font-semibold">No products match.</p>
          <p className="mt-1 text-sm text-deep/60">Try another word, or pick a different category.</p>
          <a href="#request-a-product" className="mt-4 inline-block text-sm font-semibold text-orange hover:text-orange-dark">
            Can&apos;t find it? Request it from us →
          </a>
        </div>
      )}
    </>
  )
}
