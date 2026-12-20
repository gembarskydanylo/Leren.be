// sitemap.xml <lastmod> = the date the page's content last changed on main.
// A commit that only renumbers ?v= in script / style links (every release does it in index.html) is not a content
// change, so it does not move the date. Merge commits are compared with their first parent (the main side).
//   node tools/sitemap-lastmod.cjs           → rewrite the dates in sitemap.xml
//   node tools/sitemap-lastmod.cjs --check   → exit 1 if a date is out of date (needs the full git history)
//   Release step: run it on main AFTER the merge (on a branch the dates are the branch commits; a merge moves them to the merge day).
const fs = require('node:fs'), path = require('node:path'), cp = require('node:child_process');
const root = path.join(__dirname, '..'), SITE = 'https://lerenbe.com/';
const git = args => cp.execFileSync('git', args, {cwd: root, encoding: 'utf8', maxBuffer: 1 << 28});
const fileOf = loc => { const p = loc.slice(SITE.length); return !p ? 'index.html' : p.endsWith('/') ? p + 'index.html' : p };
const strip = s => s.replace(/\?v=[\w.-]+/g, '?v='); // ?v=301, ?v=6-i18n …

function contentDate(file) {
 // newest first; --first-parent keeps the dates of main (a merge brings a branch's pages in on the merge day)
 for (const line of git(['log', '--first-parent', '--format=%H %cs', '--', file]).trim().split('\n').filter(Boolean)) {
  const [sha, day] = line.split(' ');
  const parent = git(['rev-list', '--parents', '-n', '1', sha]).trim().split(' ')[1];
  if (!parent) return day; // the commit that added the file
  const show = ref => { try { return git(['show', ref + ':' + file]) } catch { return null } };
  const before = show(parent), after = show(sha);
  if (before === null || after === null || strip(before) !== strip(after)) return day;
 }
 return null;
}

function run(check) {
 const shallow = git(['rev-parse', '--is-shallow-repository']).trim() === 'true';
 if (shallow) throw Error('shallow clone: the content dates need the full git history (git fetch --unshallow)');
 const xml = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8'), stale = [];
 const next = xml.replace(/<loc>([^<]+)<\/loc>(\s*)<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/g, (all, loc, gap, old) => {
  const day = contentDate(fileOf(loc));
  if (!day) throw Error('no history for ' + loc);
  if (day !== old) stale.push(loc + ': ' + old + ' → ' + day);
  return '<loc>' + loc + '</loc>' + gap + '<lastmod>' + day + '</lastmod>';
 });
 if (check) return stale;
 fs.writeFileSync(path.join(root, 'sitemap.xml'), next);
 return stale;
}

module.exports = {run, fileOf, contentDate};
if (require.main === module) {
 const check = process.argv.includes('--check'), stale = run(check);
 if (check && stale.length) { console.error('sitemap.xml lastmod is out of date:\n  ' + stale.join('\n  ') + '\nRun: node tools/sitemap-lastmod.cjs'); process.exit(1) }
 console.log(stale.length ? 'updated:\n  ' + stale.join('\n  ') : 'sitemap.xml lastmod is up to date');
}
