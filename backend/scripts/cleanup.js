// Brings an existing database in line with the website:
//  - deletes the partners we no longer work with (Targa, Lytx, Powerfleet),
//    together with their products and platforms
//  - removes the maker's name from product names ("Jimi IoT VL802" becomes "VL802")
//  - adds anything new (such as Wialon) by running the seed afterwards
//
// Stop the backend first (Ctrl + C), then run:   npm run cleanup
// Deleting cannot be undone, so it lists what it will delete and asks you to type "yes".
'use strict';

const readline = require('node:readline/promises');
const { createStrapi, compileStrapi } = require('@strapi/strapi');

const RETIRED = ['targa-telematics', 'lytx', 'powerfleet'];
const withoutBrand = (name) => {
  const n = name.replace(/^(Jimi IoT|Jimi|Teltonika|Concox)\s+/i, '')
  return n.charAt(0).toUpperCase() + n.slice(1)
};

async function main() {
  const app = await createStrapi(await compileStrapi()).load();
  app.log.level = 'error';
  const docs = (uid) => app.documents(uid);

  // 1. what belongs to retired partners
  const partners = await docs('api::partner.partner').findMany({ filters: { slug: { $in: RETIRED } }, status: 'draft' });
  const ids = partners.map((p) => p.documentId);
  const products = ids.length
    ? await docs('api::product.product').findMany({ filters: { partner: { documentId: { $in: ids } } }, status: 'draft' })
    : [];
  const platforms = ids.length
    ? await docs('api::platform.platform').findMany({ filters: { partner: { documentId: { $in: ids } } }, status: 'draft' })
    : [];

  console.log('\nWill DELETE:');
  console.log('  Partners: ', partners.map((p) => p.name).join(', ') || 'none');
  console.log('  Products: ', products.map((p) => p.name).join(', ') || 'none');
  console.log('  Platforms:', platforms.map((p) => p.name).join(', ') || 'none');

  // 2. product names to shorten
  const all = await docs('api::product.product').findMany({ status: 'draft', limit: 500 });
  const renames = all
    .filter((p) => !products.some((x) => x.documentId === p.documentId))
    .map((p) => ({ p, name: withoutBrand(p.name) }))
    .filter(({ p, name }) => name !== p.name);
  console.log('\nWill RENAME:');
  for (const { p, name } of renames) console.log(`  ${p.name}  ->  ${name}`);
  if (!renames.length) console.log('  nothing');

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const answer = (await rl.question('\nType "yes" to go ahead: ')).trim().toLowerCase();
  rl.close();
  if (answer !== 'yes') {
    console.log('Stopped. Nothing was changed.');
    await app.destroy();
    process.exit(0);
  }

  for (const p of [...platforms, ...products, ...partners]) {
    const uid = platforms.includes(p) ? 'api::platform.platform' : products.includes(p) ? 'api::product.product' : 'api::partner.partner';
    await docs(uid).delete({ documentId: p.documentId });
  }
  for (const { p, name } of renames) {
    await docs('api::product.product').update({ documentId: p.documentId, data: { name } });
    // keep the live version in step with the edit
    await docs('api::product.product').publish({ documentId: p.documentId });
  }

  console.log('\nDone. Now run "npm run seed" to add Wialon and anything else that is new.');
  await app.destroy();
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
