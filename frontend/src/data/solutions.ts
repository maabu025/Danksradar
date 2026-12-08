import type { Solution } from '@/types'

// The 10 solutions from the Danksradar company profile.
// summary = one line for the cards; overview = the short summary on the Solutions page;
// points = the full list on each solution's own page (/solutions/<slug>);
// productCategories = which products to show on that page.
export const solutions: Solution[] = [
  {
    slug: 'fleet-tracking',
    overview:
      'See every vehicle live on a map, with trip history, instant alerts and automatic reports. Find out where the fleet is wasting time or money, and dispatch smarter.',
    productCategories: ['GPS trackers', 'Fleet software'],
    image: '/images/v2/sol-fleet-tracking.jpg',
    title: 'Fleet Tracking & Management',
    summary: 'Live GPS tracking, alerts, dashboards and reports.',
    icon: '🚚',
    points: [
      'Live GPS tracking with trip and route history, on any device',
      'Instant alerts you can configure, such as when a vehicle leaves a set zone or is used without authorisation',
      'Dispatch and routing support',
      'Custom dashboards and automatic usage and performance reports',
      'Insights that show where the fleet is wasting time or money and help guide decisions',
    ],
  },
  {
    slug: 'vehicle-security',
    overview:
      'Stop a stolen vehicle remotely and get it back faster. Jamming detection, driver ID, backup trackers and our 24/7 response centre add extra layers of protection.',
    productCategories: ['GPS trackers'],
    image: '/images/v2/gain-08-operator.jpg',
    title: 'Vehicle Security & Theft Response',
    summary: 'Remote immobilisation, recovery and 24/7 monitoring.',
    icon: '🔒',
    points: [
      'Remote immobilisation (stopping a vehicle remotely)',
      'Stolen-vehicle tracking and recovery support',
      'Detection of GPS jamming, with tracking that continues when the signal is lost',
      'Driver identification and authorisation',
      'Backup tracking devices as a second layer of protection',
      '24/7 monitoring and response centre',
      'Towing and tamper detection, and wireless key-fob immobilisation',
    ],
  },
  {
    slug: 'video-telematics',
    overview:
      'AI dashcams watch the road and the driver, and warn of fatigue, distraction and hazards in real time. Recorded video settles incidents and claims quickly.',
    productCategories: ['AI dashcams'],
    image: '/images/v2/sol-video-telematics.jpg',
    title: 'Video Telematics & AI Driver Safety',
    summary: 'AI dashcams that spot fatigue, distraction and hazards.',
    icon: '🎥',
    points: [
      'AI dashcams: road-facing, driver-facing and multi-camera set-ups for all-round visibility',
      'Driver monitoring that detects fatigue, distraction, phone use, smoking and unfastened seatbelts, with real-time alerts in the cab',
      'Driver-assistance (ADAS) warnings of hazards ahead',
      'Live video streaming and on-demand retrieval of footage',
      'Event video to settle incidents, insurance claims and disputes quickly, and to protect drivers against false accusations',
      'Options for every fleet size, from entry-level AI recorders to systems with five or more cameras, including side and rear views, for heavy vehicles',
    ],
  },
  {
    slug: 'driver-performance',
    overview:
      'Scorecards show who drives safely and who needs help, and structured coaching improves behaviour. Working hours and audit-ready records keep you compliant.',
    productCategories: ['AI dashcams', 'Fleet software'],
    image: '/images/v2/sol-driver-performance-v2.jpg',
    title: 'Driver Performance & Compliance',
    summary: 'Scorecards, coaching and audit-ready records.',
    icon: '🏅',
    points: [
      'Driver scorecards based on speeding, harsh braking and other risky driving, with recognition for top performers',
      'Structured coaching: drivers review minor events themselves; managers coach high-risk behaviour',
      'Monitoring of working hours and rest periods, including tachograph data where a tachograph is fitted',
      'Audit-ready compliance records that flag potential violations',
      'Risk-ranked event review, so managers spend their coaching time where risk is highest',
    ],
  },
  {
    slug: 'managed-monitoring',
    overview:
      'Our trained agents watch your fleet\'s safety and security events around the clock, step in when a driver shows signs of fatigue, and handle video review and coaching for you.',
    productCategories: ['AI dashcams'],
    image: '/images/v2/sol-managed-coaching.jpg',
    title: 'Managed Monitoring & Coaching Services',
    summary: 'Trained agents watching your fleet, 24/7.',
    icon: '🎧',
    points: [
      '24/7 monitoring of safety, security and compliance events by trained agents, with structured escalation',
      'Live intervention when signs of driver fatigue or distraction are detected',
      'Security alarm monitoring for panic alerts, power loss and tampering',
      'Professional video review and driver coaching',
      'Daily camera health checks, with faults logged and followed up',
    ],
  },
  {
    slug: 'fuel-maintenance',
    overview:
      'Track fuel use and catch theft, cut idling, and keep vehicles healthy with engine diagnostics, service alerts and digital inspections.',
    productCategories: ['GPS trackers', 'Fleet software'],
    image: '/images/profile/fuel-device.jpg',
    title: 'Fuel, Maintenance & Vehicle Health',
    summary: 'Stop fuel theft and keep every vehicle running.',
    icon: '⛽',
    points: [
      'Monitoring of fuel level, consumption and refuelling, with fuel-theft detection',
      'Idle-time and route analysis to cut fuel spend',
      'Engine diagnostics (fault codes, mileage, RPM, battery voltage, engine hours) for light vehicles (OBD port) and heavy vehicles (CAN/FMS data)',
      'Preventive maintenance schedules and service alerts',
      'Digital vehicle inspections with photos of defects',
      'Operating-cost tracking for each vehicle',
      'Carbon-emissions and ESG reporting',
    ],
  },
  {
    slug: 'asset-monitoring',
    overview:
      'Track trailers, containers, machinery and generators, even when they have no power of their own. Cold-chain sensors protect food and medicines in transit.',
    productCategories: ['Asset trackers'],
    image: '/images/v2/sol-asset-monitoring.jpg',
    title: 'Asset, Equipment & Cargo Monitoring',
    summary: 'Trailers, containers, machinery and cold-chain cargo.',
    icon: '📦',
    idealFor: ['Trailers', 'Containers', 'Generators', 'Heavy machinery', 'Cold-chain cargo'],
    points: [
      'Battery-powered trackers for assets without their own power, such as trailers, containers and equipment',
      'Monitoring of heavy machinery and construction and mining equipment',
      'Reports on trailer utilisation and availability',
      'Tracking of goods in transit',
      'Cold-chain monitoring: wireless temperature sensors, real-time alerts and automatic compliance logs for food, medicines and live animals',
      'Indoor tracking with Bluetooth beacons',
      'Solar-powered trackers for trailers, containers and chassis without a constant power source',
      'Rugged, tamper-resistant trackers with shock, light and temperature sensors for harsh, remote and long-term use',
      'Engine-hour, usage and fault alerts for generators, forklifts and other powered equipment, including alerts for unauthorised or after-hours use',
    ],
  },
  {
    slug: 'warehouse-safety',
    overview:
      'Make forklifts and warehouses safer with operator access control, pre-use checks, impact sensors and AI that warns operators of people in their path.',
    productCategories: [],
    image: '/images/v2/sol-warehouse-safety.jpg',
    title: 'Warehouse & Material-Handling Safety',
    summary: 'Safer forklifts, with AI pedestrian detection.',
    icon: '🏗️',
    points: [
      'Access control for forklifts and other industrial vehicles, with operator log-in by ID card or keypad',
      'Electronic pre-use safety checklists, configurable and in several languages',
      'Impact sensors that detect and report damage',
      'AI pedestrian detection that warns operators of people and vehicles in their path, with up to five alert zones and no wearables needed',
      'Video recorders for up to four cameras, including night vision, with event clips for impacts, speeding or unsafe behaviour',
      'LED safety lights that project a visible warning zone around forklifts, cranes and tow tractors',
    ],
  },
  {
    slug: 'specialised',
    overview:
      'Solutions for motorbikes and e-bikes, electric vehicles, car-sharing, usage-based insurance and lone-worker safety.',
    productCategories: ['GPS trackers'],
    image: '/images/v2/sol-specialised-v6.jpg',
    title: 'Specialised Solutions',
    summary: 'Two-wheelers, EVs, car-sharing, insurance and lone workers.',
    icon: '🏍️',
    points: [
      'Car-sharing platforms for corporate and public fleets',
      'Motorcycle and e-bike solutions with smart locks, accident detection and rider-behaviour monitoring',
      'Electric-vehicle and e-mobility monitoring, including battery status',
      'Insurance telematics: driving data for usage-based insurance and lower risk',
      'Personal and lone-worker safety trackers',
      'EV-readiness insights to plan the move to electric vehicles',
    ],
  },
  {
    slug: 'integration',
    overview:
      'Connect tracking data to your business systems with open APIs, and let us look after SIMs, device settings and firmware, all on one cloud platform.',
    productCategories: ['Fleet software'],
    image: '/images/v2/sol-integration.jpg',
    title: 'Integration, Connectivity & Device Management',
    summary: 'Open APIs, managed SIMs and one cloud platform.',
    icon: '🔗',
    note: 'Real-time features depend on mobile network coverage.',
    points: [
      'Open APIs and ready-made integrations with your existing business systems, such as fuel management',
      'Connected-car data taken directly from supported vehicle manufacturers',
      'Managed IoT SIM connectivity: activation, usage monitoring and data alerts',
      'Remote device configuration and over-the-air firmware updates',
      'Custom configurations and integrated solutions for special requirements',
      'A single cloud platform that brings together data from vehicles, equipment, warehouses, manufacturer systems and third-party apps',
      'Links to ERP, warehouse and transport management systems, with automated workflows',
      'Equipment data exchange through the AEMP 2.0 industry standard for mixed equipment fleets',
    ],
  },
]

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug)

// Pain points for the "Why Danksradar" strip on the home page.
// Each clip lives in /public/videos/why-us (swap in real footage with the same file names).
export const painPoints = [
  { problem: 'Where is my truck?', fix: 'Live map, every 10 seconds.', video: '/videos/why-us/truck.mp4', poster: '/videos/why-us/truck-poster.jpg' },
  { problem: 'Fuel keeps vanishing', fix: 'Fuel alerts the moment it drops.', video: '/videos/why-us/fuel.mp4', poster: '/videos/why-us/fuel-poster.jpg' },
  { problem: 'Risky driving', fix: 'AI dashcams flag it in real time.', video: '/videos/why-us/risky.mp4', poster: '/videos/why-us/risky-poster.jpg' },
  { problem: 'Stolen vehicle', fix: 'Remote cut-off and fast recovery.', video: '/videos/why-us/stolen.mp4', poster: '/videos/why-us/stolen-poster.jpg' },
]
