// Offline-Modus: speichert die App-Dateien auf dem Handy.
// Die Rezepte selbst speichert Firebase offline (bzw. IndexedDB im Nur-dieses-Handy-Modus).
const CACHE = "familienrezepte-v15";
const FILES = ["./", "index.html", "firebase-config.js", "manifest.json", "icon-192.png", "icon-512.png"];
const FIREBASE_SDK = "https://www.gstatic.com/firebasejs/";

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Firebase-Programmcode: ändert sich nie (feste Version), also aus dem Speicher.
  if (req.url.startsWith(FIREBASE_SDK)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy));
      return res;
    })));
    return;
  }

  // Alles andere von außerhalb (z. B. die Verbindung zur Datenbank) nicht anfassen.
  if (url.origin !== location.origin) return;

  // Eigene App-Dateien: erst online versuchen (damit Updates ankommen), sonst aus dem Speicher.
  e.respondWith(
    fetch(req)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match("index.html")))
  );
});
