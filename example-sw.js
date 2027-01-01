// example-sw.js: removes the old service worker of the examples from browsers that still have it
addEventListener("install", () => skipWaiting());
addEventListener("activate", event => event.waitUntil(registration.unregister()));
