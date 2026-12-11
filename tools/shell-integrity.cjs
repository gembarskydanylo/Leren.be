// Regenerate after changing a critical asset. The manifest travels inside sw.js.
const fs = require('node:fs');
const vm = require('node:vm');
const crypto = require('node:crypto');
const source = fs.readFileSync('sw.js', 'utf8');
const files = vm.runInNewContext(source + '\nshellFiles()', {self:{addEventListener(){}}});
const manifest = {};
for (const file of files) {
  const path = file.split('?')[0];
  const bytes = fs.readFileSync(path === './' ? 'index.html' : path);
  if (!bytes.length) throw Error('Empty shell asset ' + path);
  manifest[file] = 'sha256-' + crypto.createHash('sha256').update(bytes).digest('base64');
}
const next = source.replace(/^const SHELL_INTEGRITY = .*;$/m, 'const SHELL_INTEGRITY = ' + JSON.stringify(manifest) + ';');
if (process.argv.includes('--check')) require('node:assert/strict').equal(next, source, 'Regenerate shell integrity manifest');
else fs.writeFileSync('sw.js', next);

const html = fs.readFileSync('index.html');
if (process.argv.includes('--check')) require('node:assert/strict').deepEqual(fs.readFileSync('offline-shell.txt'),html);
else fs.writeFileSync('offline-shell.txt',html);
