// TEST-054 deep local checks (isolated local server, synthetic profiles only, AI = same-origin mock).
// Profiles C (many mistakes), D (very active, two tabs), E (offline / bad network), storage faults,
// corrupt data, time zones and dates, settings that must have a real effect, TEST-053 auto-advance timings.
// Usage: node tests/qa054/deep-local.cjs <outdir> [only-regex]
'use strict';
const fs = require('fs'), path = require('path');
const {chromium} = require('playwright');
const {serve, context, open, recorder, playLesson, SEED} = require('./lib.cjs');
const OUT = path.resolve(process.argv[2] || 'qa054-deep'), ONLY = new RegExp(process.argv[3] || '.');
fs.mkdirSync(OUT, {recursive: true});
const R = recorder('deep-local');
const COUNT_MEDIA = () => { window.__plays = []; const P = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { const s = String(this.currentSrc || this.src || ''); if (!/^blob:|^data:/.test(s)) window.__plays.push({t: Date.now(), src: s.slice(-60)}); return P.apply(this, arguments) };
  if (window.speechSynthesis) { const S = speechSynthesis.speak.bind(speechSynthesis); speechSynthesis.speak = u => { window.__plays.push({t: Date.now(), tts: u.text}); return S(u) } } };
const S = p => p.evaluate(() => { const st = learningPath.model.state; return {xp: +localStorage.poly_score || 0, done: Object.keys(st.completed), mistakes: st.mistakes.length, screen: learningPath.screen, session: st.session && {lesson: st.session.lesson, phase: st.session.phase, index: st.session.index}} });
async function startFromToday(p) { await p.evaluate(() => openToday()); await p.waitForTimeout(400); const b = p.getByRole('button', {name: /Почати навчання|Продовжити/}).first(); if (await b.count()) await b.click(); else await p.evaluate(() => learningPath.start()); await p.waitForTimeout(700) }
async function toOptions(p) { for (let i = 0; i < 14; i++) { if (await p.locator('.lp-options button').count()) return true; const n = p.locator('#learningPath button.lp-primary').last(); if (!await n.count()) return false; await n.click().catch(() => {}); await p.waitForTimeout(250) } return false }
async function run(name, fn) { if (!ONLY.test(name)) return; const t0 = Date.now(); try { await fn() } catch (e) { R.check(name + '-ERR', name + ' run', false, String(e.message || e).slice(0, 400)) } console.log('  …', name, Math.round((Date.now() - t0) / 1000) + 's') }

(async () => {
  const server = await serve(), base = server.base, browser = await chromium.launch();
  const fresh = async (o = {}) => { const ctx = await context(browser, o); const errors = []; const p = await open(ctx, base, errors); return {ctx, p, errors} };

  // ---------- C: many mistakes ----------
  await run('C', async () => {
    const {ctx, p, errors} = await fresh();
    await startFromToday(p);
    const log = await playLesson(p, {wrong: n => n >= 5}); // every answer of the last part wrong
    const a = await S(p); await p.screenshot({path: path.join(OUT, 'C-after-wrong-lesson.png')});
    R.check('C-01', 'answers given wrong in the last part are kept for review', a.mistakes >= 3, {mistakes: a.mistakes, log: log.filter(l => /WRONG|end/.test(l)).slice(-6)});
    const sum = await p.evaluate(() => document.querySelector('#learningPath')?.innerText.replace(/\s+/g, ' ').slice(0, 260));
    R.check('C-02', 'lesson summary does not claim a perfect score after 5 wrong answers', !/5 \/ 5|5\/5/.test(sum), sum);
    R.check('C-03', 'XP never negative after many mistakes', a.xp >= 0, 'xp=' + a.xp);
    await p.reload(); await p.waitForFunction(() => window.learningPath); await p.waitForTimeout(600);
    const b = await S(p); R.check('C-04', 'mistakes survive a reload', b.mistakes === a.mistakes, {before: a.mistakes, after: b.mistakes});
    await p.evaluate(() => openToday()); await p.waitForTimeout(500);
    const home = await p.evaluate(() => document.querySelector('#learningPath')?.innerText.replace(/\s+/g, ' ').slice(0, 500));
    R.check('C-05', 'Today offers the mistakes for review (Повтор / помилки)', /повтор|помилк|review/i.test(home), home.slice(0, 300));
    const rv = await p.evaluate(() => learningPath.model.beginReview && learningPath.model.beginReview());
    R.check('C-06', 'a review session of the mistakes can be started', rv === true, String(rv));
    R.check('C-99', 'no JavaScript errors in profile C', !errors.length, errors);
    await ctx.close();
  });

  // ---------- odd input ----------
  await run('ODD', async () => {
    const {ctx, p, errors} = await fresh(); let dialogs = 0; p.on('dialog', d => { dialogs++; d.dismiss() });
    await p.evaluate(() => setView('dict')); await p.waitForTimeout(500);
    const inp = p.locator('#view-dict input, input[type=search]').first(); const odd = ['', '   ', '<img src=x onerror=alert(1)>', '😀😀', 'a'.repeat(600), 'ÉÈ ß ÿ', '%00%22\'"', 'het  HUIS ', 'гусь'];
    const res = [];
    for (const v of odd) { if (!await inp.count()) break; await inp.fill(v); await p.waitForTimeout(250); res.push(await p.evaluate(() => (document.querySelector('#view-dict') || document.body).innerText.length)) }
    R.check('ODD-01', 'dictionary search survives odd input (empty, spaces, HTML, emoji, 600 chars, accents)', !errors.length && dialogs === 0 && res.length === odd.length, {errors, dialogs, n: res.length});
    await inp.fill('HUIS'); await p.waitForTimeout(300); const up = await p.evaluate(() => /huis/i.test((document.querySelector('#view-dict') || document.body).innerText));
    R.check('ODD-02', 'dictionary search ignores case («HUIS» finds huis)', up);
    await inp.fill(' huis '); await p.waitForTimeout(300); const sp = await p.evaluate(() => /huis/i.test((document.querySelector('#view-dict') || document.body).innerText));
    R.check('ODD-03', 'dictionary search ignores surrounding spaces', sp);
    await p.evaluate(() => lexiOpen('free')); await p.waitForTimeout(1500);
    const ta = p.locator('.lexi-host input:not([type=checkbox]):not([type=radio])').last();
    if (await ta.count()) {
      await ta.fill(''); const sendDisabled = await p.locator('button.send').last().isDisabled().catch(() => null);
      await ta.fill('<img src=x onerror=alert(1)>'); await p.locator('button.send').last().click().catch(() => {}); await p.waitForTimeout(1200);
      const html = await p.locator('.lexi-host img[src="x"]').count() > 0;
      R.check('ODD-04', 'Lexi: HTML typed by the learner is shown as text, not run', !html && dialogs === 0, {html, dialogs});
      R.check('ODD-05', 'Lexi: empty message cannot be sent', sendDisabled !== false, 'send disabled=' + sendDisabled);
    } else R.check('ODD-04', 'Lexi input present', false, 'no textarea');
    R.check('ODD-99', 'no JavaScript errors with odd input', !errors.length, errors);
    await ctx.close();
  });

  // ---------- D: very active, two tabs ----------
  await run('D', async () => {
    const ctx = await context(browser, {}); const errors = []; const t1 = await open(ctx, base, errors); const t2 = await open(ctx, base, errors);
    const x0 = await S(t1);
    await startFromToday(t1); await playLesson(t1, {}); // tab 1 finishes lesson 1
    await t2.waitForTimeout(800);
    await startFromToday(t2); const l2 = await playLesson(t2, {}); // tab 2 continues
    await t1.waitForTimeout(1000);
    const a = await S(t1), b = await S(t2);
    await t1.evaluate(() => openToday()); await t1.waitForTimeout(400);
    const lsXp = await t1.evaluate(() => +localStorage.poly_score);
    R.check('D-01', 'two tabs: lessons finished in either tab add up (XP and completed list agree)', a.done.length === b.done.length && a.done.length >= 2 && lsXp >= 50, {x0: x0.xp, t1: a, t2: b, lsXp, l2: l2.slice(-2)});
    const hdr = await t1.evaluate(() => (document.querySelector('#score') || {}).textContent);
    R.check('D-02', 'tab 1 header shows the XP earned in tab 2 without reload', String(hdr || '').includes(String(lsXp)), {hdr, lsXp});
    // rapid screen switching and rapid taps
    const views = ['path', 'lesson', 'toets', 'games', 'dict', 'progress'];
    for (let i = 0; i < 60; i++) await t1.evaluate(v => setView(v), views[i % views.length]);
    for (let i = 0; i < 25; i++) await t1.evaluate(() => openToday());
    await t1.waitForTimeout(500);
    const blank = await t1.evaluate(() => document.body.innerText.trim().length < 50);
    R.check('D-03', '60 fast screen switches + 25 fast Today taps: page still alive', !blank && !errors.length, errors);
    R.check('D-99', 'no JavaScript errors in profile D', !errors.length, errors);
    await ctx.close();
  });

  // ---------- rapid taps on an answer (fresh learner) ----------
  await run('TAP', async () => {
    const {ctx, p, errors} = await fresh();
    await startFromToday(p); await toOptions(p);
    const idx = () => p.evaluate(() => learningPath.model.state.session.index);
    const c = await p.evaluate(() => learningPath.model.current()); const opts = await p.locator('.lp-options button').allInnerTexts();
    const right = opts.find(o => o.trim() === c.uk || o.trim() === c.nl); const bx = await p.locator('.lp-options button', {hasText: right}).first().boundingBox();
    for (let k = 0; k < 5; k++) { await p.mouse.click(bx.x + bx.width / 2, bx.y + bx.height / 2); await p.waitForTimeout(40) }
    await p.waitForTimeout(4000);
    R.check('TAP-01', '5 fast taps on the right answer count once (no skipped questions)', await idx() === 1, 'index=' + await idx());
    R.check('TAP-99', 'no JavaScript errors with fast taps', !errors.length, errors);
    await ctx.close();
  });

  // ---------- mid-lesson changes ----------
  await run('MID', async () => {
    const {ctx, p, errors} = await fresh();
    await startFromToday(p); await toOptions(p);
    await p.locator('.lp-options button').first().click(); await p.waitForTimeout(400);
    const before = await S(p);
    await p.evaluate(() => document.getElementById('themeToggle')?.click()); await p.waitForTimeout(400);
    const afterTheme = await S(p);
    R.check('MID-01', 'theme change in the middle of a lesson keeps the lesson and the place', afterTheme.screen === 'lesson' && JSON.stringify(afterTheme.session) === JSON.stringify(before.session), {before: before.session, after: afterTheme.session, screen: afterTheme.screen});
    await p.evaluate(() => changeUiLang('en')); await p.waitForTimeout(600);
    const afterLang = await S(p); const txt = await p.evaluate(() => document.querySelector('#learningPath')?.innerText.slice(0, 200));
    R.check('MID-02', 'UI language change in the middle of a lesson keeps the place', JSON.stringify(afterLang.session) === JSON.stringify(before.session), {before: before.session, after: afterLang.session, screen: afterLang.screen, txt});
    const cyr = await p.evaluate(() => { const t = document.querySelector('#learningPath')?.innerText || ''; return (t.match(/[А-Яа-яЇїІіЄєҐґ]{3,}/g) || []).slice(0, 8) });
    R.check('MID-03', 'after switching to English mid-lesson no Ukrainian interface words remain (translations of cards excepted)', cyr.length <= 2, cyr);
    await p.evaluate(() => changeUiLang('uk'));
    await p.goBack().catch(() => {}); await p.waitForTimeout(500);
    R.check('MID-04', 'browser Back during a lesson does not throw', !errors.length, errors);
    await ctx.close();
  });

  // ---------- E: offline with the Service Worker ----------
  await run('E', async () => {
    const ctx = await context(browser, {sw: true}); const errors = []; const p = await open(ctx, base, errors);
    const sw = await p.evaluate(async () => { const r = await navigator.serviceWorker.ready; return !!r.active });
    await p.reload(); await p.waitForFunction(() => window.learningPath, null, {timeout: 30000}); await p.waitForTimeout(3000);
    const ctrl = await p.evaluate(() => !!navigator.serviceWorker.controller);
    await ctx.setOffline(true);
    let ok = true; try { await p.reload({timeout: 20000}); await p.waitForFunction(() => window.learningPath && window.setView, null, {timeout: 20000}) } catch (e) { ok = false }
    await p.waitForTimeout(800); await p.screenshot({path: path.join(OUT, 'E-offline-reload.png')});
    R.check('E-01', 'offline: the app opens again from the Service Worker cache', sw && ctrl && ok, {sw, ctrl, ok});
    let lessonOk = false; try { await startFromToday(p); const log = await playLesson(p, {}); lessonOk = log.some(l => /^end/.test(l)) } catch (e) {}
    R.check('E-02', 'offline: a whole lesson can be done', lessonOk);
    const pics = await p.evaluate(() => [...document.images].filter(i => i.complete && i.naturalWidth === 0 && i.offsetParent).map(i => i.src.slice(-50)));
    R.check('E-03', 'offline: no broken pictures on screen', pics.length === 0, pics);
    await p.evaluate(() => lexiOpen('free')); await p.waitForTimeout(1500);
    const lx = await p.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').match(/[^.]*(інтернет|офлайн|offline|з’єднан)[^.]*/i)?.[0] || '');
    await p.screenshot({path: path.join(OUT, 'E-lexi-offline.png')});
    R.check('E-04', 'offline: Lexi says plainly that it needs the internet', !!lx, lx.slice(0, 160));
    await ctx.setOffline(false);
    for (const v of ['games', 'dict', 'progress', 'toets']) { await p.evaluate(x => setView(x), v); await p.waitForTimeout(300) }
    R.check('E-99', 'no JavaScript errors offline', !errors.filter(e => !/net::|Failed to fetch|NetworkError/.test(e)).length, errors);
    await ctx.close();
  });

  // ---------- slow network and missing files ----------
  await run('NET', async () => {
    const ctx = await context(browser, {}); await ctx.route(/\.(js|css)(\?|$)/, async r => { await new Promise(s => setTimeout(s, 400)); r.continue() });
    const errors = []; const t0 = Date.now(); const p = await open(ctx, base, errors); const t = Date.now() - t0;
    R.check('NET-01', 'slow network (+400 ms on every script and style): app usable', t < 30000 && !errors.length, {ms: t, errors});
    await ctx.close();
    const ctx2 = await context(browser, {}); await ctx2.route(/\/(img|images|pictures|assets\/img)\//, r => r.fulfill({status: 404, body: ''}));
    const e2 = []; const p2 = await open(ctx2, base, e2); await startFromToday(p2); await p2.waitForTimeout(800);
    const broken = await p2.evaluate(() => [...document.images].filter(i => i.complete && i.naturalWidth === 0 && i.offsetParent && getComputedStyle(i).visibility !== 'hidden').map(i => i.src.slice(-40)));
    await p2.screenshot({path: path.join(OUT, 'NET-missing-pictures.png')});
    R.check('NET-02', 'missing picture files: no broken-image icons, lesson still works', broken.length === 0 && !e2.length, {broken, e2});
    await ctx2.close();
    const ctx3 = await context(browser, {}); await ctx3.route(/\/audio\/|\.m4a|\.mp3/, r => r.fulfill({status: 500, body: ''}));
    const e3 = []; const p3 = await open(ctx3, base, e3); await startFromToday(p3); const log = await playLesson(p3, {});
    R.check('NET-03', 'audio files failing (HTTP 500): lesson can still be finished', log.some(l => /^end/.test(l)) && !e3.length, {log: log.slice(-2), e3});
    await ctx3.close();
  });

  // ---------- Lexi errors (mock endpoint) ----------
  await run('AI', async () => {
    const cases = [
      ['403', r => r.fulfill({status: 403, contentType: 'application/json', body: '{"error":"forbidden"}'})],
      ['429-slow', r => r.fulfill({status: 429, headers: {'retry-after': '60'}, contentType: 'application/json', body: '{"error":"slow","retry_after":60}'})],
      ['429-daily', r => r.fulfill({status: 429, headers: {'retry-after': '3600'}, contentType: 'application/json', body: '{"error":"limit","scope":"device","retry_after":3600}'})],
      ['429-unknown', r => r.fulfill({status: 429, headers: {'retry-after': '30'}, contentType: 'application/json', body: '{"error":"rate_limited"}'})],
      ['500', r => r.fulfill({status: 500, body: 'oops'})],
      ['badjson', r => r.fulfill({status: 200, contentType: 'application/json', body: '{"reply":'})],
      ['empty', r => r.fulfill({status: 200, contentType: 'application/json', body: '{}'})],
      ['timeout', () => {}],
    ];
    for (const [name, h] of cases) {
      const ai = r => r.request().method() !== 'POST' ? r.fulfill({status: 204, body: ''}) : h(r);
      const ctx = await context(browser, {ai}); const errors = []; const p = await open(ctx, base, errors);
      await p.evaluate(() => lexiOpen('free')); await p.waitForTimeout(1500);
      const ta = p.locator('.lexi-host input:not([type=checkbox]):not([type=radio])').last(); if (!await ta.count()) { R.check('AI-' + name, 'Lexi opens', false, 'no textarea'); await ctx.close(); continue }
      await ta.fill('Hoe gaat het met jou?'); await p.locator('button.send').last().click();
      await p.waitForTimeout(name === 'timeout' ? 33000 : 2500);
      const st = await p.locator('.lexi-host').evaluate(h => { const r = h.shadowRoot; const t = (r.querySelector('.chat-log') || r).textContent.replace(/\s+/g, ' '); return {status: r.querySelector('.status')?.textContent.trim() || '', last: t.slice(-260), busy: !!r.querySelector('[aria-busy=true]')} });
      await p.screenshot({path: path.join(OUT, 'AI-' + name + '.png')});
      const again = await ta.isEditable().catch(() => false) || /Редагувати/.test(st.last);
      R.check('AI-' + name, `Lexi with AI answer «${name}»: clear message, can type again, no crash`, again && !st.busy && !errors.length && /(спробу|пізніше|помилк|не вдалося|ліміт|зачекай|хвил|секунд|відповід|з’єднан|інтернет|недоступ)/i.test(st.status + st.last), {st, again, errors});
      await ctx.close();
    }
  });

  // ---------- storage faults and corrupt data ----------
  await run('STO', async () => {
    const corrupt = {poly_score: '"abc"', leren_path_v1: '{bad json', poly_streak: '[]', leren_mistakes: '{"x":1}', leren_goal_min: '-5', poly_ui: '"xx"', poly_theme: '"neon"', leren_audio_prefs: '{"advance":"warp","rate":99}', leren_minutes_v1: '"lots"', poly_target: '"zz"', leren_learn_lang: '"de"'};
    const ctx = await context(browser, {extra: corrupt}); const errors = []; let p, ok = true;
    try { p = await open(ctx, base, errors) } catch (e) { ok = false }
    if (p) await p.screenshot({path: path.join(OUT, 'STO-corrupt.png')});
    const st = p ? await p.evaluate(() => ({xp: document.body.innerText.match(/NaN|undefined|\[object Object\]/g), ui: typeof uiLang !== 'undefined' ? uiLang : '?', len: document.body.innerText.length})) : null;
    R.check('STO-01', 'corrupt saved values (11 keys): app opens, no NaN/undefined on screen', ok && st && !st.xp && st.len > 200 && !errors.length, {st, errors});
    if (p) { let lessonOk = false; try { await startFromToday(p); lessonOk = (await playLesson(p, {})).some(l => /^end/.test(l)) } catch (e) {} R.check('STO-02', 'corrupt saved values: a lesson can still be done', lessonOk) }
    await ctx.close();
    const ctx2 = await context(browser, {}); await ctx2.addInitScript(() => { if (sessionStorage.qaQuota) { const set = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) { if (this === window.localStorage && !/^qa/.test(k)) { const e = new DOMException('quota', 'QuotaExceededError'); throw e } return set.call(this, k, v) } } });
    const e2 = []; const p2 = await open(ctx2, base, e2); await p2.evaluate(() => { sessionStorage.qaQuota = '1' }); await p2.reload(); await p2.waitForFunction(() => window.learningPath, null, {timeout: 30000}).catch(() => {});
    let lessonOk = false, log = []; try { await startFromToday(p2); log = await playLesson(p2, {}); lessonOk = log.some(l => /^end/.test(l)) } catch (e) { log.push(String(e).slice(0, 100)) }
    const warn = await p2.evaluate(() => document.body.innerText.match(/[^.\n]*(пам’ят|місц|збереж|storage)[^.\n]*/i)?.[0] || '');
    await p2.screenshot({path: path.join(OUT, 'STO-quota.png')});
    const said = await p2.evaluate(() => /Результат не збережено/.test(document.body.innerText));
    R.check('STO-03', 'storage full (every save throws QuotaExceededError): lesson either finishes or says plainly «Результат не збережено» with a retry', (lessonOk || said) && !e2.filter(e => /PAGEERROR/.test(e)).length, {lessonOk, said, log: log.slice(-2), e2});
    R.check('STO-04', 'storage full: the learner is told progress cannot be saved', !!warn, warn || 'no message on screen', warn ? 'PASS' : 'FAIL');
    await ctx2.close();
    const ctx3 = await context(browser, {seed: false}); await ctx3.addInitScript(() => { Object.defineProperty(window, 'localStorage', {get() { throw new DOMException('denied', 'SecurityError') }}) });
    const e3 = []; const p3 = await ctx3.newPage(); p3.on('pageerror', e => e3.push(e.message)); await p3.goto(base); await p3.waitForTimeout(4000);
    const len = await p3.evaluate(() => document.body.innerText.trim().length); await p3.screenshot({path: path.join(OUT, 'STO-no-storage.png')});
    R.check('STO-05', 'storage blocked entirely (SecurityError, e.g. strict privacy mode): app still shows content', len > 200, {len, e3: e3.slice(0, 3)});
    await ctx3.close();
  });

  // ---------- time zones and dates ----------
  await run('TIME', async () => {
    for (const tz of ['Pacific/Kiritimati', 'America/Adak', 'Asia/Kolkata', 'Europe/Brussels']) {
      const ctx = await context(browser, {ctx: {timezoneId: tz}}); const errors = []; const p = await open(ctx, base, errors);
      const d = await p.evaluate(() => ({day: typeof dayStr === 'function' ? dayStr() : '?', local: new Date().toLocaleDateString('sv')}));
      R.check('TIME-' + tz.split('/')[1], `time zone ${tz}: «today» is the local calendar day, no errors`, d.day === d.local && !errors.length, {d, errors});
      await ctx.close();
    }
    const y = new Date(Date.now() - 864e5).toLocaleDateString('sv'), old = new Date(Date.now() - 3 * 864e5).toLocaleDateString('sv');
    for (const [id, s, want] of [['TIME-S1', {n: 5, last: y, best: 7}, 5], ['TIME-S2', {n: 5, last: old, best: 7}, 0], ['TIME-S3', {n: 4, last: '2099-01-01', best: 4}, null]]) {
      const ctx = await context(browser, {extra: {poly_streak: JSON.stringify(s)}}); const errors = []; const p = await open(ctx, base, errors);
      await p.evaluate(() => openToday()); await p.waitForTimeout(400);
      const v = await p.evaluate(() => streakState()); const txt = await p.evaluate(() => (document.body.innerText.match(/(\d+)\s*(дн|день|дні)/) || [])[0]);
      R.check(id, `streak ${JSON.stringify(s)} → shows ${want === null ? 'a sane value (date in the future = clock moved back)' : want}`, want === null ? v.n >= 0 && v.n <= 4 : v.n === want, {v, txt});
      await ctx.close();
    }
    // the clock moves past midnight during a session: «today» minutes must restart
    const ctx = await context(browser, {}); const p = await ctx.newPage(); await p.clock.install({time: new Date('2026-12-10T23:58:00')});
    await p.goto(base); await p.waitForFunction(() => window.learningPath, null, {timeout: 30000});
    const d1 = await p.evaluate(() => dayStr()); await p.clock.fastForward('05:00'); const d2 = await p.evaluate(() => dayStr());
    await p.evaluate(() => openToday()); await p.waitForTimeout(300);
    R.check('TIME-MID', 'crossing midnight with the app open: «today» changes to the new day', d1 === '2026-12-10' && d2 === '2026-12-11', {d1, d2});
    await ctx.close();
  });

  // ---------- settings with a real effect ----------
  await run('SET', async () => {
    const ctx = await context(browser, {}); await ctx.addInitScript(COUNT_MEDIA); const errors = []; const p = await open(ctx, base, errors);
    const cardPlays = async () => { await p.evaluate(() => { window.__plays = [] }); await startFromToday(p); await p.waitForTimeout(1500); await toOptions(p); await p.waitForTimeout(1200); return p.evaluate(() => window.__plays.length) };
    const on = await cardPlays();
    await p.evaluate(() => openToday()); await p.locator('#settingsBtn').click(); await p.waitForTimeout(300);
    const sw = p.locator('.sheet:not([hidden]) [role=switch], .sheet:not([hidden]) input[type=checkbox]').first();
    const label = await p.evaluate(() => [...document.querySelectorAll('.sheet:not([hidden]) [role=switch], .sheet:not([hidden]) input[type=checkbox]')].map(e => (e.closest('label,.row,li,div')?.innerText || '').trim().slice(0, 30)));
    await sw.click(); await p.waitForTimeout(300); await p.keyboard.press('Escape'); await p.waitForTimeout(300);
    const auto = await p.evaluate(() => localStorage.leren_auto_speech);
    await p.reload(); await p.waitForFunction(() => window.learningPath); await p.waitForTimeout(500);
    const off = await cardPlays();
    R.check('SET-01', 'Автоозвучення on → cards speak by themselves; off → silent (survives reload)', on > 0 && off === 0, {on, off, auto, label});
    // goal
    await p.evaluate(() => { localStorage.leren_goal_min = '20' }); await p.reload(); await p.waitForFunction(() => window.learningPath); await p.evaluate(() => openToday()); await p.waitForTimeout(400);
    const goal = await p.evaluate(() => (document.body.innerText.match(/\d+\/(\d+)\s*хв/) || [])[1]);
    R.check('SET-02', 'daily goal 20 min shown on Today', goal === '20', 'shown ' + goal);
    R.check('SET-99', 'no JavaScript errors in settings checks', !errors.length, errors);
    await ctx.close();
  });

  // ---------- TEST-053 recheck: auto-advance timing per speed ----------
  await run('ADV', async () => {
    for (const speed of ['fast', 'normal', 'slow', 'manual']) {
      const ctx = await context(browser, {extra: {leren_audio_prefs: JSON.stringify({advance: speed, rate: 1}), leren_auto_speech: 'false'}}); const errors = []; const p = await open(ctx, base, errors);
      await startFromToday(p); await toOptions(p);
      const times = [];
      for (let k = 0; k < 3; k++) {
        const c = await p.evaluate(() => ({...learningPath.model.current(), idx: learningPath.model.state.session.index}));
        const opts = await p.locator('.lp-options button').allInnerTexts(); const right = opts.find(o => o.trim() === c.uk || o.trim() === c.nl);
        if (!right) break;
        const t0 = Date.now(); await p.locator('.lp-options button', {hasText: right}).first().click();
        const moved = await p.waitForFunction(i => learningPath.model.state.session && learningPath.model.state.session.index !== i && document.querySelector('.lp-options button:not([disabled])'), c.idx, {timeout: 9000}).then(() => true).catch(() => false);
        times.push(moved ? Date.now() - t0 : null);
        if (!moved) break;
      }
      const ok = speed === 'manual' ? times[0] === null : times.length >= 2 && times.every(t => t !== null) && Math.abs(times.reduce((a, b) => a + b, 0) / times.length - {fast: 2000, normal: 3000, slow: 5000}[speed]) < 900;
      R.check('ADV-' + speed, `auto-advance «${speed}» (sound off): measured gap matches the setting`, ok, {times});
      await ctx.close();
    }
  });

  R.save(OUT);
  await browser.close(); server.close();
  const f = R.rows.filter(r => r.status === 'FAIL').length; console.log(`\n${R.rows.length} checks, ${f} FAIL`);
})().catch(e => { console.error(e); process.exit(1) });
