// 308 · The app asks for a review once in a while and never in the way: not before 3 finished lessons / trade parts, «Later» = 14 days,
// never after a review was sent, one question at a time; «Something missing?» after a lesson or trade part and «Your review» in More.
// Synthetic learners, no network; Chromium with an emulated phone, NOT a physical device. Run: node tests/review-invite-browser.cjs
const assert = require('node:assert/strict'), path = require('node:path'), {start} = require('./lib/local-app.cjs'), DAY = 864e5;
const parts = n => JSON.stringify({v: 1, x: {}, l: Object.fromEntries(Array.from({length: n}, (_, i) => ['j:poets-' + (i + 1), {b: 9, n: 10, t: Date.now()}]))});
(async () => {
 const cases = [['two parts done', {leren_grammar_v1: parts(2)}, 0], ['three parts done', {leren_grammar_v1: parts(3)}, 1], ['later, 13 days ago', {leren_grammar_v1: parts(5), leren_review_v1: JSON.stringify({later: Date.now() - 13 * DAY})}, 0],
  ['later, 15 days ago', {leren_grammar_v1: parts(5), leren_review_v1: JSON.stringify({later: Date.now() - 15 * DAY})}, 1], ['review sent', {leren_grammar_v1: parts(9), leren_review_v1: JSON.stringify({done: 1})}, 0]];
 await Promise.all(cases.map(async ([name, seed, want]) => { const app = await start(seed); try { const p = await app.tab(); await p.waitForSelector('.td-home'); await p.waitForTimeout(1500); assert.equal(await p.locator('[data-card="review"]').count(), want, name) } finally { await app.close() } }));
 await Promise.all(['uk', 'en', 'fr', 'ar'].map(async lang => { const app = await start({leren_grammar_v1: parts(3), poly_ui: lang}); try {
  const p = await app.tab(), errors = []; p.on('pageerror', e => errors.push(e.message)); const c = p.locator('[data-card="review"]'); await c.waitFor(); await c.scrollIntoViewIfNeeded();
  if (process.env.SHOTS) await p.screenshot({path: path.join(process.env.SHOTS, lang + '-invite.png')});
  for (const a of await c.locator('a,button').all()) assert.ok((await a.boundingBox()).height >= 44, lang + ': large enough to tap'); assert.equal(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false, lang + ': no sideways scroll');
  assert.match(await c.locator('[data-action="review"]').getAttribute('href'), new RegExp('reviews\\.html\\?lang=' + lang + '#write$')); assert.match(await c.locator('[data-action="team"]').getAttribute('href'), /team=1#write$/);
  await c.locator('[data-action="later"]').click(); assert.equal(await c.count(), 0); await p.reload(); await p.waitForSelector('.td-home'); await p.waitForTimeout(1200); assert.equal(await c.count(), 0, lang + ': «Later» is kept');
  if (lang === 'uk') { await p.evaluate(() => openMore()); await p.locator('[data-more="review"]').click(); await p.waitForURL(/reviews\.html\?lang=uk#write/) } assert.deepEqual(errors, [], lang) } finally { await app.close() } }));
 console.log('PASS: asks after 3 finished parts, not for 14 days after «Later», never after a review; uk / en / fr / ar; «Your review» in More');
})().catch(e => { console.error(e); process.exit(1) });
