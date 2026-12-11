// TEST-054 shared helpers: local server of the repository, a synthetic learner, a check recorder (PASS / FAIL / BLOCKED),
// and «play the learning-path lesson like a person» (taps the options, types answers, makes mistakes on purpose).
const fs = require('node:fs'), path = require('node:path'), http = require('node:http');
const root = path.resolve(__dirname, '../..');
const T = {'.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.avif': 'image/avif', '.m4a': 'audio/mp4', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain', '.xml': 'application/xml'};
const SEED = {leren_welcome_seen: 'true', leren_tour_done: 'true', leren_level_asked: '1', leren_onboarding_language_v1: '1', leren_start_known_v1: '"zero"',
  leren_profile_v1: '{"v":1,"goals":["belgium"],"pace":"balanced","namePrompt":"done","source":"existing"}', poly_ui: 'uk', leren_release_seen: '"999"', leren_ai_consent18: 'true'};
function serve(opts = {}) { return new Promise(res => { const s = http.createServer((q, r) => { if (opts.hook && opts.hook(q, r)) return; let f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (f.endsWith(path.sep)) f += 'index.html';
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end() } r.setHeader('content-type', T[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r) });
  s.listen(0, '127.0.0.1', () => { s.base = 'http://localhost:' + s.address().port + '/'; res(s) }) }) }
async function context(browser, o = {}) {
  const ctx = await browser.newContext({viewport: o.viewport || {width: 390, height: 844}, hasTouch: true, serviceWorkers: o.sw ? 'allow' : 'block', ...(o.ctx || {})});
  if (!o.network) await ctx.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await ctx.route(/\/mock-ai\//, o.ai || (r => r.request().method() !== 'POST' ? r.fulfill({status: 204, body: ''}) : r.fulfill({status: 200, contentType: 'application/json', body: JSON.stringify({reply: 'Goed zo!', translation: 'Добре!', correction: null})})));
  if (o.seed !== false) await ctx.addInitScript(s => { if (localStorage.getItem('qa-seeded')) return; for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); localStorage.setItem('leren_ai_endpoint', JSON.stringify(location.origin + '/mock-ai/')); localStorage.setItem('qa-seeded', '1') }, {...SEED, ...(o.extra || {})});
  return ctx;
}
async function open(ctx, base, errors) { const p = await ctx.newPage(); if (errors) { p.on('pageerror', e => errors.push('PAGEERROR ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::/.test(m.text())) errors.push(m.text().slice(0, 200)) }) }
  await p.goto(base); await p.waitForFunction(() => typeof setView === 'function' && window.learningPath && window.LerenToday, null, {timeout: 30000}); await p.waitForTimeout(500); return p }
function recorder(name) { const rows = []; return {rows, check(id, title, ok, detail = '', status) { const s = status || (ok ? 'PASS' : 'FAIL'); rows.push({id, title, status: s, detail: typeof detail === 'string' ? detail : JSON.stringify(detail)}); console.log(`${s.padEnd(7)} ${id} ${title}${s !== 'PASS' ? ' — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)).slice(0, 300) : ''}`) },
  save(dir) { fs.mkdirSync(dir, {recursive: true}); fs.writeFileSync(path.join(dir, name + '.json'), JSON.stringify(rows, null, 1)) }} }
// Plays the current learning-path lesson to its end. wrong(i) → answer wrong on purpose. Returns a log.
async function playLesson(p, {wrong = () => false, max = 80, stopAt} = {}) {
  const log = []; let n = 0;
  for (let i = 0; i < max; i++) {
    await p.waitForTimeout(250);
    const st = await p.evaluate(() => { const c = learningPath.model.current && learningPath.model.current(); return {c: c && {nl: c.nl, uk: c.uk}, fb: !!document.querySelector('.lp-feedback'), inp: !!document.querySelector('#learningPath input[type=text], #learningPath input:not([type]), #learningPath textarea'), opts: [...document.querySelectorAll('.lp-options button')].map(b => b.innerText.trim()), screen: learningPath.screen} });
    if (st.screen !== 'lesson') { log.push('end:' + st.screen); break }
    if (stopAt && stopAt(i, st)) { log.push('stopped'); break }
    if (st.fb) { const n = p.locator('.lp-feedback ~ * button.lp-primary, #learningPath button.lp-primary').last(); if (await n.count()) await n.click().catch(() => {}); log.push('next'); continue }
    if (st.opts.length && st.c) { const right = st.opts.find(o => o === st.c.uk || o === st.c.nl); const bad = wrong(n++) ? st.opts.find(o => o !== right) : null; const pick = bad || right || st.opts[0]; await p.locator('.lp-options button', {hasText: pick}).first().click().catch(() => {}); log.push((bad ? 'WRONG ' : 'ok ') + pick); continue }
    if (st.inp && st.c) { await p.locator('#learningPath input, #learningPath textarea').first().fill(wrong(n++) ? 'xyz' : st.c.nl.replace(/^(de|het) /, '')); await p.keyboard.press('Enter'); log.push('typed'); continue }
    const nb = p.locator('#learningPath button.lp-primary').last(); if (await nb.count()) { await nb.click().catch(() => {}); log.push('primary'); continue }
    log.push('stuck'); break;
  }
  return log;
}
// Starts the next learning-path step like a person: «Продовжити навчання» on the summary, otherwise Today's main button.
// A lesson-conversation step (screen 'talk') is walked through with «Пропустити» and «До наступного уроку».
async function skipTalk(p) { for (let i = 0; i < 15; i++) { if (await p.evaluate(() => learningPath.screen) !== 'talk') return true;
  const sk = p.locator('#learningPath button', {hasText: /^Пропустити$/}).first(); if (await sk.count()) { await sk.click().catch(() => {}); await p.waitForTimeout(400); continue }
  const pr = p.locator('#learningPath button.lp-primary').last(); if (await pr.count()) { await pr.click().catch(() => {}); await p.waitForTimeout(400); continue } return false } return false }
async function nextLesson(p) { const seen = [];
  for (let k = 0; k < 4; k++) { let b = p.getByRole('button', {name: /^Продовжити навчання$/}).first();
    if (!await b.count()) { await p.evaluate(() => openToday()); await p.waitForTimeout(400); b = p.getByRole('button', {name: /Почати навчання|Ще одне заняття|Продовжити/}).first() }
    if (!await b.count()) { seen.push('no-button'); return {ok: false, seen} } seen.push(await b.innerText()); await b.click(); await p.waitForTimeout(800);
    const scr = await p.evaluate(() => learningPath.screen); if (scr === 'lesson') return {ok: true, seen};
    if (scr === 'intro') { const s = p.locator('#learningPath button.lp-primary').last(); if (await s.count()) { await s.click(); await p.waitForTimeout(800) } if (await p.evaluate(() => learningPath.screen) === 'lesson') return {ok: true, seen} }
    if (scr === 'talk') { seen.push('talk'); await skipTalk(p) } }
  return {ok: false, seen} }
module.exports = {root, SEED, serve, context, open, recorder, playLesson, skipTalk, nextLesson};
