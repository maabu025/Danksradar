// Fills an empty database with the starter categories, partners, products and platforms.
// Run once after the first start:   npm run seed
// Running it again skips anything that already exists.
// To refresh the wording of existing products as well (names, summaries, features), run:   npm run seed:update
'use strict';

const { createStrapi, compileStrapi } = require('@strapi/strapi');

const categories = ['GPS trackers', 'AI dashcams', 'Asset trackers', 'Fleet software'];

// TODO: confirm partnership levels with management
const partners = [
  { name: 'Teltonika', slug: 'teltonika', level: 'authorised_distributor', summary: 'Reliable GPS tracking hardware for every vehicle.', website: 'https://teltonika-gps.com', sortOrder: 1 },
  { name: 'Jimi IoT', slug: 'jimi-iot', level: 'strategic_partner', darkLogoBg: true, summary: 'GPS trackers, AI dashcams and the Tracksolid platform.', website: 'https://www.jimiiot.com', sortOrder: 2 },
  { name: 'Wialon', slug: 'wialon', level: 'technology_partner', summary: 'Fleet management software that works with almost any GPS tracker.', website: 'https://wialon.com', sortOrder: 3 },
];

// Product names are shown without the maker's name (e.g. 'VL802', not 'Jimi IoT VL802')
const products = [
  { name: 'VL802', slug: 'jimi-vl802', partner: 'jimi-iot', category: 'GPS trackers', summary: 'Advanced 4G fleet tracker with two-way communication, event alerts and RS485/I/O support.', features: ['4G LTE with GSM fallback', 'Two-way communication', 'Panic button', 'Remote fuel/power cut-off', 'Bluetooth accessories', 'GNSS/LTE jamming detection'] },
  { name: 'JC400', slug: 'jimi-jc400', partner: 'jimi-iot', category: 'AI dashcams', summary: 'Connected dashcam with live video and event recording.', features: ['Live video', 'Event recording', 'GPS location', 'Works with Tracksolid'] },
  { name: 'FMC130', slug: 'teltonika-fmc130', partner: 'teltonika', category: 'GPS trackers', summary: 'Advanced 4G tracker with flexible inputs and CAN adapter support.', features: ['4G LTE Cat 1', 'Remote engine blocking', 'Fuel, odometer and RPM via CAN adapter', 'Impulse input for fuel flow meters'] },
  { name: 'Asset tracker', slug: 'jimi-asset-tracker', partner: 'jimi-iot', category: 'Asset trackers', summary: 'Long-battery tracker for trailers, containers and goods.', features: ['Long battery life', 'Magnetic mount', 'Movement alerts'] },
  { name: 'VL103M', slug: 'jimi-vl103m', partner: 'jimi-iot', category: 'GPS trackers', summary: 'Compact 4G tracker for cars, vans and motorbikes.', features: ['4G connectivity', 'Live tracking', 'Easy installation'] },
  { name: 'GT06N', slug: 'jimi-gt06n', partner: 'jimi-iot', category: 'GPS trackers', summary: 'Reliable vehicle tracker with ignition status, panic button and remote cut-off.', features: ['Remote fuel/power cut-off', 'Panic button', 'Ignition (ACC) detection', 'Event alerts'] },
  { name: 'JC450', slug: 'jimi-jc450', partner: 'jimi-iot', category: 'AI dashcams', summary: '4G AI dashcam for commercial vehicles that records up to 5 cameras.', features: ['Up to 5-channel recording', 'ADAS and driver monitoring (DMS)', 'Event and SOS video upload', 'Vehicle immobilisation', 'Up to 512GB storage'] },
  { name: 'JC371', slug: 'jimi-jc371', partner: 'jimi-iot', category: 'AI dashcams', summary: 'Multi-channel AI dashcam for commercial vehicles: up to three 1080P cameras with ADAS and driver monitoring.', features: ['Up to 3 cameras in 1080P', 'ADAS: forward collision, headway, lane and pedestrian warnings', 'Driver monitoring: fatigue, phone use, smoking and seatbelt (optional)', 'Face ID driver recognition (optional)', '128GB built-in storage, plus up to 512GB card', 'Remote immobilisation and panic button'] },
  { name: 'JC170', slug: 'jimi-jc170', partner: 'jimi-iot', category: 'AI dashcams', summary: 'Compact AI camera that watches driver attentiveness and gives audible alerts. Pairs with the VL802 tracker.', features: ['Driver monitoring (DMS)', 'Fatigue and distraction alerts', 'Infrared night vision', 'Works with VL802'] },
  { name: 'JC181', slug: 'jimi-jc181', partner: 'jimi-iot', category: 'AI dashcams', summary: 'Compact dual-channel dashcam for light vehicles, with 4G, GPS tracking and live streaming.', features: ['Dual-channel recording', 'Live streaming and playback', 'Built-in GPS logger', 'Remote immobilisation', 'Panic button'] },
  { name: 'AT4', slug: 'jimi-at4', partner: 'jimi-iot', category: 'Asset trackers', summary: 'Battery tracker with magnet mount for trailers and cargo.', features: ['Long battery life', 'Magnetic mount', 'Movement alerts'] },
  { name: 'Tracksolid Pro', slug: 'jimi-tracksolid-pro', partner: 'jimi-iot', category: 'Fleet software', summary: 'Web and mobile platform for Jimi IoT devices.', features: ['Live map', 'Video playback', 'Reports and alerts'] },
  { name: 'FMB920', slug: 'teltonika-fmb920', partner: 'teltonika', category: 'GPS trackers', summary: 'One of the most popular compact trackers, for basic tracking of cars and light vehicles.', features: ['Slim 12 mm design', 'Eco-driving scenario', 'Remote engine blocking', 'Live tracking'] },
  { name: 'FMB120', slug: 'teltonika-fmb120', partner: 'teltonika', category: 'GPS trackers', summary: 'Tracker with inputs for sensors and accessories.', features: ['Digital and analogue inputs', 'Live tracking', 'Backup battery'] },
  { name: 'FMC003', slug: 'teltonika-fmc003', partner: 'teltonika', category: 'GPS trackers', summary: 'Plug-and-play 4G tracker that reads real odometer and fuel data from the OBD port.', features: ['Plugs into the OBD-II port', 'Real odometer and fuel level', 'Supported vehicle list', '4G LTE'] },
  { name: 'TAT100', slug: 'teltonika-tat100', partner: 'teltonika', category: 'Asset trackers', summary: 'Battery-powered asset tracker in a waterproof IP68 case, also used as a backup tracker.', features: ['Waterproof IP68 casing', 'Up to 5 years as a backup tracker', 'Periodic location reports', 'Pairs with Teltonika vehicle trackers'] },
  { name: 'DualCam', slug: 'teltonika-dualcam', partner: 'teltonika', category: 'AI dashcams', summary: 'Road and in-cabin cameras that add video and photo evidence to Teltonika trackers.', features: ['Front road and rear cabin cameras', 'Photos and video before and after events', 'Sent automatically or on request', 'Works with Teltonika trackers'] },
];

// Partner platforms (not shown on the Management Platforms page any more, which now features Radar 360)
const platforms = [
  { name: 'Tracksolid', slug: 'tracksolid', partner: 'jimi-iot', summary: 'Track vehicles, watch live video and get alerts from one dashboard.', features: ['Live map', 'Video playback', 'Geofence alerts', 'Mobile app'] },
  { name: 'Wialon', slug: 'wialon', partner: 'wialon', summary: 'One platform for mixed fleets, whatever tracker brands you use.', features: ['Live tracking', 'Fuel and maintenance', 'Driver behaviour', 'Mobile app'] },
];

const slugify = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const UPDATE = process.argv.includes('--update');

async function upsert(app, uid, slug, data, publish, refresh = []) {
  const existing = await app.documents(uid).findFirst({ filters: { slug } });
  if (existing) {
    if (UPDATE && refresh.length) {
      const changes = Object.fromEntries(refresh.map((k) => [k, data[k]]));
      await app.documents(uid).update({ documentId: existing.documentId, data: changes });
      if (publish) await app.documents(uid).publish({ documentId: existing.documentId });
    }
    return existing;
  }
  return app.documents(uid).create({ data: { ...data, slug }, ...(publish ? { status: 'published' } : {}) });
}

async function main() {
  const app = await createStrapi(await compileStrapi()).load();
  app.log.level = 'error';

  const cat = {};
  for (const name of categories) cat[name] = await upsert(app, 'api::category.category', slugify(name), { name }, false);

  const par = {};
  for (const p of partners) par[p.slug] = await upsert(app, 'api::partner.partner', p.slug, p, true);

  const prod = {};
  for (const p of products) {
    prod[p.slug] = await upsert(
      app,
      'api::product.product',
      p.slug,
      { ...p, partner: par[p.partner].documentId, category: cat[p.category].documentId },
      true,
      ['name', 'summary', 'features']
    );
  }

  for (const p of platforms) {
    const linked = products.filter((x) => x.partner === p.partner).map((x) => prod[x.slug].documentId);
    await upsert(app, 'api::platform.platform', p.slug, { ...p, partner: par[p.partner].documentId, products: linked }, true);
  }

  // Contact details from the company profile. Fills in a new database, or replaces the old placeholders.
  const contact = {
    phone: '+233 54 077 0102',
    email: 'sales@danksradar.com',
    address: 'House No. A0-155-3621, New Baakoyeden, Obuasi, Ghana',
    whatsapp: '233540770102', // TODO: confirm the WhatsApp number
  };
  const settings = await app.documents('api::site-setting.site-setting').findFirst();
  if (!settings) {
    await app.documents('api::site-setting.site-setting').create({ data: { ...contact, stats: [] } });
  } else if (!settings.phone || /000 0000/.test(settings.phone)) {
    await app.documents('api::site-setting.site-setting').update({ documentId: settings.documentId, data: contact });
  }

  console.log('Seed done: categories, partners, products, platforms and site settings are in the database.');
  await app.destroy();
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
