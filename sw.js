const APP='klbird-v1',IMG='klbird-img';
self.addEventListener('install',e=>{e.waitUntil(caches.open(APP).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('klbird-v')&&n!==APP).map(n=>caches.delete(n))))));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.destination==='audio')return;
 if(u.hostname==='upload.wikimedia.org')e.respondWith(caches.open(IMG).then(async c=>(await c.match(u.href))||fetch(e.request).then(r=>{if(r.ok||r.type==='opaque')c.put(u.href,r.clone());return r})));
 else if(u.origin===location.origin)e.respondWith(fetch(e.request).then(r=>{const x=r.clone();if(r.ok)caches.open(APP).then(c=>c.put(e.request,x));return r}).catch(()=>caches.match(e.request)));
});
