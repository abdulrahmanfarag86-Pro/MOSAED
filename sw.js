/* Mosaed attendance app - simple offline shell. Works on GitHub Pages (same folder as index.html). */
const C = 'mosaed-v9-0-01h12';
const A = ['./', './index.html', './app.js', './app2.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-180.png', './apple-touch-icon.png', './icon-192-maskable.png', './icon-512-maskable.png', './fonts/alex-400.woff2', './fonts/alex-700.woff2', './icons/icon.png', './icons/logo-a.png', './icons/logo-b.png', './icons/ss-y.png', './icons/ss-w.png', './icons/ss-t.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => Promise.all(A.map(x => c.add(new Request(x, {cache:'reload'})).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  var isDoc=e.request.mode==='navigate'||u.pathname.endsWith('/index.html')||u.pathname.endsWith('/');
  if(isDoc){
    e.respondWith(fetch(e.request,{cache:'reload'}).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>{});return res}).catch(()=>caches.match(e.request).then(h=>h||caches.match('./index.html'))));
    return;
  }
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      const cp = res.clone();
      caches.open(C).then(c=>c.put(e.request, cp)).catch(()=>{});
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
