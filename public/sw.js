/* The Humanity Crossing — service worker.
 * Precaches every file listed in /precache-manifest.json (generated at build time),
 * serves the app cache-first, and falls back to the cached app shell for navigations.
 * /ping.txt is never cached: the page uses it to measure the real connection. */

const CACHE_PREFIX = "crossing-";
const META_CACHE = "crossing-meta";
const MANIFEST_URL = "/precache-manifest.json";

async function currentCacheName() {
  const meta = await caches.open(META_CACHE);
  const response = await meta.match("/current-version");
  return response ? CACHE_PREFIX + (await response.text()) : null;
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const response = await fetch(MANIFEST_URL, { cache: "no-store" });
      const manifest = await response.clone().json();
      const cache = await caches.open(CACHE_PREFIX + manifest.version);
      await cache.put(MANIFEST_URL, response);
      // Fetch one by one so a single failure does not discard everything already cached.
      for (const file of manifest.files) {
        if (await cache.match(file.url)) continue;
        try {
          await cache.add(new Request(file.url, { cache: "reload" }));
        } catch (error) {
          console.warn("[sw] could not precache", file.url, error);
        }
      }
      // Remember the version being replaced: a page still open on it keeps working.
      const meta = await caches.open(META_CACHE);
      const previous = await meta.match("/current-version");
      const previousVersion = previous ? await previous.text() : null;
      if (previousVersion && previousVersion !== manifest.version) {
        await meta.put("/previous-version", new Response(previousVersion));
      }
      await meta.put("/current-version", new Response(manifest.version));
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      // Keep the current and the previous version; delete anything older.
      const meta = await caches.open(META_CACHE);
      const previous = await meta.match("/previous-version");
      const keep = new Set([await currentCacheName(), previous ? CACHE_PREFIX + (await previous.text()) : null]);
      const names = await caches.keys();
      await Promise.all(
        names
          .filter((name) => name.startsWith(CACHE_PREFIX) && name !== META_CACHE && !keep.has(name))
          .map((name) => caches.delete(name)),
      );
      await self.clients.claim();
    })(),
  );
});

function withTimeout(promise, ms) {
  return Promise.race([promise, new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), ms))]);
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === "/ping.txt") return; // always the real network

  if (request.mode === "navigation") {
    // Network first (short timeout) so updates arrive; cached shell when offline or slow.
    event.respondWith(
      (async () => {
        try {
          return await withTimeout(fetch(request), 3500);
        } catch {
          const name = await currentCacheName();
          const cache = name ? await caches.open(name) : null;
          const shell = cache && ((await cache.match("/index.html", { ignoreVary: true })) || (await cache.match("/", { ignoreVary: true })));
          return shell || new Response("Offline and not prepared yet.", { status: 503, headers: { "Content-Type": "text/plain" } });
        }
      })(),
    );
    return;
  }

  event.respondWith(
    (async () => {
      const name = await currentCacheName();
      const cache = name ? await caches.open(name) : null;
      // Module scripts are requested with CORS (Origin header) but were precached
      // without it; ignoreVary stops a "Vary: Origin" header from hiding the match.
      const cached =
        (cache && ((await cache.match(request, { ignoreVary: true })) || (await cache.match(url.pathname, { ignoreVary: true })))) ||
        // a page still running the previous version asks for its own file names
        (await caches.match(request, { ignoreVary: true }));
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (cache && response.ok && response.type === "basic") cache.put(request, response.clone());
        return response;
      } catch (error) {
        return new Response("", { status: 504, statusText: "Offline" });
      }
    })(),
  );
});
