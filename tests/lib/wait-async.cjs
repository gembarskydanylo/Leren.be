// TEST-060 · Playwright's page.waitForFunction() does not await a Promise returned by the predicate: a Promise is truthy, so
// `waitForFunction(() => caches.keys().then(k => …))` returned at once (22 ms with a predicate that resolves to false,
// Playwright 1.63). The Service Worker tests then reloaded while the new release was still installing and the page —
// correctly — opened the release still in charge (tests/sw-partial-offline.cjs «update after a failed attempt», TEST-060).
// waitAsync() evaluates the (possibly async) predicate in the page, awaits its result and polls until it is truthy.
async function waitAsync(page, fn, arg, {timeout = 30000, interval, polling} = {}) {
 const end = Date.now() + timeout, step = Number(interval || polling) || 200;
 for (;;) {
  // each evaluation is bounded too: a predicate whose Promise never settles must fail at `timeout`, not hang the run
  const left = Math.max(1, end - Date.now());
  let timer;
  try {
   const v = await Promise.race([page.evaluate(fn, arg), new Promise((_, no) => { timer = setTimeout(() => no(new Error('waitAsync: evaluation did not settle')), left) })]);
   clearTimeout(timer);
   if (v) return v;
  } catch (e) { clearTimeout(timer); if (!/Execution context was destroyed|navigation|Target closed|has been closed|did not settle/i.test(String(e && e.message))) throw e }
  if (Date.now() > end) throw new Error('waitAsync: not true after ' + timeout + ' ms: ' + String(fn).slice(0, 160));
  await new Promise(r => setTimeout(r, step));
 }
}
module.exports = {waitAsync};
