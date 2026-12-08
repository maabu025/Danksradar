import Image from 'next/image'

import { Highlight } from './Highlight'

type Props = { eyebrow?: string; title: string; highlight?: string; text?: string; image?: string }

/** Dark banner for inner pages, matching the About, Solutions and Products heroes */
export function PageHero({ eyebrow, title, highlight, text, image }: Props) {
  return (
    <section className="relative overflow-hidden bg-deep text-white">
      {image && <Image src={image} alt="" fill priority className="object-cover object-right" sizes="100vw" />}
      <div className="absolute inset-0 bg-gradient-to-r from-deep via-deep/85 to-deep/30" />
      <div aria-hidden className="absolute -top-24 right-[10%] h-80 w-80 animate-[float-glow_10s_ease-in-out_infinite] rounded-full bg-purple/40 blur-3xl" />
      <div aria-hidden className="absolute bottom-0 left-[5%] h-64 w-64 animate-[float-glow_13s_ease-in-out_infinite_reverse] rounded-full bg-electric/25 blur-3xl" />
      <div className="container-page relative py-16 md:py-24">
        {eyebrow && <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-electric uppercase">{eyebrow}</p>}
        <h1 className="max-w-4xl text-4xl leading-tight font-bold md:text-6xl">
          <Highlight text={title} highlight={highlight} dark />
        </h1>
        {text && <p className="mt-5 max-w-3xl text-lg text-lav">{text}</p>}
      </div>
    </section>
  )
}
