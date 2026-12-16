// TEST-054: interaction latency (INP-like) on the local copy, Chromium, phone viewport, CPU ×4 slowdown.
// Event Timing API (PerformanceObserver 'event', durationThreshold 16): taps on answers, «Далі», screen switches.
// INP ≈ the 98th percentile of interaction durations. Lab value — not field data (CrUX) and not a physical device.
// Usage: node tests/qa054/inp-local.cjs <outdir>
const {chromium} = require('playwright'), fs = require('node:fs'), path = require('node:path');
const {serve, context, open, recorder, playLesson} = require('./lib.cjs');
const OUT = process.argv[2] || 'qa054-inp';
(async () => {
  const server = await serve(), browser = await chromium.launch(), R = recorder('inp-local'), errors = [];
  const ctx = await context(browser, {viewport: {width: 390, height: 844}});
  await ctx.addInitScript(() => { window.__ev = []; new PerformanceObserver(l => { for (const e of l.getEntries()) if (e.interactionId) window.__ev.push({name: e.name, d: e.duration}) }).observe({type: 'event', durationThreshold: 16, buffered: true}) });
  const p = await open(ctx, server.base, errors);
  const cdp = await ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', {rate: 4});
  // learning-path lesson by real taps
  await p.evaluate(() => openToday()); await p.waitForTimeout(500);
  const b = p.getByRole('button', {name: /Почати навчання|Продовжити/}).first(); if (await b.count()) await b.click();
  await p.waitForTimeout(800); await playLesson(p, {max: 40});
  // classic quiz cards and screen switches through the bottom navigation
  await p.evaluate(() => { mode = 'quiz'; lessonMode = 'quiz'; setView('lesson'); newRound() }); await p.waitForTimeout(400);
  for (let i = 0; i < 10; i++) { const o = p.locator('#card .opt:not(.correct):not(.incorrect)'); if (!await o.count()) break; await o.first().click({timeout: 3000}).catch(() => {}); await p.waitForTimeout(200); await p.locator('#view-lesson .btn.primary:visible').first().click({timeout: 3000}).catch(() => {}); await p.waitForTimeout(250) }
  for (const sel of ['#settingsBtn']) await p.locator(sel).first().click({timeout: 3000}).catch(() => {});
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  const ev = await p.evaluate(() => window.__ev);
  // one interaction = max duration among entries with the same interactionId; here entries are already per event, take per-event durations
  const d = ev.map(e => e.d).sort((a, b) => a - b), q = f => d.length ? d[Math.min(d.length - 1, Math.floor(f * d.length))] : null;
  const res = {interactions: d.length, p50: q(0.5), p75: q(0.75), p98: q(0.98), max: d[d.length - 1] || null, cpuSlowdown: 4, worst: ev.sort((a, b) => b.d - a.d).slice(0, 5)};
  R.check('INP-01', 'interaction latency p98 ≤ 200 ms (good INP) with CPU ×4', res.p98 !== null && res.p98 <= 200, res, res.p98 === null ? 'BLOCKED' : res.p98 <= 500 && res.p98 > 200 ? 'PARTIAL' : undefined);
  R.check('INP-99', 'no JavaScript errors', !errors.length, errors);
  fs.mkdirSync(OUT, {recursive: true}); fs.writeFileSync(path.join(OUT, 'inp.json'), JSON.stringify(res, null, 1)); R.save(OUT);
  await browser.close(); server.close();
})().catch(e => { console.error(e); process.exit(1) });
