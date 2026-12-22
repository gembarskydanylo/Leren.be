// TEST-060 · Guard: Playwright's page.waitForFunction() does not await a Promise returned by its predicate (a Promise is truthy,
// so the wait returns at once). Eleven Service Worker / offline tests waited that way for the cache switch and reloaded too early;
// tests/sw-partial-offline.cjs failed whenever the new release took longer to install. Async conditions use
// tests/lib/wait-async.cjs. This test fails if a predicate passed to waitForFunction is async or returns .then(…).
// It also proves the Playwright behaviour itself when Playwright is installed. Run: node tests/wait-async-guard.cjs
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const root = path.join(__dirname), files = [];
(function walk(d) { for (const e of fs.readdirSync(d, {withFileTypes: true})) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (p.endsWith('.cjs') && p !== __filename) files.push(p) } })(root);
// the whole first argument of waitForFunction(…), found by matching brackets (strings and template literals skipped)
function firstArg(s, i) {
 let depth = 0, q = null;
 for (let j = i; j < s.length; j++) {
  const c = s[j];
  if (q) { if (c === '\\') j++; else if (c === q) q = null; continue }
  if (c === '"' || c === "'" || c === '`') { q = c; continue }
  if (c === '(' || c === '[' || c === '{') depth++;
  else if (c === ')' || c === ']' || c === '}') { if (depth === 0) return s.slice(i, j); depth-- }
  else if (c === ',' && depth === 0) return s.slice(i, j);
 }
 return s.slice(i, i + 400);
}
// async / promise predicates: async functions, .then(), Promise.*, fetch(), Cache Storage, Service Worker registration,
// storage / locks / permissions APIs (all return Promises)
const ASYNC = /^\s*async\b|\bawait\b|\.then\(|\bPromise\.|\bfetch\(|\bcaches\.|serviceWorker\.(getRegistrations?|ready)\b|navigator\.(storage|locks|permissions)\.|\bnew Promise\b/;
const bad = [];
for (const f of files) {
 const s = fs.readFileSync(f, 'utf8').replace(/^\s*\/\/.*$/gm, ''); let i = -1; // comments do not count
 while ((i = s.indexOf('waitForFunction(', i + 1)) >= 0) {
  const pred = firstArg(s, i + 16);
  if (ASYNC.test(pred)) bad.push(path.relative(root, f) + ':' + (s.slice(0, i).split('\n').length) + ' ' + pred.slice(0, 90).replace(/\s+/g, ' '));
 }
}
// the detector itself: these must all be caught, the plain ones must not
const probe = t => ASYNC.test(firstArg(t, t.indexOf('waitForFunction(') + 16));
for (const t of ['p.waitForFunction(() => Promise.resolve(false))', 'p.waitForFunction(() => fetch(x).then(r => r.ok))', 'p.waitForFunction(() => navigator.serviceWorker.getRegistrations().then(r => r.length))',
  "p.waitForFunction(() => navigator.serviceWorker.getRegistration('./').then(r => !!r))", 'p.waitForFunction(() => navigator.storage.estimate().then(e => e.usage > 0))',
  'p.waitForFunction(function () { return caches.keys().then(k => k.length) })', 'p.waitForFunction(async n => (await caches.keys()).includes(n), c)', 'p.waitForFunction(n=>caches.keys().then(k=>k.includes(n)),c,{timeout:1})'])
 assert.equal(probe(t), true, 'detector catches: ' + t);
for (const t of ["p.waitForFunction(() => typeof addXP === 'function' && window.learningPath, null, {timeout: 30000})", "p.waitForFunction(v => RELEASE_VERSION === v, '302')", "p.waitForFunction(() => document.querySelector('a[href=\"x(\"]'))"])
 assert.equal(probe(t), false, 'detector leaves alone: ' + t);
assert.deepEqual(bad, [], 'waitForFunction with an async / promise predicate (use tests/lib/wait-async.cjs):\n  ' + bad.join('\n  '));
let note = 'Playwright not installed: behaviour not re-proved';
(async () => {
 let chromium; try { ({chromium} = require('playwright')) } catch { console.log('PASS: wait-async guard — ' + files.length + ' test files, no promise predicate in waitForFunction (' + note + ')'); return }
 const b = await chromium.launch(), p = await b.newPage(); await p.setContent('<p>x</p>');
 const t = Date.now(); await p.waitForFunction(() => Promise.resolve(false), null, {timeout: 3000}).catch(() => {});
 const early = Date.now() - t < 2500;
 const {waitAsync} = require('./lib/wait-async.cjs'); let timedOut = false;
 await waitAsync(p, () => Promise.resolve(false), null, {timeout: 600}).catch(() => { timedOut = true });
 assert.equal(await waitAsync(p, async () => 42, null, {timeout: 1000}), 42);
 await b.close();
 assert.equal(timedOut, true, 'waitAsync waits for the resolved value');
 note = early ? 'Playwright ' + require('playwright/package.json').version + ' still returns at once for a Promise predicate' : 'this Playwright awaits promise predicates; the rule still keeps tests portable';
 console.log('PASS: wait-async guard — ' + files.length + ' test files, no promise predicate in waitForFunction; waitAsync awaits; ' + note);
})().catch(e => { console.error(e); process.exit(1) });
