const C='toggle-v4',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','music.mp3','bg.mp4','bg.jpg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('toggle-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>e.respondWith((async()=>{
 const r=await caches.match(e.request,{ignoreSearch:true});
 if(!r)return fetch(e.request);
 const m=/bytes=(\d+)-(\d*)/.exec(e.request.headers.get('range')||'');
 if(!m)return r;
 const b=await r.blob(),a=+m[1],z=m[2]?Math.min(+m[2],b.size-1):b.size-1;
 return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':r.headers.get('Content-Type'),'Content-Range':`bytes ${a}-${z}/${b.size}`,'Content-Length':z-a+1,'Accept-Ranges':'bytes'}});
})()));
