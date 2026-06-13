const CACHE_NAME = "liv-v1";

const urlsToCache = [
  "/login.html",
  "/otp.html",
  "/dashboard.html",
  "/irrigation.html",
  "/water.html",
  "/analytics.html",
  "/profile.html"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});