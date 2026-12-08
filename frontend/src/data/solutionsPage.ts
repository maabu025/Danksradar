// Wording for the Solutions page sections. Edit the text here.
// Pictures live in public/images/solutions-page/: real photos (photo-*.jpg) where we have them,
// drawn illustrations (problem-01.jpg … gain-08.jpg) for the rest.

/** 1. Problems our customers face (each one is fixed by the gain with the same number) */
export const painPoints = [
  { icon: 'car', image: '/images/solutions-page/photo-problem-01.jpg', title: 'Vehicles go missing', text: 'A stolen car or truck is hard to find, and every hour lowers the chance of getting it back.' },
  { icon: 'fuel', image: '/images/v2/problem-02-fuel-theft.jpg', title: 'Fuel disappears', text: 'Siphoning, padded receipts and long idling quietly drain the fuel budget.' },
  { icon: 'moon', image: '/images/v2/problem-03-after-hours.jpg', title: 'Unapproved trips', text: 'Company vehicles used at night, on weekends or for side jobs, without you knowing.' },
  { icon: 'gauge', image: '/images/v2/problem-04-dangerous-overtaking.jpg', title: 'Reckless driving', text: 'Speeding, harsh braking, fatigue and phone use lead to accidents and injuries.' },
  { icon: 'scale', image: '/images/v2/problem-05-accident-dispute.jpg', title: 'Disputed accidents', text: 'With no evidence, it is your word against theirs, and claims and premiums keep rising.' },
  { icon: 'wrench', image: '/images/v2/problem-06-breakdown.jpg', title: 'Breakdowns and downtime', text: 'Missed servicing and hidden faults keep vehicles off the road and cost money.' },
  { icon: 'box', image: '/images/v2/problem-07-cargo-diversion.jpg', title: 'Lost cargo and equipment', text: 'Trailers, containers and machines move without notice, and cold-chain goods spoil.' },
  { icon: 'eyeOff', image: '/images/v2/problem-08-working-blind.jpg', title: 'Working blind', text: 'No live picture of the fleet, endless calls asking "where is it?" and reports done by hand.' },
]

/** 2. What customers get from Danksradar */
export const gains = [
  { icon: 'shield', image: '/images/v2/gain-01-recovered.jpg', title: 'Stolen vehicles recovered fast', text: 'Instant alerts, remote engine stop and our 24/7 response centre on your side.' },
  { icon: 'drop', image: '/images/v2/gain-02-fuel-sensor-v2.jpg', title: 'Pay only for fuel you use', text: 'Fuel sensors flag sudden drops and siphoning, and idling reports show the waste.' },
  { icon: 'pin', image: '/images/v2/gain-03-every-trip.jpg', title: 'Every trip accounted for', text: 'Geofences and after-hours alerts tell you the moment a vehicle moves when it should not.' },
  { icon: 'steering', image: '/images/v2/gain-04-safer-drivers.jpg', title: 'Safer drivers, fewer accidents', text: 'AI dashcams warn drivers in the cab, and scorecards make coaching simple.' },
  { icon: 'video', image: '/images/v2/sol-driver-performance-v2.jpg', title: 'Video evidence that settles claims', text: 'Clear footage shows what really happened, protecting good drivers and lowering costs.' },
  { icon: 'heart', image: '/images/industries/serve-field-technician.jpg', title: 'More time on the road', text: 'Service reminders and engine health alerts catch problems before they become breakdowns.' },
  { icon: 'radar', image: '/images/v2/gain-07-cargo-port.jpg', title: 'Cargo and assets always in sight', text: 'Long-life battery trackers and temperature sensors guard what you carry and own.' },
  { icon: 'chart', image: '/images/v2/gain-08-operator.jpg', title: 'One live view of everything', text: 'Your whole fleet on one map and app, with automatic reports and live updates for your customers.' },
]

/** 4. The support suite */
export const supportFeatured = {
  icon: 'headset',
  title: '24/7 monitoring and response centre',
  text: 'Trained agents watch your fleet around the clock, respond to alarms and support the police with tracking and recovery.',
  image: '/images/v2/support-agent-centre.jpg',
}

export const supportSuite = [
  { icon: 'tools', title: 'Professional installation', text: 'Our technicians fit and configure every device with minimal downtime.' },
  { icon: 'cap', title: 'Training for your team', text: 'Managers and drivers learn the platform, alerts and reports from day one.' },
  { icon: 'chat', title: 'Helpdesk and reviews', text: 'A local team ready to help any day, plus regular performance reviews.' },
  { icon: 'badge', title: 'Manufacturer-backed warranty', text: 'Warranty and service from our partners, handled simply through us in Ghana.' },
  { icon: 'sim', title: 'Managed SIMs and devices', text: 'We look after connectivity, firmware and device health for you.' },
  { icon: 'phone', title: 'Web and mobile apps', text: 'See your vehicles from a dashboard in the office or your phone on the go.' },
  { icon: 'cards', title: 'Flexible ways to pay', text: 'Purchase, subscription or rental, depending on the solution.' },
  { icon: 'wrench', title: 'Maintenance and health checks', text: 'Regular checks keep every device online, with quick repairs or replacements when needed.' },
  { icon: 'chart', title: 'Custom reports', text: 'Reports shaped around how you run your fleet, sent to the right people automatically.' },
]
