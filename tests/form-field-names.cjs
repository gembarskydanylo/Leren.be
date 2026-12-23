// EDU-001 · every form field has an id or a name (Chrome Issues: «A form field element should have an id or name attribute», seen by the
// owner on lerenbe.com at the pronunciation section). Static: fields in HTML files, and fields made in scripts within the same statement group.
// Run: node tests/form-field-names.cjs
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict'), cp = require('node:child_process'), root = path.join(__dirname, '..');
const files = cp.execFileSync('git', ['-C', root, 'ls-files', '-co', '--exclude-standard', '*.js', '*.mjs', '*.html'], {encoding: 'utf8'}).split('\n').filter(f => f && !/^(tests|docs|tools|proto|graphify-out|\.claude)\//.test(f) && !/(^|\/)demo\.html$/.test(f));
const bad = []; let html = 0, js = 0;
for (const f of files) { const s = fs.readFileSync(path.join(root, f), 'utf8');
 for (const m of s.matchAll(/<(?:input|select|textarea)\b[^>]*>/g)) { html++; if (!/\s(?:id|name)=/.test(m[0])) bad.push(f + ': ' + m[0].slice(0, 120)) }
 for (const m of s.matchAll(/([\w$]+)\s*=\s*(?:nl\(|tgt\()?(?:[\w$]+\.)?(?:el|node|createElement|nl|h|make|E|n)\(\s*["'](?:input|select|textarea)["']/g)) { js++; const v = m[1].replace(/\$/g, '\\$'), near = s.slice(m.index, m.index + 1500); if (!new RegExp('(?:^|[^\\w$.])' + v + '\\.(?:id|name)\\s*=|(?:^|[^\\w$.])' + v + '\\.setAttribute\\(["\'](?:id|name)').test(near)) bad.push(f + ':' + s.slice(0, m.index).split('\n').length + ': ' + s.slice(m.index, m.index + 90)) } }
assert(html > 5 && js > 10, 'fields found: ' + html + ' / ' + js);
assert.deepEqual(bad, [], 'form fields without id or name');
console.log('PASS: ' + html + ' form fields in HTML and ' + js + ' made by scripts have an id or a name');
