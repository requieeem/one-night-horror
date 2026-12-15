const CACHE='unknown-caller-31-a'
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['/','/manifest.webmanifest','/icon.png']))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('unknown-caller-')&&k!==CACHE).map(k=>caches.delete(k))))))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(u.origin!==location.origin||e.request.method!=='GET'||!['/','/icon.png','/manifest.webmanifest'].includes(u.pathname))return
 e.respondWith(fetch(e.request).then(async r=>{
 if(r.ok&&u.pathname==='/')await (await caches.open(CACHE)).put('/',r.clone())
 return r
 }).catch(()=>caches.match(u.pathname)))
})
