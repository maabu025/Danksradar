import type { Platform } from '@/types'

// Teltonika supplies hardware only, so it has no platform here.
export const platforms: Platform[] = [
  {
    slug: 'tracksolid',
    image: '/images/platforms/tracksolid-platform.jpg',
    name: 'Tracksolid',
    partner: 'jimi-iot',
    summary: 'Track vehicles, watch live video and get alerts from one dashboard.',
    features: ['Live map', 'Video playback', 'Geofence alerts', 'Mobile app'],
  },
  {
    slug: 'wialon',
    image: '/images/solutions/fleet.jpg',
    name: 'Wialon',
    partner: 'wialon',
    summary: 'One platform for mixed fleets, whatever tracker brands you use.',
    features: ['Live tracking', 'Fuel and maintenance', 'Driver behaviour', 'Mobile app'],
  },
]
