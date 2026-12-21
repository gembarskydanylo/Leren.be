// TEST-060 · «What's new» on a short phone (320×568): placed after the learning path block, so «Почати навчання» stays above the
// bottom bar; on other screens (320×640 … 1280×900, fallback fonts, text 125%) it is above Today only when the button still clears the bar; outside the path's own children, so a redraw of Today does not remove it; marked as seen only once it is on
// screen (not at load); gone after a reload once seen. Synthetic learner, local server. Run: node tests/release-notice-short-screen-302.cjs
const assert = require('node:assert/strict');
const {start} = require('./lib/local-app.cjs');
(async () => {
 const a = await start();
 try {
  const p = await a.tab(), errors = []; p.on('pageerror', e => errors.push(e.message));
  const version = await p.evaluate(() => RELEASE_VERSION);
  await p.setViewportSize({width: 320, height: 568}); // the shortest common phone: the notice cannot fit above Today
  await p.evaluate(v => { lsSet('leren_release_seen', String(+v - 1)); poly_score = 0 }, version);
  await p.evaluate(() => localStorage.setItem('poly_score', '25'));
  await p.reload(); await p.waitForFunction(() => window.learningPath && document.querySelector('#learningPath .td-start'));
  await p.waitForSelector('#releaseNotice', {state: 'attached', timeout: 8000});
  const r = await p.evaluate(() => { const n = document.getElementById('releaseNotice'), path = document.getElementById('learningPath'), b = path.querySelector('.td-start').getBoundingClientRect(), dock = document.querySelector('.td-dock');
   return {outside: !path.contains(n), after: path.nextElementSibling === n, btnBottom: b.bottom, vh: dock && dock.getClientRects().length ? dock.getBoundingClientRect().top : innerHeight, seen: JSON.parse(localStorage.getItem('leren_release_seen'))} });
  assert.equal(r.outside, true, 'the notice is not inside the learning path block'); assert.equal(r.after, true, 'it follows the learning path block');
  assert(r.btnBottom <= r.vh, '«Почати навчання» above the bottom bar (' + Math.round(r.btnBottom) + ' ≤ ' + Math.round(r.vh) + ')');
  assert.equal(String(r.seen), String(+version - 1), 'not marked as seen while it is below the first screen');
  await p.evaluate(() => { learningPath.refresh(); learningPath.home() }); await p.waitForTimeout(200);
  assert.equal(await p.locator('#releaseNotice').count(), 1, 'a redraw of Today keeps the notice');
  await p.locator('#releaseNotice summary').scrollIntoViewIfNeeded();
  await p.waitForFunction(v => String(JSON.parse(localStorage.getItem('leren_release_seen'))) === v, version, {timeout: 5000});
  await p.reload(); await p.waitForFunction(() => window.learningPath); await p.waitForTimeout(1500);
  assert.equal(await p.locator('#releaseNotice').count(), 0, 'seen once: not shown again');
  assert.deepEqual(errors, []);
  // T060 (CI #110): at 360×780 the notice above Today pushed «Почати навчання» under the bottom bar with the runner's fonts
  // (721 > 702). The place is measured now: above Today only if the start button still clears the bottom bar.
  const where = async (w, h, {noFonts = false, bigText = false} = {}) => {
   const q = await a.tab(); q.on('pageerror', e => errors.push(e.message)); await q.setViewportSize({width: w, height: h});
   if (noFonts) await q.route(/\/fonts\//, r => r.abort()); // the fallback system font is wider (as on the CI runner)
   if (bigText) await q.addInitScript(() => document.addEventListener('DOMContentLoaded', () => { document.documentElement.style.fontSize = '125%' }));
   await q.evaluate(v => { lsSet('leren_release_seen', String(+v - 1)); localStorage.setItem('poly_score', '25') }, version);
   await q.reload(); await q.waitForFunction(() => window.learningPath && document.querySelector('#learningPath [data-action=start]'));
   await q.waitForSelector('#releaseNotice', {state: 'attached', timeout: 8000});
   const m = await q.evaluate(() => { const n = document.getElementById('releaseNotice'), path = document.getElementById('learningPath'), b = path.querySelector('[data-action=start]').getBoundingClientRect(), dock = document.querySelector('.td-dock');
    return {top: n.nextElementSibling === path || path.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING ? 'above' : 'below', btn: Math.round(b.bottom), limit: Math.round(dock && dock.getClientRects().length ? dock.getBoundingClientRect().top : innerHeight)} });
   await q.close(); const tag = `${w}×${h}${noFonts ? ' fallback fonts' : ''}${bigText ? ' text 125%' : ''}`;
   assert(m.btn <= m.limit, tag + ': «Почати навчання» clears the bottom bar with the notice (' + m.btn + ' ≤ ' + m.limit + ', notice ' + m.top + ')');
   return tag + ' ' + m.top;
  };
  const places = [];
  for (const [w, h, o] of [[320, 640], [360, 780], [360, 780, {noFonts: true}], [360, 780, {bigText: true}], [390, 844, {noFonts: true}], [412, 915], [1280, 900]]) places.push(await where(w, h, o));
  assert(places.at(-1).endsWith('above'), 'a big screen keeps the notice above Today: ' + places.at(-1));
  assert.deepEqual(errors, []);
  console.log('PASS: release notice on 320×568 — after the learning path block, start button clears the bottom bar at ' + places.join(' · ') + '; start button in the first screen, survives a redraw, marked seen only on screen, not shown again');
 } finally { await a.close() }
})().catch(e => { console.error(e); process.exit(1) });
