// Keeps one copy of Mehen, so he opens with no signal. With good signal the page comes from the network and replaces
// the copy, so neither an old copy nor a bad one lasts. It answers for this one page and nothing else on the site.
const PAGE = './', NAME = 'mehen', SLOW = 4000;
const saved = () => caches.match(PAGE, { cacheName: NAME }).catch(() => undefined);
const good = r => r.ok;

async function fresh() {
  // no-cache: ask the server even if the browser thinks its own copy is recent
  // manual: if the page ever moves, hand the redirect to the browser, which refuses one a worker has already followed
  const r = await fetch(PAGE, { cache: 'no-cache', redirect: 'manual' });
  await r.clone().blob(); // a signal that dies halfway counts as no signal
  return r;
}
const save = async r => (await caches.open(NAME)).put(PAGE, r);

addEventListener('install', e => e.waitUntil((async () => {
  const r = await fresh();
  if (!good(r)) throw new Error('nothing worth saving yet'); // the next visit tries again
  await save(r);
  await skipWaiting();
})()));

addEventListener('fetch', e => {
  const here = new URL(PAGE, location).pathname, path = new URL(e.request.url).pathname;
  if (e.request.mode !== 'navigate' || (path !== here && path !== here + 'index.html')) return;
  const net = fresh();
  e.waitUntil(net.then(r => good(r) && save(r.clone())).catch(() => {}));
  const quick = net.then(async r => r.status < 500 && r.status !== 429 ? r : await saved() || r,
    async err => { const r = await saved(); if (r) return r; throw err; });
  // one bar of signal can hang for a minute: show the copy, and let the new page arrive for next time
  const slow = new Promise(r => setTimeout(r, SLOW)).then(saved).then(r => r || quick);
  e.respondWith(Promise.race([quick, slow]));
});
