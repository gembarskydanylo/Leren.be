// FIX-061C · runs one part of tests/*.cjs, each test exactly once (no second try), and fails if any of them failed.
// Every test belongs to exactly one part; ELSEWHERE names the tests that have their own CI job. Run: node tools/ci-shard.cjs <part> <parts>
const fs = require('node:fs'), path = require('node:path'), {spawnSync} = require('node:child_process');
const root = path.join(__dirname, '..'), [part, parts] = process.argv.slice(2).map(Number); if (!(part >= 1 && part <= parts)) { console.error('usage: node tools/ci-shard.cjs 1 3'); process.exit(1) }
const ELSEWHERE = {'sw-update-matrix-browser.cjs': 'job sw-updates (from 301, 303 and 304)', 'firestore-account-deletion.cjs': 'job firestore (needs the emulator)', 'firestore-a11-emulator-browser.cjs': 'job firestore', 'firestore-candidate-privacy.cjs': 'job firestore', 'b7-learner-names-tool-emulator.cjs': 'job firestore'};
const all = fs.readdirSync(path.join(root, 'tests')).filter(f => f.endsWith('.cjs')).sort(), mine = all.filter(f => !ELSEWHERE[f]).filter((f, i) => i % parts === part - 1), failed = [], skipped = [];
for (const f of Object.keys(ELSEWHERE)) if (!all.includes(f)) { console.error('FAIL: ' + f + ' is gone'); process.exit(1) }
for (const f of mine) { const t0 = Date.now(), r = spawnSync(process.execPath, ['tests/' + f], {cwd: root, encoding: 'utf8', maxBuffer: 1 << 28, timeout: 20 * 60000}), out = (r.stdout || '') + (r.stderr || '');
 console.log('::group::' + (r.status === 0 ? 'ok   ' : 'FAIL ') + f + ' ' + ((Date.now() - t0) / 1000).toFixed(0) + ' s'); console.log(out.slice(-20000)); console.log('::endgroup::');
 if (r.status !== 0) { failed.push(f); console.log('::error::' + f + ' — ' + (out.split('\n').find(l => /AssertionError|Error:|^FAIL/.test(l)) || 'exit ' + r.status).slice(0, 300)) } else if (/^SKIP/m.test(out) && !/^PASS/m.test(out)) skipped.push(f) }
console.log('part ' + part + ' of ' + parts + ': ' + mine.length + ' tests of ' + all.length + ', each run once; failed ' + failed.length + (failed.length ? ' (' + failed.join(', ') + ')' : '') + '; skipped ' + skipped.length + (skipped.length ? ' (' + skipped.join(', ') + ')' : '')); process.exit(failed.length ? 1 : 0);
