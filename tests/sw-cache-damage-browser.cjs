// FIX-061C · an entry of the release cache that is there but damaged (TEST-061C, blocker 1).
// The worker used to answer with whatever the cache held; only an absent entry was downloaded again. One installed app, real
// Chromium and a real service worker; every scenario damages the cache, loads the app and looks at the result. It must start with
// its progress, the entry must hold the release's bytes again, the number of downloads must stay bounded.
// Run: node tests/sw-cache-damage-browser.cjs   (APP_TREE=<other checkout> tests another tree, ONLY=<text> some scenarios)
const fs = require('node:fs'), path = require('node:path'), http = require('node:http'), crypto = require('node:crypto'), assert = require('node:assert/strict'), {waitAsync} = require('./lib/wait-async.cjs');
let chromium; try { ({chromium} = require('playwright')) } catch { console.log('SKIP: Playwright is not installed'); process.exit(0) }
const root = path.resolve(process.env.APP_TREE || path.join(__dirname, '..')), read = f => fs.readFileSync(path.join(root, f)), sha = b => 'sha256-' + crypto.createHash('sha256').update(b).digest('base64');
const worker = read('sw.js').toString(), CACHE = worker.match(/const CACHE_NAME = "(leren-be-v\d+)"/)[1], REL = CACHE.slice(10), SUM = JSON.parse(worker.match(/const SHELL_INTEGRITY = (\{.*?\});/)[1]);
const key = part => Object.keys(SUM).find(k => k.startsWith('./' + part)), CORE = key('modules/learning-path/core.js?'), APP = key('app.js?'), CSS = Object.keys(SUM).find(k => /\.css\?/.test(k) && read('index.html').includes(k));
const T = {'.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2'};
const net = {down: false, over: {}, hits: []}; // over: path → bytes the server answers instead (200)
const server = http.createServer((q, r) => { if (net.down) return q.socket.destroy();
 let p = decodeURIComponent(new URL(q.url, 'http://x').pathname).slice(1); if (!p || p.endsWith('/')) p += 'index.html'; net.hits.push(p); const f = path.join(root, p), own = net.over[p];
 if (own === undefined && !(f.startsWith(root) && fs.existsSync(f) && fs.statSync(f).isFile())) { r.statusCode = 404; return r.end() }
 r.setHeader('content-type', T[path.extname(p)] || 'application/octet-stream'); r.setHeader('cache-control', 'no-cache'); own !== undefined ? r.end(own) : fs.createReadStream(f).pipe(r) });
const hits = f => net.hits.filter(p => p === f).length, sleep = ms => new Promise(r => setTimeout(r, ms)), file = k => k === './' ? 'index.html' : k.slice(2).split('?')[0];
(async () => {
 await new Promise(r => server.listen(0, '127.0.0.1', r)); const base = 'http://localhost:' + server.address().port + '/', browser = await chromium.launch(), ctx = await browser.newContext({viewport: {width: 390, height: 844}, hasTouch: true}), done = [], failed = [];
 try {
  await ctx.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await ctx.addInitScript(v => { if (localStorage.leren_qa_seed) return; for (const [k, x] of Object.entries({leren_qa_seed: '1', poly_ui: 'uk', leren_welcome_seen: 'true', leren_tour_done: 'true', leren_level_asked: '1', leren_onboarding_language_v1: '1', leren_start_known_v1: '"zero"', leren_release_seen: '"' + v + '"'})) localStorage.setItem(k, x) }, REL);
  const page = await ctx.newPage(); await page.goto(base); await waitAsync(page, n => navigator.serviceWorker.ready.then(() => caches.has(n)), CACHE, {timeout: 120000});
  // a second page without the app: it can look at the cache and change it while the app is broken
  const lab = await ctx.newPage(); await lab.route('**/qa-blank.html', r => r.fulfill({contentType: 'text/html', body: '<title>qa</title>'})); await lab.goto(base + 'qa-blank.html');
  const put = (k, body, type, name = CACHE) => lab.evaluate(async ([n, k, body, type]) => { const c = await caches.open(n); await c.put(k, new Response(body, {headers: {'Content-Type': type}})) }, [name, k, body, type]);
  const drop = (k, name = CACHE) => lab.evaluate(async ([n, k]) => (await caches.open(n)).delete(k), [name, k]);
  const state = () => lab.evaluate(async n => { const c = await caches.open(n), out = {}; for (const q of await c.keys()) { const u = new URL(q.url), k = './' + (u.pathname + u.search).slice(1); if (!/\.(?:m?js|css|html|webmanifest)(?:\?|$)|^\.\/$/.test(k)) continue; const r = await c.match(q), d = new Uint8Array(await crypto.subtle.digest('SHA-256', await r.arrayBuffer())); out[k] = {sum: 'sha256-' + btoa(String.fromCharCode(...d)), type: (r.headers.get('content-type') || '').split(';')[0]} } return out }, CACHE);
  const bad = async () => { const s = await state(); return Object.keys(SUM).filter(k => !s[k] || s[k].sum !== SUM[k] || s[k].type !== T[path.extname(file(k))]) };
  const whole = async (ms = 0) => { let b; for (const end = Date.now() + ms; ;) { b = await bad(); if (!b.length || Date.now() >= end) break; await sleep(250) } assert.deepEqual(b, [], 'the cache holds the bytes of the release') };
  const ready = async (p = page, ms = 15000) => { await p.waitForFunction(() => typeof learningPath !== 'undefined' && !!learningPath?.model && typeof score === 'number' && !!navigator.serviceWorker.controller, null, {timeout: ms}).catch(() => { throw Error('the app did not start') }); assert.equal(await p.evaluate(() => score), 50, 'progress kept') };
  const start = (p = page) => p.goto(base, {waitUntil: 'commit'}).catch(() => {}), stopWorker = async () => { const c = await ctx.newCDPSession(page); await c.send('ServiceWorker.enable'); await c.send('ServiceWorker.stopAllWorkers'); await c.detach() };
  await start(); await page.waitForFunction(() => typeof addXP === 'function' && typeof learningPath !== 'undefined' && !!learningPath?.model); await page.evaluate(() => addXP(50, 'synthetic-cache-damage')); await ready(); await whole();
  const text = k => read(file(k)).toString(), JS = 'text/javascript';
  async function scenario(name, fn) { if (process.env.ONLY && !name.includes(process.env.ONLY)) return; const t0 = Date.now(); net.down = false; net.over = {}; net.hits = [];
   try { await fn(); done.push(name); console.log('ok   ' + name + ' ' + (Date.now() - t0) + ' ms') } catch (e) { failed.push(name); console.log('FAIL ' + name + ': ' + e.message.split('\n')[0]) }
   // the next scenario starts from a whole cache, whatever this one left
   net.down = false; net.over = {}; for (const k of await bad()) await put(k, text(k), T[path.extname(file(k))]); for (const n of await lab.evaluate(() => caches.keys())) if (n !== CACHE) await lab.evaluate(n => caches.delete(n), n); await start(); await ready().catch(() => {}) }
  const online = (name, k, body, type = JS) => scenario(name, async () => { await put(k, body, type); await start(); await ready(); await whole(20000); assert(hits(file(k)) >= 1 && hits(file(k)) <= 2, 'downloaded ' + hits(file(k)) + ' times') });
  await online('damaged JavaScript', CORE, '/* synthetic damaged core */');
  await online('HTML instead of JavaScript', APP, '<!doctype html><title>Wi-Fi login</title>', 'text/html');
  await online('empty file', CORE, '');
  await online('partial file', APP, text(APP).slice(0, 200000));
  await online('right bytes, wrong MIME type', CORE, text(CORE), 'text/plain');
  await online('bytes of another release', APP, text(APP).replace(/const RELEASE_VERSION="\d+"/, 'const RELEASE_VERSION="300"'));
  await online('damaged stylesheet', CSS, 'body{display:none}', 'text/css');
  await scenario('damaged page', async () => { for (const k of ['./', './index.html']) await put(k, '<!doctype html><title>half a pa', 'text/html'); await start(); await ready(); await whole(20000) });
  await scenario('many damaged files at once', async () => { for (const k of Object.keys(SUM).filter(k => /\.m?js\?/.test(k)).slice(0, 40)) await put(k, 'damaged(', JS); await start(); await ready(); await whole(30000) });
  await scenario('a damaged file that the first screen does not need', async () => { const k = Object.keys(SUM).filter(k => /\.m?js\?/.test(k) && !read('index.html').includes(k)).pop(); await stopWorker(); await put(k, 'damaged(', JS); await start(); await ready(); await whole(30000); assert(hits(file(k)) <= 2) });
  await scenario('several tabs at once', async () => { const more = [await ctx.newPage(), await ctx.newPage()]; try { await put(CORE, 'damaged(', JS); await put(APP, '', JS); await Promise.all([page, ...more].map(p => start(p))); for (const p of [page, ...more]) await ready(p, 30000); await whole(20000); for (const k of [CORE, APP]) assert(hits(file(k)) <= 3, file(k) + ' downloaded ' + hits(file(k)) + ' times') } finally { for (const p of more) await p.close() } });
  await scenario('offline: a damaged page has a whole twin', async () => { await put('./', '<!doctype html><title>half', 'text/html'); net.down = true; await start(); await ready(); net.down = false; await start(); await ready(); await whole(20000) });
  await scenario('offline: the whole copy of the previous release is used', async () => { await put(CORE, text(CORE), JS, 'leren-be-v304'); await put(CORE, 'damaged(', JS); net.down = true; await start(); await ready(); net.down = false; await start(); await ready(); await whole(20000) });
  await scenario('offline without any whole copy: nothing deleted, recovery when the network is back', async () => { await put(CORE, 'damaged(', JS); const n = Object.keys(await state()).length; net.down = true; for (let i = 0; i < 3; i++) { await start(); await sleep(1200) } assert.equal(Object.keys(await state()).length, n, 'no entry deleted'); assert.deepEqual(await bad(), [CORE], 'the other entries are untouched'); assert.equal(await lab.evaluate(() => localStorage.poly_score), '50'); net.down = false; await start(); await ready(); await whole(20000) });
  await scenario('the server also has damaged bytes: bounded tries, nothing stored, later recovery', async () => { net.over[file(CORE)] = '<!doctype html><title>login</title>'; await put(CORE, 'damaged(', JS); let navs = 0; const f = () => navs++; page.on('framenavigated', f); await start(); await sleep(9000); page.off('framenavigated', f); assert.equal(navs, 1, 'the page does not reload itself'); assert(hits(file(CORE)) >= 1, 'it was tried'); assert(hits(file(CORE)) <= 3, 'tried ' + hits(file(CORE)) + ' times in one start'); assert.deepEqual(await bad(), [CORE], 'the other entries are untouched'); const st = (await state())[CORE]; assert.notEqual(st.sum, sha(net.over[file(CORE)]), 'the wrong answer is not stored'); net.over = {}; await start(); await ready(); await whole(20000) });
  await scenario('repeated starts of a whole cache download nothing again', async () => { for (let i = 0; i < 4; i++) { await start(); await ready() } await sleep(6500); const again = net.hits.filter(p => Object.keys(SUM).some(k => file(k) === p)); assert.deepEqual(again, []); await whole() });
  await scenario('missing picture and missing script are still filled in', async () => { const pic = 'img/lexi/states/thinking.webp'; await put(CORE, 'damaged(', JS); await drop('./' + pic); await stopWorker(); await start(); await ready(); await waitAsync(lab, async ([n, k]) => !!(await (await caches.open(n)).match(k)), [CACHE, './' + pic], {timeout: 30000}); await whole(20000) });
  const V = CORE.replace(/\?v=.*/, '?v=9999'), core = text(CORE) + '\n/* next */\n', html = text('./index.html').split(CORE).join(V), sum = {...SUM}; delete sum[CORE]; Object.assign(sum, {[V]: sha(core), './': sha(html), './index.html': sha(html)});
  const next = {[file(CORE)]: core, 'index.html': html, 'offline-shell.txt': html}, sw = worker.split(CACHE).join('leren-be-v9999').split(CORE).join(V).replace(/const SHELL_INTEGRITY = \{.*?\};/, () => 'const SHELL_INTEGRITY = ' + JSON.stringify(sum) + ';');
  await scenario('a newer release is on the server and the page itself is lost: the newer page opens', async () => { net.over = next; for (const k of ['./', './index.html', CORE]) await put(k, 'damaged(', T[path.extname(file(k))]); await start(); await ready(page, 30000); assert.deepEqual((await bad()).sort(), ['./', './index.html', CORE].sort(), 'nothing of the newer release is stored in this cache') });
  await scenario('a newer release is on the server: the update heals the app', async () => {
   net.over = {...next, 'sw.js': sw}; await put(CORE, 'damaged(', JS); await start();
   // pages keep opening until the update takes over, so the outgoing worker still has its delayed check to do at that moment
   const tab = await ctx.newPage(); let on = true; const opening = (async () => { while (on) { await tab.goto(base + 'qa-none.html', {waitUntil: 'commit'}).catch(() => {}); await sleep(1500) } })();
   await lab.evaluate(() => navigator.serviceWorker.getRegistration().then(r => r.update()));
   await waitAsync(lab, async () => { const k = await caches.keys(); return k.length === 1 && k[0] === 'leren-be-v9999' }, null, {timeout: 90000}).catch(() => { throw Error('the update did not install') }).finally(async () => { on = false; await opening; await tab.close() });
   await start(); await ready(); await sleep(6500); assert.deepEqual(await lab.evaluate(() => caches.keys()), ['leren-be-v9999'], 'the outgoing worker does not bring its cache back') });
  // the last scenario leaves the newer release installed: nothing may run after it
  console.log((failed.length ? 'FAIL' : 'PASS') + ': damaged release cache (' + CACHE + ') — ' + done.length + ' of ' + (done.length + failed.length) + ' scenarios' + (failed.length ? '; failed: ' + failed.join('; ') : ''));
 } finally { await browser.close(); server.closeAllConnections?.(); server.close() }
 process.exit(failed.length ? 1 : 0);
})().catch(e => { console.error(e.stack || e); process.exit(1) });
