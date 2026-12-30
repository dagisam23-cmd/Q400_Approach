const V="q400ap-7c8fb60ffd",PACK="app-2677e7d76b.dat",FILES=["app-2677e7d76b.dat","pdf-5b5799e6f8.js","pdfw-feabdf3097.js","bg-6811647882.webp","bg-5c350ab217.webp","bg-56835baa79.jpg","bg-e454933d0b.jpg","bg-f8fc7067b8.jpg","bg-56835baa79.jpg","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil((async()=>{const c=await caches.open(V);
 if(!await c.match("./")){const r=await fetch(new Request("./",{cache:"reload"}));if(!r.ok||!(await r.clone().text()).includes(PACK))throw Error("page not ready");await c.put("./",r)}
 for(const f of FILES)if(!await c.match(f)){const r=await fetch(f);if(r.status!==200)throw Error(f);await c.put(f,r)}
 await self.skipWaiting()})()));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("q400ap-")&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
 if(e.request.mode==="navigate"){e.respondWith((async()=>{const old=await (await caches.open(V)).match("./");const net=fetch(e.request);if(!old)return net;return Promise.race([net.then(r=>r.ok?r:old,()=>old),new Promise(r=>setTimeout(()=>r(old),4000))])})());return}
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
