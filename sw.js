const C='anh-nhac-v2';
const F=['./','index.html','manifest.json','icon-192.png','icon-512.png','anh.png','nhac.m4a'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request))));
