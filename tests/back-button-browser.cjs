// 311 · Android / browser «Back»: one step back inside the app on every screen, never out of it, except on «Сьогодні» itself.
// Real taps (browsers skip history entries made without one), synthetic learner, no network. Chromium with an emulated phone, NOT a device.
// Run: node tests/back-button-browser.cjs
const assert = require('node:assert/strict'), {start} = require('./lib/local-app.cjs');
const more = id => async p => { await p.locator('[data-tab="more"], [data-dock="more"]').first().click(); await p.locator(`[data-more="${id}"]`).click() };
const dock = id => p => p.locator(`[data-tab="${id}"], [data-dock="${id}"]`).first().click();
(async () => {
 const app = await start(), OUT = app.base + 'privacy.html', state = p => p.evaluate(() => ({home: view === 'path' && learningPath.screen === 'home', view, screen: learningPath.screen, open: [...document.querySelectorAll('dialog[open],.sheet:not([hidden]),.gc-stage,.lexi-host')].length, st: JSON.stringify(history.state)}));
 const today = async p => { const s = await state(p); return s.home && !s.open };
 const SCREENS = { // name: [open it with taps, how many Back presses lead to «Сьогодні»]
  'Learn': [dock('learn'), 1], 'Games': [dock('games'), 1], 'More': [dock('more'), 1], 'Profile': [more('profile'), 1], 'Dictionary': [more('dict'), 1], 'Progress': [more('progress'), 1], 'Tests': [more('tests'), 1], 'Clock': [more('clock'), 1], 'Settings': [more('settings'), 1],
  'Free practice (list of topics open)': [more('free'), 2], 'Learning centre': [more('grammar'), 1],
  'Learn → a topic': [async p => { await dock('learn')(p); await p.locator('#learningPath [data-chapter]').first().click() }, 2],
  'Games → a game': [async p => { await dock('games')(p); await p.locator('[data-game]').first().click(); await p.locator('#card .g-back').waitFor() }, 2],
  'Learn → learning centre → a trade': [async p => { await dock('learn')(p); await p.getByText('Професії', {exact: true}).first().click(); await p.locator('[data-job="poets"]').click({timeout: 15000}); await p.locator('[data-part]').first().waitFor() }, null]};
 try {
  await Promise.all(Object.entries(SCREENS).map(async ([name, [open, presses]]) => { const p = await app.ctx.newPage(), errors = []; p.on('pageerror', e => errors.push(e.message));
   await p.goto(OUT); await p.goto(app.base); await p.waitForSelector('.td-home', {timeout: 30000}); await p.waitForFunction(() => window.LerenBack); assert.ok(await today(p), name + ': starts on Today');
   await open(p); await p.waitForFunction(() => view !== 'path' || learningPath.screen !== 'home' || document.querySelector('dialog[open],.sheet:not([hidden]),.gc-stage'), null, {timeout: 20000}); await p.waitForTimeout(600);
   let n = 0; while (!await today(p) && n < 6) { await p.goBack({timeout: 5000}); n++; await p.waitForTimeout(450); assert.ok(p.url() !== OUT, `${name}: Back ${n} left the app`) }
   assert.ok(await today(p), name + ': Back leads to Today, ' + JSON.stringify(await state(p))); if (presses) assert.equal(n, presses, name + ': one step at a time');
   await p.goBack({timeout: 5000}).catch(() => {}); await p.waitForTimeout(300); assert.equal(p.url(), OUT, name + ': on Today Back leaves as before, no trap'); assert.deepEqual(errors, [], name); await p.close() }));
  { // a window closed with ✕ and a second visit: the entry is used again, not piled up
   const p = await app.ctx.newPage(); await p.goto(OUT); await p.goto(app.base); await p.waitForSelector('.td-home'); await p.waitForFunction(() => window.LerenBack); const n0 = await p.evaluate(() => history.length);
   for (let i = 0; i < 4; i++) { await dock('more')(p); await p.locator('.td-more .td-link').first().click(); await p.waitForTimeout(450) } assert.ok(await p.evaluate(() => history.length) - n0 <= 1, 'four windows, one history entry');
   await dock('games')(p); await p.waitForTimeout(450); await p.goBack(); await p.waitForTimeout(400); assert.ok(await today(p)); await p.close() }
  { // a lesson left with ✕ takes its own entry away a moment later: a window opened meanwhile stays, and Back still closes it
   const p = await app.ctx.newPage(); await p.goto(OUT); await p.goto(app.base); await p.waitForSelector('.td-home'); await p.waitForFunction(() => window.LerenBack); await p.locator('.td-home').click({position: {x: 5, y: 5}});
   await p.evaluate(() => learningPath.start()); await p.waitForFunction(() => history.state?.fl); await p.evaluate(() => { learningPath.home(); openProfile() }); await p.waitForTimeout(700); assert.equal((await state(p)).open, 1, 'the profile stays open');
   await p.goBack(); await p.waitForTimeout(400); assert.ok(await today(p), 'Back closes the profile'); await p.close() }
  console.log('PASS: Back goes one step back on ' + Object.keys(SCREENS).length + ' screens and leaves the app only from Today; no piled-up history');
 } finally { await app.close() }
})().catch(e => { console.error(e); process.exit(1) });
