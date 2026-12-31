// Réseau d'abord pour le code (toujours la dernière version), copie locale d'abord pour les photos et les polices
const C='brouhaha-1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
 const garde=r=>{if(r.ok&&r.status==200){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r};
 if(/\.(jpg|png|woff2)$/.test(u.pathname))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(garde)));
 else e.respondWith(fetch(e.request,{cache:'no-cache'}).then(garde).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
