// sitemap.xml <lastmod>: every URL has one, a real date, not in the future, and (with the full git history) equal to the
// date its page content last changed on main (tools/sitemap-lastmod.cjs; ?v= renumbering does not count). In 2026-12 the
// dates stood at 2 – 26 November although the home, privacy and guide pages had changed since (external audit, 17 Dec).
// CI checks out one commit (shallow), so there only the format is checked; run it locally before a release.
// Run: node tests/sitemap-lastmod.cjs
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict'), cp = require('node:child_process');
const root = path.join(__dirname, '..'), sm = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
const entries = [...sm.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(m => m[1]);
assert(entries.length >= 5, 'sitemap has its pages');
const today = new Date(Date.now() + 864e5).toISOString().slice(0, 10); // one day of slack for time zones
for (const e of entries) {
 const loc = (e.match(/<loc>([^<]+)<\/loc>/) || [])[1], day = (e.match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1];
 assert(loc, 'every <url> has a <loc>');
 assert.match(day || '', /^\d{4}-\d{2}-\d{2}$/, loc + ': lastmod is a YYYY-MM-DD date');
 assert(!Number.isNaN(Date.parse(day + 'T00:00:00Z')), loc + ': lastmod is a real date');
 assert(day <= today, loc + ': lastmod is not in the future');
 const tool = require('../tools/sitemap-lastmod.cjs');
 assert(fs.existsSync(path.join(root, tool.fileOf(loc))), loc + ': the page file exists');
}
let shallow = true;
try { shallow = cp.execFileSync('git', ['rev-parse', '--is-shallow-repository'], {cwd: root, encoding: 'utf8'}).trim() !== 'false' } catch {}
if (shallow) { console.log('PASS: sitemap-lastmod — ' + entries.length + ' URLs with valid dates (content dates not compared: shallow clone)'); process.exit(0) }
const stale = require('../tools/sitemap-lastmod.cjs').run(true);
assert.deepEqual(stale, [], 'sitemap.xml lastmod follows the last content change — run: node tools/sitemap-lastmod.cjs');
console.log('PASS: sitemap-lastmod — ' + entries.length + ' URLs, each lastmod = the last content change of its page on main (?v= renumbering ignored)');
