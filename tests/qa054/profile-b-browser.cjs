// TEST-054 · profile B «learner with progress» (local, synthetic, no network): three finished lessons, an unfinished
// fourth (left in the middle, page closed, reopened), personal settings that must survive a reload, switching the course
// in Settings (NL → EN → NL) with independent progress, replaying an earlier lesson, two tabs answering at the same time.
// Usage: node tests/qa054/profile-b-browser.cjs <outdir>
const {chromium} = require('playwright'), path = require('node:path');
const {serve, context, open, recorder, playLesson, nextLesson} = require('./lib.cjs');
const OUT = process.argv[2] || 'qa054-out';
(async () => {
  const server = await serve(), browser = await chromium.launch(), R = recorder('profile-b'), errors = [];
  const ctx = await context(browser);
  let p = await open(ctx, server.base, errors);
  const S = () => p.evaluate(() => ({xp: +localStorage.getItem('poly_score') || 0, done: Object.keys(learningPath.model.state.completed || {}), mistakes: (learningPath.model.state.mistakes || []).length, session: learningPath.model.state.session && {lesson: learningPath.model.state.session.lesson, phase: learningPath.model.state.session.phase, index: learningPath.model.state.session.index}}));
  try {
    // 1. three lessons, one mistake in each
    const xp = [await S()];
    const starts = []; for (let k = 0; k < 3; k++) { const st = await nextLesson(p); starts.push(st.seen.join(' > ')); const log = await playLesson(p, {wrong: n => n === 7}); xp.push(await S()); if (!log.some(l => l.startsWith('end'))) R.check('B-01.' + k, 'lesson ' + (k + 1) + ' reaches its end', false, log.slice(-6)) }
    R.check('B-01', 'three lessons finished → 3 completed, XP grows each time', xp[3].done.length >= 3 && xp[1].xp > xp[0].xp && xp[2].xp > xp[1].xp && xp[3].xp > xp[2].xp, {xp: xp.map(x => x.xp + '/' + x.done.length).join(' → '), starts});
    R.check('B-02', 'a mistake in the last part of a lesson is kept for review', xp[3].mistakes > 0, 'mistakes=' + xp[3].mistakes);
    await p.screenshot({path: path.join(OUT, 'B-after-3-lessons.png')});
    // 2. unfinished lesson: answer a few, leave, close the page, reopen
    await nextLesson(p);
    await playLesson(p, {stopAt: i => i === 8});
    const mid = await S(); const xpMid = mid.xp;
    await p.close(); p = await open(ctx, server.base, errors);
    const back = await S();
    R.check('B-03', 'unfinished lesson kept after closing the page (same lesson, same place)', back.session && mid.session && back.session.lesson === mid.session.lesson && back.session.phase === mid.session.phase && back.session.index === mid.session.index, {mid: mid.session, back: back.session});
    R.check('B-04', 'XP unchanged by closing / reopening', back.xp === xpMid, xpMid + ' → ' + back.xp);
    const homeText = await p.evaluate(() => document.querySelector('#learningPath').innerText.replace(/\s+/g, ' ').slice(0, 400));
    R.check('B-05', 'home offers to continue the lesson', /Продовж|Continue|продовж/i.test(homeText), homeText.slice(0, 200));
    await p.screenshot({path: path.join(OUT, 'B-resume-home.png')});
    const resumeLog = await playLesson(p, {}).catch(e => ['err ' + e]);
    let log2 = resumeLog; let after4 = await S(); if (after4.done.length < 4) { await nextLesson(p); log2 = await playLesson(p, {}); after4 = await S() }
    R.check('B-06', 'the resumed lesson can be finished', after4.done.length >= 4, {done: after4.done.length, log: log2.slice(-4)});
    // 3. personal settings survive a reload
    await p.evaluate(() => { LerenAudio.set('advance', 'slow'); LerenAudio.set('autoAudio', false); LerenAudio.set('rate', 0.85) });
    await p.evaluate(() => openToday()); await p.waitForTimeout(300); await p.locator('#settingsBtn').click(); await p.waitForTimeout(400);
    const themeBefore = await p.evaluate(() => document.documentElement.dataset.theme); await p.locator('#themeToggle').click(); await p.waitForTimeout(300);
    const themeAfter = await p.evaluate(() => document.documentElement.dataset.theme);
    R.check('B-07', 'theme toggle changes the theme at once', themeBefore !== themeAfter, themeBefore + ' → ' + themeAfter);
    await p.reload(); await p.waitForFunction(() => typeof setView === 'function' && window.learningPath, null, {timeout: 30000});
    const kept = await p.evaluate(() => ({adv: LerenAudio.prefs.advance, auto: LerenAudio.prefs.autoAudio, rate: LerenAudio.prefs.rate, theme: document.documentElement.dataset.theme}));
    R.check('B-08', 'settings kept after reload (speed Slow, auto sound off, rate 0.85, theme)', kept.adv === 'slow' && kept.auto === false && kept.rate === 0.85 && kept.theme === themeAfter, kept);
    // 4. course switch in Settings: NL → EN → NL
    const nlBefore = await S();
    await p.evaluate(() => openToday()); await p.waitForTimeout(300); await p.locator('#settingsBtn').click(); await p.waitForTimeout(300);
    const opts = await p.evaluate(() => [...document.getElementById('targetLangPicker').options].map(o => o.value + ':' + o.textContent.trim()));
    await p.selectOption('#targetLangPicker', 'en').catch(e => R.check('B-09x', 'select EN in «Мова, яку вчу»', false, String(e)));
    await p.waitForTimeout(1500);
    const enState = await p.evaluate(() => ({target: typeof targetLang !== 'undefined' ? targetLang : '?', course: LerenCourses.current(localStorage), ui: uiLang, view, text: document.body.innerText.replace(/\s+/g, ' ').slice(0, 300)}));
    await p.screenshot({path: path.join(OUT, 'B-switch-en.png')});
    R.check('B-09', 'choosing English in Settings switches the course to English (course registry follows the picker)', enState.course === 'en', {opts, enState});
    await p.reload(); await p.waitForFunction(() => typeof setView === 'function', null, {timeout: 30000});
    const enReload = await p.evaluate(() => ({target: targetLang, course: LerenCourses.current(localStorage), ui: uiLang}));
    R.check('B-10', 'the chosen course is still English after reload', enReload.course === 'en' || enReload.target === 'en', enReload);
    await p.evaluate(() => openToday()); await p.waitForTimeout(300); await p.locator('#settingsBtn').click(); await p.waitForTimeout(300); await p.selectOption('#targetLangPicker', 'nl').catch(() => {}); await p.waitForTimeout(1500);
    await p.reload(); await p.waitForFunction(() => typeof setView === 'function' && window.learningPath, null, {timeout: 30000});
    const nlAfter = await S();
    R.check('B-11', 'Dutch progress unchanged after visiting English (completed lessons, mistakes)', nlAfter.done.length === nlBefore.done.length && nlAfter.mistakes === nlBefore.mistakes && nlAfter.xp >= nlBefore.xp, {before: nlBefore, after: nlAfter});
    // 5. replay an earlier lesson from the course map
    const first = nlAfter.done[0];
    // through the course map like a person: «Обрати урок самостійно» → the chapter → its first lesson («Частина 1»)
    await p.evaluate(() => openToday()); await p.waitForTimeout(400);
    const pick = p.getByRole('button', {name: /Обрати урок самостійно/}).first(); if (await pick.count()) { await pick.click(); await p.waitForTimeout(600) }
    const mapBtns = await p.evaluate(() => [...document.querySelectorAll('#learningPath button')].map(b => b.innerText.trim().replace(/\s+/g, ' ')).filter(Boolean).slice(0, 30));
    const part1 = p.locator('#learningPath button', {hasText: /Частина 1\b/}).first(); if (await part1.count()) { await part1.click(); await p.waitForTimeout(800) }
    if (await p.evaluate(() => learningPath.screen) === 'map') { const ch = p.locator('#learningPath button', {hasText: /Знайомство/}).first(); if (await ch.count()) { await ch.click(); await p.waitForTimeout(600); const l1 = p.locator('#learningPath button', {hasText: /Частина 1\b/}).first(); if (await l1.count()) { await l1.click(); await p.waitForTimeout(800) } } }
    if (await p.evaluate(() => learningPath.screen) === 'intro') { const go = p.locator('#learningPath button.lp-primary').last(); if (await go.count()) { await go.click(); await p.waitForTimeout(800) } }
    const scr = await p.evaluate(() => learningPath.screen);
    if (scr === 'lesson') { const x0 = (await S()).xp; await playLesson(p, {}); const s5 = await S(); R.check('B-12', 'replaying an earlier lesson works, completed count stays, XP grows a little', s5.done.length === nlAfter.done.length && s5.xp >= x0 && s5.xp - x0 < 60, {x0, x1: s5.xp, done: s5.done.length}) }
    else R.check('B-12', 'replaying an earlier lesson from the course map', false, {screen: scr, mapBtns});
    // 6. two tabs answering at the same time: XP of both is kept
    const t1 = p, t2 = await open(ctx, server.base, errors);
    const x0 = (await S()).xp;
    const twoStarts = []; for (const t of [t1, t2]) twoStarts.push((await nextLesson(t)).seen.join(' > '));
    await Promise.all([t1, t2].map(t => playLesson(t, {max: 80})));
    await t1.waitForTimeout(1500);
    const x1 = await t1.evaluate(() => +localStorage.getItem('poly_score')), x2 = await t2.evaluate(() => +localStorage.getItem('poly_score'));
    R.check('B-13', 'two tabs: both tabs agree on XP afterwards and XP grew', x1 === x2 && x1 > x0, {x0, x1, x2, twoStarts});
    R.check('B-99', 'no JavaScript errors in profile B', errors.length === 0, errors.slice(0, 5));
  } catch (e) { R.check('B-ERR', 'profile B run', false, String(e.stack || e).slice(0, 500)) }
  R.save(OUT); await browser.close(); server.close();
})();
