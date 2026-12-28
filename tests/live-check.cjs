// 311 · tools/live-check.cjs passes on a whole copy of the site and fails when one file is damaged or a picture is missing.
// Local server only. Run: node tests/live-check.cjs
const http = require('node:http'), fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict'), {execFile} = require('node:child_process'), root = path.join(__dirname, '..');
const site = spoil => new Promise(r => { const s = http.createServer((q, a) => { const u = new URL(q.url, 'http://x').pathname, f = path.join(root, u.endsWith('/') ? u + 'index.html' : u); if (!fs.existsSync(f) || spoil.gone && u.includes(spoil.gone)) { a.statusCode = 404; return a.end() } let b = fs.readFileSync(f); if (spoil.cut && u.includes(spoil.cut)) b = b.subarray(0, b.length - 1); a.end(b) }).listen(0, '127.0.0.1', () => r(s)) });
const run = async spoil => { const s = await site(spoil); try { return await new Promise(r => execFile(process.execPath, [path.join(root, 'tools/live-check.cjs'), 'http://127.0.0.1:' + s.address().port + '/', '-'], (e, out) => r({code: e ? e.code : 0, out}))) } finally { s.close(); s.closeAllConnections() } };
(async () => {
 const [whole, cut, gone] = await Promise.all([run({}), run({cut: 'course-curriculum.js'}), run({gone: 'img/jobs/poets/dweil'})]);
 assert.equal(whole.code, 0, whole.out); assert.match(whole.out, /PASS/); assert.equal(cut.code, 1); assert.match(cut.out, /course-curriculum\.js.*damaged/); assert.equal(gone.code, 1); assert.match(gone.out, /dweil.*404/);
 console.log('PASS: the daily check sees a whole site, a damaged file and a missing picture');
})().catch(e => { console.error(e); process.exit(1) });
