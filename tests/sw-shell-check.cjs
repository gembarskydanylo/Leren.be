// FIX-061C · the delayed check of the app files (sw.js checkShell) with a controlled clock: what it may remove and when it keeps out.
// A release that installs while the check waits, also a rollback with a lower number, keeps its cache; a cache that the next
// release removed does not come back. Run: node tests/sw-shell-check.cjs   (SW=<file> tests another worker)
const fs = require('node:fs'), vm = require('node:vm'), crypto = require('node:crypto'), assert = require('node:assert/strict');
const source = fs.readFileSync(process.env.SW || 'sw.js', 'utf8'), NOW = source.match(/const CACHE_NAME = "([^"]+)"/)[1], CORE = './modules/learning-path/core.js?v=301';
const bytes = file => fs.readFileSync(file === './' ? 'index.html' : file.slice(2).split('?')[0]), typeOf = file => file.includes('.css') ? 'text/css' : /\.m?js(?:\?|$)/.test(file) ? 'text/javascript' : file.endsWith('.webmanifest') ? 'application/manifest+json' : 'text/html';
const answer = (file, body = bytes(file)) => new Response(body, {headers: {'Content-Type': typeOf(file)}}), tick = () => new Promise(r => setTimeout(r, 5));
// during(world) runs while the check is waiting; server: file → Response
async function run({start = [NOW], damaged = null, everywhere = false, registration = {}, during = () => {}, server = file => answer(file)}) {
 const handlers = {}, timers = [], store = new Map(), calls = [];
 const cacheOf = name => { if (!store.has(name)) store.set(name, new Map()); const files = store.get(name); return {match: async f => files.has(f) ? files.get(f).clone() : files.full ? SHELL.includes(f) ? answer(f) : answer(f, 'x') : undefined, put: async (f, r) => { files.set(f, r) }, add: async f => { files.set(f, answer(f, 'x')) }} };
 const caches = {open: async n => cacheOf(n), has: async n => store.has(n), keys: async () => [...store.keys()], delete: async n => store.delete(n), match: async () => undefined};
 const self = {addEventListener: (t, f) => { handlers[t] = f }, registration: Object.assign(registration, {scope: 'http://x/'}), location: {origin: 'http://x', hostname: 'x'}, clients: {}};
 const ctx = vm.createContext({self, caches, URL, Response, AbortController, crypto: crypto.webcrypto, btoa, console, clearTimeout() {}, setTimeout: (f, ms) => { timers.push(f); assert.equal(ms, 5000) }, fetch: async (file, opts = {}) => { calls.push(file); const r = server(file); if (opts.integrity && 'sha256-' + crypto.createHash('sha256').update(Buffer.from(await r.clone().arrayBuffer())).digest('base64') !== opts.integrity) throw new TypeError('integrity'); return r } /* as a browser does */}); vm.runInContext(source + ';this.__S=shellFiles()', ctx); const SHELL = [...ctx.__S];
 for (const n of start) { cacheOf(n); store.get(n).full = true } if (damaged) for (const n of everywhere ? start : [NOW]) store.get(n).set(damaged, answer(damaged, 'damaged('));
 const waits = []; let page; handlers.fetch({request: {url: 'http://x/', method: 'GET', mode: 'navigate', headers: {get: () => null}}, waitUntil: p => waits.push(p), respondWith: p => { page = p }}); assert.equal((await page).status, 200);
 for (let i = 0; i < 200 && !timers.length && !(registration.installing || registration.waiting); i++) await tick();
 const world = {store, registration, cacheOf}; await during(world); timers.forEach(f => f()); await Promise.all(waits); return {caches: [...store.keys()], store, calls, waited: timers.length} }
(async () => {
 let r = await run({start: ['leren-be-v304', NOW]}); assert.deepEqual(r.caches, [NOW], 'a whole release: a left-over older cache goes');
 r = await run({start: ['leren-be-v304', NOW], damaged: CORE}); assert.deepEqual(r.caches, [NOW], 'repaired first, then the older cache goes'); assert.deepEqual(r.calls, [CORE]); assert.equal(await r.store.get(NOW).get(CORE).clone().text(), bytes(CORE).toString());
 r = await run({start: ['leren-be-v304', NOW], damaged: CORE, server: () => { throw Error('offline') }}); assert.deepEqual(r.caches, [NOW]); assert.equal(await r.store.get(NOW).get(CORE).clone().text(), bytes(CORE).toString(), 'offline: repaired from the whole copy of the previous release');
 for (const server of [() => { throw Error('offline') }, () => answer(CORE, '<html>')]) { r = await run({start: ['leren-be-v304', NOW], damaged: CORE, everywhere: true, server}); assert.deepEqual(r.caches, ['leren-be-v304', NOW], 'not repaired: no cache is removed'); assert.equal(await r.store.get(NOW).get(CORE).clone().text(), 'damaged(', 'nothing wrong is stored'); assert(r.calls.length <= 2) }
 for (const name of ['leren-be-v291', 'leren-be-v999']) for (const state of ['installing', 'waiting']) {
  r = await run({during: w => { w.registration[state] = {}; w.cacheOf(name) }}); assert.deepEqual(r.caches, [NOW, name], name + ' ' + state + ' during the pause: its cache is not touched');
  r = await run({registration: {[state]: {}}, start: [NOW, name]}); assert.deepEqual(r.caches, [NOW, name], name + ' already ' + state); assert.equal(r.waited, 0, 'and it is not kept waiting') }
 r = await run({during: w => { w.store.delete(NOW); w.cacheOf('leren-be-v999') }}); assert.deepEqual(r.caches, ['leren-be-v999'], 'the next release took over during the pause: the removed cache does not come back'); assert.deepEqual(r.calls, []);
 console.log('PASS: delayed check of the app files — older cache removed only after a whole check, another release (higher or lower number) untouched and not delayed, a removed cache stays removed');
})().catch(e => { console.error(e); process.exit(1) });
