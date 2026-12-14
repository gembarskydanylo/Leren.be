// TEST-055B · QA-054-005 (owner decision, round 2): four separate languages — the interface, the language the learner studies,
// the explanation language and the microphone language. «English» as the language I learn opens the English course (Beta), not the
// Dutch cards with English answers; unfinished courses are marked «Beta» or «Незабаром».
// Chromium on localhost, synthetic learner, no network, no AI; emulated phone, not a physical device; no microphone is used.
// FAILs on release 298: Settings → «Мова, яку вчу» → English set poly_target=en and asked for English words on Dutch cards; there
// was no explanation-language row, no microphone rows and no Beta / Coming-soon marks.
// Run: node tests/qa055b-languages-browser.cjs
'use strict';
const fs = require('node:fs'), path = require('node:path');
const {start, root} = require('./lib/local-app.cjs');
const results = [], check = (title, ok, detail) => { results.push([title, !!ok]); console.log((ok ? 'PASS ' : 'FAIL ') + title + (ok ? '' : ' — ' + JSON.stringify(detail).slice(0, 700))) };
const ls = (p, k) => p.evaluate(k => localStorage.getItem(k), k);
const openSettings = async p => { await p.evaluate(() => document.getElementById('settingsBtn').click()); await p.waitForTimeout(350) };
const pick = (p, id, v) => p.evaluate(([id, v]) => { const s = document.getElementById(id); s.value = v; s.dispatchEvent(new Event('change', {bubbles: true})) }, [id, v]);
(async () => {
  // 0 · static: Lexi takes the explanation language for explanations and the «explain» microphone
  {
    const chat = fs.readFileSync(path.join(root, 'modules/lexi/chat.js'), 'utf8'), app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
    check('Lexi receives the explanation language (initial.explain)', /initial:\{ui:uiLang,explain:explainLang\(\)/.test(app), null);
    check('Lexi explains and listens in the explanation language, not the interface one', (chat.match(/s\.explain\|\|s\.ui/g) || []).length >= 3, (chat.match(/s\.explain\|\|s\.ui/g) || []).length);
  }
  // 1 · Settings: four rows, Beta / Coming-soon marks, English opens the English course
  {
    const app = await start(); const p = await app.tab(); const errors = []; p.on('pageerror', e => errors.push(e.message));
    await openSettings(p);
    const rows = await p.evaluate(() => {
      const t = id => document.getElementById(id)?.textContent.trim() || '', opts = id => [...(document.getElementById(id)?.options || [])].map(o => ({v: o.value, t: o.textContent.trim(), d: o.disabled}));
      return {ui: t('uiLabel'), uiHint: t('uiHint'), learn: t('targetLabel'), learnHint: t('targetHint'), explain: t('explainLabel'), explainHint: t('explainHint'), micChat: t('micChatLabel'), micAsk: t('micAskLabel'),
        target: opts('targetLangPicker'), explainOpts: opts('explainLangPicker'), mic: opts('micChatPicker')};
    });
    check('four language rows with their own labels', rows.ui && rows.learn && rows.explain && rows.micChat && rows.micAsk && new Set([rows.ui, rows.learn, rows.explain, rows.micChat, rows.micAsk]).size === 5, rows);
    check('each row says what it changes (interface vs explanations)', /Меню|кнопк/i.test(rows.uiHint) && /Переклад|словник/i.test(rows.explainHint), {uiHint: rows.uiHint, explainHint: rows.explainHint});
    const o = v => rows.target.find(x => x.v === v) || {};
    check('Dutch is the full course; English and French are marked Beta', !/Beta|Незабаром/.test(o('nl').t) && /Beta/.test(o('en').t) && /Beta/.test(o('fr').t) && /A1\.1.A2/.test(rows.learnHint), {target: rows.target, hint: rows.learnHint});
    check('German is listed as «Незабаром» and cannot be chosen', /Незабаром/.test(o('de').t) && o('de').d === true, o('de'));
    check('explanation picker offers «as the interface» plus uk/en/fr/ar', rows.explainOpts.length === 5 && /інтерфейс/i.test(rows.explainOpts[0].t), rows.explainOpts);
    check('microphone picker names the studied language and the explanation language', /Nederlands|нідерланд/i.test(rows.mic[0]?.t || '') && /Українська/.test(rows.mic[1]?.t || ''), rows.mic);
    const before = await p.evaluate(() => ({target: targetLang, q: (DATA.all?.items || [])[0]}));
    await pick(p, 'targetLangPicker', 'en'); await p.waitForTimeout(900);
    const after = await p.evaluate(() => ({learn: localStorage.getItem('leren_learn_lang'), poly: localStorage.getItem('poly_target'), target: targetLang, cp: document.documentElement.classList.contains('cp-open'),
      stage: !!document.querySelector('.cp-stage'), sheet: document.getElementById('settingsSheet')?.classList.contains('open') || false, stageText: (document.querySelector('.cp-stage')?.innerText || '').slice(0, 300)}));
    check('«English» opens the English course player (leren_learn_lang=en)', after.learn === 'en' && after.stage && after.cp, after);
    check('the Dutch cards keep Dutch answers (targetLang nl; poly_target never «en»)', after.target === 'nl' && after.poly !== 'en', after);
    check('the English course shows English (Beta) content', /English|Beta|Англ/i.test(after.stageText), after.stageText);
    await openSettings(p);
    const hint = await p.evaluate(() => ({hint: document.getElementById('targetHint')?.textContent || '', val: document.getElementById('targetLangPicker').value, uiEn: [...document.getElementById('uiLangPicker').options].find(o => o.value === 'en').disabled}));
    check('Settings shows English as the course, marked Beta', hint.val === 'en' && /Beta/.test(hint.hint), hint);
    check('interface English is disabled while English is studied (no English explained in English)', hint.uiEn === true, hint);
    await pick(p, 'targetLangPicker', 'nl'); await p.waitForTimeout(500);
    const back = await p.evaluate(() => ({learn: localStorage.getItem('leren_learn_lang'), stage: !!document.querySelector('.cp-stage'), cp: document.documentElement.classList.contains('cp-open')}));
    check('choosing Dutch closes the English course', back.learn === 'nl' && !back.stage && !back.cp, back);
    check('no page error (settings)', !errors.length, errors);
    await app.close();
  }
  // 2 · explanation language drives translations, examples and the dictionary; never the studied language
  {
    const app = await start(); const p = await app.tab(); const errors = []; p.on('pageerror', e => errors.push(e.message));
    const it = {nl: 'de appel', uk: 'яблуко', en: 'the apple', fr: 'la pomme', ar: 'التفاحة'};
    const r0 = await p.evaluate(it => ({m: meaningFor(it), d: dictTr(it), o: omTr(it), x: explainLang()}), it);
    check('by default explanations follow the interface (uk)', r0.m === 'яблуко' && r0.d === 'яблуко' && r0.x === 'uk', r0);
    await openSettings(p); await pick(p, 'explainLangPicker', 'en'); await p.waitForTimeout(300);
    const r1 = await p.evaluate(it => ({m: meaningFor(it), d: dictTr(it), o: omTr(it), x: explainLang(), ui: uiLang, stored: localStorage.getItem('leren_explain_lang'), title: document.getElementById('uiLabel').textContent}), it);
    check('explanation language English: translations, dictionary and examples in English', r1.m === 'the apple' && r1.d === 'the apple' && r1.o === 'the apple' && r1.stored === 'en', r1);
    check('the interface stays Ukrainian', r1.ui === 'uk' && /інтерфейсу/.test(r1.title), r1);
    const ui = fs.readFileSync(path.join(root, 'modules/learning-path/ui.js'), 'utf8');
    const path1 = await p.evaluate(() => { learningPath.refresh(); return typeof learningPath.model.recommended === 'function' });
    check('lesson translations use the explanation language (path bridge.explain) and the path re-renders', /translation=w=>w\[xl\(\)\]/.test(ui) && /explain:\(\)=>explainLang\(\)/.test(fs.readFileSync(path.join(root, 'app.js'), 'utf8')) && path1, path1);
    await p.evaluate(() => LerenCourses.choose(localStorage, 'en'));
    const r2 = await p.evaluate(it => ({x: explainLang(), m: meaningFor(it)}), it);
    check('studying English with explanations set to English → explanations fall back to the interface (uk)', r2.x === 'uk' && r2.m === 'яблуко', r2);
    await p.evaluate(() => LerenCourses.choose(localStorage, 'nl'));
    await pick(p, 'explainLangPicker', 'auto'); await p.waitForTimeout(200);
    check('«as the interface» clears the stored explanation language', (await ls(p, 'leren_explain_lang')) === null, await ls(p, 'leren_explain_lang'));
    // microphone rows persist the Lexi setting read by lexiMicLang()
    await pick(p, 'micChatPicker', 'explain'); await pick(p, 'micAskPicker', 'target'); await p.waitForTimeout(200);
    const mic = await p.evaluate(() => ({stored: JSON.parse(localStorage.getItem('leren_lexi_mic_v1') || '{}'), read: lexiMicLang()}));
    check('microphone rows store leren_lexi_mic_v1 (chat: explain, ask: target)', mic.read.chat === 'explain' && mic.read.ask === 'target', mic);
    // 320 px: the settings sheet does not scroll sideways
    await p.setViewportSize({width: 320, height: 640}); await p.waitForTimeout(250);
    const wide = await p.evaluate(() => { const s = document.querySelector('#settingsSheet .set-list') || document.getElementById('settingsSheet'); return {sw: s.scrollWidth, cw: s.clientWidth, doc: document.documentElement.scrollWidth} });
    check('320 px: the language rows fit (no sideways scroll)', wide.sw <= wide.cw + 1 && wide.doc <= 321, wide);
    check('no page error (explanations)', !errors.length, errors);
    await app.close();
  }
  // 3 · an old save with poly_target=en (English answers on Dutch cards) moves to the English course
  {
    const app = await start({poly_target: 'en'}); const p = await app.tab(); const errors = []; p.on('pageerror', e => errors.push(e.message));
    const s = await p.evaluate(() => ({poly: localStorage.getItem('poly_target'), learn: localStorage.getItem('leren_learn_lang'), target: targetLang}));
    check('legacy poly_target=en → the English course; the Dutch cards keep Dutch', s.poly === 'nl' && s.learn === 'en' && s.target === 'nl', s);
    check('no page error (migration)', !errors.length, errors);
    await app.close();
  }
  const failed = results.filter(r => !r[1]).length;
  console.log(`\n${results.length - failed}/${results.length} passed`);
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1) });
