
"use strict";

const CACHE_NAME = "pdf-toolbox-v1";

const APP_FILES = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./manifest.json",
  "./assets/icon.svg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Do not cache PDF uploads, generated downloads, or browser data URLs.
  if (url.protocol !== "http:" && url.protocol !== "https:") return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);

    const cached = await cache.match(request);
    if (cached) return cached;

    try {
      const response = await fetch(request);

      if (response.ok || response.type === "opaque") {
        cache.put(request, response.clone()).catch(() => {});
      }

      return response;
    } catch (error) {
      if (url.origin === self.location.origin) {
        return new Response(
          "This resource is not available offline. Connect to the internet and reload.",
          {
            status: 503,
            headers: {"Content-Type":"text/plain"}
          }
        );
      }

      throw error;
    }
  })());
});
