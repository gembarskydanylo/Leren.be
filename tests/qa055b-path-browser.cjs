// TEST-055B (QA-054-003, 010, 013, 023): learning path and onboarding in Chromium (localhost, synthetic learner, no network; an emulated
// phone, NOT a physical device). FAILs on release 298:
//  - 003: level change while the lesson intro is open, then a UI language change → TypeError «reading 'lesson'» in intro();
//  - 010: a catalog picture that does not load stays a broken image (no drawing instead);
//  - 013: the lesson summary says «Правильних відповідей 5 / 5» although it counts only the final check;
//  - 023: onboarding offers the English course with English as the interface language (translations then fall back to Ukrainian).
// Run: node tests/qa055b-path-browser.cjs
'use strict';
const {start} = require('./lib/local-app.cjs');
(async () => {
  const out = [], check = (id, title, ok, detail) => { out.push([id, title, !!ok, detail]) };
  { // 003
    const app = await start(); const p = await app.tab(); const errors = []; p.on('pageerror', e => errors.push(e.message));
    await p.evaluate(() => openLearn()); await p.waitForTimeout(400);
    await p.locator('#learningPath button').filter({hasText: 'Котра година'}).first().click(); await p.waitForTimeout(400);
    await p.locator('#learningPath button').filter({hasText: /Частина 1/}).first().click(); await p.waitForTimeout(500);
    const before = await p.evaluate(() => learningPath.screen);
    await p.evaluate(() => setView('toets')); await p.waitForTimeout(300);
    await p.locator('button').filter({hasText: /^A2$/}).first().click(); await p.waitForTimeout(400);
    await p.evaluate(() => changeUiLang('fr')).catch(e => errors.push(e.message)); await p.waitForTimeout(600);
    await p.evaluate(() => openToday()).catch(e => errors.push(e.message)); await p.waitForTimeout(500);
    const after = await p.evaluate(() => ({screen: learningPath.screen, text: document.querySelector('#learningPath')?.innerText.length || 0}));
    check('QA-054-003', 'level change on the lesson intro, then a language change: no error, a usable screen', before === 'intro' && !errors.length && after.text > 0, {before, after, errors});
    await app.close();
  }
  { // 010
    const app = await start(); await app.ctx.route(/\/img\/catalog\//, r => r.fulfill({status: 404, body: ''})); const p = await app.tab();
    await p.evaluate(() => openToday()); await p.getByRole('button', {name: /Почати навчання/}).click(); await p.waitForTimeout(1800);
    const r = await p.evaluate(() => ({broken: [...document.querySelectorAll('#learningPath img')].filter(i => i.complete && i.naturalWidth === 0 && i.offsetParent && getComputedStyle(i).visibility !== 'hidden').map(i => i.src.split('/').pop()),
      art: document.querySelectorAll('#learningPath figure.lp-word-art').length, photos: document.querySelectorAll('#learningPath figure.lp-photo').length}));
    check('QA-054-010', 'a lesson picture that does not load is replaced by the word drawing', r.broken.length === 0 && r.art > 0 && r.photos === 0, r);
    await app.close();
  }
  { // 013: the label of the summary score names the final check (uk·en·fr·ar)
    const app = await start(); const p = await app.tab();
    const r = await p.evaluate(() => ['uk', 'en', 'fr', 'ar'].map(l => LerenToday.tr(l).score));
    check('QA-054-013', 'lesson summary score is labelled as the final check', /перевір/i.test(r[0]) && /check/i.test(r[1]) && /contrôle/i.test(r[2]) && /التحقق/.test(r[3]), r);
    await app.close();
  }
  { // 023
    const app = await start({leren_welcome_seen: 'false'}); const p = await app.tab(); const errors = []; p.on('pageerror', e => errors.push(e.message));
    await p.evaluate(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); changeUiLang('en'); startGuidedOnboarding() }); await p.waitForTimeout(600);
    const read = () => p.evaluate(() => { const d = document.querySelector('dialog.td-onb[open]'); return d ? [...d.querySelectorAll('.td-course-q ~ * [role=radio], .td-course-q ~ * button')].map(b => b.innerText.replace(/\s+/g, ' ').trim()) : null });
    const en = await read();
    await p.evaluate(() => { const d = document.querySelector('dialog.td-onb[open]'); if (d) d.close(); changeUiLang('uk'); startGuidedOnboarding() }); await p.waitForTimeout(600);
    const uk = await read();
    check('QA-054-023', 'onboarding: the English course is not offered with English as the interface language (and is offered with Ukrainian)', Array.isArray(en) && Array.isArray(uk) && !en.some(x => /^English\b/.test(x)) && uk.some(x => /English|Англ/.test(x)) && !errors.length, {en, uk, errors});
    await app.close();
  }
  for (const [id, t, ok, d] of out) console.log(`${ok ? 'PASS' : 'FAIL'} ${id} ${t}${ok ? '' : ' — ' + JSON.stringify(d).slice(0, 400)}`);
  if (out.some(x => !x[2])) { console.log('FAIL'); process.exit(1) }
  console.log('PASS');
})().catch(e => { console.error(e); process.exit(1) });
