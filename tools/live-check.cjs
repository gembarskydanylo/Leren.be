// 311 · Daily check of the published site, read only: no login, no AI request, nothing is written anywhere.
// Every file of the installed app (the list and checksums inside the published sw.js) must arrive whole; every trade file with its
// pictures, the reviews page and the guides must exist; the AI worker must answer (its key is NOT checked: that needs a paid request).
// Run: node tools/live-check.cjs [https://lerenbe.com/] [worker url | -]
const crypto = require('node:crypto'), vm = require('node:vm');
const B = process.argv[2] || 'https://lerenbe.com/', W = process.argv[3] || 'https://leren-ai.gembarsky-d.workers.dev/', bad = [];
const wait = ms => new Promise(r => setTimeout(r, ms));
async function get(u, o) { let last; for (let i = 0; i < 3; i++) { try { const r = await fetch(new URL(u, B), {signal: AbortSignal.timeout(30000), ...o}); if (r.status < 500) return r; last = 'HTTP ' + r.status } catch (e) { last = e.cause?.code || e.message } await wait(2000 * (i + 1)) } throw Error(last) } // a short network hiccup is not an outage
async function each(list, run) { const q = [...list]; await Promise.all(Array.from({length: 8}, async () => { while (q.length) { const x = q.shift(); try { await run(x) } catch (e) { bad.push(x + ': ' + e.message) } } })) }
const ok = async u => { const r = await get(u); if (r.status !== 200) throw Error('HTTP ' + r.status); return Buffer.from(await r.arrayBuffer()) };
(async () => {
 const sw = String(await ok('sw.js')), release = (sw.match(/CACHE_NAME = "leren-be-v(\d+)"/) || [])[1], shell = JSON.parse((sw.match(/^const SHELL_INTEGRITY = (\{.*\});$/m) || [])[1] || '{}');
 if (!release || Object.keys(shell).length < 50) bad.push('sw.js: no release number or file list');
 // Cloudflare rewrites the e-mail link of the home page, so its exact bytes are published as offline-shell.txt (sw.js uses it too).
 await each(Object.keys(shell), async f => { const home = f === './' || f === './index.html'; if (home && !String(await ok(f)).includes('app.js?v=' + release)) throw Error('the home page is from another release');
  const h = 'sha256-' + crypto.createHash('sha256').update(await ok(home ? 'offline-shell.txt' : f)).digest('base64'); if (h !== shell[f]) throw Error('damaged or from another release') });
 const box = {}; box.globalThis = box; const jobsFile = Object.keys(shell).find(f => f.includes('/grammar/jobs.js')); let pics = 0;
 if (jobsFile) { vm.runInNewContext(String(await ok(jobsFile)), box); const files = box.LerenGrammarJobs.map(j => j.file).filter(Boolean); if (files.length < 7) bad.push('trades: ' + files.length + ' of 7');
  await each(files, async f => { vm.runInNewContext(String(await ok(f)), box) }); const all = Object.values(box.LerenGrammarJobsMore || {}).flatMap(j => Object.values(j.pic)); pics = all.length; await each(all, async f => { if ((await ok(f)).length < 200) throw Error('empty picture') }) } else bad.push('trades: file list not found');
 await each(['reviews.html', 'privacy.html', 'guides/', 'sitemap.xml', 'robots.txt', 'learn-life.html'], ok);
 if (W !== '-') await each([W], async u => { const r = await get(u, {method: 'OPTIONS', headers: {Origin: 'https://lerenbe.com', 'Access-Control-Request-Method': 'POST'}}); if (r.status !== 200 || r.headers.get('access-control-allow-origin') !== 'https://lerenbe.com') throw Error('AI worker: HTTP ' + r.status) });
 console.log(`release ${release}: ${Object.keys(shell).length} app files, ${pics} trade pictures`); if (bad.length) { for (const b of bad) console.log('::error::' + b); process.exit(1) } console.log('PASS: the published site is whole');
})().catch(e => { console.log('::error::site: ' + e.message); process.exit(1) });
