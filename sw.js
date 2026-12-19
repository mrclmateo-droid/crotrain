const C='crotrain-v3',F=["./", "index.html", "manifest.json", "icon.png", "icon-180.png", "icon-192.png", "icon-512.png", "guitar/a3.mp3", "guitar/a6.mp3", "guitar/b5.mp3", "guitar/d3.mp3", "guitar/ds6.mp3", "guitar/e2.mp3", "guitar/e5.mp3", "guitar/e6.mp3"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 const html=r.mode==='navigate'||r.url.endsWith('.html')||r.url.endsWith('/');
 const save=res=>{if(res.ok&&(r.url.startsWith(self.location.origin)||/fonts\.(googleapis|gstatic)\.com/.test(r.url))){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res};
 if(html){e.respondWith(fetch(r).then(save).catch(()=>caches.match(r).then(x=>x||caches.match('index.html'))));return}
 e.respondWith(caches.match(r).then(x=>x||fetch(r).then(save)))});
