// TEST-055B (QA-054-025, UX-054-08): privacy.html names every third party the code loads, and the site description names the open levels.
// Static check. FAILs on release 298: reviews.js and app.js load Firebase App Check with Google reCAPTCHA Enterprise, privacy.html does not say so;
// the meta description names only A1.1 and A1.2.
// Run: node tests/qa055b-privacy.cjs
'use strict';
const fs = require('node:fs'), path = require('node:path'), root = path.resolve(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const fails = [], ok = (c, m) => { if (!c) fails.push(m) };
const code = read('app.js') + read('reviews.js'), privacy = read('privacy.html');
const sections = privacy.split(/<h2>/).slice(1, 4); // Українська, English, Nederlands
ok(sections.length === 3, 'three language sections');
if (/ReCaptchaEnterpriseProvider|firebase-app-check/.test(code))
  for (const [i, sec] of sections.entries()) { ok(/reCAPTCHA Enterprise/.test(sec) && /App Check/.test(sec), 'section ' + (i + 1) + ' names reCAPTCHA Enterprise / App Check'); ok(/policies\.google\.com\/privacy/.test(sec), 'section ' + (i + 1) + ' links Google’s policy') }
const desc = (/<meta name="description" content="([^"]*)"/.exec(read('index.html')) || [])[1] || '';
ok(/A2/.test(desc), 'meta description names A2: ' + desc);
for (const k of ['og:description', 'twitter:description']) { const m = new RegExp('<meta (?:property|name)="' + k + '" content="([^"]*)"').exec(read('index.html')); ok(m && m[1] === desc, k + ' = meta description') }
if (fails.length) { console.log('FAIL: ' + fails.join('; ')); process.exit(1) }
console.log('PASS qa055b-privacy: reCAPTCHA Enterprise / App Check named in uk·en·nl with Google’s policy; description names A1.1 – A2 (meta, og, twitter)');
