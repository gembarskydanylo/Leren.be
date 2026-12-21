// Install offer (modules/install/ui.js), external audit 17 Dec 2026: «no visible "Install the app" prompt».
// A quiet bar at the bottom (never a dialog) after the onboarding and the first finished lesson, on the home screen only;
// «Not now» rests it for 14 days and after the third time it is not shown again; Settings keep a row while installing is
// possible; nothing inside the installed app or after `appinstalled`; iPhone Safari gets a how-to (no install event).
// The browser's install event is synthetic here (Chromium only fires it for a real HTTPS install); this is emulation, not a
// real install on a device. Run: node tests/pwa-install-browser.cjs
const assert = require('node:assert/strict');
const {start} = require('./lib/local-app.cjs');
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1';
const fire = (page, outcome = 'accepted') => page.evaluate(o => {
 const e = new Event('beforeinstallprompt', {cancelable: true}); window.__prompted = 0;
 e.prompt = () => { window.__prompted++; return Promise.resolve() }; e.userChoice = Promise.resolve({outcome: o});
 dispatchEvent(e); return e.defaultPrevented;
}, outcome);
const state = page => page.evaluate(() => JSON.parse(localStorage.getItem('leren_install_v1') || '{}'));
const barShown = (page, ms = 12000) => page.waitForSelector('#installBar', {timeout: ms}).then(() => true, () => false);
async function finishLesson(page) { // one finished lesson of the learning path, through the engine (no shortcuts in storage)
 await page.evaluate(() => { const m = learningPath.model, l = m.recommended(); m.begin(l.id);
  for (let p = 0; p < 3; p++) { while (m.current()) m.advance(m.current().id, true); if (p < 2) m.nextPhase() }
  const f = m.finish(); recordPathResult(f.id, f.correct, f.total); setView('path'); learningPath.home() });
}
(async () => {
 const app = await start(), seen = [];
 try {
  const errors = [], page = await app.tab();
  page.on('pageerror', e => errors.push(String(e)));
  // 1 · after onboarding but before any lesson: no bar, even with the install event; the Settings row is there
  assert.equal(await fire(page), true, 'the browser mini-infobar is replaced by our offer (preventDefault)');
  assert.equal(await barShown(page, 9000), false, 'no offer before the first finished lesson');
  assert.equal(await page.evaluate(() => document.getElementById('installRow').hidden), false, 'Settings row while installing is possible');
  assert.equal(await page.locator('#installBtn').textContent(), 'Встановити');
  assert.equal(await page.evaluate(() => syncable('leren_install_v1')), false, 'the install state stays on this device (not in the account or backups)');
  seen.push('no bar before the first lesson; Settings row; device-only state');
  // 2 · after a finished lesson, on the home screen: the bar, in Ukrainian, not over the bottom mode bar, no page overflow
  await finishLesson(page);
  assert.equal(await barShown(page), true, 'offer after the first finished lesson');
  const box = await page.evaluate(() => { const b = document.getElementById('installBar').getBoundingClientRect(), d = document.querySelector('.modes-wrapper');
   const r = d && d.getClientRects().length ? d.getBoundingClientRect() : null;
   return {dock: !!r, later: document.querySelector('#installBar .inst-later').getBoundingClientRect().height, text: document.getElementById('installBar').innerText, overDock: !!r && b.bottom > r.top && b.top < r.bottom, inside: b.left >= 0 && b.right <= innerWidth && b.bottom <= innerHeight,
    overflow: document.documentElement.scrollWidth > innerWidth, dialogs: document.querySelectorAll('dialog[open]').length} });
  assert.match(box.text, /Встанови lerenbe\.com на телефон/); assert.match(box.text, /Не зараз/);
  assert.equal(box.dock, true, 'the bottom mode bar is shown (so «not over it» means something)'); assert(box.later >= 44, '«Not now» is a 44 px target');
  assert.equal(box.overDock, false, 'not over the bottom mode bar'); assert.equal(box.inside, true, 'inside the screen'); assert.equal(box.overflow, false);
  assert.equal(box.dialogs, 0, 'a bar, not a dialog');
  seen.push('bar after the first lesson (390 px, clear of the mode bar)');
  // 3 · a lesson opened from the home screen hides it
  await page.evaluate(() => document.documentElement.classList.add('lp-focus'));
  await page.waitForSelector('#installBar', {state: 'detached', timeout: 1000}); // at once, not at the next tick
  await page.evaluate(() => document.documentElement.classList.remove('lp-focus'));
  assert.equal(await barShown(page, 9000), false, 'once a visit: not back after the lesson');
  seen.push('hidden during a lesson, once a visit');
  // 4 · «Install» calls the browser prompt; accepted → done, the row disappears
  await page.evaluate(() => LerenInstall.show());
  await page.click('#installBar .btn.primary');
  await page.waitForFunction(() => window.__prompted === 1);
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('leren_install_v1') || '{}').done === true);
  assert.equal(await page.evaluate(() => document.getElementById('installRow').hidden), true, 'no Settings row once installed');
  assert.equal(await page.locator('#installBar').count(), 0);
  await fire(page);
  assert.equal(await page.evaluate(() => LerenInstall.mode()), '', 'never offered again after installing');
  seen.push('Install → browser prompt, accepted → done');
  assert.deepEqual(errors, []); await page.close();
 } finally {}
 {// 5 · «Not now» rests 14 days; the third time ends the bar; dismissed prompt counts as «not now»
  const page = await app.tab(); await page.evaluate(() => localStorage.removeItem('leren_install_v1'));
  await finishLesson(page); await fire(page);
  assert.equal(await barShown(page), true);
  await page.click('#installBar .inst-later');
  let s = await state(page); assert.equal(s.n, 1); assert(s.until - Date.now() > 13.9 * 864e5 && s.until - Date.now() <= 14 * 864e5, '14 days');
  await page.reload(); await page.waitForFunction(() => window.LerenInstall && window.learningPath); await fire(page);
  assert.equal(await barShown(page, 9000), false, 'resting after «Not now»');
  assert.equal(await page.evaluate(() => document.getElementById('installRow').hidden), false, 'the Settings row stays');
  await page.evaluate(() => localStorage.setItem('leren_install_v1', JSON.stringify({n: 3, until: 0})));
  await page.reload(); await page.waitForFunction(() => window.LerenInstall && window.learningPath); await fire(page);
  assert.equal(await barShown(page, 9000), false, 'after the third «Not now» no bar');
  await page.evaluate(() => localStorage.setItem('leren_install_v1', JSON.stringify({n: 1, until: 0})));
  await page.reload(); await page.waitForFunction(() => window.LerenInstall && window.learningPath); await fire(page, 'dismissed');
  assert.equal(await barShown(page), true, 'back after the rest');
  await page.click('#installBar .btn.primary'); await page.waitForFunction(() => window.__prompted === 1);
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('leren_install_v1') || '{}').n === 2);
  seen.push('Not now: 14 days, third time ends it; a dismissed browser prompt counts as Not now');
  await page.close();
 }
 {// 6 · Arabic: right to left, Arabic text
  const page = await app.tab(); await page.evaluate(() => { localStorage.removeItem('leren_install_v1'); uiLang = 'ar'; saveStore() });
  await page.reload(); await page.waitForFunction(() => window.LerenInstall && window.learningPath); await finishLesson(page); await fire(page);
  assert.equal(await barShown(page), true);
  const ar = await page.evaluate(() => { const b = document.getElementById('installBar'); return {dir: b.dir, text: b.innerText, overflow: document.documentElement.scrollWidth > innerWidth} });
  assert.equal(ar.dir, 'rtl'); assert.match(ar.text, /ثبّت/); assert.equal(ar.overflow, false);
  seen.push('Arabic RTL');
  await page.evaluate(() => { uiLang = 'uk'; saveStore() }); await page.close();
 }
 {// 7 · inside the installed app (display-mode: standalone): nothing
  const page = await app.ctx.newPage();
  await page.addInitScript(() => { const mm = window.matchMedia.bind(window); window.matchMedia = q => /standalone/.test(q) ? {matches: true, media: q, addEventListener() {}, removeEventListener() {}} : mm(q) });
  await page.goto(app.base); await page.waitForFunction(() => window.LerenInstall && window.learningPath);
  await page.evaluate(() => localStorage.removeItem('leren_install_v1')); await fire(page);
  assert.equal(await page.evaluate(() => LerenInstall.mode()), ''); assert.equal(await barShown(page, 9000), false);
  assert.equal(await page.evaluate(() => document.getElementById('installRow').hidden), true);
  seen.push('installed app: no offer, no row');
  await page.close();
 }
 {// 8 · no install event and not iPhone Safari (Firefox, a browser that is not ready): nothing
  const page = await app.tab(); await page.evaluate(() => localStorage.removeItem('leren_install_v1'));
  await page.waitForFunction(() => window.LerenInstall); // the module loads a moment after the page
  assert.equal(await page.evaluate(() => LerenInstall.mode()), ''); assert.equal(await barShown(page, 9000), false);
  assert.equal(await page.evaluate(() => document.getElementById('installRow').hidden), true);
  seen.push('no install event: nothing');
  await page.close();
 }
 {// 9 · iPhone Safari: how-to, «Got it» rests it; the Settings row shows the how-to without a button
  const ctx = await app.browser.newContext({viewport: {width: 375, height: 812}, userAgent: IPHONE, hasTouch: true, isMobile: true, serviceWorkers: 'block'});
  await ctx.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await ctx.addInitScript(() => { if (localStorage.getItem('reg-seeded')) return; for (const [k, v] of Object.entries({poly_ui: 'uk', leren_welcome_seen: 'true', leren_tour_done: 'true', leren_level_asked: '1'})) localStorage.setItem(k, v); localStorage.setItem('reg-seeded', '1') });
  const page = await ctx.newPage(); await page.goto(app.base); await page.waitForFunction(() => window.LerenInstall && window.learningPath && typeof recordPathResult === 'function', null, {timeout: 30000});
  assert.equal(await page.evaluate(() => LerenInstall.mode()), 'ios');
  await finishLesson(page);
  assert.equal(await barShown(page), true);
  assert.match(await page.locator('#installBar').innerText(), /Поділитися.*На початковий екран/s);
  await page.click('#installBar .btn.primary'); assert.equal((await state(page)).n, 1);
  const row = await page.evaluate(() => ({hidden: document.getElementById('installRow').hidden, btn: document.getElementById('installBtn').hidden, hint: document.getElementById('installHint').textContent}));
  assert.deepEqual([row.hidden, row.btn], [false, true]); assert.match(row.hint, /На початковий екран/);
  seen.push('iPhone Safari how-to (375 px)');
  await ctx.close();
 }
 {// 10 · a new learner in the onboarding: nothing, even with the install event
  const ctx = await app.browser.newContext({viewport: {width: 390, height: 844}, serviceWorkers: 'block'});
  await ctx.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  const page = await ctx.newPage(); await page.goto(app.base); await page.waitForFunction(() => window.LerenInstall, null, {timeout: 30000});
  await fire(page); assert.equal(await barShown(page, 9000), false, 'not during / before the onboarding');
  seen.push('new learner: no offer');
  await ctx.close();
 }
 await app.close();
 console.log('PASS: install offer — ' + seen.join('; ') + ' (synthetic install event: emulation, not a real install on a device)');
})().catch(async e => { console.error(e); process.exit(1) });
