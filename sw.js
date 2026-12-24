// Garde la carte disponible sans réseau ; prend la dernière version dès que le réseau répond.
const C='pistes-v3',F=['./','mqtt.min.js','fond-a63cd6b1.webp','barlow-500.woff2','barlow-600.woff2','barlow-700.woff2','barlow-800.woff2'];
const garde=u=>caches.open(C).then(c=>c.match(u));
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
// Les anciennes versions sont supprimées, sinon elles ressortiraient hors ligne.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pistes-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(e.request.mode!=='navigate'){if(/\.(webp|woff2|js)$/.test(u.pathname))e.respondWith(garde(u.origin+u.pathname).then(r=>r||fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(u.origin+u.pathname,k)))}return r})));return}
  const net=fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put('./',k)))}return r});
  const late=new Promise(r=>setTimeout(r,3000)).then(()=>garde('./')).then(r=>r||net);
  e.respondWith(Promise.race([net,late]).catch(()=>garde('./')))});
