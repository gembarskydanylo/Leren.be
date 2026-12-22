// TEST-060B · the first screen before the app (boot.js): while the scripts are still loading the learner sees a greeting, Lexi and
// «Почати навчання» instead of empty frames; a tap is kept and starts the real session once the app is ready; the screen never
// stays over the app; app.js that fails to load leaves a message with «Reload»; not over the first-run language screen.
// Local server, synthetic learner, emulated phone. Run: node tests/first-screen-302.cjs
const assert = require('node:assert/strict');
const {start} = require('./lib/local-app.cjs');
const LANGS = {uk: 'Почати навчання', en: 'Start learning', fr: 'Commencer', ar: 'ابدأ التعلّم'};
(async () => {
 const app = await start(), done = [];
 // a new tab whose app.js waits for release(); mode 'fail' → the file never comes
 const open = async ({seed = {}, w = 390, h = 844, mode = 'hold', first = false} = {}) => {
  const ctx = await app.browser.newContext({viewport: {width: w, height: h}, serviceWorkers: 'block'}), page = await ctx.newPage(), errors = [];
  let release; const gate = new Promise(r => release = r); page.on('pageerror', e => errors.push(e.message));
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, r => r.abort());
  await ctx.route(/\/app\.js\?v=/, async r => { if (mode === 'fail') return r.abort(); await gate; await r.continue().catch(() => {}) });
  const base = {poly_ui: 'uk', leren_home_v1: 'path', leren_welcome_seen: 'true', leren_tour_done: 'true', leren_level_asked: '1', leren_onboarding_language_v1: '1', leren_start_known_v1: '"zero"', leren_release_seen: '"999"', poly_score: '35', leren_profile_v1: '{"v":1,"pace":"balanced","namePrompt":"done","source":"existing"}'};
  if (first) await page.addInitScript(() => Object.defineProperty(Navigator.prototype, 'webdriver', {get: () => false}));
  else await page.addInitScript(s => { for (const [k, v] of Object.entries(s)) if (localStorage.getItem(k) === null) localStorage.setItem(k, v) }, {...base, ...seed});
  await page.goto(app.base, {waitUntil: 'commit'}); return {ctx, page, errors, release};
 };
 const look = page => page.evaluate(() => { const b = document.getElementById('firstScreen'); if (!b) return null; const g = b.querySelector('button'), r = g.getBoundingClientRect(), hidden = [...document.querySelector('main').children].filter(e => e.tagName !== 'HEADER' && e !== b && e.getClientRects().length).map(e => e.id || e.className);
  return {dir: b.dir, label: g.textContent, h: r.height, bottom: r.bottom, vh: innerHeight, wide: document.documentElement.scrollWidth > innerWidth, frames: hidden, home: document.querySelectorAll('.td-home').length, theme: document.documentElement.dataset.theme} });
 try {
  // 1 · every language and phone size: complete, in one screen, nothing empty around it, nothing that looks like the real home
  await Promise.all(Object.entries(LANGS).map(async ([lang, label], n) => {
   const [w, h] = [[320, 568], [360, 640], [390, 844], [430, 932]][n], {ctx, page, errors, release} = await open({seed: {poly_ui: lang, poly_theme: n % 2 ? 'dark' : 'light'}, w, h});
   await page.waitForSelector('#firstScreen button'); const v = await look(page), tag = lang + ' ' + w + '×' + h;
   assert.equal(v.label, label, tag); assert.equal(v.dir, lang === 'ar' ? 'rtl' : 'ltr', tag); assert.equal(v.theme, n % 2 ? 'dark' : 'light', tag + ': theme');
   assert(v.h >= 44 && v.bottom <= v.vh, tag + ': button in the first screen (' + Math.round(v.bottom) + ' ≤ ' + v.vh + ')'); assert.equal(v.wide, false, tag + ': no sideways scroll');
   assert.deepEqual(v.frames, [], tag + ': no empty frames'); assert.equal(v.home, 0, tag + ': not the real home');
   release(); await page.waitForSelector('#learningPath .td-start'); await page.waitForFunction(() => !document.getElementById('firstScreen'));
   assert.equal(await page.evaluate(() => document.querySelector('main').classList.contains('fs-on')), false); assert.equal(await page.evaluate(() => learningPath.model.state.session || null), null, tag + ': no tap → no session started');
   assert.deepEqual(errors, [], tag); await ctx.close();
  })); done.push('4 languages, 320–430 px, dark, RTL');
  { // 2 · an early tap is kept: the same thing happens as after a tap on the real button
   const {ctx, page, errors, release} = await open(); await page.locator('#firstScreen button').click(); await page.locator('#firstScreen button').click({force: true}); // twice: an impatient learner
   assert.equal(await page.locator('#firstScreen [role=status]').textContent(), 'Відкриваю урок…'); release();
   await page.waitForFunction(() => !!learningPath?.model?.state.session); assert.equal(await page.locator('#firstScreen').count(), 0);
   assert.deepEqual(errors, []); await ctx.close(); done.push('early tap → the lesson opens once');
  }
  { // 3 · app.js does not arrive: a message and «Reload», not an empty page
   const {ctx, page} = await open({mode: 'fail'}); await page.waitForSelector('#firstScreen .fs-re');
   assert.equal(await page.locator('#firstScreen button').count(), 1); assert.match(await page.locator('#firstScreen [role=status]').textContent(), /Інтернет повільний/);
   await Promise.all([page.waitForEvent('framenavigated'), page.locator('.fs-re').click()]); await ctx.close(); done.push('app.js missing → message + reload');
  }
  { // 4 · a real first visit: the language screen, one light picture, and no second screen under it
   const {ctx, page, errors, release} = await open({first: true}); await page.waitForSelector('.onboard-card button');
   assert.equal(await page.locator('#firstScreen').count(), 0); assert.match(await page.locator('.onboard-cat').getAttribute('src'), /hero-cat-v196-512\.webp$/);
   const r = await page.locator('.onboard-cat').boundingBox(); assert(r.width >= 180 && Math.abs(r.width - r.height) < 2, 'one large Lexi, not stretched');
   // the learner picks French, the 4-second welcome ends, the app is still loading: the early screen in French, not empty frames
   await page.locator('.onboard-options button').nth(2).click(); await page.waitForSelector('#firstScreen button', {timeout: 9000});
   const v = await look(page); assert.equal(v.label, 'Faisons connaissance', 'a new learner is told what comes next'); assert.deepEqual(v.frames, []); assert.equal(await page.locator('#splash').count(), 0);
   release(); await page.waitForFunction(() => !document.getElementById('firstScreen')); await page.waitForSelector('dialog[open]');
   assert.deepEqual(errors, []); await ctx.close(); done.push('first visit: only the language screen, then the early screen in the chosen language');
  }
  { // 5 · a normal first visit (also a defect of 301): the app is ready while the language screen is open. The onboarding must wait, then
    //     open in the chosen language; «skip» goes to the lesson, and the language screen never comes back
   const {ctx, page, errors, release} = await open({first: true}); release(); await page.waitForSelector('.onboard-card button'); await page.waitForFunction(() => typeof setView === 'function' && document.readyState === 'complete');
   await page.waitForTimeout(1500); assert.equal(await page.locator('dialog[open]').count(), 0, 'no onboarding over the language screen');
   await page.locator('.onboard-options button').nth(1).click(); await page.waitForFunction(() => !document.getElementById('splash'), null, {timeout: 9000});
   assert.equal(await page.locator('#firstScreen').count(), 0); assert.equal(await page.evaluate(() => document.querySelector('main').classList.contains('fs-on')), false);
   await page.waitForSelector('dialog.td-onb[open][lang="en"]'); await page.locator('dialog.td-onb button').last().click(); await page.waitForFunction(() => !document.querySelector('dialog[open]') && !!learningPath.model.state.session);
   assert.equal(await page.evaluate(() => !!document.getElementById('splash')), false, 'the language screen does not come back'); assert.deepEqual(errors, []); await ctx.close(); done.push('first visit: language → onboarding in that language → lesson');
  }
  // 6 · FIX-061C: the early tap of a NEW learner is not lost: the introduction it promises opens with the focus in it, and leads to exactly
  //     one lesson (skipped or answered); «I choose myself» is respected; any other dialog keeps the tap until it is closed
  for (const way of ['skip', 'full', 'self', 'other']) {
   const {ctx, page, errors, release} = await open(way === 'other' ? {} : {seed: {leren_welcome_seen: '', leren_tour_done: '', poly_score: '0', leren_start_known_v1: '', leren_profile_v1: ''}});
   if (way !== 'other') await page.addInitScript(() => { for (const k of ['leren_welcome_seen', 'leren_tour_done', 'leren_start_known_v1', 'leren_profile_v1', 'poly_score']) if (!sessionStorage.x) localStorage.removeItem(k); sessionStorage.x = 1 });
   if (way !== 'other') await page.reload({waitUntil: 'commit'}); await page.waitForSelector('#firstScreen button');
   assert.equal(await page.locator('#firstScreen button').textContent(), way === 'other' ? LANGS.uk : 'Познайомимось', way); await page.locator('#firstScreen button').click(); await page.locator('#firstScreen button').click({force: true});
   if (way === 'other') await page.evaluate(() => document.addEventListener('DOMContentLoaded', () => { const d = document.createElement('dialog'); d.id = 'someDialog'; d.innerHTML = '<button>x</button>'; document.body.append(d); d.showModal() }));
   await page.evaluate(() => { window.__n = 0; document.addEventListener('DOMContentLoaded', () => setTimeout(() => { const m = learningPath.model, b = m.begin, s = m.start; m.begin = function () { window.__n++; return b.apply(this, arguments) }; m.start = function () { const had = !!m.state.session, r = s.apply(this, arguments); if (!had && window.__n === 0 && m.state.session) window.__n++; return r } })) });
   release(); await page.waitForSelector('dialog[open]'); await page.waitForTimeout(300); assert.equal(await page.evaluate(() => !!learningPath.model.state.session), false, way + ': nothing starts behind the dialog');
   if (way === 'other') await page.evaluate(() => { const d = document.getElementById('someDialog'); d.close(); d.remove() });
   else { assert.equal(await page.evaluate(() => !!document.activeElement.closest('dialog.td-onb')), true, way + ': focus is in the introduction');
    if (way === 'skip') await page.locator('dialog.td-onb [data-action=skip]').first().click();
    else for (let k = 0; k < 9 && await page.locator('dialog.td-onb[open]').count(); k++) { if (way === 'self' && await page.locator('dialog.td-onb [data-value=self]').count()) await page.locator('dialog.td-onb [data-value=self]').click(); await page.locator('dialog.td-onb .td-primary').last().click(); await page.waitForTimeout(100) } }
   if (way === 'self') { await page.waitForTimeout(1200); assert.equal(await page.evaluate(() => !!learningPath.model.state.session), false, 'the learner chooses the lesson'); }
   else { await page.waitForFunction(() => !!learningPath.model.state.session); await page.waitForTimeout(900); assert.equal(await page.evaluate(() => window.__n), 1, way + ': one lesson, started once'); }
   assert.deepEqual(errors, [], way); await ctx.close();
  } done.push('early tap of a new learner → introduction → one lesson; own choice respected; another dialog keeps the tap');
  console.log('PASS: first screen before the app — ' + done.join('; '));
 } finally { await app.close() }
})().catch(e => { console.error(e); process.exit(1) });
