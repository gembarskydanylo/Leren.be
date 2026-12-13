const {execFileSync} = require('node:child_process');
const run = (...args) => execFileSync(process.execPath, args, {stdio:'inherit'});
require.resolve('playwright');
run('tools/shell-integrity.cjs','--check');
run('tests/diagnostics/test-055a/deletion-policy.cjs');
for(const fault of ['503','404','timeout','offline','html','empty','cut']) run('tests/diagnostics/test-055a/runtime.cjs','lazy-css',fault);
for (const mode of ['stale-audio','mic-local','recorded-audio']) {
  run('tests/diagnostics/test-055a/runtime.cjs', mode);
}
for(const fault of ['html-js','html-css','wrong-mime','empty','mixed','cut','edge']) run('tests/diagnostics/test-055a/sw-shell-browser.cjs', fault);
run('tests/diagnostics/test-055a/data.cjs');
