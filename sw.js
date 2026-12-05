// Conti di Casa: funziona anche senza connessione
const CACHE = "conti-di-casa-v1";
const FILE = ["./", "index.html", "manifest.webmanifest", "icona.svg", "icona-192.png", "icona-512.png",
  "vendor/font/kalam-latin-400-normal.woff2", "vendor/font/kalam-latin-700-normal.woff2",
  "vendor/font/atkinson-hyperlegible-latin-400-normal.woff2", "vendor/font/atkinson-hyperlegible-latin-700-normal.woff2"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  // prima la rete (per avere sempre l'ultima versione), poi la copia salvata
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("index.html"))));
});
