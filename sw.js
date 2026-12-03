const C="fresh7-v3",A=["./","index.html","manifest.json","icon-192.png","icon-512.png","icon-maskable-192.png","icon-maskable-512.png","apple-touch-icon.png"];
/* Thiếu file nào thì bỏ qua file đó, không làm hỏng cả lần cài */
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(f=>c.add(new Request(f,{cache:"reload"})).catch(()=>{})))));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
/* Ưu tiên mạng (luôn lấy bản mới), mất mạng thì dùng bản đã lưu */
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(fetch(e.request).then(r=>{if(r&&(r.status===200||r.type==="opaque")){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k)).catch(()=>{})}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==="navigate"?caches.match("index.html"):undefined))))});
