// FIX-061C · gives every versioned app file whose bytes differ from the published release (origin/main) the new release number in
// index.html, sw.js and the modules that load it, sets the cache name and RELEASE_VERSION, and regenerates the shell digests.
// It repeats until nothing changes (a file that names another one changes too). Run: node tools/bump-assets.cjs <release>
const fs = require('node:fs'), path = require('node:path'), cp = require('node:child_process');
const V = process.argv[2], root = path.join(__dirname, '..'); if (!/^\d{3}$/.test(V || '')) { console.error('usage: node tools/bump-assets.cjs 305'); process.exit(1) }
const git = f => { const r = cp.spawnSync('git', ['-C', root, 'show', 'origin/main:' + f], {maxBuffer: 1 << 28}); return r.status ? null : r.stdout };
const read = f => fs.readFileSync(path.join(root, f), 'utf8'), list = cp.execFileSync('git', ['-C', root, 'ls-files', '-co', '--exclude-standard', '*.js', '*.mjs', '*.html'], {encoding: 'utf8'}).split('\n').filter(f => f && !/^(tests|docs|tools|proto|graphify-out|guides)\//.test(f) && f !== 'offline-shell.txt');
const RE = /((?:\.{1,2}\/)[\w./-]+\.(?:js|mjs|css|json|webp|png|svg|woff2?))\?v=([\w.-]+)/g;
let sw = read('sw.js').replace(/leren-be-v\d+/, 'leren-be-v' + V); fs.writeFileSync(path.join(root, 'sw.js'), sw);
fs.writeFileSync(path.join(root, 'app.js'), read('app.js').replace(/const RELEASE_VERSION="\d+"/, 'const RELEASE_VERSION="' + V + '"'));
const bumped = new Map();
for (let pass = 0, again = true; again && pass < 6; pass++) { again = false;
 for (const f of list) { const s = read(f), t = s.replace(RE, (all, rel, v) => { const at = [path.posix.normalize(path.posix.join(path.posix.dirname(f), rel)), path.posix.normalize(rel)].find(p => !p.startsWith('..') && fs.existsSync(path.join(root, p))); if (!at || v === V) return all;
   const old = git(at), changed = !old || !old.equals(fs.readFileSync(path.join(root, at))); if (!changed) return all; bumped.set(at, v + ' → ' + V); return rel + '?v=' + V });
  if (t !== s) { fs.writeFileSync(path.join(root, f), t); again = true } } }
cp.execFileSync(process.execPath, [path.join(__dirname, 'shell-integrity.cjs')], {stdio: 'inherit'});
console.log([...bumped].map(([f, v]) => f + ' ' + v).join('\n')); console.log(bumped.size + ' files');
