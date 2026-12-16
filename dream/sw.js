// ידעני והחלום הגדול: the island's service worker. The shell is fetched from the network first; pictures and recordings
// (which live in the mother site's assets/) are kept once they were seen or played. A file that changes gets a new name.
const DATA_VERSION = "83a7zr";
const SHELL_CACHE = "yedani-dream-shell-v3-" + DATA_VERSION;
const MEDIA_CACHE = "yedani-dream-media-v1";

const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./css/base.css",
  "./css/quiz.css",
  "./css/dream.css",
  "./css/motion.css",
  "./js/motion.js",
  "./js/gate.js",
  "./js/app.js",
  "./js/data.js",
  "../js/quiz.js",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./img/hero.jpg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) => cache.addAll(SHELL_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith("yedani-dream-") && key !== SHELL_CACHE && key !== MEDIA_CACHE)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;
  // a recording is asked for in ranges (seeking): the browser gets it straight from the network
  if (event.request.headers.has("range")) return;

  const isMedia = url.pathname.includes("/assets/images/") || url.pathname.includes("/assets/audio/") || url.pathname.includes("/dream/img/");
  if (isMedia) {
    event.respondWith(
      caches.open(MEDIA_CACHE).then(async (cache) => {
        const cached = await cache.match(event.request);
        if (cached) return cached;
        const response = await fetch(event.request);
        if (response.ok && response.status === 200) cache.put(event.request, response.clone());
        return response;
      })
    );
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(SHELL_CACHE).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then((res) => res || caches.match("./index.html")))
  );
});
