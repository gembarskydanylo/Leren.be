// TEST-054 · reproducible random action sequences ("monkey"), local server, synthetic learner, no network, Service Worker
// blocked. Each seed drives one fresh browser context through N random user actions: tap a visible control (sometimes 5×
// fast), type random / tricky text + Enter, Escape, browser back, reload, change the interface language, toggle the theme,
// jump to a screen, wait. After every action it checks invariants:
//   · no uncaught page error / console error;            · XP (poly_score) never goes down, never jumps > 120 in one action;
//   · every leren_* / poly_* value that looks like JSON parses;      · the page is not blank;
//   · no visible loading indicator for more than 10 s.
// Re-run one seed: node tests/qa054/monkey-browser.cjs <outdir> <firstSeed> <count> [actions=40] [workers=3]
const fs = require('node:fs'), path = require('node:path'), http = require('node:http'), {chromium} = require('playwright');
const root = path.resolve(__dirname, '../..');
const [OUT = 'qa054-monkey', FIRST = '1', COUNT = '100', ACTIONS = '40', WORKERS = '3'] = process.argv.slice(2);
const T = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.avif': 'image/avif', '.m4a': 'audio/mp4', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json'};
const SEED = {leren_welcome_seen: 'true', leren_tour_done: 'true', leren_level_asked: '1', leren_onboarding_language_v1: '1', leren_start_known_v1: '"zero"',
  leren_profile_v1: '{"v":1,"goals":["belgium"],"pace":"balanced","namePrompt":"done","source":"existing"}', poly_ui: 'uk', leren_release_seen: '"999"', leren_ai_consent18: 'true'};
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };
const TEXTS = ['hallo', 'de moeder', 'HET HUIS', '  goedemorgen  ', '', '<img src=x onerror=alert(1)>', 'ik ben moe', 'Я не зрозумів', '😀😀', 'a'.repeat(300), 'ﺍﻟﺴﻼﻡ', '1234', "'; DROP --"];
const SKIP = /видал|скин|delete|reset|supprim|réinit|حذف|увійти|google|e-mail|email|вийти з акаунт|sign|connexion|telegram|instagram|privacy|політик|guides|посібник|life|про застосунок|встановити|install/i;
const SCREENS = ['openToday()', 'openLearn()', "setView('lesson')", "setView('toets')", "setView('games')", "setView('dict')", "setView('progress')", 'openMore()', "lexiOpen('free')", 'openClock()'];
const serve = () => new Promise(res => { const s = http.createServer((q, r) => { let f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (f.endsWith(path.sep)) f += 'index.html';
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end() } r.setHeader('content-type', T[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r) });
  s.listen(0, '127.0.0.1', () => res(s)) });
async function run(browser, base, seed) {
  const R = rng(seed), pick = a => a[Math.floor(R() * a.length)], log = [], problems = [];
  const ctx = await browser.newContext({viewport: R() < 0.5 ? {width: 390, height: 844} : {width: 1280, height: 860}, hasTouch: true, serviceWorkers: 'block'});
  await ctx.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await ctx.route(/\/mock-ai\//, r => r.request().method() !== 'POST' ? r.fulfill({status: 204, body: ''}) : r.fulfill({status: 200, contentType: 'application/json', body: JSON.stringify({reply: 'Goed zo! Wat doe je morgen?', translation: 'Добре! Що ти робиш завтра?', correction: null})}));
  await ctx.addInitScript(s => { if (localStorage.getItem('qa-seeded')) return; for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); localStorage.setItem('leren_ai_endpoint', JSON.stringify(location.origin + '/mock-ai/')); localStorage.setItem('qa-seeded', '1') }, SEED);
  const p = await ctx.newPage(), errs = [];
  p.on('pageerror', e => errs.push('PAGEERROR ' + e.message.slice(0, 200) + (process.env.STACK ? ' @@ ' + String(e.stack || '').split('\n').slice(1, 5).join(' | ') : '')));
  p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|ERR_FAILED|net::/.test(m.text())) errs.push('CONSOLE ' + m.text().slice(0, 200)) });
  p.on('dialog', d => d.dismiss().catch(() => {}));
  await p.goto(base); await p.waitForFunction(() => typeof setView === 'function' && window.learningPath, null, {timeout: 30000});
  let xp = 0, spinnerSince = 0;
  const state = () => p.evaluate(() => { const bad = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i), v = localStorage.getItem(k); if (/^(leren_|poly_)/.test(k) && /^[\[{"]/.test(v)) { try { JSON.parse(v) } catch (e) { bad.push(k) } } }
    const spin = [...document.querySelectorAll('.spinner,.loading,[aria-busy=true],.is-loading,.typing')].some(e => e.offsetParent !== null);
    return {xp: Number(localStorage.getItem('poly_score') || 0), bad, blank: (document.body.innerText || '').trim().length < 5, spin, view: typeof view !== 'undefined' ? view : '?'} });
  for (let i = 0; i < +ACTIONS; i++) {
    const r = R(); let act;
    try {
      if (r < 0.55) { // tap a visible control
        const ctrls = await p.evaluate(skip => { const re = new RegExp(skip, 'i'); const top = document.querySelector('dialog[open]') || document; return [...top.querySelectorAll('button,[role=button],a[href^="#"],input[type=radio],input[type=checkbox],.opt')].filter(e => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0 && !e.disabled && e.offsetParent !== null && !re.test((e.innerText || e.getAttribute('aria-label') || '')) && !e.closest('[inert]') }).map((e, k) => { e.dataset.qaM = String(k); return (e.innerText || e.getAttribute('aria-label') || e.tagName).trim().slice(0, 30) }) }, SKIP.source);
        if (!ctrls.length) { act = 'no controls'; } else { const k = Math.floor(R() * ctrls.length), times = R() < 0.15 ? 5 : 1; act = `tap${times > 1 ? '×5' : ''} «${ctrls[k]}»`;
          for (let t = 0; t < times; t++) await p.locator(`[data-qa-m="${k}"]`).first().click({timeout: 2000, force: times > 1, noWaitAfter: true}).catch(() => {}) }
      } else if (r < 0.65) { const inp = p.locator('input[type=text]:visible, input:not([type]):visible, textarea:visible, input[type=search]:visible').first(); if (await inp.count()) { const t = pick(TEXTS); act = `type «${t.slice(0, 20)}»`; await inp.fill(t).catch(() => {}); await inp.press('Enter').catch(() => {}) } else act = 'no input' }
      else if (r < 0.70) { act = 'Escape'; await p.keyboard.press('Escape') }
      else if (r < 0.74) { act = 'back'; await p.goBack({timeout: 3000}).catch(() => {}); if (!/localhost/.test(p.url())) { await p.waitForTimeout(300); errs.length = 0; act += ' (left the app → reopened; errors of the blank page ignored)'; await p.goto(base); await p.waitForFunction(() => typeof setView === 'function', null, {timeout: 30000}) } }
      else if (r < 0.78) { act = 'reload'; await p.reload(); await p.waitForFunction(() => typeof setView === 'function', null, {timeout: 30000}) }
      else if (r < 0.82) { const l = pick(['uk', 'en', 'fr', 'ar']); act = 'ui ' + l; await p.evaluate(l => { try { const s = document.getElementById('headerUiLangPicker') || document.getElementById('uiLangPicker'); if (s) { s.value = l; s.dispatchEvent(new Event('change', {bubbles: true})) } else if (typeof setUiLang === 'function') setUiLang(l) } catch (e) {} }, l) }
      else if (r < 0.85) { act = 'theme'; await p.evaluate(() => { const b = document.getElementById('themeToggle') || document.querySelector('[data-action=theme], #darkToggle'); if (b) b.click(); else document.documentElement.dataset.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark' }) }
      else if (r < 0.95) { const s = pick(SCREENS); act = 'go ' + s; await p.evaluate(s => { try { (0, eval)(s) } catch (e) { return String(e) } }, s) }
      else { const ms = Math.floor(R() * 4000); act = 'wait ' + ms; await p.waitForTimeout(ms) }
    } catch (e) { act = (act || '?') + ' !' + String(e.message || e).slice(0, 80) }
    await p.waitForTimeout(150 + Math.floor(R() * 350));
    let st; try { st = await state() } catch (e) { problems.push({i, act, problem: 'state unreadable ' + String(e).slice(0, 100)}); break }
    log.push(`${i} ${act} → ${st.view} xp=${st.xp}`);
    if (st.xp < xp) problems.push({i, act, problem: `XP went down ${xp} → ${st.xp}`});
    if (st.xp - xp > 120) problems.push({i, act, problem: `XP jumped ${xp} → ${st.xp}`});
    xp = Math.max(xp, st.xp);
    if (st.bad.length) problems.push({i, act, problem: 'corrupt JSON in ' + st.bad.join(',')});
    if (st.blank) problems.push({i, act, problem: 'blank page'});
    if (st.spin) { spinnerSince = spinnerSince || Date.now(); if (Date.now() - spinnerSince > 10000) { problems.push({i, act, problem: 'loading indicator > 10 s'}); spinnerSince = Date.now() } } else spinnerSince = 0;
    while (errs.length) problems.push({i, act, problem: errs.shift()});
  }
  if (problems.length) await p.screenshot({path: path.join(OUT, `seed-${seed}.png`)}).catch(() => {});
  await ctx.close();
  return {seed, problems, log};
}
(async () => {
  fs.mkdirSync(OUT, {recursive: true});
  const server = await serve(), base = 'http://localhost:' + server.address().port + '/', browser = await chromium.launch();
  const seeds = Array.from({length: +COUNT}, (_, k) => +FIRST + k), results = [];
  await Promise.all(Array.from({length: +WORKERS}, async () => { while (seeds.length) { const s = seeds.shift(); try { const r = await run(browser, base, s); results.push(r); console.log(`seed ${s}: ${r.problems.length ? 'FAIL ' + JSON.stringify(r.problems.slice(0, 3)).slice(0, 500) : 'PASS'}`) } catch (e) { results.push({seed: s, problems: [{problem: 'runner ' + String(e).slice(0, 200)}], log: []}); console.log(`seed ${s}: RUNNER ERROR ${String(e).slice(0, 200)}`) } } }));
  results.sort((a, b) => a.seed - b.seed);
  fs.writeFileSync(path.join(OUT, 'monkey.json'), JSON.stringify(results, null, 1));
  console.log(`seeds: ${results.length}, with problems: ${results.filter(r => r.problems.length).length}`);
  await browser.close(); server.close();
})().catch(e => { console.error(e); process.exit(1) });
