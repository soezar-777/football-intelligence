const CACHE='videocompressor-v1';
const ASSETS=['./','./index.html','./manifest.json','./icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  e.respondWith(fetch(e.request).then(r=>{
    const cp=r.clone();
    caches.open(CACHE).then(c=>c.put(e.request,cp));
    return r;
  }).catch(()=>caches.match(e.request)));
});
