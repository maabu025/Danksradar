import Link from 'next/link'

import type { Product } from '@/types'

import { ProductImage } from './ProductImage'

/** Product tile: device on a soft stage, category tag, name, summary, two key features */
export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={product.href ?? `/products/${product.slug}`}
      className="group card-fun flex h-full flex-col overflow-hidden rounded-3xl border border-lav bg-white shadow-sm"
    >
      <div className="relative p-3 pb-0">
        <ProductImage product={product} className="h-52 rounded-2xl" />
        <span className="absolute top-6 left-6 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-purple shadow-sm backdrop-blur">
          {product.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold leading-snug">{product.name}</h3>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-deep/75">{product.summary}</p>
        {product.features.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {product.features.slice(0, 2).map((f) => (
              <li key={f} className="rounded-full bg-[#f5f8fb] px-2.5 py-1 text-[11px] font-medium text-deep/70">
                {f}
              </li>
            ))}
          </ul>
        )}
        <span className="mt-5 inline-flex items-center gap-1.5 border-t border-lav pt-4 text-sm font-semibold text-orange-dark">
          View details
          <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
        </span>
      </div>
    </Link>
  )
}
