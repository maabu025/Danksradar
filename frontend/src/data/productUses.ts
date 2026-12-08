import type { ProductCategory } from '@/types'

export type ProductUse = { image: string; title: string; text: string }

// "In action" pictures on each product page: how the product is used day to day.
// Every product gets the set for its category. To give one product its own pictures,
// add its slug to `usesBySlug` (TODO: swap in photos of our own installations when we have them).
const usesByCategory: Record<ProductCategory, ProductUse[]> = {
  'GPS trackers': [
    {
      image: '/images/profile/industries-trucks.jpg',
      title: 'Trucks and haulage',
      text: 'See every truck live, with routes, stops and speed for each trip.',
    },
    {
      image: '/images/profile/specialised-motorbike.jpg',
      title: 'Motorbikes and okadas',
      text: 'A small hidden tracker keeps delivery and hire bikes on the map.',
    },
    {
      image: '/images/solutions/theft.jpg',
      title: 'Stolen vehicle recovery',
      text: 'Cut the engine remotely and share the live location with the police.',
    },
  ],
  'AI dashcams': [
    {
      image: '/images/profile/video-driver.jpg',
      title: 'Settling accident claims',
      text: 'Recorded footage shows exactly what happened, so disputes end quickly.',
    },
    {
      image: '/images/solutions/video.jpg',
      title: 'Live view of the road',
      text: 'Watch the road and the cab live, and get an alert on risky events.',
    },
    {
      image: '/images/solutions/driver.jpg',
      title: 'Safer drivers',
      text: 'Driver scores for harsh braking, speeding and phone use help coaching.',
    },
  ],
  'Asset trackers': [
    {
      image: '/images/profile/asset-containers.jpg',
      title: 'Containers and cargo',
      text: 'Battery trackers follow containers from the port to the final yard.',
    },
    {
      image: '/images/profile/results-mining.jpg',
      title: 'Mining and heavy equipment',
      text: 'Know where every machine is on site and how long it has been working.',
    },
    {
      image: '/images/solutions/asset.jpg',
      title: 'Trailers and unpowered assets',
      text: 'Long battery life and alerts when a trailer moves when it should not.',
    },
  ],
  'Personal trackers': [
    {
      image: '/images/profile/security-agent.jpg',
      title: 'Security guards on patrol',
      text: 'A guard presses SOS and the control room sees exactly where they are.',
    },
    {
      image: '/images/v2/sol-managed-coaching.jpg',
      title: 'Field teams',
      text: 'Know where field staff are during the day and log their working hours.',
    },
    {
      image: '/images/industries/serve-mining.jpg',
      title: 'Lone workers on site',
      text: 'Alarm and no-movement alerts get help to a worker quickly.',
    },
  ],
  'Sensors & accessories': [
    {
      image: '/images/v2/gain-02-fuel-sensor.jpg',
      title: 'Fuel theft control',
      text: 'Fuel sensors show every refuel and every sudden drop in the tank.',
    },
    {
      image: '/images/v2/gain-07-cargo-port.jpg',
      title: 'Cargo and cold chain',
      text: 'Temperature sensors warn you when goods get too warm or too cold.',
    },
    {
      image: '/images/solutions/driver-compliance.jpg',
      title: 'Knowing who drove',
      text: 'Driver ID links every trip to the driver who logged in.',
    },
  ],
  // Services have no "in action" pictures
  Services: [],
  'Fleet software': [
    {
      image: '/images/solutions/fleet.jpg',
      title: 'The whole fleet on one map',
      text: 'Live positions, trips and alerts for every vehicle in one place.',
    },
    {
      image: '/images/profile/security-agent.jpg',
      title: 'Control room monitoring',
      text: 'Our team and yours can respond to alarms and incidents as they happen.',
    },
    {
      image: '/images/solutions/insurance.jpg',
      title: 'Reports and insurance',
      text: 'Driving data for reports, fuel savings and lower insurance premiums.',
    },
  ],
}

const usesBySlug: Record<string, ProductUse[]> = {}

export const getProductUses = (slug: string, category: ProductCategory) =>
  usesBySlug[slug] ?? usesByCategory[category] ?? []
