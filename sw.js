const C='mykahi-11d3a5c88c-1797768587';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-180.png'])).catch(()=>{}));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 const nav=r.mode==='navigate'||/\/(index\.html)?$/.test(u.pathname)||/build\.json$/.test(u.pathname);
 if(nav){e.respondWith(fetch(r).then(res=>{if(res.ok&&!/build\.json$/.test(u.pathname)){const cp=res.clone();caches.open(C).then(c=>c.put('index.html',cp));}return res;}).catch(()=>caches.match(/build\.json$/.test(u.pathname)?r:'index.html')));return;}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));}return res;})));});
