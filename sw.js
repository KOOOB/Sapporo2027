const CACHE = 'sapporo2027-v18'; // bump when photos, PDFs or index.html change
const TILES = 'sapporo2027-tiles';
const TILE_LIMIT = 400;

const KEYS = ['hotel', 'susukino', 'ganso', 'zoo', 'odori', 'tvtower', 'hachikyo', 'buddha', 'nijo', 'ichigen',
  'biei', 'shirahige', 'bluepond', 'ningle', 'takino', 'moiwa', 'hanamaru', 'mil', 'tanuki', 'milkmura',
  'jingisukan', 'kani'];
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
const PDFS = ['Confirmation_for_Booking_ID_%23_2045501999.pdf', 'GBBU5M-00-XJ620-Phimonphan.pdf',
  'GBBU5M-01-XJ621-Phimonphan.pdf', 'MD3HWZ-01-XJ621-Somphop.pdf', 'MFK4MD-00-XJ620-Somphop,%20Kham.pdf'].map(f => 'docs/' + f);
const PHOTOS = KEYS.flatMap(k => [1, 2, 3].map(n => `images/${k}/${n}.jpg`));
// Cross-origin assets the page needs; the fonts CSS files are handled separately (they point at woff2 files)
const REMOTE = [
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  'https://unpkg.com/leaflet@1.9.4/dist/images/layers.png',
  'https://unpkg.com/leaflet@1.9.4/dist/images/layers-2x.png',
  'https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@300;400;500;600;700;800&display=swap',
  'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block',
  'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1591814468924-caf88d1232e1?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=800&q=80',
  // optional side trips (Wikimedia Commons thumbnails)
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/%E5%8D%83%E6%AD%B3%E3%83%BB%E6%94%AF%E7%AC%8F%E6%B9%96%E6%B0%B7%E6%BF%A4%E3%81%BE%E3%81%A4%E3%82%8A2014%EF%BC%88Lake_Shikotsu_Ice_Festival_2014%EF%BC%89_-_panoramio_%281%29.jpg/500px-%E5%8D%83%E6%AD%B3%E3%83%BB%E6%94%AF%E7%AC%8F%E6%B9%96%E6%B0%B7%E6%BF%A4%E3%81%BE%E3%81%A4%E3%82%8A2014%EF%BC%88Lake_Shikotsu_Ice_Festival_2014%EF%BC%89_-_panoramio_%281%29.jpg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/%E5%8D%83%E6%AD%B3%E3%83%BB%E6%94%AF%E7%AC%8F%E6%B9%96%E6%B0%B7%E6%BF%A4%E3%81%BE%E3%81%A4%E3%82%8A%EF%BC%88Lake_Shikotsu_Ice_Festival%EF%BC%89_-_panoramio_%283%29.jpg/500px-%E5%8D%83%E6%AD%B3%E3%83%BB%E6%94%AF%E7%AC%8F%E6%B9%96%E6%B0%B7%E6%BF%A4%E3%81%BE%E3%81%A4%E3%82%8A%EF%BC%88Lake_Shikotsu_Ice_Festival%EF%BC%89_-_panoramio_%283%29.jpg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/%E5%8D%83%E6%AD%B3%E3%83%BB%E6%94%AF%E7%AC%8F%E6%B9%96%E6%B0%B7%E6%BF%A4%E3%81%BE%E3%81%A4%E3%82%8A%EF%BC%88Lake_Shikotsu_Ice_Festival%EF%BC%89_-_panoramio_%285%29.jpg/500px-%E5%8D%83%E6%AD%B3%E3%83%BB%E6%94%AF%E7%AC%8F%E6%B9%96%E6%B0%B7%E6%BF%A4%E3%81%BE%E3%81%A4%E3%82%8A%EF%BC%88Lake_Shikotsu_Ice_Festival%EF%BC%89_-_panoramio_%285%29.jpg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Jozankei_Onsen%2C_Sapporo%2C_Hokkaido_Prefecture%3B_January_2018_%2815%29.jpg/500px-Jozankei_Onsen%2C_Sapporo%2C_Hokkaido_Prefecture%3B_January_2018_%2815%29.jpg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Jozankei_Spa._%2839545815662%29.jpg/500px-Jozankei_Spa._%2839545815662%29.jpg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/TsukimiBashi2004-12.jpg/500px-TsukimiBashi2004-12.jpg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Glass_pyramid_in_Moerenuma_Park_202607a.jpg/500px-Glass_pyramid_in_Moerenuma_Park_202607a.jpg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Playmountain_in_Moerenuma_Park_202607.jpg/500px-Playmountain_in_Moerenuma_Park_202607.jpg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Glass_pyramid_in_Moerenuma_Park_202607b.jpg/500px-Glass_pyramid_in_Moerenuma_Park_202607b.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/5/5f/Hitsujigaoka-sheep.jpg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Sapporo_Hitsujigaoka_Observatiton_Hill_%28184517387%29.jpeg/500px-Sapporo_Hitsujigaoka_Observatiton_Hill_%28184517387%29.jpeg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Sapporo_Hitsujigaoka_Observatiton_Hill_%28184517395%29.jpeg/500px-Sapporo_Hitsujigaoka_Observatiton_Hill_%28184517395%29.jpeg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Jigokudani_%28Hell_Valley%29%2C_Noboribetsu_Onsen%2C_Hokkaido%2C_April_2023_08.jpg/500px-Jigokudani_%28Hell_Valley%29%2C_Noboribetsu_Onsen%2C_Hokkaido%2C_April_2023_08.jpg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Jigokudani_%28Hell_Valley%29%2C_Noboribetsu_Onsen%2C_Hokkaido%2C_April_2023_09.jpg/500px-Jigokudani_%28Hell_Valley%29%2C_Noboribetsu_Onsen%2C_Hokkaido%2C_April_2023_09.jpg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Jigokudani_%28Hell_Valley%29%2C_Noboribetsu_Onsen%2C_Hokkaido%2C_April_2023_14.jpg/500px-Jigokudani_%28Hell_Valley%29%2C_Noboribetsu_Onsen%2C_Hokkaido%2C_April_2023_14.jpg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Otaru-Tenguyama_20220625.jpg/500px-Otaru-Tenguyama_20220625.jpg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Otaru-Tenguyama_20220625_P3.jpg/500px-Otaru-Tenguyama_20220625_P3.jpg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Otaru_Tengu-yama_ski_resort_View.JPG/500px-Otaru_Tengu-yama_ski_resort_View.JPG',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/2010-02.mt_yotei.jpg/500px-2010-02.mt_yotei.jpg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Mount_Y%C5%8Dtei_and_Mount_Niseko-Annupuri.jpg/500px-Mount_Y%C5%8Dtei_and_Mount_Niseko-Annupuri.jpg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Mount_Y%C5%8Dtei_from_Niseko_Annupuri_%2833253188670%29.jpg/500px-Mount_Y%C5%8Dtei_from_Niseko_Annupuri_%2833253188670%29.jpg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/130922_Lake_Toya_Toyako_Hokkaido_Japan03s3.jpg/500px-130922_Lake_Toya_Toyako_Hokkaido_Japan03s3.jpg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Lake_Toya_20140807.jpg/500px-Lake_Toya_20140807.jpg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Toya-ko_by_trengarasu_in_Hokkaido.jpg/500px-Toya-ko_by_trengarasu_in_Hokkaido.jpg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Asahiyama_zoo_Penguin.jpg/500px-Asahiyama_zoo_Penguin.jpg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Asahiyama_zoo_Penguin_01.jpg/500px-Asahiyama_zoo_Penguin_01.jpg',
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Gentoo_Penguin_in_Asahiyama_Zoo.JPG/500px-Gentoo_Penguin_in_Asahiyama_Zoo.JPG'
];

const FONT_CSS = REMOTE.filter(u => u.startsWith('https://fonts.googleapis.com/'));
const REMOTE_FILES = REMOTE.filter(u => !FONT_CSS.includes(u));

async function store(cache, url) {
  if (await cache.match(url)) return;
  try {
    // CORS first so the stored copy can satisfy CORS font/image requests while offline
    const res = await fetch(url, { credentials: 'omit' });
    if (res.ok) await cache.put(url, res);
  } catch (e) {
    try { await cache.put(url, await fetch(url, { mode: 'no-cors' })); } catch (e2) {}
  }
}

// The Google Fonts CSS only lists the woff2 files; without them the Material icons and the Thai font
// drop back to system fonts, which offline renders as plain glyph names instead of icons.
async function storeFontCss(cache, url) {
  await store(cache, url);
  const css = await cache.match(url);
  if (!css) return;
  let text = '';
  try { text = await css.text(); } catch (e) { return; }
  const urls = Array.from(new Set(Array.from(text.matchAll(/url\((https:\/\/fonts\.gstatic\.com[^)"']+)/g), m => m[1])));
  await Promise.allSettled(urls.map(u => store(cache, u)));
}

// Everything the page needs offline: HTML, PDFs, photos, Leaflet, remote images and web fonts
async function warmCache() {
  const cache = await caches.open(CACHE);
  const base = self.registration.scope;
  await Promise.allSettled([...CORE, ...PDFS, ...PHOTOS].map(u => store(cache, new URL(u, base).href)));
  await Promise.allSettled(REMOTE_FILES.map(u => store(cache, u)));
  for (const css of FONT_CSS) await storeFontCss(cache, css);
  return (await cache.keys()).length;
}

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(CORE);
    await Promise.allSettled([...PDFS, ...PHOTOS].map(u => c.add(u)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE && k !== TILES) await caches.delete(k);
    await self.clients.claim();
  })());
  // Best-effort, kept separate so a slow CDN never delays activation
  e.waitUntil(warmCache().catch(() => {}));
});

// The page asks for this on load (and from its "download everything" button)
self.addEventListener('message', e => {
  const data = e.data || {};
  if (data.type !== 'warm-cache') return;
  e.waitUntil(warmCache().then(count => {
    if (e.source) e.source.postMessage({ type: 'warm-done', count });
  }).catch(() => {
    if (e.source) e.source.postMessage({ type: 'warm-error' });
  }));
});

async function trim(cache) {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - TILE_LIMIT; i++) await cache.delete(keys[i]);
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const isTile = new URL(req.url).hostname.endsWith('tile.openstreetmap.org');
  e.respondWith((async () => {
    const cache = await caches.open(isTile ? TILES : CACHE);
    const hit = await cache.match(req, { ignoreSearch: req.mode === 'navigate' });
    const net = fetch(req).then(res => {
      if (res.ok || res.type === 'opaque') {
        cache.put(req, res.clone()).then(() => isTile && trim(cache));
      }
      return res;
    }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    return (await net) || (req.mode === 'navigate' ? cache.match('index.html') : Response.error());
  })());
});
