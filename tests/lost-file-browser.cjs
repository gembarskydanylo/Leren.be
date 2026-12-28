// 311 · A fast reload cuts off preloads, and the script or stylesheet that takes one fails with it (about 1 start in 100, seen in CI: «LerenFocus is not
// defined», an app that never starts). Every file the page asks for is lost once here, one start per file: the app must start without an error.
const assert = require('node:assert/strict'), {start} = require('./lib/local-app.cjs');
(async () => {
 const app = await start(); try {
  const probe = await app.tab(), files = await probe.evaluate(() => [...document.querySelectorAll('script[src],link[rel="stylesheet"]:not([data-lazy])')].map(n => n.src || n.href).filter(u => u.startsWith(location.origin)).map(u => u.slice(location.origin.length)));
  // applied stylesheets in their order (a failed request leaves an entry without rules)
  const order = await probe.evaluate(() => [...document.styleSheets].filter(s => { try { return s.href?.startsWith(location.origin) && s.cssRules.length > 0 } catch { return false } }).map(s => s.href)); await probe.close();
  assert(files.length > 60, 'files of the page: ' + files.length); const bad = [], todo = files.filter(f => !f.startsWith('/boot.js')); // boot.js itself does the asking
  const one = async lost => { const p = await app.ctx.newPage(), errors = [], tries = {}; p.on('pageerror', e => errors.push(e.message));
   await p.route('**/*', r => { const u = r.request().url().slice(app.base.length - 1); if (!lost.includes(u)) return r.fallback(); tries[u] = (tries[u] || 0) + 1; return tries[u] === 1 ? r.abort('aborted') : r.continue() });
   await p.goto(app.base); const ok = await p.waitForFunction(() => typeof learningPath !== 'undefined' && !!learningPath?.model && document.readyState === 'complete' && !!document.querySelector('.td-home button'), null, {timeout: 15000}).then(() => true, () => false);
   await p.waitForTimeout(150); const css = await p.evaluate(() => [...document.styleSheets].filter(s => { try { return s.href?.startsWith(location.origin) && s.cssRules.length > 0 } catch { return false } }).map(s => s.href));
   if (!ok || errors.length || lost.some(u => tries[u] < 2) || JSON.stringify(css) !== JSON.stringify(order)) bad.push([lost.length > 1 ? 'all' : lost[0], ok, errors[0], JSON.stringify(css) === JSON.stringify(order)]); await p.close() };
  const n = todo.length; await Promise.all(Array.from({length: 4}, async () => { while (todo.length) await one([todo.shift()]) }));
  await one(files.filter(f => !f.startsWith('/boot.js')));
  assert.deepEqual(bad, []);
  // a file that stays away is asked for once more and not for ever
  const p = await app.ctx.newPage(); let asked = 0; await p.route('**/card-art/things.js*', r => { asked++; return r.abort('failed') }); await p.goto(app.base); await p.waitForTimeout(1500); assert(asked <= 3, 'asked ' + asked + ' times');
  console.log('PASS: each of ' + n + ' scripts and stylesheets lost once, and all of them together: the app starts, no error, the styles keep their order');
 } finally { await app.close() }
})().catch(e => { console.error(e); process.exitCode = 1 });
