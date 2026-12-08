// Real photos of each device, keyed by product slug.
//
// To add a photo:
//   1. Get the official product photo from the partner (media kit, partner portal or their website).
//      A cut-out PNG on a transparent or white background looks best.
//   2. Save it in  public/images/products/devices/  named after the product slug,
//      e.g.  teltonika-fmb920.png
//   3. Add one line below, e.g.  'teltonika-fmb920': '/images/products/devices/teltonika-fmb920.png',
//
// Products without a line here keep showing their category illustration.
// Slugs: see src/data/products.ts.

const dir = '/images/products/devices'

export const devicePhotos: Record<string, string> = {
  'jimi-vl802': `${dir}/jimi-vl802.png`,
  'jimi-jc170': `${dir}/jimi-jc170.png`,
  'jimi-jc371': `${dir}/jimi-jc371.png`,
  'jimi-jc400': `${dir}/jimi-jc400.png`,
  'jimi-vl103m': `${dir}/jimi-vl103m.png`,
  'jimi-jc450': `${dir}/jimi-jc450.png`,
  'jimi-jc181': `${dir}/jimi-jc181.png`,
  'jimi-gt06n': `${dir}/jimi-gt06n.png`,
  'jimi-at4': `${dir}/jimi-at4.png`,
  'teltonika-fmc130': `${dir}/teltonika-fmc130.png`,
  'teltonika-fmb920': `${dir}/teltonika-fmb920.png`,
  'teltonika-fmb120': `${dir}/teltonika-fmb120.png`,
  'teltonika-fmc003': `${dir}/teltonika-fmc003.png`,
  'teltonika-tat100': `${dir}/teltonika-tat100-v2.png`,
  'teltonika-dualcam': `${dir}/teltonika-dualcam.png`,
  // Added from the Jimi IoT 2026 and Teltonika 2026 catalogues
  'jimi-vl103d': `${dir}/jimi-vl103d.png`,
  'jimi-vl106': `${dir}/jimi-vl106.png`,
  'jimi-vl141': `${dir}/jimi-vl141.png`,
  'jimi-vl149g': `${dir}/jimi-vl149g.png`,
  'jimi-vl863': `${dir}/jimi-vl863.png`,
  'jimi-vl505': `${dir}/jimi-vl505.png`,
  'jimi-jc451': `${dir}/jimi-jc451.png`,
  'jimi-jc261p': `${dir}/jimi-jc261p.png`,
  'jimi-jc400p': `${dir}/jimi-jc400p.png`,
  'jimi-ll309': `${dir}/jimi-ll309.png`,
  'jimi-ll303pro': `${dir}/jimi-ll303pro.png`,
  'jimi-ll705': `${dir}/jimi-ll705.png`,
  'jimi-ll702': `${dir}/jimi-ll702.png`,
  'jimi-pl200': `${dir}/jimi-pl200.png`,
  'jimi-kl100': `${dir}/jimi-kl100.png`,
  'jimi-kf201s': `${dir}/jimi-kf201s.png`,
  'jimi-kj280': `${dir}/jimi-kj280.png`,
  'teltonika-all-can300': `${dir}/teltonika-all-can300.png`,
  'teltonika-lv-can200': `${dir}/teltonika-lv-can200.png`,
  'teltonika-rfid-reader': `${dir}/teltonika-rfid-reader.png`,
  'teltonika-ibutton': `${dir}/teltonika-ibutton.png`,
  // Still needed: 'jimi-asset-tracker'
  // TODO: replace teltonika-fmb120 (edges cut off) and jimi-gt06n (small; its label says 4G, check it is the right model) with official photos
}
