// TEST-060 · The browser is closed while the new Service Worker is still installing (phone killed, app swiped away), then
// opened again. Chromium with a persistent profile on localhost (emulated phone), real Service Worker, synthetic learner.
// 1. install PREV (origin/main) completely, build a learner, snapshot every leren_* / poly_* key;
// 2. deploy this tree slowly (each file 250 ms) and close the browser mid-install;
// 3. open the same profile again: the app starts with ONE coherent release (every script of the page belongs to PREV's or
//    this tree's index.html, never a mix), the release still in charge has a complete cache, learner keys unchanged, no errors;
// 4. at normal speed the update completes: new cache only, update bar + one tap → this release, keys unchanged, offline start.
// Run: node tests/sw-restart-during-update-browser.cjs
const {waitAsync} = require('./lib/wait-async.cjs');
const fs = require('node:fs'), path = require('node:path'), http = require('node:http'), os = require('node:os'), assert = require('node:assert/strict'), {execSync} = require('node:child_process');
const repo = path.join(__dirname, '..'), PREV = process.env.PREV || 'origin/main';
const cacheOf = s => (s.match(/const CACHE_NAME = "(leren-be-v\d+)"/) || [])[1];
const CHANGES = /^(leren_release_seen|leren_upd_done|leren_sync_at|leren_sync_base|leren_sync_backup|leren_persist_asked|leren_banner_last|seeded)$/;
const scriptsOf = html => new Set([...html.matchAll(/<script src="\.\/([^"]+)"/g)].map(m => m[1]));
(async () => {
 try { execSync(`git -C "${repo}" rev-parse --verify ${PREV}`, {stdio: 'ignore'}) } catch { console.log('SKIP: ' + PREV + ' not available (shallow clone?)'); return }
 let chromium; try { ({chromium} = require('playwright')) } catch { console.log('SKIP: Playwright is not installed'); return }
 const prevRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'lerenbe-prev-')), profile = fs.mkdtempSync(path.join(os.tmpdir(), 'lerenbe-profile-'));
 execSync(`git -C "${repo}" archive ${PREV} | tar -x -C "${prevRoot}"`, {maxBuffer: 1 << 30});
 const prevCache = cacheOf(fs.readFileSync(path.join(prevRoot, 'sw.js'), 'utf8')), curCache = cacheOf(fs.readFileSync(path.join(repo, 'sw.js'), 'utf8'));
 if (prevCache === curCache) { console.log('SKIP: ' + PREV + ' and this tree have the same cache name (' + curCache + ')'); return }
 const prevScripts = scriptsOf(fs.readFileSync(path.join(prevRoot, 'index.html'), 'utf8')), curScripts = scriptsOf(fs.readFileSync(path.join(repo, 'index.html'), 'utf8'));
 let root = prevRoot, delay = 0, curServed = 0;
 const T = {'.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.m4a': 'audio/mp4', '.webmanifest': 'application/manifest+json', '.woff': 'font/woff', '.woff2': 'font/woff2', '.txt': 'text/plain', '.tsv': 'text/plain'};
 const server = http.createServer((q, r) => {
  let f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (f.endsWith(path.sep)) f += 'index.html';
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end() }
  if (root === repo) curServed++;
  setTimeout(() => { r.setHeader('content-type', T[path.extname(f)] || 'application/octet-stream'); r.setHeader('cache-control', 'no-cache'); fs.createReadStream(f).pipe(r) }, delay);
 });
 await new Promise(r => server.listen(0, '127.0.0.1', r)); const B = 'http://localhost:' + server.address().port + '/';
 const SEED = {poly_ui: 'uk', leren_home_v1: 'path', leren_welcome_seen: 'true', leren_onboarding_language_v1: '1', leren_start_known_v1: 'zero', leren_tour_done: 'true', leren_level_asked: '1', poly_streak: '7'};
 const snap = page => page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (/^(leren_|poly_)/.test(k)) o[k] = localStorage.getItem(k) } return o });
 const changed = (a, b) => Object.keys(a).filter(k => !CHANGES.test(k) && a[k] !== b[k]);
 const launch = async () => { const ctx = await chromium.launchPersistentContext(profile, {viewport: {width: 390, height: 844}, hasTouch: true}); await ctx.route(/^https?:\/\/(?!localhost)/, r => r.abort()); return ctx };
 const ready = page => page.waitForFunction(() => typeof score === 'number' && typeof setView === 'function' && window.learningPath, null, {timeout: 60000});
 const steps = [];
 let ctx;
 try {
  // 1 · PREV installed and in use
  ctx = await launch(); let page = ctx.pages()[0] || await ctx.newPage(); const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(s => { if (localStorage.getItem('seeded')) return; for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); localStorage.setItem('seeded', '1') }, SEED);
  await page.goto(B); await waitAsync(page, n => caches.keys().then(k => k.includes(n)), prevCache, {timeout: 120000});
  await page.reload(); await ready(page);
  await page.evaluate(() => { for (let i = 0; i < 4; i++) addXP(10, 'restart:' + i); const m = learningPath.model; m.start(); m.save() });
  await page.waitForTimeout(400); const before = await snap(page); steps.push(prevCache + ' in use, XP ' + await page.evaluate(() => score));
  // 2 · slow deploy, browser closed while the new worker installs
  root = repo; delay = 250; curServed = 0;
  await page.evaluate(() => navigator.serviceWorker.getRegistration().then(r => r.update()).catch(() => {}));
  await waitAsync(page, () => navigator.serviceWorker.getRegistration().then(r => !!(r && r.installing)), null, {timeout: 60000});
  const t0 = Date.now(); while (curServed < 40 && Date.now() - t0 < 60000) await page.waitForTimeout(100);
  assert(curServed >= 40, 'the install had started downloading (' + curServed + ' files)');
  const mid = await page.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); return {installing: !!r.installing, keys: await caches.keys()} });
  assert.equal(mid.installing, true, 'closed while the new worker was still installing');
  await ctx.close(); steps.push('browser closed mid-install after ' + curServed + ' files (caches ' + mid.keys.join(', ') + ')');
  // 3 · reopen (still slow): one coherent release, the release in charge complete, keys unchanged
  ctx = await launch(); page = ctx.pages()[0] || await ctx.newPage(); page.on('pageerror', e => errors.push(e.message));
  await page.goto(B); await ready(page);
  const st = await page.evaluate(async () => ({rel: RELEASE_VERSION, scripts: [...document.scripts].map(s => s.getAttribute('src')).filter(s => s && !/^https?:/.test(s)).map(s => s.replace(/^\.\//, '')), ctrl: !!navigator.serviceWorker.controller}));
  const inPrev = st.scripts.every(s => prevScripts.has(s)), inCur = st.scripts.every(s => curScripts.has(s));
  assert(inPrev || inCur, 'no mix of releases on the page: ' + st.scripts.filter(s => !prevScripts.has(s) && !curScripts.has(s)).join(', '));
  const inCharge = inPrev && !inCur ? prevCache : curCache;
  const complete = await page.evaluate(async n => { const c = await caches.open(n); const ks = await c.keys(); return ks.length }, inCharge);
  assert(complete > 50, 'the release in charge (' + inCharge + ') has its cache (' + complete + ' entries)');
  assert.deepEqual(changed(before, await snap(page)), [], 'learner keys unchanged after the restart');
  steps.push('reopened: release ' + st.rel + ' (' + (inPrev && !inCur ? 'previous' : 'new') + '), scripts of one release only, cache ' + inCharge + ' with ' + complete + ' entries, keys unchanged');
  // 4 · normal speed: the update completes
  delay = 0;
  await page.evaluate(() => navigator.serviceWorker.getRegistration().then(r => r.update()).catch(() => {}));
  await waitAsync(page, n => caches.keys().then(k => k.length === 1 && k[0] === n), curCache, {timeout: 180000});
  if (st.rel !== curCache.replace(/\D/g, '')) { await page.waitForSelector('#updBar', {timeout: 60000}); await page.click('#updBar .btn.primary'); await page.waitForLoadState('load') }
  else await page.reload();
  await page.waitForFunction(v => typeof RELEASE_VERSION === 'string' && RELEASE_VERSION === v, curCache.replace(/\D/g, ''), {timeout: 60000}); await ready(page);
  assert.deepEqual(changed(before, await snap(page)), [], 'learner keys unchanged after the update');
  await ctx.setOffline(true); await page.reload(); await ready(page);
  assert.equal(await page.evaluate(() => RELEASE_VERSION), curCache.replace(/\D/g, ''), 'offline: the new release starts');
  await ctx.setOffline(false);
  assert.deepEqual(errors, [], 'no page errors');
  steps.push('update completed: ' + curCache + ' only, keys unchanged, offline start');
 } finally { try { await ctx.close() } catch {} server.close(); fs.rmSync(prevRoot, {recursive: true, force: true}); fs.rmSync(profile, {recursive: true, force: true}) }
 console.log('PASS: browser restart during an update ' + prevCache + ' → ' + curCache + ' — ' + steps.join('; '));
})().catch(e => { console.error(e); process.exit(1) });
