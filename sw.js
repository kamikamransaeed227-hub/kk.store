const CACHE_NAME = "kk-store-v9";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./style.css?v=9",
  "./app.js?v=9",
  "./admin.js?v=9",
  "./products.json",
  "./manifest.json",
  "./icon.svg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async cache => {
      for (const asset of CORE_ASSETS) {
        try {
          const res = await fetch(asset, { cache: "reload" });
          if (res && res.ok) await cache.put(asset, res);
        } catch {}
      }
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    (async () => {
      try {
        if (event.request.url.includes("products.json")) {
          const netRes = await fetch(event.request, { cache: "no-store" });
          if (netRes && netRes.ok) {
            const cache = await caches.open(CACHE_NAME);
            cache.put("./products.json", netRes.clone()).catch(() => {});
          }
          return netRes;
        }
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 6000);
        const networkRes = await fetch(event.request, { signal: controller.signal });
        clearTimeout(timer);
        if (networkRes && networkRes.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put(event.request, networkRes.clone()).catch(() => {});
        }
        return networkRes;
      } catch {
        const cached = await caches.match(event.request, { ignoreSearch: true });
        if (cached) return cached;
        if (event.request.mode === "navigate") {
          return (await caches.match("./index.html")) || Response.error();
        }
        return Response.error();
      }
    })()
  );
});
