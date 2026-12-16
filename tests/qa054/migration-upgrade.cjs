// TEST-054 · real upgrade paths. For each old release (extracted with `git archive <commit>` into <reldir>/<release>),
// serve it on one fixed origin with the Service Worker allowed, let a synthetic learner finish a lesson there, then switch
// the server to the current checkout (298) on the SAME origin, let the Service Worker update, and check what survived.
// Usage: node tests/qa054/migration-upgrade.cjs <reldir> <outdir> [releases=264,279,284,292,297]
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), {chromium} = require('playwright');
const {SEED, playLesson, recorder} = require('./lib.cjs');
const CUR = path.resolve(__dirname, '../..');
const [REL, OUT, LIST = '264,279,284,292,297'] = process.argv.slice(2); fs.mkdirSync(OUT, {recursive: true});
const T = {'.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.avif': 'image/avif', '.m4a': 'audio/mp4', '.woff2': 'font/woff2', '.woff': 'font/woff', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain', '.xml': 'application/xml'};
let root = CUR;
const server = http.createServer((q, r) => { let f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (f.endsWith(path.sep)) f += 'index.html';
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end() } r.setHeader('content-type', T[path.extname(f)] || 'application/octet-stream'); r.setHeader('cache-control', 'no-cache'); fs.createReadStream(f).pipe(r) });
const R = recorder('migration-upgrade');
const snap = p => p.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (/^(poly_|leren_)/.test(k)) o[k] = localStorage.getItem(k) } return {v: typeof RELEASE_VERSION !== 'undefined' ? RELEASE_VERSION : '?', ls: o} });
const pathOf = s => { try { const x = JSON.parse(s.ls.leren_path_v1 || '{}'); return {done: Object.keys(x.completed || {}).sort(), mistakes: (x.mistakes || []).length, session: x.session && x.session.lesson} } catch (e) { return {bad: true} } };
(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r)); const base = 'http://localhost:' + server.address().port + '/';
  const browser = await chromium.launch();
  for (const rel of LIST.split(',')) {
    root = path.join(path.resolve(REL), rel);
    const ctx = await browser.newContext({viewport: {width: 390, height: 844}, hasTouch: true, serviceWorkers: 'allow'});
    await ctx.route(/^https?:\/\/(?!localhost)/, r => r.abort());
    await ctx.addInitScript(s => { if (localStorage.getItem('qa-seeded')) return; for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); localStorage.setItem('qa-seeded', '1') }, SEED);
    const errors = []; const p = await ctx.newPage(); p.on('pageerror', e => errors.push('PAGEERROR ' + e.message.slice(0, 160)));
    await p.goto(base); await p.waitForFunction(() => window.learningPath && window.setView, null, {timeout: 30000}); await p.waitForTimeout(1500);
    // learner: finish the first lesson (one mistake on purpose in the last part), start the next one and stop halfway, dark theme, goal 15
    await p.evaluate(() => { (window.openToday || (() => setView('path')))() }); await p.waitForTimeout(400);
    const go = p.getByRole('button', {name: /Почати навчання|Продовжити/}).first(); if (await go.count()) await go.click(); else await p.evaluate(() => learningPath.start());
    await p.waitForTimeout(700); const log1 = await playLesson(p, {wrong: n => n === 7});
    await p.evaluate(() => (window.openToday || (() => setView('path')))()); await p.waitForTimeout(400);
    const go2 = p.getByRole('button', {name: /Почати навчання|Продовжити/}).first(); if (await go2.count()) { await go2.click(); await p.waitForTimeout(700); let k = 0; await playLesson(p, {stopAt: () => ++k > 9}) }
    await p.evaluate(() => { localStorage.setItem('leren_goal_min', '15'); const t = document.getElementById('themeToggle'); if (t && document.documentElement.dataset.theme !== 'dark') t.click() });
    await p.waitForTimeout(500);
    const before = await snap(p); const bp = pathOf(before);
    // upgrade on the same origin
    root = CUR;
    let upgraded = false;
    for (let i = 0; i < 5 && !upgraded; i++) { await p.reload().catch(() => {}); await p.waitForTimeout(2500); upgraded = await p.evaluate(() => typeof RELEASE_VERSION !== 'undefined' && RELEASE_VERSION === '298').catch(() => false) }
    await p.waitForFunction(() => window.learningPath, null, {timeout: 30000}).catch(() => {}); await p.waitForTimeout(1000);
    const after = await snap(p); const ap = pathOf(after);
    await p.evaluate(() => openToday()).catch(() => {}); await p.waitForTimeout(500); await p.screenshot({path: path.join(OUT, `upgrade-${rel}-to-298.png`)});
    const theme = await p.evaluate(() => document.documentElement.dataset.theme);
    const xpB = +before.ls.poly_score || 0, xpA = +after.ls.poly_score || 0;
    R.check(`MIG-${rel}-01`, `${rel} → 298: the page really runs 298 after the update`, upgraded, {from: before.v, to: after.v});
    R.check(`MIG-${rel}-02`, `${rel} → 298: XP kept`, xpA >= xpB && xpB > 0, {xpB, xpA, log1: log1.slice(-1)});
    R.check(`MIG-${rel}-03`, `${rel} → 298: finished lessons kept`, bp.done.length > 0 && bp.done.every(d => ap.done.includes(d)), {before: bp.done, after: ap.done});
    R.check(`MIG-${rel}-04`, `${rel} → 298: unfinished lesson kept`, !bp.session || ap.session === bp.session, {before: bp.session, after: ap.session});
    R.check(`MIG-${rel}-05`, `${rel} → 298: mistakes for review kept`, ap.mistakes >= bp.mistakes, {before: bp.mistakes, after: ap.mistakes});
    R.check(`MIG-${rel}-06`, `${rel} → 298: settings kept (dark theme, goal 15 min)`, theme === 'dark' && after.ls.leren_goal_min === '15', {theme, goal: after.ls.leren_goal_min});
    R.check(`MIG-${rel}-99`, `${rel} → 298: no JavaScript errors`, !errors.length, errors.slice(0, 4));
    fs.writeFileSync(path.join(OUT, `upgrade-${rel}.json`), JSON.stringify({before, after}, null, 1));
    await ctx.close();
  }
  R.save(OUT); await browser.close(); server.close();
})().catch(e => { console.error(e); process.exit(1) });
