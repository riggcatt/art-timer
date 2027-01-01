const V='art-timer-07d69a6a';
const FILES=['./','manifest.json','saira-600.woff2','figtree-400.woff2','figtree-600.woff2','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('art-timer-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate')e.respondWith(fetch(r).catch(()=>caches.match('./',{ignoreSearch:true})));
 else e.respondWith(caches.match(r).then(h=>h||fetch(r)));});
