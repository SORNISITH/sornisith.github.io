// go.js: worker that runs the Go program of one example, with files in memory
"use strict";
const fail = code => Object.assign(new Error(code), { code });
const files = new Map(), open = new Map();
let nextFD = 3, nextIno = 1;
const DIR = 0o040000, FILE = 0o100000, LINK = 0o120000;
const node = (type, mode) => ({ type, mode: mode & 0o777, data: new Uint8Array(0), size: 0, time: Date.now(), ino: nextIno++ });
const full = path => {
  const parts = [];
  for (const p of String(path).split("/")) p === ".." ? parts.pop() : p && p !== "." && parts.push(p);
  return "/" + parts.join("/");
};
const find = path => files.get(full(path)) || (() => { throw fail("ENOENT"); })();
const parent = path => { if (find(full(path) + "/..").type !== DIR) throw fail("ENOTDIR"); };
const names = path => { const at = full(path) === "/" ? "/" : full(path) + "/"; return [...files.keys()].filter(k => k !== "/" && k.startsWith(at) && !k.slice(at.length).includes("/")).map(k => k.slice(at.length)); };
const resize = (f, size) => {
  if (size > f.data.length) { const d = new Uint8Array(Math.max(size, f.data.length * 2)); d.set(f.data.subarray(0, f.size)); f.data = d; }
  if (size < f.size) f.data.fill(0, size, f.size);
  f.size = size; f.time = Date.now();
};
const stat = f => ({ dev: 1, ino: f.ino, mode: f.type | f.mode, nlink: 1, uid: 0, gid: 0, rdev: 0, size: f.size, blksize: 4096, blocks: Math.ceil(f.size / 512), atimeMs: f.time, mtimeMs: f.time, ctimeMs: f.time, isDirectory: () => f.type === DIR });
const fd = n => open.get(n) || (() => { throw fail("EBADF"); })();
for (const dir of ["/", "/tmp", "/app"]) files.set(dir, node(DIR, 0o777));

const text = new TextDecoder();
const log = line => postMessage({ log: line });
const calls = {
  write(n, buf, offset, length, position) {
    const part = buf.subarray(offset, offset + length);
    if (n < 3) { log(text.decode(part)); return length; }
    const o = fd(n), at = position ?? (o.append ? o.file.size : o.at);
    if (at + length > o.file.size) resize(o.file, at + length);
    o.file.data.set(part, at); o.file.time = Date.now();
    if (position == null) o.at = at + length;
    return length;
  },
  read(n, buf, offset, length, position) {
    if (n < 3) return 0;
    const o = fd(n), at = position ?? o.at, part = o.file.data.subarray(at, Math.min(o.file.size, at + length));
    buf.set(part, offset);
    if (position == null) o.at += part.length;
    return part.length;
  },
  open(path, flags, mode) {
    let f = files.get(full(path));
    if (f && flags & 64 && flags & 128) throw fail("EEXIST");
    if (!f) {
      if (!(flags & 64)) throw fail("ENOENT");
      parent(path); files.set(full(path), f = node(FILE, mode));
    }
    if (f.type === DIR && flags & 3) throw fail("EISDIR");
    if (f.type !== DIR && flags & 65536) throw fail("ENOTDIR");
    if (flags & 512) resize(f, 0);
    open.set(nextFD, { file: f, at: 0, append: !!(flags & 1024) });
    return nextFD++;
  },
  close(n) { fd(n); open.delete(n); },
  fstat: n => stat(fd(n).file), stat: path => stat(find(path)), lstat: path => stat(find(path)),
  ftruncate(n, size) { resize(fd(n).file, size); }, truncate(path, size) { resize(find(path), size); },
  mkdir(path, mode) { if (files.has(full(path))) throw fail("EEXIST"); parent(path); files.set(full(path), node(DIR, mode)); },
  readdir(path) { if (find(path).type !== DIR) throw fail("ENOTDIR"); return names(path); },
  rmdir(path) { if (find(path).type !== DIR) throw fail("ENOTDIR"); if (names(path).length) throw fail("ENOTEMPTY"); files.delete(full(path)); },
  unlink(path) { if (find(path).type === DIR) throw fail("EISDIR"); files.delete(full(path)); },
  rename(from, to) {
    const f = find(from), a = full(from), b = full(to); parent(to);
    if (a === b) return;
    if (f.type === DIR) for (const k of [...files.keys()]) if (k.startsWith(a + "/")) { files.set(b + k.slice(a.length), files.get(k)); files.delete(k); }
    files.set(b, f); files.delete(a);
  },
  link(from, to) { if (files.has(full(to))) throw fail("EEXIST"); parent(to); files.set(full(to), find(from)); },
  chmod(path, mode) { find(path).mode = mode & 0o777; }, fchmod(n, mode) { fd(n).file.mode = mode & 0o777; },
  utimes(path, _, time) { find(path).time = time * 1000; },
  chown() {}, fchown() {}, lchown() {}, fsync() {},
  symlink() { throw fail("ENOSYS"); }, readlink() { throw fail("EINVAL"); },
};
globalThis.fs = { constants: { O_WRONLY: 1, O_RDWR: 2, O_CREAT: 64, O_EXCL: 128, O_TRUNC: 512, O_APPEND: 1024, O_DIRECTORY: 65536 }, writeSync: (n, buf) => calls.write(n, buf, 0, buf.length, null) };
for (const [name, call] of Object.entries(calls)) fs[name] = (...args) => {
  const done = args.pop();
  let result;
  try { result = call(...args); } catch (e) { done(e.code ? e : fail("EIO")); return; }
  done(null, result);
};
let cwd = "/app";
globalThis.path = { resolve: p => full(String(p).startsWith("/") ? p : cwd + "/" + p) };
// argv0 "node": HTTP requests of Go stay inside the program, not in the fetch of the browser
globalThis.process = { argv0: "node", getuid: () => 0, getgid: () => 0, geteuid: () => 0, getegid: () => 0, getgroups: () => [0], pid: 1, ppid: 0, umask: () => 0o022, cwd: () => cwd, chdir(p) { if (find(path.resolve(p)).type !== DIR) throw fail("ENOTDIR"); cwd = path.resolve(p); } };
for (const name of ["open", "stat", "lstat", "truncate", "mkdir", "readdir", "rmdir", "unlink", "chmod", "utimes"]) {
  const call = fs[name];
  fs[name] = (p, ...rest) => call(path.resolve(p), ...rest);
}
for (const name of ["rename", "link"]) { const call = fs[name]; fs[name] = (a, b, done) => call(path.resolve(a), path.resolve(b), done); }

importScripts("/example/wasm_exec.js");

let ready, addr;
const started = new Promise(ok => ready = ok);
globalThis.goReady = a => { addr = a; ready(); postMessage({ ready: a }); };

// own addresses of the program, as it prints them in its pages
const local = value => value.replace(/http:\/\/(127\.0\.0\.1|localhost):(\d+)/g, (all, _, port) => addr.endsWith(":" + port) ? location.origin : all);
// headers that only forbid the frame of this site
const header = ([name, value]) => name === "x-frame-options" ? null
  : name === "content-security-policy" ? [name, value.replace(/\s*frame-ancestors[^;]*;?/i, "")]
  : name === "location" ? [name, local(value)]
  : name === "content-length" ? null : [name, value];

// one request of the preview: {method, path, headers, body}, the answer goes to the port
async function serve(request, port) {
  await started;
  let page = null, done = false;
  const stop = goFetch(request, {
    head(status, list) {
      list = list.map(header).filter(Boolean);
      const type = (list.find(h => h[0] === "content-type") || [])[1] || "";
      if (/^(text\/html|application\/json)/.test(type)) page = [];
      port.postMessage({ status, headers: list });
    },
    chunk(data) { page ? page.push(data) : port.postMessage({ chunk: data }, [data.buffer]); },
    end(error) {
      done = true;
      if (page && page.length) new Blob(page).text().then(t => { port.postMessage({ chunk: new TextEncoder().encode(local(t)) }); port.postMessage({ end: true, error }); });
      else port.postMessage({ end: true, error });
    },
  });
  port.onmessage = () => { if (!done) { done = true; stop(); } };
}

onmessage = async ({ data, ports }) => {
  if (!data.run) return serve(data, ports[0]);
  try {
    const res = await fetch(`/example/${data.run}/go.wasm.gz`);
    if (!res.ok) throw new Error("go.wasm.gz: " + res.status);
    const total = +res.headers.get("content-length");
    let got = 0;
    const count = new TransformStream({ transform(part, out) { got += part.length; postMessage({ got, total }); out.enqueue(part); } });
    const body = res.body.pipeThrough(count).pipeThrough(new DecompressionStream("gzip"));
    const go = new Go();
    go.argv = ["example", data.run];
    go.env = { HOME: "/app", TMPDIR: "/tmp" };
    const { instance } = await WebAssembly.instantiateStreaming(new Response(body, { headers: { "Content-Type": "application/wasm" } }), go.importObject);
    await go.run(instance);
    postMessage({ exit: true });
  } catch (e) { postMessage({ error: String(e.message || e) }); }
};
