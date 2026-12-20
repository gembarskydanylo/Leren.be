// TEST-060 · «What's new» on a short phone (320×640): placed after the learning path block, so «Почати навчання» stays in the
// first screen; outside the path's own children, so a redraw of Today does not remove it; marked as seen only once it is on
// screen (not at load); gone after a reload once seen. Synthetic learner, local server. Run: node tests/release-notice-short-screen-302.cjs
const assert = require('node:assert/strict');
const {start} = require('./lib/local-app.cjs');
(async () => {
 const a = await start();
 try {
  const p = await a.tab(), errors = []; p.on('pageerror', e => errors.push(e.message));
  const version = await p.evaluate(() => RELEASE_VERSION);
  await p.setViewportSize({width: 320, height: 640});
  await p.evaluate(v => { lsSet('leren_release_seen', String(+v - 1)); poly_score = 0 }, version);
  await p.evaluate(() => localStorage.setItem('poly_score', '25'));
  await p.reload(); await p.waitForFunction(() => window.learningPath && document.querySelector('#learningPath .td-start'));
  await p.waitForSelector('#releaseNotice', {state: 'attached', timeout: 8000});
  const r = await p.evaluate(() => { const n = document.getElementById('releaseNotice'), path = document.getElementById('learningPath'), b = path.querySelector('.td-start').getBoundingClientRect();
   return {outside: !path.contains(n), after: path.nextElementSibling === n, btnBottom: b.bottom, vh: innerHeight, seen: JSON.parse(localStorage.getItem('leren_release_seen'))} });
  assert.equal(r.outside, true, 'the notice is not inside the learning path block'); assert.equal(r.after, true, 'it follows the learning path block');
  assert(r.btnBottom <= r.vh, '«Почати навчання» in the first screen (' + Math.round(r.btnBottom) + ' ≤ ' + r.vh + ')');
  assert.equal(String(r.seen), String(+version - 1), 'not marked as seen while it is below the first screen');
  await p.evaluate(() => { learningPath.refresh(); learningPath.home() }); await p.waitForTimeout(200);
  assert.equal(await p.locator('#releaseNotice').count(), 1, 'a redraw of Today keeps the notice');
  await p.locator('#releaseNotice summary').scrollIntoViewIfNeeded();
  await p.waitForFunction(v => String(JSON.parse(localStorage.getItem('leren_release_seen'))) === v, version, {timeout: 5000});
  await p.reload(); await p.waitForFunction(() => window.learningPath); await p.waitForTimeout(1500);
  assert.equal(await p.locator('#releaseNotice').count(), 0, 'seen once: not shown again');
  assert.deepEqual(errors, []);
  console.log('PASS: release notice on 320×640 — after the learning path block, start button in the first screen, survives a redraw, marked seen only on screen, not shown again');
 } finally { await a.close() }
})().catch(e => { console.error(e); process.exit(1) });
