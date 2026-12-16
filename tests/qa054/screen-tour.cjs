// TEST-054 · screen inventory + visual audit. Serves the repository locally (every other host aborted, Service Worker
// blocked), seeds a synthetic learner, opens every reachable screen and checks it: page / console errors, sideways scroll,
// controls outside the viewport, tap targets < 24 px, white-on-white / low-contrast text (WCAG ratio < 3 on text of
// interactive elements), clipped text, empty card, Cyrillic text in en / fr / ar, RTL. A negative control page (a planted
// overflow, a white-on-white button and an untranslated string) must be caught, or the run is reported INVALID.
// Landscape: QA_H=<height> QA_MOBILE=1 (phone in landscape, e.g. 844 with QA_H=390).
// Usage: node tests/qa054/screen-tour.cjs <outdir> <widths,comma> <langs,comma> <themes,comma> [screens-regex] [shots=1]
const fs = require('node:fs'), path = require('node:path'), http = require('node:http'), {chromium} = require('playwright');
const root = path.resolve(__dirname, '../..');
const [OUT, W = '390', L = 'uk', TH = 'light', ONLY = '.', SHOTS = '1'] = process.argv.slice(2);
const T = {'.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.avif': 'image/avif', '.m4a': 'audio/mp4', '.woff2': 'font/woff2', '.woff': 'font/woff', '.webmanifest': 'application/manifest+json'};
const SEED = {leren_welcome_seen: 'true', leren_tour_done: 'true', leren_level_asked: '1', leren_onboarding_language_v1: '1', leren_start_known_v1: '"zero"',
  leren_profile_v1: '{"v":1,"goals":["belgium"],"pace":"balanced","namePrompt":"done","source":"existing"}', leren_learner_name: '{"name":"Тестер","forAI":false}',
  poly_score: '240', leren_ai_consent18: 'true'};
// Each screen: how to get there (in the page) and the selector that proves it is shown.
const SCREENS = [
  ['today', () => openToday(), '#learningPath'],
  ['learn-map', () => openLearn(), '#learningPath'],
  ['lp-lesson', async () => { openToday(); await new Promise(r => setTimeout(r, 400)); const b = document.querySelector('#learningPath .td-start, #learningPath .lp-primary'); b && b.click() }, '#learningPath'],
  ['lesson-study', () => { switchCourse('a11'); currentCat = CATEGORIES[0].id; tab = CATEGORIES[0].tabs[0]; mode = 'study'; setView('lesson'); newRound() }, '#card'],
  ['lesson-quiz', () => { mode = 'quiz'; lessonMode = 'quiz'; setView('lesson'); newRound() }, '#card'],
  ['lesson-audio', () => { mode = 'audio'; lessonMode = 'audio'; setView('lesson'); newRound() }, '#card'],
  ['lesson-build', () => { mode = 'build'; lessonMode = 'build'; setView('lesson'); newRound() }, '#card'],
  ['lesson-review', () => { mode = 'review'; lessonMode = 'review'; setView('lesson'); newRound() }, '#card'],
  ['toets', () => setView('toets'), '#card'],
  ['clock', () => openClock(), '#card'],
  ['dict', () => setView('dict'), '#searchInput'],
  ['progress', () => setView('progress'), 'main'],
  ['games', () => setView('games'), '.g-grid'],
  ...['story', 'dlg', 'rp', 'sp', 'bl', 'mm', 'dc', 'md', 'om', 'ks', 'wb', 'kamer', 'kamer1', 'afval'].map(g => ['game-' + g, `(() => { setView('games'); const b = document.querySelector('.g-card[data-game="${g}"]'); if (!b) throw Error('no game ${g}'); b.click() })()`, '#card']),
  ['lexi-free', () => lexiOpen('free'), '.lexi-host'],
  ['more', () => openMore(), 'dialog[open]'],
  ['profile', () => openProfile(), 'dialog[open]'],
  ['settings', () => document.getElementById('settingsBtn').click(), '.sheet:not([hidden])'],
  ['voice-settings', () => document.getElementById('voiceSettingsBtn').click(), '#voiceDialog[open]'],
  ['about', () => LerenFocus.about(uiLang), 'dialog[open]'],
  ['course-en', async () => { await LerenCourses.load('en'); LerenCoursePlayer.open('en', uiLang, {start: true}) }, '.cp-stage, .course-player, [class*=cp-]'],
  ['course-fr', async () => { await LerenCourses.load('fr'); LerenCoursePlayer.open('fr', uiLang, {start: true}) }, '.cp-stage, .course-player, [class*=cp-]'],
];
const serve = () => new Promise(res => { const s = http.createServer((q, r) => { let f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (f.endsWith(path.sep)) f += 'index.html';
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end() } r.setHeader('content-type', T[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r) });
  s.listen(0, '127.0.0.1', () => res(s)) });
// The in-page audit. Returns problems found on the current screen.
function audit(lang) {
  const out = {overflowX: document.documentElement.scrollWidth - innerWidth, offscreen: [], tiny: [], contrast: [], clipped: [], cyr: [], latinAr: []};
  const vis = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0.05 && !e.closest('[inert],[aria-hidden=true]') };
  const label = e => ((e.innerText || e.getAttribute('aria-label') || e.value || e.tagName) + '').trim().replace(/\s+/g, ' ').slice(0, 50);
  const top = document.querySelector('dialog[open]') || document.querySelector('.sheet:not([hidden])') || document;
  const ctrls = [...top.querySelectorAll('button,a[href],input,select,textarea,[role=button],[role=tab],[role=radio]')].filter(vis);
  for (const e of ctrls) { const r = e.getBoundingClientRect();
    if (r.right > innerWidth + 1 || r.left < -1) out.offscreen.push(label(e) + ` [${Math.round(r.left)}..${Math.round(r.right)}]`);
    if ((r.width < 24 || r.height < 24) && !(e.tagName === 'A' && getComputedStyle(e).display === 'inline') && e.type !== 'checkbox' && e.type !== 'radio') out.tiny.push(label(e) + ` ${Math.round(r.width)}x${Math.round(r.height)}`) }
  const rgb = c => { const m = c.match(/[\d.]+/g); return m ? m.map(Number) : [0, 0, 0, 1] };
  const lum = ([r, g, b]) => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4) }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b) };
  const bgOf = e => { for (let n = e; n; n = n.parentElement) { const c = rgb(getComputedStyle(n).backgroundColor); if (c.length < 4 || c[3] > 0.5) { if (getComputedStyle(n).backgroundImage !== 'none' && n !== e) return null; return c } if (getComputedStyle(n).backgroundImage !== 'none') return null } return [255, 255, 255, 1] };
  const texts = [...top.querySelectorAll('button,a,label,h1,h2,h3,p,span,strong,small,li,td')].filter(e => vis(e) && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1));
  for (const e of texts.slice(0, 400)) { const bg = bgOf(e); if (!bg) continue; const fg = rgb(getComputedStyle(e).color); const a = lum(fg), b = lum(bg), ratio = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
    if (ratio < 3) out.contrast.push(label(e) + ' ' + ratio.toFixed(2));
    const s = getComputedStyle(e); if ((s.overflow === 'hidden' || s.overflowX === 'hidden') && s.textOverflow !== 'ellipsis' && e.scrollWidth > e.clientWidth + 2 && s.whiteSpace === 'nowrap') out.clipped.push(label(e));
    const t = [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join(' ').trim();
    if (lang !== 'uk' && /[Ѐ-ӿ]{3,}/.test(t) && !e.closest('[lang=uk]')) out.cyr.push(t.slice(0, 60)) }
  out.dir = document.documentElement.dir; out.empty = !!document.querySelector('#card') && getComputedStyle(document.querySelector('main')).display !== 'none' && document.querySelector('#card').offsetParent !== null && document.querySelector('#card').innerText.trim().length === 0;
  for (const k of ['offscreen', 'tiny', 'contrast', 'clipped', 'cyr']) out[k] = [...new Set(out[k])].slice(0, 15);
  return out;
}
(async () => {
  fs.mkdirSync(OUT, {recursive: true});
  const server = await serve(), base = 'http://localhost:' + server.address().port + '/', browser = await chromium.launch(), rows = [];
  const only = new RegExp(ONLY);
  // negative control: the detectors must find planted problems
  { const ctx = await browser.newContext({viewport: {width: 390, height: 800}}); const p = await ctx.newPage();
    await p.setContent('<html><body style="margin:0;background:#fff"><button style="color:#fff;background:#fff;width:100px;height:40px">Невидимий</button><div style="width:600px;height:10px;background:red"></div><button style="position:absolute;left:380px;width:60px;height:40px">Out</button><a href="#" style="display:inline-block;width:10px;height:10px">x</a></body></html>');
    const a = await p.evaluate(audit, 'en'); const ok = a.overflowX > 0 && a.contrast.length > 0 && a.offscreen.length > 0 && a.tiny.length > 0 && a.cyr.length > 0;
    rows.push({control: true, ok, a}); console.log('NEGATIVE CONTROL', ok ? 'caught all planted problems' : 'INVALID ' + JSON.stringify(a)); await ctx.close(); if (!ok) process.exitCode = 2 }
  for (const w of W.split(',').map(Number)) for (const lang of L.split(',')) for (const theme of TH.split(',')) {
    const ctx = await browser.newContext({viewport: {width: w, height: process.env.QA_H ? +process.env.QA_H : w < 700 ? 800 : w < 1100 ? 1000 : 900}, hasTouch: w < 900 || !!process.env.QA_MOBILE, isMobile: w < 700 || !!process.env.QA_MOBILE, serviceWorkers: 'block', colorScheme: theme});
    await ctx.route(/^https?:\/\/(?!localhost)/, r => r.abort());
    // Lexi on localhost talks to a same-origin mock (the app's CSP allows no other origin); no real AI
    await ctx.route(/\/mock-ai\//, r => r.request().method() !== 'POST' ? r.fulfill({status: 204, body: ''}) : r.fulfill({status: 200, contentType: 'application/json', body: JSON.stringify({reply: 'Hallo! Hoe gaat het met je?', translation: 'Привіт! Як справи?', correction: null})}));
    await ctx.addInitScript(([s, lang, theme]) => { if (localStorage.getItem('qa-seeded')) return; for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); localStorage.setItem('poly_ui', lang); localStorage.setItem('poly_theme', JSON.stringify(theme)); localStorage.setItem('leren_release_seen', '"999"'); localStorage.setItem('leren_ai_endpoint', JSON.stringify(location.origin + '/mock-ai/')); localStorage.setItem('qa-seeded', '1') }, [SEED, lang, theme]);
    for (const [name, go, sel] of SCREENS) { if (!only.test(name)) continue;
      const p = await ctx.newPage(), errors = []; p.on('pageerror', e => errors.push('PAGEERROR ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED|Failed to load resource/.test(m.text())) errors.push(m.text().slice(0, 200)) });
      const row = {w, h: process.env.QA_H ? +process.env.QA_H : undefined, lang, theme, screen: name, errors};
      try {
        await p.goto(base); await p.waitForFunction(() => typeof setView === 'function' && window.learningPath && window.LerenToday, null, {timeout: 30000}); await p.waitForTimeout(700);
        if (typeof go === 'string') await p.evaluate(go); else await p.evaluate(`(${go.toString()})()`);
        await p.waitForTimeout(1200);
        row.shown = await p.locator(sel).first().isVisible().catch(() => false);
        Object.assign(row, await p.evaluate(audit, lang));
        if (SHOTS === '1') { const f = `${name}-${lang}-${theme}-${w}.png`; await p.screenshot({path: path.join(OUT, f)}); row.shot = f }
      } catch (e) { row.fail = String(e.message || e).slice(0, 200) }
      rows.push(row); await p.close();
      const bad = row.fail || !row.shown || row.overflowX > 0 || row.offscreen?.length || row.errors.length || row.empty || row.cyr?.length;
      if (bad) console.log('!', name, lang, theme, w, JSON.stringify({f: row.fail, shown: row.shown, ox: row.overflowX, off: row.offscreen, err: row.errors, empty: row.empty, cyr: row.cyr}).slice(0, 400));
    }
    await ctx.close();
  }
  fs.writeFileSync(path.join(OUT, 'tour.json'), JSON.stringify(rows, null, 1));
  const n = rows.filter(r => !r.control).length; console.log('screens checked:', n);
  await browser.close(); server.close();
})().catch(e => { console.error(e); process.exit(1) });
