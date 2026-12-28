// 311 · Android / browser «Back»: one step back inside the app on every screen, never out of it, except on «Сьогодні» itself.
// Real taps (browsers skip history entries made without one), synthetic learner, no network. Chromium with an emulated phone, NOT a device.
// Run: node tests/back-button-browser.cjs
const assert = require('node:assert/strict'), fs = require('node:fs'), os = require('node:os'), path = require('node:path'), {start, SEED} = require('./lib/local-app.cjs');
const more = id => async p => { await p.locator('[data-tab="more"], [data-dock="more"]').first().click(); await p.locator(`[data-more="${id}"]`).click() };
const dock = id => p => p.locator(`[data-tab="${id}"], [data-dock="${id}"]`).first().click();
// The browser's own Back (chrome.tabs.goBack through a small extension): Playwright's page.goBack() does not skip the entries that Chrome skips,
// so the first version of this test passed while a second Back closed the app.
const EXT = path.join(__dirname, 'lib/real-back');
const phone = async (extra = {}) => { const {chromium} = require('playwright'), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lb-back-')), ctx = await chromium.launchPersistentContext(dir, {channel: 'chromium', headless: true, viewport: {width: 390, height: 844}, hasTouch: true, isMobile: true, args: ['--disable-extensions-except=' + EXT, '--load-extension=' + EXT]});
 const w = ctx.serviceWorkers()[0] || await ctx.waitForEvent('serviceworker'); await ctx.route(/^https?:\/\/(?!localhost)/, r => r.abort());
 await ctx.addInitScript(() => { try { navigator.serviceWorker.register = () => new Promise(() => {}) } catch {} }); await ctx.addInitScript(s => { if (localStorage.getItem('reg-seeded')) return; for (const k in s) localStorage.setItem(k, s[k]); localStorage.setItem('reg-seeded', '1') }, {...SEED, ...extra});
 const p = ctx.pages()[0] || await ctx.newPage(), errors = []; p.on('pageerror', e => errors.push(e.message)); const cdp = await ctx.newCDPSession(p);
 // looks without a user gesture: Playwright's evaluate counts as a tap and would hide the problem
 const quiet = async f => { const r = await cdp.send('Runtime.evaluate', {expression: '(' + f + ')()', returnByValue: true, awaitPromise: true, userGesture: false}); if (r.exceptionDetails) throw Error(JSON.stringify(r.exceptionDetails).slice(0, 300)); return r.result.value };
 const wait = async (f, ms = 20000) => { for (const end = Date.now() + ms; Date.now() < end;) { if (await quiet(f).catch(() => false)) return; await new Promise(r => setTimeout(r, 60)) } throw Error('waited in vain for ' + f) };
 return {p, errors, quiet, wait, back: async (ms = 700) => { await w.evaluate(() => back()); await new Promise(r => setTimeout(r, ms)) }, close: async () => { await ctx.close(); fs.rmSync(dir, {recursive: true, force: true}) }} };
const state = a => a.quiet(() => typeof view === 'undefined' ? {out: true} : ({home: view === 'path' && learningPath.screen === 'home', view, screen: learningPath.screen, open: [...document.querySelectorAll('dialog[open],.sheet:not([hidden]),.gc-stage,.lexi-host')].filter(n => n.getClientRects().length).length, n: history.length, st: JSON.stringify(history.state)})), today = s => s.home && !s.open;
const pause = ms => new Promise(r => setTimeout(r, ms));
(async () => {
 const app = await start(), OUT = app.base + 'privacy.html';
 const fresh = async extra => { const a = await phone(extra); await a.p.goto(OUT); await a.p.goto(app.base); await a.wait(() => !!window.LerenBack && typeof learningPath !== 'undefined' && !!learningPath?.model && !!document.querySelector('.td-home button')); await pause(300); return a };
 // Back until the page is left; no touch in between. Returns how many Backs led to «Сьогодні»
 const down = async (a, name) => { let n = 0, s = await state(a); while (!today(s) && n < 8) { await a.back(); n++; s = await state(a); assert.ok(!s.out, name + ': Back ' + n + ' left the app') } assert.ok(today(s), name + ': Back leads to Today ' + JSON.stringify(s)); await pause(900); await a.back(); assert.ok((await state(a)).out, name + ': on Today the next Back leaves the app, no trap'); return n };
 const learn = dock('learn'), topic = async p => { await learn(p); await pause(300); await p.locator('#learningPath [data-chapter]').first().click() }, trade = async (p, part) => { await learn(p); await p.getByText('Професії', {exact: true}).first().click(); await p.locator('[data-job="poets"]').click({timeout: 15000}); await p.locator('[data-part]').first().waitFor(); if (part) await p.locator('[data-part]').first().click() };
 const SCREENS = { // name: [open it with taps, how many Back presses in a row lead to «Сьогодні»]
  'Learn': [learn, 1], 'Games': [dock('games'), 1], 'More': [dock('more'), 1], 'Profile': [more('profile'), 1], 'Dictionary': [more('dict'), 1], 'Progress': [more('progress'), 1], 'Tests': [more('tests'), 1], 'Clock': [more('clock'), 1], 'Settings': [more('settings'), 1],
  'Free practice': [more('free'), 2], 'Learning centre': [async p => { await more('grammar')(p); await p.locator('.gc-stage .gc-title').waitFor() }, 1], 'Learn → a topic': [topic, 2],
  'Games → a game': [async p => { await dock('games')(p); await pause(300); await p.locator('[data-game]').first().click(); await p.locator('#card .g-back').waitFor() }, 2],
  'Games, then More over it': [async p => { await dock('games')(p); await pause(500); await dock('more')(p) }, 2],
  // a part → the trade → the list of trades → the learning centre → the map → «Сьогодні»
  'Learn → trades → a trade': [p => trade(p, false), 4], 'Learn → trades → a trade → a part': [p => trade(p, true), 5],
  'A lesson': [async p => { await p.locator('.td-home button').first().click(); await p.waitForFunction(() => document.documentElement.classList.contains('lp-focus')) }, 1]};
 try {
  const todo = Object.entries(SCREENS); await Promise.all([0, 1, 2].map(async () => { while (todo.length) { const [name, [open, presses]] = todo.shift(), a = await fresh(); try {
   assert.ok(today(await state(a)), name + ': starts on Today'); await open(a.p); await pause(900); assert.equal(await down(a, name), presses, name + ': one step at a time'); assert.deepEqual(a.errors, [], name) } finally { await a.close() } } }));
  const extra = [
   // windows closed with ✕ or left by a tap on «Сьогодні»: no dead Back, no trap, no pile
   async () => { const a = await fresh(), n0 = (await state(a)).n; for (let i = 0; i < 4; i++) { await dock('games')(a.p); await pause(250); await dock('today')(a.p); await pause(900) } const s = await state(a); assert.ok(today(s)); assert.equal(s.st, 'null', 'nothing of ours is left on Today'); assert.ok(s.n - n0 <= 5, 'four visits, one stock: ' + (s.n - n0)); await a.back(); assert.ok((await state(a)).out, 'Back leaves at once'); await a.close() },
   // a reload with a window open: the app starts on «Сьогодні», the first Back leaves
   async () => { const a = await fresh(); await topic(a.p); await pause(900); await a.p.reload(); await a.wait(() => !!window.LerenBack && !!document.querySelector('.td-home button')); await pause(1900); assert.ok(today(await state(a))); await a.back(); assert.ok((await state(a)).out, 'after a reload the first Back leaves'); await a.close() },
   // a lesson left with ✕ takes its own entry away a moment later: a window opened meanwhile stays, and Back closes it
   async () => { const a = await fresh(); await a.p.locator('.td-home').click({position: {x: 5, y: 5}}); await a.p.evaluate(() => learningPath.start()); await a.wait(() => !!history.state?.fl); await a.p.evaluate(() => { learningPath.home(); openProfile() }); await pause(900); assert.equal((await state(a)).open, 1, 'the profile stays open'); await a.close() },
   // the learning centre closed with ✕ from deep inside, back on the map: one Back to «Сьогодні»
   async () => { const a = await fresh(); await trade(a.p, false); await pause(400); await a.p.locator('.gc-stage .gc-ic').last().click(); await a.wait(() => !document.querySelector('.gc-stage')); await pause(900); assert.equal((await state(a)).screen, 'map'); assert.equal(await down(a, 'after ✕'), 1); await a.close() }];
  await Promise.all([0, 1].map(async k => { for (let i = k; i < extra.length; i += 2) await extra[i]() }));
  console.log('PASS: the browser’s own Back, pressed again and again without a touch, goes one step at a time on ' + Object.keys(SCREENS).length + ' screens and leaves the app only from Today; nothing piles up, no dead press after ✕ or a reload');
 } finally { await app.close() }
})().catch(e => { console.error(e); process.exit(1) });
