const V="q400ap-908c56bbe253",FILES=["./","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("q400ap-")&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
 if(e.request.mode==="navigate"){e.respondWith((async()=>{const c=await caches.open(V),old=await c.match("./");const net=fetch(e.request).then(r=>{if(r.ok&&u.href.split(/[?#]/)[0].replace(/index\.html$/,"")===self.registration.scope)c.put("./",r.clone());return r});if(!old)return net;return Promise.race([net.catch(()=>old),new Promise(r=>setTimeout(()=>r(old),4000))])})());return}
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
