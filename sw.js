/* Offline-Speicher der Orgapage.
   Seiten und eigene Dateien: erst Netz (höchstens 4 Sekunden), sonst der gespeicherte Stand.
   Supabase-Bibliothek von jsDelivr: aus dem Speicher, weil die Adresse eine feste Version hat.
   Anfragen an Supabase selbst gehen nie durch den Speicher. */
const CACHE = "orgapage-v2";
const CORE = ["./", "./index.html", "./config.js", "./manifest.webmanifest", "./manifest-leder.webmanifest", "./icons/glas-180.png", "./icons/glas-192.png", "./icons/leder-180.png", "./icons/leder-192.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

function networkFirst(req){
  return new Promise(resolve => {
    let done = false;
    const fallback = () => caches.match(req, {ignoreSearch: req.mode === "navigate"})
      .then(r => r || (req.mode === "navigate" ? caches.match("./index.html") : undefined))
      .then(r => r || Response.error());
    const timer = setTimeout(() => { fallback().then(r => { if(!done && r.type !== "error"){ done = true; resolve(r); } }); }, 4000);
    fetch(req).then(res => {
      clearTimeout(timer);
      if(res.ok){ const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      if(!done){ done = true; resolve(res); }
    }).catch(() => { clearTimeout(timer); if(!done){ done = true; resolve(fallback()); } });
  });
}
function cacheFirst(req){
  return caches.match(req).then(hit => hit || fetch(req).then(res => {
    if(res.ok || res.type === "opaque"){ const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }));
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if(req.method !== "GET") return;
  const url = new URL(req.url);
  if(url.origin === self.location.origin) e.respondWith(networkFirst(req));
  else if(url.hostname === "cdn.jsdelivr.net") e.respondWith(cacheFirst(req));
});
