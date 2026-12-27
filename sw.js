/* Norrönas skattejagt: gør at appen virker uden internet ude på havet.
   Ret VERSION, hver gang index.html eller content.js er ændret. */
const VERSION = "skattejagt-6.0.0";
const FILES = [
  "./", "index.html", "content.js", "manifest.webmanifest",
  "icons/logo.png", "icons/icon-192.png",
  "fonts/be-vietnam-pro-latin-400-normal.woff2",
  "fonts/be-vietnam-pro-latin-600-normal.woff2",
  "fonts/be-vietnam-pro-latin-800-normal.woff2"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});

/* Slet kun vores egne gamle versioner. Andre apps på samme adresse har også caches. */
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith("skattejagt-") && n !== VERSION).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

/* Vis den gemte udgave med det samme, og hent en frisk i baggrunden. */
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  if (!url.href.startsWith(self.registration.scope)) return;
  const nav = e.request.mode === "navigate";
  const home = nav && (url.pathname.endsWith("/") || url.pathname.endsWith("/index.html"));
  if (nav && !home) return;
  const key = home ? "index.html" : e.request;
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(key);
    const net = fetch(e.request).then(r => { if (r.ok) c.put(key, r.clone()); return r; });
    if (hit) { net.catch(() => {}); return hit; }
    return net;
  }));
});
