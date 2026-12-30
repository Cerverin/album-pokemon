// Guarda la app para abrirla sin conexión. Los datos los guarda la propia página.
const C='album-v3',B=['./','index.html','sets.json','cartas.json','manifest.webmanifest','criatura-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(B)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('album-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  const foto=u.hostname==='raw.githubusercontent.com'&&u.pathname.includes('/fotos/'),letra=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(foto||letra){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const k=n.clone();if(n.ok||n.type==='opaque')e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)));return n})));return}
  if(u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(n=>{const k=n.clone();if(n.ok)e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)));return n}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
