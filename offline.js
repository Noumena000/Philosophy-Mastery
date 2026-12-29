// SPDX-License-Identifier: MIT | (c) 2026 Benjamin Moss. See LICENSING.md
// Bump after any change to an asset so a complete edition is installed atomically.
const cacheName = "philosophy-mastery-edition-31";
const assets = ["./index.html", "./styles.css", "./lessons.js", "./advanced-lessons.js",
  "./learning-tools.js", "./curriculum.js", "./revisions.js", "./rewrites.js", "./editorial.js", "./editorial-logic.js", "./applied-courses.js", "./experiments.js", "./interactives.js", "./interactives-data.js", "./figures.js", "./figures-data.js", "./study.js", "./textbook.js", "./app.js"];
const shell = new URL("./index.html", self.registration.scope).href;
const assetURLs = new Set(assets.map(file => new URL(file, self.registration.scope).href));
self.addEventListener("install", event => event.waitUntil(caches.open(cacheName)
  .then(cache => cache.addAll(assets.map(asset => new Request(asset, { cache: "reload" }))))));
self.addEventListener("activate", event => event.waitUntil(caches.keys().then(keys =>
  Promise.all(keys.filter(key => key.startsWith("philosophy-mastery-edition-") && key !== cacheName)
    .map(key => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const requestURL = new URL(event.request.url);
  requestURL.hash = "";
  const url = requestURL.href;
  const navigation = event.request.mode === "navigate" &&
    [self.registration.scope, shell].includes(url);
  if (!navigation && !assetURLs.has(url)) return;
  event.respondWith(caches.open(cacheName).then(async cache =>
    await cache.match(navigation ? shell : url) || fetch(event.request)));
});
