/* يحفظ واجهة التطبيق على الجوال، ويجلب أحدث نسخة كلما توفر الإنترنت */
const C = 'rcp-v10';
const FILES = ['./', 'index.html', 'config.js', 'manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
/* يحذف نسخه القديمة فقط (rcp-) ولا يلمس ذاكرة أي تطبيق آخر على النطاق نفسه */
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.indexOf('rcp-') === 0 && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.open(C).then(c => c.match(e.request))));
});
