/* Mosaed attendance app - offline shell. Works on GitHub Pages (same folder as index.html).
   Code files are network-first so a new deploy is picked up at once; the cache is only an offline fallback. */
const C = 'mosaed-x122-1797972000';
const CODE = ['./', './index.html', './app.js', './app2.js', './manifest.webmanifest', './registration-client.js'];
const ASSETS = ['./icon-192.png', './icon-512.png', './icon-180.png', './apple-touch-icon.png', './icon-192-maskable.png', './icon-512-maskable.png', './fonts/alex-400.woff2', './fonts/alex-700.woff2', './icons/icon.png', './icons/logo-a.png', './icons/logo-b.png', './icons/l3d-mark-92.png', './icons/l3d-mark-48.png', './icons/l3d-markw-92.png', './icons/l3d-markw-48.png', './icons/ss-y.png', './icons/ss-w.png', './icons/ss-t.png', './icons/fl-1.png', './icons/fl-2.png', './icons/fl-3.png', './icons/fl-4.png'];
const ALL = CODE.concat(ASSETS);

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(C)
      .then(c => Promise.all(ALL.map(x => c.add(new Request(x, {cache:'reload'})).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x))))
      .then(() => self.clients.claim())
      .then(() => self.clients.matchAll({type:'window'}))
      .then(cs => { cs.forEach(c => { try { c.postMessage({type:'sw-updated', cache:C}) } catch (e) {} }) })
      .catch(() => {})
  );
});

function netFirst(req, fallback) {
  return fetch(req, {cache:'no-store'})
    .then(res => {
      if (res && res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put(req, cp)).catch(() => {}) }
      return res;
    })
    .catch(() => caches.match(req).then(hit => hit || (fallback ? caches.match(fallback) : undefined)));
}

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const isDoc = e.request.mode === 'navigate' || u.pathname.endsWith('/index.html') || u.pathname.endsWith('/');
  const isCode = /\/app2?\.js$/.test(u.pathname) || /\/manifest\.webmanifest$/.test(u.pathname) || /\/sw\.js$/.test(u.pathname);
  if (isDoc) { e.respondWith(netFirst(e.request, './index.html')); return; }
  if (isCode) { e.respondWith(netFirst(e.request)); return; }
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      if (res && res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put(e.request, cp)).catch(() => {}) }
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
