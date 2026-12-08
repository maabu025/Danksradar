import Image from 'next/image'

import type { ProductUse } from '@/data/productUses'

type Props = { name: string; uses: ProductUse[] }

// Pictures of the product being used in real life, shown on each product page
export function ProductInAction({ name, uses }: Props) {
  if (uses.length === 0) return null
  return (
    <section className="section">
      <div className="container-page">
        <p className="text-xs font-semibold tracking-[0.2em] text-purple uppercase">In action</p>
        <h2 className="mt-2 text-2xl font-bold md:text-3xl">How customers use the {name}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {uses.map((u) => (
            <figure key={u.title} className="card-fun overflow-hidden rounded-2xl border border-lav bg-white">
              <div className="img-loading relative h-56 overflow-hidden">
                <Image
                  src={u.image}
                  alt={u.title}
                  fill
                  quality={70}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="p-5">
                <h3 className="font-bold">{u.title}</h3>
                <p className="mt-1 text-sm text-deep/75">{u.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
