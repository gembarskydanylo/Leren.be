// TEST-060 · CLS and an INP estimate for a tree (diagnostic, not part of tests/*.cjs). Emulated phone 390×844, CPU ×4 (CDP),
// local server, synthetic learner, Service Worker blocked (first visit). CLS = layout-shift sum (without recent input) during the
// first 10 s; INP estimate = the longest Event Timing duration of real taps: «Почати навчання», then three answers in the lesson.
// Chromium on a server, not a phone: compare trees under the same conditions, do not read it as field data.
//   node tests/diagnostics/test-060/vitals.cjs <tree> [runs]
const path = require('node:path'), fs = require('node:fs'), http = require('node:http');
const root = path.resolve(process.argv[2] || path.join(__dirname, '../../..')), RUNS = +process.argv[3] || 3;
const {chromium} = require('playwright');
const T = {'.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff': 'font/woff', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.m4a': 'audio/mp4', '.txt': 'text/plain'};
const SEED = {poly_ui: 'uk', leren_welcome_seen: 'true', leren_tour_done: 'true', leren_level_asked: '1', leren_onboarding_language_v1: '1', leren_start_known_v1: '"zero"', leren_release_seen: '"999"'};
const median = a => { const s = [...a].sort((x, y) => x - y); return s[Math.floor((s.length - 1) / 2)] };
(async () => {
 const server = http.createServer((q, r) => { let f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (f.endsWith(path.sep)) f += 'index.html';
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end() }
  r.setHeader('content-type', T[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r) });
 await new Promise(r => server.listen(0, '127.0.0.1', r)); const B = 'http://localhost:' + server.address().port + '/';
 const browser = await chromium.launch(), out = {cls: [], inp: []};
 for (let i = 0; i < RUNS; i++) {
  const ctx = await browser.newContext({viewport: {width: 390, height: 844}, hasTouch: true, isMobile: true, serviceWorkers: 'block'});
  await ctx.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await ctx.addInitScript(s => { for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v);
   window.__cls = 0; window.__ev = [];
   new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value }).observe({type: 'layout-shift', buffered: true});
   new PerformanceObserver(l => { for (const e of l.getEntries()) if (e.interactionId) window.__ev.push({name: e.name, d: e.duration}) }).observe({type: 'event', buffered: true, durationThreshold: 16}) }, SEED);
  const page = await ctx.newPage(), cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', {rate: 4});
  await page.goto(B); await page.waitForFunction(() => document.querySelector('#learningPath .td-start'), null, {timeout: 60000}); await page.waitForTimeout(10000);
  const cls = await page.evaluate(() => window.__cls);
  await page.tap('#learningPath .td-start'); await page.waitForTimeout(1500);
  for (let k = 0; k < 3; k++) { const b = page.locator('#learningPath .lp-options button, #learningPath .fl-options button, #learningPath button.lp-opt').first(); if (await b.count()) { await b.tap().catch(() => {}); await page.waitForTimeout(1200) } }
  const ev = await page.evaluate(() => window.__ev);
  out.cls.push(+cls.toFixed(4)); out.inp.push(ev.length ? Math.max(...ev.map(e => e.d)) : null);
  await ctx.close();
 }
 await browser.close(); server.close();
 console.log(JSON.stringify({tree: root, runs: RUNS, cls: out.cls, clsMedian: median(out.cls), inp: out.inp, inpMedian: median(out.inp.filter(x => x != null))}));
})().catch(e => { console.error(e); process.exit(1) });
