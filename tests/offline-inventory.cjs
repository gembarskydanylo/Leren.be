// FIX-061C (audit: a picture missing both on disk and in the list was invisible): every file the published release keeps offline is still
// kept offline by this tree — whatever its ?v= — unless it is named here with the reason. Run: node tests/offline-inventory.cjs
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), cp = require('node:child_process');
const root = path.join(__dirname, '..'), git = cp.spawnSync('git', ['-C', root, 'show', 'origin/main:sw.js'], {encoding: 'utf8', maxBuffer: 1 << 28}); if (git.status) { console.log('SKIP: origin/main is not in this checkout'); process.exit(0) }
const listOf = src => { const box = {self: {addEventListener() {}, location: {origin: 'x'}, registration: {scope: 'x/'}}, caches: {}, fetch() {}, URL, console, setTimeout}; vm.createContext(box); vm.runInContext(src + '\n;globalThis.__f=[...new Set([...APP_FILES,...critical])]', box); return new Set(box.__f.map(f => f.split('?')[0])) };
const REMOVED = {'./img/chars/': 'Peter / Dafna portraits: Lexi is the only guide (#113)'};
const was = listOf(git.stdout), now = listOf(fs.readFileSync(path.join(root, 'sw.js'), 'utf8')), lost = [...was].filter(f => !now.has(f)), odd = lost.filter(f => !Object.keys(REMOVED).some(r => f.startsWith(r)));
assert(was.size > 1000 && now.size > 1000); assert.deepEqual(odd, [], 'files of the published offline copy that are no longer kept');
assert.deepEqual([...now].filter(f => f !== './' && !fs.existsSync(path.join(root, f))), [], 'files in the list that do not exist');
console.log('PASS: offline copy — all ' + (was.size - lost.length) + ' files of the published release are still kept, ' + lost.length + ' removed on purpose, ' + [...now].filter(f => !was.has(f)).length + ' new; every listed file exists');
