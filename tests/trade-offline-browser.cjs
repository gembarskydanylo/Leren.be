// 311 · The chosen trade works without a connection although it was never opened in this release (an update empties the cache):
// all 25 parts and every picture; without a chosen trade, or with data saver on, nothing extra is downloaded.
// Real Service Worker on localhost, synthetic learner; Chromium with an emulated phone, NOT a device. Run: node tests/trade-offline-browser.cjs
const {waitAsync} = require('./lib/wait-async.cjs'), http = require('node:http'), fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict'), root = path.join(__dirname, '..');
const T = {'.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2'};
const SEED = {poly_ui: 'uk', leren_welcome_seen: 'true', leren_tour_done: 'true', leren_level_asked: '1', leren_onboarding_language_v1: '1', leren_start_known_v1: '"zero"', leren_profile_v1: '{"v":1,"pace":"balanced","namePrompt":"done","source":"existing"}'};
(async () => {
 let chromium; try { ({chromium} = require('playwright')) } catch { console.log('SKIP: Playwright is not installed'); return }
 const seen = [], server = http.createServer((q, r) => { const u = decodeURIComponent(new URL(q.url, 'http://x').pathname), f = path.join(root, u.endsWith('/') ? u + 'index.html' : u); if (/jobs/.test(u)) seen.push([q.headers['x-who'] || '', u]);
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end() } r.setHeader('content-type', T[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r) });
 await new Promise(r => server.listen(0, '127.0.0.1', r)); const B = 'http://localhost:' + server.address().port + '/', b = await chromium.launch();
 const visit = async (who, seed, saver) => { const c = await b.newContext({viewport: {width: 390, height: 844}, extraHTTPHeaders: {'x-who': who}}); await c.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await c.addInitScript(([s, saver]) => { for (const k in s) if (localStorage.getItem(k) === null) localStorage.setItem(k, s[k]); if (saver) Object.defineProperty(navigator, 'connection', {value: {saveData: true}}) }, [{...SEED, ...seed}, saver]);
  const p = await c.newPage(); await p.goto(B); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForFunction(() => navigator.serviceWorker.controller, null, {timeout: 60000}).catch(() => {}); await p.reload(); await p.waitForFunction(() => navigator.serviceWorker.controller && typeof tradeOffline === 'function'); return {c, p} };
 try {
  const [mine, none, saver] = await Promise.all([visit('mine', {leren_grammar_job: '"poets"'}), visit('none', {}), visit('saver', {leren_grammar_job: '"poets"'}, true)]);
  // by itself, a while after the start
  await waitAsync(mine.p, async () => { const j = globalThis.LerenGrammarJobsMore?.poets; if (!j) return false; for (const s of [LerenGrammarJobs.find(j => j.id === 'poets').file, ...Object.values(j.pic)]) if (!await caches.match(s)) return false; return true }, null, {timeout: 60000});
  assert.equal(await none.p.evaluate(() => tradeOffline()), false); assert.equal(await saver.p.evaluate(() => tradeOffline()), false);
  for (const x of [none, saver]) assert.deepEqual(await x.p.evaluate(async () => { const out = []; for (const n of await caches.keys()) for (const r of await (await caches.open(n)).keys()) if (/img\/jobs\/|grammar\/jobs\//.test(r.url)) out.push(r.url); return out }), [], 'nothing extra is stored');
  server.closeAllConnections(); await new Promise(r => server.close(r)); // no connection from here on
  const p = mine.p; await p.goto(B); await p.waitForFunction(() => typeof grammarOpen === 'function' && window.LerenLazy); await p.evaluate(() => grammarOpen({job: 'poets'})); await p.waitForSelector('[data-part="25"]', {timeout: 15000}); assert.equal(await p.locator('[data-part]').count(), 25);
  await p.locator('[data-part="14"]').click(); await p.waitForFunction(() => document.querySelector('.gc-pic.is-big img')?.naturalWidth > 0, null, {timeout: 10000});
  assert.deepEqual(await p.evaluate(async () => { const bad = []; for (const s of Object.values(LerenGrammarJobsMore.poets.pic)) await new Promise(k => { const i = new Image(); i.onload = k; i.onerror = () => { bad.push(s); k() }; i.src = s }); return bad }), [], 'every picture works offline');
  console.log('PASS: the chosen trade is complete without a connection (25 parts, all pictures) though it was never opened; nothing extra without a trade or on data saver');
 } finally { await b.close(); server.close() }
})().catch(e => { console.error(e); process.exit(1) });
