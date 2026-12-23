// Garde la carte disponible sans réseau ; prend la dernière version dès que le réseau répond.
const C='pistes-v2';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','mqtt.min.js'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.url.endsWith('/mqtt.min.js'))return e.respondWith(caches.match('mqtt.min.js').then(r=>r||fetch(e.request)));
  if(e.request.mode!=='navigate')return;
  const net=fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put('./',k)))}return r});
  const late=new Promise(r=>setTimeout(r,3000)).then(()=>caches.match('./')).then(r=>r||net);
  e.respondWith(Promise.race([net,late]).catch(()=>caches.match('./')))});
