import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'

import { QuoteRequestForm } from '@/components/forms/QuoteRequestForm'
import { ProductCard } from '@/components/products/ProductCard'
import { ProductImage } from '@/components/products/ProductImage'
import { ProductInAction } from '@/components/products/ProductInAction'
import { getProductUses } from '@/data/productUses'
import { getProduct, getProducts } from '@/lib/content'

type Props = { params: Promise<{ slug: string }> }

export const revalidate = 60

export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct((await params).slug)
  if (!product) return {}
  const image = product.photo || product.image
  return {
    title: product.name,
    description: product.summary,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { title: product.name, description: product.summary, images: image ? [image] : undefined },
  }
}

export default async function ProductDetailsPage({ params }: Props) {
  const product = await getProduct((await params).slug)
  if (!product) notFound()
  // Radar 360 is a platform, so it has its own page
  if (product.href) permanentRedirect(product.href)
  const isService = product.category === 'Services'
  const products = await getProducts()
  const related = products.filter((p) => p.slug !== product.slug && p.category === product.category).slice(0, 3)

  return (
    <>
      <section className="section">
        <div className="container-page">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-deep/70">
            <Link href="/products" className="hover:text-purple">
              Products &amp; Services
            </Link>{' '}
            / <span className="text-deep">{product.name}</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-2">
            <ProductImage product={product} className="h-80 md:h-[420px]" sizes="(max-width: 1024px) 100vw, 50vw" />
            <div>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-lav px-3 py-1 font-semibold text-purple">{product.category}</span>
              </div>
              <h1 className="mt-4 text-3xl font-bold md:text-4xl">{product.name}</h1>
              <p className="mt-3 text-lg text-deep/80">{product.summary}</p>
              <h2 className="mt-8 mb-3 font-bold">{isService ? 'What is included' : 'Key features'}</h2>
              <ul className="grid gap-2 sm:grid-cols-2">
                {product.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <span className="h-2 w-2 rounded-full bg-electric" aria-hidden /> {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ProductInAction name={product.name} uses={getProductUses(product.slug, product.category)} />

      {related.length > 0 && (
        <section className="section bg-lav">
          <div className="container-page">
            <h2 className="mb-8 text-2xl font-bold">{isService ? 'Other services' : 'Similar products'}</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="quote" className="section scroll-mt-24">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-purple uppercase">Request a quote</p>
            <h2 className="mt-2 text-2xl font-bold md:text-3xl">Get a price for {isService ? product.name.toLowerCase() : `the ${product.name}`}</h2>
            <p className="mt-3 text-deep/80">
              Tell us how many vehicles or assets you want to cover. Our team will reply with a quote, including
              installation and the platform subscription.
            </p>
          </div>
          <div className="rounded-2xl border border-lav bg-white p-6 shadow-xl shadow-deep/5 md:p-8">
            <QuoteRequestForm product={product.name} />
          </div>
        </div>
      </section>
    </>
  )
}
