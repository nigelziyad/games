/* Network first so updates arrive; saved copy when offline */
const C='sie-pictures-1',F=['./','manifest.webmanifest','gabarito.woff2','app/icon-180.png','app/icon-192.png',...'kit people icons1 icons2 icons3 worlds scenes c1 c2 c3 c4 bank oldmap app install exam'.split(' ').map(x=>x+'.js')];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;const key=e.request.mode==='navigate'?'./':e.request;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(key,c)))}return r}).catch(()=>caches.match(key).then(r=>r||Response.error())))});
