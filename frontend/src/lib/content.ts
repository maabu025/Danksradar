// Loads the website's content from the backend (Strapi).
// If the backend is off or still empty, the built-in starter content in src/data is used,
// so the website always works.
import { partners as starterPartners } from '@/data/partners'
import { platforms as starterPlatforms } from '@/data/platforms'
import { radar360Product, products as starterProducts } from '@/data/products'
import { devicePhotos } from '@/data/devicePhotos'
import { site as starterSite } from '@/data/site'
import type { Partner, PartnerLevel, Platform, Product, ProductCategory } from '@/types'

import { API_URL, mediaUrl } from './api'

const REFRESH_SECONDS = 60 // changes in the admin panel appear on the site within a minute

type Media = { url?: string | null } | null | undefined

async function fromStrapi<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API_URL}/api/${path}`, {
      next: { revalidate: REFRESH_SECONDS },
      signal: AbortSignal.timeout(4000),
    })
    if (!res.ok) return null
    const json = (await res.json()) as { data?: T }
    return json.data ?? null
  } catch {
    return null // backend not running: fall back to starter content
  }
}

// ---------- partners ----------
// The partners we work with now; anything from other partners is hidden even if it is still in the database
const isCurrentPartner = (slug?: string) => starterPartners.some((p) => p.slug === slug)

const levels: Record<string, PartnerLevel> = {
  strategic_partner: 'Strategic partner',
  authorised_distributor: 'Authorised distributor',
  technology_partner: 'Technology partner',
}

type StrapiPartner = {
  name: string
  slug: string
  level: string
  summary: string
  website?: string | null
  darkLogoBg?: boolean | null
  logo?: Media
}

export async function getPartners(): Promise<Partner[]> {
  const data = await fromStrapi<StrapiPartner[]>('partners?populate[0]=logo&sort=sortOrder:asc&pagination[pageSize]=100')
  if (!data || data.length === 0) return starterPartners
  const fromDb: Partner[] = data.map((p) => {
    const starter = starterPartners.find((s) => s.slug === p.slug)
    return {
      slug: p.slug,
      name: p.name,
      level: levels[p.level] ?? 'Technology partner',
      summary: p.summary,
      website: p.website ?? '',
      darkLogoBg: p.darkLogoBg ?? starter?.darkLogoBg,
      logo: mediaUrl(p.logo?.url) ?? starter?.logo,
      image: starter?.image,
      stats: starter?.stats,
      highlights: starter?.highlights,
      about: starter?.about,
      facts: starter?.facts,
      offerings: starter?.offerings,
      milestones: starter?.milestones,
      forCustomers: starter?.forCustomers,
    }
  })
  // Partners listed in src/data/partners.ts but not yet added in the admin panel still show
  const missing = starterPartners.filter((s) => !fromDb.some((p) => p.slug === s.slug))
  // The order in src/data/partners.ts decides the order on the site; any others go at the end
  const rank = (slug: string) => {
    const i = starterPartners.findIndex((s) => s.slug === slug)
    return i === -1 ? starterPartners.length : i
  }
  // Only partners listed in src/data/partners.ts appear (old ones left in the database are hidden)
  return [...fromDb, ...missing].filter((p) => isCurrentPartner(p.slug)).sort((a, b) => rank(a.slug) - rank(b.slug))
}

export async function getPartner(slug: string): Promise<Partner | undefined> {
  return (await getPartners()).find((p) => p.slug === slug)
}

// ---------- products ----------
// Product names are shown without the maker's name (e.g. "Jimi IoT VL802" shows as "VL802")
const withoutBrand = (name: string) => {
  const n = name.replace(/^(Jimi IoT|Jimi|Teltonika|Concox)\s+/i, '')
  return n.charAt(0).toUpperCase() + n.slice(1)
}

type StrapiProduct = {
  name: string
  slug: string
  summary: string
  features?: string[] | null
  images?: { url: string }[] | null
  partner?: { slug: string; name: string } | null
  category?: { name: string } | null
}

export async function getProducts(): Promise<Product[]> {
  const data = await fromStrapi<StrapiProduct[]>(
    'products?populate[0]=partner&populate[1]=category&populate[2]=images&sort=sortOrder:asc&pagination[pageSize]=200',
  )
  if (!data || data.length === 0) return withRadar360(starterProducts)
  const list: Product[] = data.map((p) => {
    const starter = starterProducts.find((s) => s.slug === p.slug)
    return {
      slug: p.slug,
      name: withoutBrand(p.name),
      partner: p.partner?.slug ?? '',
      partnerName: p.partner?.name,
      category: (p.category?.name ?? 'GPS trackers') as ProductCategory,
      summary: p.summary,
      features: Array.isArray(p.features) ? p.features : [],
      // uploaded photo first, otherwise the illustration with the same slug
      image: mediaUrl(p.images?.[0]?.url) ?? starter?.image,
      // real device photo from public/images/products/devices (see src/data/devicePhotos.ts)
      photo: devicePhotos[p.slug],
    }
  })
  // Items in the website's built-in list that are not in the admin panel yet are still shown,
  // so new products and services appear without re-entering them in Strapi.
  const inStrapi = new Set(list.map((p) => p.slug))
  const missing = starterProducts.filter((p) => !inStrapi.has(p.slug))
  const shown = (p: Product) => isCurrentPartner(p.partner) || p.category === 'Services'
  return withRadar360([...list, ...missing].filter(shown))
}

/** Radar 360 takes Tracksolid Pro's place in the catalogue (or is added at the end) */
function withRadar360(list: Product[]): Product[] {
  const rest = list.filter((p) => p.slug !== 'radar-360')
  const i = rest.findIndex((p) => p.slug === 'jimi-tracksolid-pro')
  if (i === -1) return [...rest, radar360Product]
  return [...rest.slice(0, i), radar360Product, ...rest.slice(i + 1)]
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  return (await getProducts()).find((p) => p.slug === slug)
}

// ---------- platforms ----------
type StrapiPlatform = {
  name: string
  slug: string
  summary: string
  features?: string[] | null
  screenshot?: Media
  partner?: { slug: string; name: string } | null
}

export async function getPlatforms(): Promise<Platform[]> {
  const data = await fromStrapi<StrapiPlatform[]>('platforms?populate[0]=partner&populate[1]=screenshot&pagination[pageSize]=50')
  if (!data || data.length === 0) return starterPlatforms
  const list: Platform[] = data.map((p) => {
    const starter = starterPlatforms.find((s) => s.slug === p.slug)
    return {
      slug: p.slug,
      name: p.name,
      partner: p.partner?.slug ?? '',
      partnerName: p.partner?.name,
      summary: p.summary,
      features: Array.isArray(p.features) ? p.features : [],
      image: mediaUrl(p.screenshot?.url) ?? starter?.image,
    }
  })
  // keep current partners' platforms, and add new ones (such as Wialon) not yet in the admin panel
  const missing = starterPlatforms.filter((s) => !list.some((p) => p.slug === s.slug))
  return [...list, ...missing].filter((p) => isCurrentPartner(p.partner))
}

// ---------- contact details ----------
type StrapiSettings = { phone?: string | null; email?: string | null; address?: string | null; whatsapp?: string | null }

export async function getSiteSettings() {
  const s = await fromStrapi<StrapiSettings>('site-setting')
  // values still holding the old starter placeholders are ignored
  const real = (v?: string | null) => (v && !/000 0000|^0+$|233000000000|info@danksradar\.com|sales@danksradar\.com|^Obuasi, Ghana$/.test(v) ? v : undefined)
  return {
    ...starterSite,
    phone: real(s?.phone) || starterSite.phone,
    email: real(s?.email) || starterSite.email,
    address: real(s?.address) || starterSite.address,
    whatsapp: real(s?.whatsapp) || starterSite.whatsapp,
  }
}
