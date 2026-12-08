import Image from 'next/image'
import Link from 'next/link'

type Props = { onDark?: boolean; className?: string }

// The "Danksradar" logo (no app icon), always the white-background version.
// On dark backgrounds the pair sits on a white pill so the dark text stays readable.
export function Logo({ onDark = false, className = '' }: Props) {
  return (
    <Link
      href="/"
      aria-label="Danksradar home"
      className={`group inline-flex shrink-0 origin-left items-center gap-2 transition-transform duration-300 hover:scale-105 ${onDark ? 'rounded-2xl bg-white px-4 py-2.5 shadow-lg shadow-black/20' : ''} ${className}`}
    >
      <Image
        src="/logos/danksradar-logo-on-white-v5.png"
        alt="Danksradar"
        width={1000}
        height={119}
        priority
        className="h-auto w-[190px] md:w-[250px]"
      />
    </Link>
  )
}
