import type { Partner } from '@/types'

// TODO: confirm each partnership level with management.
// Stats, highlights and the About text come from each partner's public figures (2022–2026), the Teltonika 2026
// and Jimi IoT 2026 product catalogues, and the company milestones summary. Re-check them before launch.
// The order here is the order on the website (Partners page, menus and home page).
export const partners: Partner[] = [
  {
    slug: 'teltonika',
    name: 'Teltonika',
    logo: '/logos/partners/teltonika-logo.png',
    level: 'Authorised distributor',
    summary: 'Reliable GPS tracking hardware for every vehicle.',
    website: 'https://teltonika-gps.com',
    image: '/images/families/teltonika.jpg',
    stats: [
      { value: '50M+', label: 'devices manufactured' },
      { value: '#1', label: 'GPS maker on Wialon, 4 years running' },
    ],
    highlights: [
      'Designed and manufactured in-house in Lithuania',
      'Trackers for cars, trucks, assets and e-mobility',
      'Devices known to keep working for 10+ years',
    ],
    about: [
      'Teltonika is a Lithuanian technology group that designs, develops and manufactures Internet of Things devices. It was founded in 1998 in Vilnius by engineer Arvydas Paukštys, starting in a small dormitory room, and soon released its first GPS tracking device.',
      'Today the Teltonika IoT Group has specialised divisions for Telematics, Networks, EMS and Telemedic, offices in 27 countries, and more than 50 million devices manufactured. Its telematics devices are used for fleet and asset management in over 150 countries.',
      'Teltonika designs and manufactures its devices in-house in Lithuania, which lets it offer trackers that are affordable, reliable and built to last. Its latest FT platform adds features such as dead reckoning, which keeps tracking vehicles in tunnels and underground car parks where GPS drops out.',
    ],
    facts: [
      { label: 'Founded', value: '1998' },
      { label: 'Headquarters', value: 'Vilnius, Lithuania' },
      { label: 'Devices manufactured', value: '50M+' },
      { label: 'Countries served', value: '150+' },
    ],
    offerings: [
      { icon: 'car', title: 'Vehicle trackers', text: 'GPS trackers for cars, vans, trucks and buses, with inputs for sensors and accessories.' },
      { icon: 'box', title: 'Asset trackers', text: 'Battery-powered trackers for trailers, containers and equipment without their own power.' },
      { icon: 'video', title: 'Video telematics', text: 'Camera solutions that add video evidence to tracking data.' },
      { icon: 'pin', title: 'E-mobility and car sharing', text: 'Trackers for scooters, bikes, rental cars and shared vehicles.' },
    ],
    milestones: [
      { year: '1998', text: 'Founded in Vilnius by Arvydas Paukštys, and releases its first GPS tracking device' },
      { year: '2005–2007', text: 'Launches its first fleet management platform and its first cellular router' },
      { year: '2014–2019', text: 'Adds electronics manufacturing and becomes the Teltonika IoT Group' },
      { year: '2020–2022', text: 'Announces the Teltonika High-Tech Hill park and opens a €34M centre in Molėtai' },
      { year: '2021–2025', text: 'Enters EV charging, launches 5G routers and passes 50 million devices' },
    ],
    forCustomers: [
      'Proven, reliable hardware that works with most tracking platforms, so you stay free to choose the software that suits you',
      'Long-lasting devices mean fewer replacements and less downtime',
      'We install, configure and support every Teltonika device locally in Ghana',
    ],
  },
  {
    slug: 'jimi-iot',
    name: 'Jimi IoT',
    logo: '/logos/partners/jimi-iot-logo.png',
    darkLogoBg: true,
    level: 'Strategic partner',
    summary: 'GPS trackers, AI dashcams and the Tracksolid platform.',
    website: 'https://www.jimiiot.com',
    image: '/images/families/jimi-iot.jpg',
    stats: [
      { value: '180', label: 'countries supplied' },
      { value: '14%', label: 'global market share (Berg Insight, 2021)' },
    ],
    highlights: [
      'Named an IoT industry leader by Berg Insight',
      'Vehicle trackers, AI dashcams and asset trackers in one range',
      'Certified for markets worldwide, including CE and FCC',
    ],
    about: [
      'Jimi IoT is a high-tech IoT company headquartered in Shenzhen, China. Its manufacturing roots go back to Concox in 1999, and it set up its core location-based IoT business in Shenzhen in 2007.',
      'For over 20 years, Jimi has built AI video telematics, GPS trackers, safety wearables and cloud platforms. It ships over 8 million devices a year to 180 countries, from a 69,000 m² research and production campus in Huizhou and regional hubs in the USA, Brazil, India, the UAE and Saudi Arabia.',
      'Jimi devices connect to its own cloud, where more than 10 million devices are already online, so customers see tracking and live video together in one app.',
    ],
    facts: [
      { label: 'Established', value: '2007' },
      { label: 'Headquarters', value: 'Shenzhen, China' },
      { label: 'Countries', value: '180' },
      { label: 'Devices shipped a year', value: '8M+' },
    ],
    offerings: [
      { icon: 'car', title: 'GPS vehicle trackers', text: '4G trackers with live tracking and remote engine cut-off.' },
      { icon: 'video', title: 'AI dashcams', text: 'Connected dashcams with live video, event recording and driver alerts.' },
      { icon: 'box', title: 'Asset trackers', text: 'Compact battery trackers for cargo, equipment and valuables.' },
      { icon: 'chart', title: 'Tracksolid Pro', text: 'One platform and mobile app for tracking, video and alerts.' },
    ],
    milestones: [
      { year: '1999–2007', text: 'Manufacturing roots in Concox (1999); core IoT business set up in Shenzhen (2007)' },
      { year: '2015–2016', text: 'Shenzhen Jimi IoT Co., Ltd. formed, and a strategic partnership with China Mobile' },
      { year: '2017', text: 'Named a National High-Tech Enterprise, shipping over 5 million devices a year' },
      { year: '2020', text: 'Fully acquires Concox and passes 10 million devices on Jimi Cloud' },
      { year: '2023–2026', text: 'Opens its 69,000 m² Huizhou campus and reaches 180+ countries' },
    ],
    forCustomers: [
      'Trackers and AI dashcams on one platform, so tracking and video live in a single app',
      'A wide range of devices at prices that suit fleets of every size',
      'We set up Tracksolid Pro for you and train your team to use it',
    ],
  },
  {
    slug: 'wialon',
    name: 'Wialon',
    logo: '/logos/partners/wialon-logo.png',
    // TODO: confirm the partnership level
    level: 'Technology partner',
    summary: 'Fleet management software that works with almost any GPS tracker.',
    website: 'https://wialon.com',
    stats: [
      { value: '4M+', label: 'connected vehicles' },
      { value: '160+', label: 'countries' },
    ],
    highlights: [
      'Developed by Gurtam, with 20+ years in telematics',
      'Works with 4,100+ GPS device models, including Teltonika and Jimi IoT',
      'Tracking, fuel, driver and maintenance tools in one platform',
    ],
    about: [
      'Wialon is a fleet management platform developed by Gurtam, a software company founded in 2002. Gurtam is headquartered in Vilnius, Lithuania, with offices in Boston, Dubai and Tbilisi.',
      'Wialon is one of the largest telematics platforms in the world, with more than 4 million connected vehicles in over 160 countries, delivered through a network of over 2,700 partners.',
      'It works with more than 4,100 GPS device models, so businesses can run different tracker brands, including Teltonika and Jimi IoT, on one platform.',
    ],
    facts: [
      { label: 'Founded', value: '2002' },
      { label: 'Headquarters', value: 'Vilnius, Lithuania' },
      { label: 'Connected vehicles', value: '4M+' },
      { label: 'Countries', value: '160+' },
    ],
    offerings: [
      { icon: 'pin', title: 'Live tracking and reports', text: 'See every vehicle on the map, with trip history and detailed reports.' },
      { icon: 'drop', title: 'Fuel and maintenance', text: 'Track fuel use, spot theft and plan servicing on time.' },
      { icon: 'steering', title: 'Driver behaviour', text: 'Scores and alerts for speeding, harsh driving and idling.' },
      { icon: 'phone', title: 'Web and mobile apps', text: 'Manage the fleet from the office or on the go.' },
    ],
    milestones: [
      { year: '2002', text: 'Gurtam is founded' },
      { year: '2006', text: 'The first version of Wialon is released' },
      { year: '2016', text: '1 million units connected' },
      { year: '2024', text: '4 million vehicles connected in 160 countries' },
    ],
    forCustomers: [
      'One platform for a mixed fleet, whatever tracker brands you use',
      'Powerful reports for fuel, drivers and maintenance',
      'We connect your devices to Wialon and support you locally',
    ],
  },
]

export const getPartner = (slug: string) => partners.find((p) => p.slug === slug)
