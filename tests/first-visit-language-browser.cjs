// A real first visit (navigator.webdriver hidden: automated browsers skip the language screen, so no other test saw this).
// 301 in production: the onboarding opened over «Оберіть мову» and the language screen came back over the lesson after «skip».
// Now: language screen alone → the chosen language → onboarding in it → «skip» → the lesson, and the language screen is gone.
// Synthetic, local server, emulated phone. Run: node tests/first-visit-language-browser.cjs
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), http = require('node:http');
let chromium; try { ({chromium} = require('playwright')) } catch { console.log('SKIP: Playwright is not installed'); process.exit(0) }
const root = path.join(__dirname, '..'), T = {'.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff': 'font/woff', '.woff2': 'font/woff2', '.m4a': 'audio/mp4', '.webmanifest': 'application/manifest+json'};
(async () => {
 const server = http.createServer((q, r) => { let f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (f.endsWith(path.sep)) f += 'index.html';
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end() } r.setHeader('content-type', T[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r) });
 await new Promise(r => server.listen(0, '127.0.0.1', r)); const browser = await chromium.launch(), done = [];
 try {
  await Promise.all([['uk', 'ltr'], ['en', 'ltr'], ['fr', 'ltr'], ['ar', 'rtl']].map(async ([lang, dir], n) => {
   const ctx = await browser.newContext({viewport: {width: 390, height: 844}, serviceWorkers: 'block'}), page = await ctx.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message));
   await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort()); await page.addInitScript(() => Object.defineProperty(Navigator.prototype, 'webdriver', {get: () => false}));
   await page.goto('http://127.0.0.1:' + server.address().port + '/'); await page.waitForSelector('.onboard-options button'); await page.waitForTimeout(1500);
   assert.equal(await page.locator('dialog[open]').count(), 0, lang + ': no onboarding over the language screen');
   await page.locator('.onboard-options button').nth(n).click(); await page.waitForSelector('dialog.td-onb[open]', {timeout: 15000});
   assert.deepEqual(await page.evaluate(() => { const d = document.querySelector('dialog.td-onb[open]'); return [d.lang, d.dir, !!document.getElementById('splash')] }), [lang, dir, false], lang + ': onboarding in the chosen language, language screen gone');
   await page.locator('dialog.td-onb button').last().click(); await page.waitForFunction(() => !document.querySelector('dialog[open]') && !!learningPath.model.state.session);
   assert.equal(await page.evaluate(() => !!document.elementFromPoint(195, 500).closest('#splash')), false, lang + ': the lesson is visible after «skip»'); assert.deepEqual(errors, [], lang); done.push(lang); await ctx.close();
  }));
  console.log('PASS: first visit — language → onboarding in that language → lesson: ' + done.sort().join(', '));
 } finally { await browser.close(); server.close() }
})().catch(e => { console.error(e); process.exit(1) });
