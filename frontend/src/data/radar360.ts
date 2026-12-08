// Radar 360: Danksradar's own management platform.
// TODO: confirm the feature list with the product team, and add real screenshots when the platform is ready
// (save them in public/images/platforms/ and show them in place of the drawn dashboard in Radar360.tsx).

export const radar360 = {
  name: 'Radar 360',
  tagline: 'Everything that moves, on one screen.',
  intro:
    'Radar 360 is our own fleet management platform, built by Danksradar for businesses in Ghana and West Africa. It brings tracking, video, fuel, drivers and reports together in one place, on the web and on your phone, backed by our local support team.',
  features: [
    { icon: 'pin', title: 'Live tracking and alerts', text: 'Every vehicle on one live map, with trip history, geofences and instant alerts.' },
    { icon: 'video', title: 'Video and AI events', text: 'See dashcam footage and AI safety events next to the vehicle that recorded them.' },
    { icon: 'drop', title: 'Fuel and maintenance', text: 'Catch fuel theft, cut idling and get reminders before services are due.' },
    { icon: 'steering', title: 'Driver scores', text: 'Clear scorecards for speeding, harsh driving and fatigue, ready for coaching.' },
    { icon: 'chart', title: 'Reports and dashboards', text: 'Automatic daily, weekly and monthly reports, sent straight to your inbox.' },
    { icon: 'phone', title: 'Web and mobile apps', text: 'Manage the fleet from the office or on the go, with alerts on your phone.' },
  ],
  benefits: ['Built and supported locally in Ghana', 'Set up and training included', 'One login for your whole fleet'],
}

// Content for the Radar 360 detail page (/management-platforms/radar-360).
// TODO: confirm these points with the product team before launch.
export const radar360Details = {
  why: [
    { icon: 'pin', title: 'See every vehicle, live', text: 'Know where each vehicle is, where it has been and what it is doing right now, without calling a single driver.' },
    { icon: 'shield', title: 'Act before losses happen', text: 'Instant alerts for theft, tampering, after-hours use and route changes, so you can respond in minutes, not days.' },
    { icon: 'drop', title: 'Cut fuel and running costs', text: 'Spot siphoning, long idling and wasted trips, and plan servicing before small faults become breakdowns.' },
    { icon: 'steering', title: 'Make every driver safer', text: 'Driver scores and AI video events show who needs coaching, and protect good drivers when something goes wrong.' },
    { icon: 'video', title: 'Prove what really happened', text: 'Trip history, video clips and exact times settle disputes with customers, insurers and the police quickly.' },
    { icon: 'chart', title: 'Spend less time on reports', text: 'Daily, weekly and monthly reports arrive in your inbox automatically, ready for management meetings.' },
  ],
  whenNeeded: [
    'You call drivers several times a day to ask where they are',
    'Fuel bills keep rising and you cannot explain why',
    'Vehicles are used at night, on weekends or for side jobs',
    'Accident claims turn into your word against theirs',
    'Your vehicles work across several sites, towns or regions',
    'Customers keep asking when their delivery will arrive',
    'You hand vehicles to drivers on work-and-pay or rental terms',
    'Reports are still put together by hand from logbooks',
  ],
  steps: [
    { icon: 'tools', title: 'We install', text: 'Our technicians fit GPS trackers, dashcams or fuel sensors to suit each vehicle, with minimal downtime.' },
    { icon: 'sim', title: 'It connects', text: 'Each device sends its data to Radar 360 over the mobile network. We look after the SIMs and device settings.' },
    { icon: 'phone', title: 'You take control', text: 'Log in on the web or your phone to watch the fleet, get alerts and download reports. We train your team.' },
  ],
  industries: [
    'Logistics and haulage',
    'Fuel tankers and oil and gas',
    'Mining and construction',
    'Ride-hailing and work-and-pay car owners',
    'Schools and passenger transport',
    'Insurance and vehicle finance',
    'Rental and leasing',
    'Corporate and government fleets',
  ],
  facts: [
    { label: 'Access', value: 'Web dashboard and mobile app' },
    { label: 'Works with', value: 'Teltonika and Jimi IoT devices we supply' },
    { label: 'Fleet size', value: 'From one vehicle to large fleets' },
    { label: 'Setup', value: 'Installation and team training included' },
    { label: 'Support', value: 'Local team in Ghana, plus optional 24/7 monitoring' },
    { label: 'Pricing', value: 'Quoted per vehicle, based on your fleet and needs' },
  ],
  problems: [
    { icon: 'eyeOff', problem: 'You never really know where your vehicles are', answer: 'Every vehicle on one live map, with full trip history for any day you choose.' },
    { icon: 'fuel', problem: 'Fuel keeps disappearing and nobody can explain it', answer: 'Fuel level graphs and instant drop alerts show exactly when and where fuel was lost.' },
    { icon: 'moon', problem: 'Vehicles are used at night, on weekends or for side jobs', answer: 'Geofences and after-hours alerts, with remote engine cut-off on supported devices.' },
    { icon: 'scale', problem: 'Accidents become your word against theirs', answer: 'Dashcam clips, speed and exact times give you clear evidence for insurers and the police.' },
    { icon: 'wrench', problem: 'Breakdowns arrive without warning', answer: 'Service reminders by distance or engine hours, and alerts for engine faults.' },
    { icon: 'chart', problem: 'Hours lost building reports from logbooks', answer: 'Trip, fuel, driver and cost reports created automatically and sent to your inbox.' },
  ],
  beforeAfter: [
    ['Calling drivers to ask where they are', 'Open the map and see every vehicle live'],
    ['Finding out about theft days later', 'An alert on your phone within moments'],
    ['Guessing why the fuel bill went up', 'A fuel report that shows every drop'],
    ['Arguing over who caused an accident', 'Video and data that settle it quickly'],
    ['Waiting for a vehicle to break down', 'Servicing planned before problems start'],
    ['Different apps for different devices', 'One platform for your whole fleet'],
  ],
  faqs: [
    { q: 'Do I need to buy new tracking devices?', a: 'Radar 360 works with the Teltonika and Jimi IoT devices we supply and install. If you already have trackers, tell us the models and we will check whether they can be connected.' },
    { q: 'Is it only for big companies?', a: 'No. It works just as well for one car on work-and-pay as for a fleet of hundreds of trucks. You only pay for the vehicles you track.' },
    { q: 'Can I use it on my phone?', a: 'Yes. You can follow your vehicles, receive alerts and check reports on your phone as well as on a computer.' },
    { q: 'Who helps us get started?', a: 'Our team in Ghana installs the devices, sets up your account and alerts, and trains your managers and drivers. We stay on hand for support afterwards.' },
  ],
}
