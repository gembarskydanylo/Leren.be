// TEST-055B (QA-054-032): no answer options are ordered with a comparator-random sort (`.sort(() => Math.random() - .5)`).
// That sort is biased: in the learning path the right answer came first or last in about two questions of three.
// Static check of every shipped script (tests, tools and prototypes are not shipped). FAILs on release 298 (learning-path ui.js ×2, invitation.js ×1).
// Run: node tests/qa055b-shuffle.cjs
'use strict';
const fs = require('node:fs'), path = require('node:path'), root = path.resolve(__dirname, '..');
const skip = /^(node_modules|tests|tools|proto|design-lab|\.git|graphify-out|docs|audits)$/;
const files = []; (function walk(d) { for (const e of fs.readdirSync(d, {withFileTypes: true})) { if (skip.test(e.name)) continue; const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else if (/\.m?js$/.test(e.name)) files.push(f) } })(root);
const bad = [];
for (const f of files) fs.readFileSync(f, 'utf8').split('\n').forEach((l, i) => { if (/sort\(\s*(\(\s*\)|function\s*\(\s*\))\s*(=>)?\s*\{?\s*(return\s+)?Math\.random\(\)\s*-\s*0?\.5/.test(l)) bad.push(path.relative(root, f) + ':' + (i + 1)) });
if (bad.length) { console.log('FAIL: comparator-random sort in ' + bad.join(', ')); process.exit(1) }
console.log(`PASS qa055b-shuffle: ${files.length} shipped scripts, no comparator-random sort`);
