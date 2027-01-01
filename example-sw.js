// example-sw.js: sends the requests of an example preview to its Go program; all other pages are left alone
"use strict";
const owners = new Map(); // id of a page in a preview -> id of the example page, null: not ours

addEventListener("install", () => skipWaiting());
addEventListener("activate", event => event.waitUntil(clients.claim()));

const isExample = client => /^\/example\/[^/]+\/$/.test(new URL(client.url).pathname);

// the example page the visitor looks at
async function runner() {
  const top = (await clients.matchAll({ type: "window", includeUncontrolled: true })).filter(c => c.frameType === "top-level");
  const seen = top.find(c => c.focused) || top.find(c => c.visibilityState === "visible");
  if (seen) return isExample(seen) ? seen : null;
  const running = top.filter(isExample);
  return running.length === 1 ? running[0] : null;
}

async function owner(event) {
  if (event.request.mode === "navigate") return runner();
  if (owners.has(event.clientId)) return clients.get(owners.get(event.clientId));
  const client = await clients.get(event.clientId);
  const found = client && client.frameType === "nested" ? await runner() : null;
  owners.set(event.clientId, found && found.id);
  return found;
}

async function answer(event) {
  const { request } = event, page = await owner(event);
  if (!page) return fetch(request);
  if (event.resultingClientId) owners.set(event.resultingClientId, page.id);
  const url = new URL(request.url), headers = [...request.headers];
  if (request.referrer && !request.headers.has("referer")) headers.push(["referer", request.referrer]);
  if (!["GET", "HEAD"].includes(request.method)) headers.push(["origin", location.origin]);
  headers.push(["sec-fetch-site", "same-origin"], ["sec-fetch-mode", request.mode], ["sec-fetch-dest", request.destination || "empty"]);
  const body = new Uint8Array(await request.arrayBuffer());
  const { port1, port2 } = new MessageChannel();
  return new Promise((done, failed) => {
    let out;
    const stream = new ReadableStream({ start(c) { out = c; }, cancel() { port1.postMessage("stop"); } });
    request.signal.addEventListener("abort", () => port1.postMessage("stop"));
    port1.onmessage = ({ data }) => {
      try {
        if (data.status) done(new Response([204, 205, 304].includes(data.status) ? null : stream, { status: data.status, headers: data.headers }));
        else if (data.chunk) out.enqueue(data.chunk);
        else if (data.error) { failed(new TypeError(data.error)); out.error(new TypeError(data.error)); }
        else out.close();
      } catch { port1.postMessage("stop"); }
    };
    page.postMessage({ method: request.method, path: url.pathname + url.search, headers, body }, [port2]);
  });
}

addEventListener("fetch", event => {
  const { request } = event;
  if (new URL(request.url).origin !== location.origin) return;
  if (request.mode === "navigate" ? request.destination !== "iframe" : !event.clientId || owners.get(event.clientId) === null) return;
  event.respondWith(answer(event));
});
