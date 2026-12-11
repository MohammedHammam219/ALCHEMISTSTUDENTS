const CACHE='alchemist-v5',FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','parent.html','student.html','student.webmanifest','parent.webmanifest','https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
/* الشبكة أولاً حتى تصل التحديثات، والنسخة المحفوظة عند انقطاع النت */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||(new URL(r.url).origin!=location.origin&&!r.url.startsWith('https://www.gstatic.com/firebasejs/')))return;
e.respondWith(fetch(r).then(res=>{if(res.ok||res.type=='opaque'){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))))});
