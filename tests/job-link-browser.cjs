// EDU-002 · links of the posts: …/?beroep=kapper opens that trade (Chromium, emulated phone; synthetic learners, no network).
//  known learner → the trade at once, the address loses the parameter, closing returns to the app;
//  new learner → the trade first, the onboarding after closing it (nothing is skipped for good); an unknown trade → the list;
//  the English course is not touched. Run: node tests/job-link-browser.cjs
const assert = require('node:assert/strict'), {start} = require('./lib/local-app.cjs');
const visible = p => p.waitForFunction(() => { const s = document.querySelector('.gc-stage'); return s && getComputedStyle(s).visibility === 'visible' }, null, {timeout: 20000});
(async () => {
 const app = await start({leren_auto_speech: 'false'}), errors = [];
 try {
  const p = await app.ctx.newPage(); p.on('pageerror', e => errors.push(String(e)));
  await p.goto(app.base + '?utm_source=tiktok&beroep=kapper'); await visible(p); assert.equal(await p.textContent('#gcTitle'), 'Перукар'); assert.equal(await p.locator('[data-part]').count(), 6);
  assert(!p.url().includes('beroep') && p.url().includes('utm_source=tiktok'), 'the parameter is used once: ' + p.url());
  await p.locator('.gc-head .gc-ic').last().click(); await p.waitForFunction(() => !document.querySelector('.gc-stage')); assert.equal(await p.locator('dialog[open]').count(), 0, 'a known learner gets no onboarding');
  await p.goto(app.base + '?beroep=onbekend'); await visible(p); assert.equal(await p.locator('[data-job]').count(), 7, 'unknown trade: the list');
  await p.goto(app.base + '?beroep=<script>'); await p.waitForFunction(() => window.learningPath); assert.equal(await p.locator('.gc-stage').count(), 0);
  // a new learner: only the language is chosen
  const c = await app.browser.newContext({viewport: {width: 390, height: 844}, hasTouch: true, serviceWorkers: 'block'}); await c.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await c.addInitScript(() => { if (!localStorage.getItem('leren_onboarding_language_v1')) { localStorage.setItem('leren_onboarding_language_v1', '1'); localStorage.setItem('poly_ui', 'uk'); localStorage.setItem('leren_auto_speech', 'false') } });
  const n = await c.newPage(); n.on('pageerror', e => errors.push(String(e))); await n.goto(app.base + '?beroep=koerier'); await visible(n); assert.equal(await n.textContent('#gcTitle'), 'Кур’єр, доставка'); await n.waitForTimeout(1200); assert.equal(await n.locator('dialog[open]').count(), 0, 'no dialog over the trade');
  await n.locator('.gc-head .gc-ic').last().click(); await n.waitForSelector('dialog[open], #growModal:not([hidden])', {timeout: 10000}); assert.equal(await n.evaluate(() => localStorage.getItem('leren_welcome_seen')), null, 'the onboarding is still to do'); await c.close();
  assert.deepEqual(errors, []); console.log('PASS: ?beroep= opens the trade for a known and a new learner, the onboarding follows, unknown → list, other parameters stay');
 } finally { await app.close() }
})().catch(e => { console.error(e); process.exit(1) });
