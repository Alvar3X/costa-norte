/* Guarda la app en el teléfono para que abra rápido y funcione sin señal */
const V="costa-norte-v49";
const FILES=["./", "index.html", "lib/leaflet.js", "lib/leaflet.css", "manifest.webmanifest", "icons/apple-touch-icon.png?v=2", "icons/favicon-32.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "fotos/basura.jpg", "fotos/bano.jpg", "fotos/bano2.jpg", "fotos/bano3.jpg", "fotos/bano7.jpg", "fotos/cabanas.jpg", "fotos/camarote.jpg", "fotos/cocina.jpg", "fotos/e1.jpg", "fotos/e2.jpg", "fotos/e3.jpg", "fotos/e4.jpg", "fotos/e5.jpg", "fotos/e6.jpg", "fotos/e7.jpg", "fotos/e8.jpg", "fotos/est7.jpg", "fotos/est8.jpg", "fotos/matrimonial.jpg", "fotos/p1.jpg", "fotos/p2.jpg", "fotos/p3.jpg", "fotos/p4.jpg", "fotos/p5.jpg", "fotos/p6.jpg", "fotos/p78.jpg", "fotos/playa.jpg", "fotos/portada.jpg", "fotos/puerta.jpg", "fotos/quincho.jpg", "fotos/teclado.jpg", "fotos/terraza.jpg", "fotos/tinaja.jpg", "fotos/tinajasAB.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin) return;
  /* la página: primero red (para ver cambios), si no hay señal, la guardada */
  if(e.request.mode==="navigate"){e.respondWith(fetch(e.request.url,{cache:"no-cache"}).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put("./",c));return r}).catch(()=>caches.match("./")));return;}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
