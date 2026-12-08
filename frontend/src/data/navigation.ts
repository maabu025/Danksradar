import type { NavItem } from '@/types'

// Main menu. Radar 360 (our platform) lives on the Solutions page;
// "Products & Services" is its own item.
export const navigation: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Solutions', href: '/solutions' },
  {
    label: 'Products & Services',
    href: '/products',
    menu: [
      {
        title: 'Products & Services',
        links: [
          { label: 'GPS trackers', href: '/products?category=GPS%20trackers' },
          { label: 'AI dashcams', href: '/products?category=AI%20dashcams' },
          { label: 'Asset trackers', href: '/products?category=Asset%20trackers' },
          { label: 'Personal trackers', href: '/products?category=Personal%20trackers' },
          { label: 'Sensors & accessories', href: '/products?category=Sensors%20%26%20accessories' },
          { label: 'Fleet software', href: '/products?category=Fleet%20software' },
          { label: 'Services', href: '/products?category=Services' },
          { label: 'View all products & services →', href: '/products' },
        ],
      },
    ],
  },
  {
    label: 'Partners',
    href: '/partners',
    menu: [
      {
        title: 'Our partners',
        links: [
          { label: 'Teltonika', href: '/partners/teltonika' },
          { label: 'Jimi IoT', href: '/partners/jimi-iot' },
          { label: 'Wialon', href: '/partners/wialon' },
        ],
      },
    ],
  },
  {
    label: 'About',
    href: '/about',
    menu: [
      {
        title: 'About',
        links: [
          { label: 'Who we are', href: '/about#who-we-are' },
          { label: 'Mission', href: '/about#mission' },
          { label: 'Vision', href: '/about#vision' },
        ],
      },
    ],
  },
  { label: 'Contact', href: '/contact' },
]
