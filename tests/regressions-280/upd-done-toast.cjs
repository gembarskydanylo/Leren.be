// Audit 279 · A-05. "✓ Застосунок оновлено до версії [object Object]": app.js reads leren_upd_done with lsGet (JSON) and
// glues any value into the toast. A damaged value must never reach the screen as [object Object] / NaN / null;
// a real version number still does. This is also why tests/v3/suite/engine-stress-043 failed once under load (B9):
// on a slow machine the toast is still visible when that test reads the screen.
// Expected on 279: FAIL. Move into tests/ together with the fix in release 280.
const assert = require('node:assert/strict'), {start} = require('./_serve.cjs');
const BAD = /\[object Object\]|\bNaN\b|\bnull\b|\bundefined\b|\btrue\b/;
(async () => {
 const results = [];
 for (const [label, stored, expectVersion] of [['object', '{"__proto__":{"x":1}}', null], ['array', '[1,2]', null], ['NaN', 'NaN', null], ['true', 'true', null], ['real version', '"280"', '280']]) {
  const s = await start({leren_upd_done: stored}), p = await s.tab();
  const text = await p.waitForFunction(() => { const t = document.getElementById('toast'); return t && t.textContent.trim() ? t.textContent : null }, null, {timeout: 4000}).then(h => h.jsonValue()).catch(() => '');
  await s.close();
  results.push([label, text]);
  assert.ok(!BAD.test(text), `${label}: toast shows "${text}"`);
  if (expectVersion) assert.ok(text.includes(expectVersion), `${label}: the toast names version ${expectVersion}: "${text}"`);
 }
 console.log('PASS: update toast — ' + results.map(([l, t]) => `${l}: "${t || '(no toast)'}"`).join(' | '));
})().catch(e => { console.error(e.message || e); process.exit(1) });
