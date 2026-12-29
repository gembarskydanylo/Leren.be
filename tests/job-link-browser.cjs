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
  await p.goto(app.base + '?utm_source=tiktok&beroep=kapper'); await visible(p); assert.equal(await p.textContent('#gcTitle'), 'Перукар'); await p.waitForSelector('[data-part="25"]'); assert.equal(await p.locator('[data-part]').count(), 25);
  assert(!p.url().includes('beroep') && p.url().includes('utm_source=tiktok'), 'the parameter is used once: ' + p.url());
  await p.locator('.gc-head .gc-ic').last().click(); await p.waitForFunction(() => !document.querySelector('.gc-stage')); assert.equal(await p.locator('dialog[open]').count(), 0, 'a known learner gets no onboarding');
  await p.goto(app.base + '?beroep=onbekend'); await visible(p); assert.equal(await p.locator('[data-job]').count(), 21, 'unknown trade: the list');
  await p.goto(app.base + '?beroep=<script>'); await p.waitForFunction(() => window.learningPath); assert.equal(await p.locator('.gc-stage').count(), 0);
  // «Професії» stands on Today and on Learn for everyone, also before a trade is chosen: list → trade → words or phrases at once
  await p.goto(app.base); await p.waitForSelector('.td-today'); await p.evaluate(() => localStorage.removeItem('leren_grammar_job')); await p.reload(); const card = p.locator('.td-today + [data-learn="trade"]'); await card.waitFor(); assert(/Професії/.test(await card.textContent()));
  if (process.env.SHOTS) await p.screenshot({path: process.env.SHOTS + '/today-professions.png'}); const box = await card.boundingBox(), dock = await p.evaluate(() => innerHeight); assert(box.height >= 44 && box.y + box.height < dock, 'the button is on the first screen of Today');
  assert(!/animal-11/.test(await card.innerHTML()), 'the button has its own picture, not the stand-in');
  await card.click(); await visible(p); assert.equal(await p.textContent('#gcTitle'), 'Професії'); assert.equal(await p.locator('[data-job]').count(), 21);
  for (const [act, id, part] of [['goWords', 'j:kapper.w1', 1], ['goPhrases', 'j:kapper.h1', 3]]) { await p.locator('[data-job="kapper"]').click(); if (part === 1 && process.env.SHOTS) await p.screenshot({path: process.env.SHOTS + '/job-fast.png'}); await p.locator('[data-act="' + act + '"]').click(); await p.waitForSelector('.gc-q[data-ex]'); assert.equal(await p.getAttribute('.gc-q', 'data-ex'), id); await p.locator('.gc-head .gc-ic').first().click(); await p.waitForSelector('[data-act="goWords"]'); await p.locator('.gc-head .gc-ic').first().click() }
  // parts already done are skipped; when all are done the ten least known come back
  const put = l => p.evaluate(l => localStorage.setItem('leren_grammar_v1', JSON.stringify({v: 1, x: {}, l: Object.fromEntries(l.map(n => ['j:kapper-' + n, {b: 9, n: 10, t: 1}]))})), l), go = async act => { await p.locator('[data-job="kapper"]').click(); await p.locator('[data-act="' + act + '"]').click(); await p.waitForSelector('.gc-q[data-ex]') }, back = async () => { for (let i = 0; i < 2; i++) await p.locator('.gc-head .gc-ic').first().click() };
  await put([1]); await go('goWords'); assert.equal(await p.getAttribute('.gc-q', 'data-ex'), 'j:kapper.w11'); await back();
  await put([1, 2, 3]); await go('goWords'); assert.equal(await p.getAttribute('.gc-q', 'data-ex'), 'j:kapper.w21', 'on to the second level'); await back();
  await put([1, 2, 3, 7, 8, 9, 10, 11]); await go('goWords'); assert(/^j:kapper\.w/.test(await p.getAttribute('.gc-q', 'data-ex'))); assert.equal(await p.locator('.gc-bar').getAttribute('max'), '10'); await back(); await go('goPhrases'); assert(/^j:kapper\.[hs]/.test(await p.getAttribute('.gc-q', 'data-ex'))); await p.evaluate(() => LerenGrammar.close(true));
  // a new learner: only the language is chosen
  const c = await app.browser.newContext({viewport: {width: 390, height: 844}, hasTouch: true, serviceWorkers: 'block'}); await c.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await c.addInitScript(() => { if (!localStorage.getItem('leren_onboarding_language_v1')) { localStorage.setItem('leren_onboarding_language_v1', '1'); localStorage.setItem('poly_ui', 'uk'); localStorage.setItem('leren_auto_speech', 'false') } });
  const n = await c.newPage(); n.on('pageerror', e => errors.push(String(e))); await n.goto(app.base + '?beroep=koerier'); await visible(n); assert.equal(await n.textContent('#gcTitle'), 'Кур’єр, доставка'); await n.waitForTimeout(1200); assert.equal(await n.locator('dialog[open]').count(), 0, 'no dialog over the trade');
  await n.locator('.gc-head .gc-ic').last().click(); await n.waitForSelector('dialog[open], #growModal:not([hidden])', {timeout: 10000}); assert.equal(await n.evaluate(() => localStorage.getItem('leren_welcome_seen')), null, 'the onboarding is still to do');
  // EDU-003: the trade of the link is already chosen in the setup; it can be changed; it joins the plan and Today
  const step = k => n.locator('.td-onb [data-action="' + k + '"]').click(); await step('next'); await step('next'); assert.equal(await n.locator('.td-trades .td-chip').count(), 21); assert.equal(await n.locator('.td-trades [data-value="koerier"]').getAttribute('aria-pressed'), 'true');
  await n.locator('.td-onb [data-value="work"]').click(); assert.equal(await n.locator('.td-trades').count(), 0, 'no work, no trade'); await n.locator('.td-onb [data-value="work"]').click(); assert.equal(await n.locator('.td-trades [aria-pressed="true"]').count(), 0); await n.locator('.td-trades [data-value="bouw"]').click();
  const over = await n.evaluate(() => { const d = document.querySelector('.td-onb'); return d.scrollWidth - d.clientWidth }); assert(over <= 1, 'the setup fits the phone'); if (process.env.SHOTS) await n.screenshot({path: process.env.SHOTS + '/onb-trade.png'});
  await step('next'); await step('next'); await step('finish'); await n.waitForFunction(() => localStorage.getItem('leren_welcome_seen')); assert.equal(await n.evaluate(() => JSON.parse(localStorage.getItem('leren_grammar_job'))), 'bouw');
  await n.reload(); await n.waitForSelector('[data-learn="trade"]'); assert(/Будівельник/.test(await n.textContent('[data-learn="trade"]'))); if (process.env.SHOTS) { await n.locator('[data-learn="trade"]').scrollIntoViewIfNeeded(); await n.screenshot({path: process.env.SHOTS + '/today-trade.png'}) }
  // the second level cannot be loaded: the first one works and the reason is said; later it comes
  await n.route('**/grammar/jobs/bouw.js*', r => r.abort()); await n.locator('[data-learn="trade"]').click(); await n.waitForSelector('[data-more="off"]', {timeout: 15000}); assert.equal(await n.locator('[data-part]').count(), 6);
  await n.unroute('**/grammar/jobs/bouw.js*'); await n.locator('.gc-head .gc-ic').first().click(); await n.locator('[data-job="bouw"]').click(); await n.waitForSelector('[data-part="25"]', {timeout: 15000}); await c.close();
  assert.deepEqual(errors, []); console.log('PASS: the setup offers the trades, remembers the one of the link, puts it on Today; without a connection the first level works');
  console.log('PASS: ?beroep= opens the trade for a known and a new learner, the onboarding follows, unknown → list, other parameters stay');
 } finally { await app.close() }
})().catch(e => { console.error(e); process.exit(1) });
