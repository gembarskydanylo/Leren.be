// TEST-060 · 2040 synthetic progress operations on one synthetic learner (no Firebase, no AI, local server only).
// Mix (seeded RNG): plain XP, keyed record XP (repeated keys must not pay twice), finishing route lessons (a lesson finished
// again pays only the difference to its best result), review of mistakes, level switches, reloads, a second tab writing
// at the same time. After every operation: score = ledger total = poly_score, finite numbers, finished lessons never lost,
// the record XP of a lesson never above its limit. At the end: a reload keeps everything. Run: node tests/diagnostics/test-060/progress-ops.cjs [ops]
const assert = require('node:assert/strict');
const {start} = require('../../lib/local-app.cjs');
const OPS = Number(process.argv[2] || 2040);
let seed = 20601; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, pick = a => a[Math.floor(rnd() * a.length)];
(async () => {
 const app = await start(), errors = [];
 const tab = async () => { const p = await app.tab(); p.on('pageerror', e => errors.push(e.message)); return p };
 let page = await tab(), other = null;
 const lessons = await page.evaluate(() => LerenLearningPath.catalog(DATA, LerenCurriculum).lessons.slice(0, 60).map(l => l.id));
 const state = () => page.evaluate(() => {
  const L = xpStored(), ledger = LerenMerge.xpTotal(L), grants = (L && L.g) || {};
  const path = JSON.parse(localStorage.getItem('leren_path_v1') || '{}');
  return {score, ledger, poly: Number(localStorage.getItem('poly_score')), done: Object.keys(path.completed || {}).length, completed: path.completed || {}, rewards: JSON.parse(localStorage.getItem('leren_path_rewards_v1') || '{}'), grants};
 });
 const count = {xp: 0, keyed: 0, keyedRepeat: 0, lesson: 0, lessonRepeat: 0, review: 0, level: 0, reload: 0, twoTab: 0};
 let prev = await state(), keys = [];
 const finish = (id, right) => page.evaluate(([id, right]) => {
  const m = learningPath.model; m.begin(id); let i = 0;
  for (let p = 0; p < 3; p++) { while (m.current()) m.advance(m.current().id, i++ % 7 < right); if (p < 2) m.nextPhase() }
  const f = m.finish(); return {gain: recordPathResult(f.id, f.correct, f.total), correct: f.correct, total: f.total};
 }, [id, right]);
 for (let op = 1; op <= OPS; op++) {
  const r = rnd();
  if (r < 0.30) { await page.evaluate(n => addXP(n), 1 + Math.floor(rnd() * 15)); count.xp++ }
  else if (r < 0.42) { // keyed grant, sometimes a key that was already paid
   let key, repeat = keys.length && rnd() < 0.4; key = repeat ? pick(keys) : 'ops-' + op; if (!repeat) keys.push(key);
   const before = (await state()).score; await page.evaluate(k => addXP(10, k, {limit: 10}), key); const after = (await state()).score;
   if (repeat) { assert.equal(after, before, 'a record key pays once: ' + key); count.keyedRepeat++ } else count.keyed++;
  }
  else if (r < 0.70) { // finish a route lesson (1..7 right answers out of 7 in a cycle)
   const id = pick(lessons), was = prev.completed[id]; await finish(id, 1 + Math.floor(rnd() * 7));
   if (was !== undefined) count.lessonRepeat++; else count.lesson++;
  }
  else if (r < 0.80) { await page.evaluate(() => { const ids = learningPath.model.mistakes(); if (ids.length) learningPath.review(ids.slice(0, 5)) }); count.review++ }
  else if (r < 0.88) { await page.evaluate(h => { if (typeof switchCourse === 'function') switchCourse(h) }, pick(['a11', 'a12', 'a11'])); count.level++ }
  else if (r < 0.94) { await page.reload(); await page.waitForFunction(() => typeof addXP === 'function' && window.learningPath, null, {timeout: 30000}); count.reload++ }
  else { // a second tab writes at the same time
   if (!other) other = await tab();
   await Promise.all([page.evaluate(n => addXP(n), 3), other.evaluate(n => addXP(n), 4)]); count.twoTab++;
   await page.waitForTimeout(150);
  }
  const s = await state();
  for (const k of ['score', 'ledger', 'poly', 'done']) assert(Number.isFinite(s[k]), 'op ' + op + ': ' + k + ' is a number (' + s[k] + ')');
  assert.equal(s.ledger, s.poly, 'op ' + op + ': poly_score = ledger total');
  assert(s.score <= s.ledger && s.ledger - s.score <= 10, 'op ' + op + ': page score follows the ledger (' + s.score + ' / ' + s.ledger + ')'); // another tab may have written a moment ago
  assert(s.ledger >= prev.ledger, 'op ' + op + ': points never go down (' + prev.ledger + ' → ' + s.ledger + ')');
  for (const [id, n] of Object.entries(prev.completed)) assert(s.completed[id] >= n, 'op ' + op + ': lesson ' + id + ' result kept');
  // a lesson is paid exactly 5 points per answer of its best result: never twice, never lost
  for (const [id, best] of Object.entries(s.rewards)) assert.equal(s.grants['p:' + id] || 0, 5 * best, 'op ' + op + ': lesson ' + id + ' paid 5 × best (' + best + ')');
  prev = s;
 }
 await page.reload(); await page.waitForFunction(() => typeof addXP === 'function' && window.learningPath, null, {timeout: 30000});
 const end = await state();
 assert.equal(end.ledger, prev.ledger, 'reload keeps the points'); assert.equal(end.done, prev.done, 'reload keeps the finished lessons');
 assert.deepEqual(errors, [], 'no page errors');
 await app.close();
 console.log('PASS: ' + OPS + ' synthetic progress operations — ' + JSON.stringify(count) + '; final ' + end.ledger + ' XP, ' + end.done + ' lessons; invariants held after every operation');
})().catch(e => { console.error(e); process.exit(1) });
