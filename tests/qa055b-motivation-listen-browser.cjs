// TEST-055B · UX-054-01 and UX-054-04 (owner decision, round 2).
// UX-054-01: Lexi's line on «Today» matches the real progress — «today is done» only once the daily goal in minutes is reached;
//   before that it says how many minutes are left (no false completion, no false praise).
// UX-054-04: a mistake in «Почуй» — the right word and its meaning are shown and said again, 🔊 stays for listening again, no
//   automatic step (time to memorise), «Спробувати ще раз» is a real listening retry (answer hidden, the word played, pick the
//   meaning), the retry gives no XP, the answer is never shown before the first attempt, and the word stays in «Повторити
//   помилки» even when «Перевір» of the same lesson gets it right.
// Chromium on localhost, synthetic learner, no network, speech replaced by a recorder (no real audio); emulated phone.
// FAILs on release 298: «на сьогодні заняття виконано» at 2 / 10 min; the retry showed the Dutch word with Dutch choices next to
// the answer; the «Почуй» mistake was erased by a right answer in «Перевір».
// Run: node tests/qa055b-motivation-listen-browser.cjs
'use strict';
const fs = require('node:fs'), vm = require('node:vm'), path = require('node:path');
const {start, root} = require('./lib/local-app.cjs');
const results = [], check = (title, ok, detail) => { results.push([title, !!ok]); console.log((ok ? 'PASS ' : 'FAIL ') + title + (ok ? '' : ' — ' + JSON.stringify(detail).slice(0, 700))) };
(async () => {
  // 0 · engine (node): a «Почуй» mistake survives a right answer in «Перевір» of the same lesson; a later review clears it
  {
    const html = require('./lib/app-source.cjs')(), script = html.match(/<script>([\s\S]*?)<\/script>/)[1], ctx = vm.createContext({console});
    vm.runInContext(fs.readFileSync(path.join(root, 'course-curriculum.js'), 'utf8') + '\n' + script.slice(0, script.indexOf('function validStored')) + '\nglobalThis.fixture={DATA,LerenCurriculum};', ctx);
    vm.runInContext(fs.readFileSync(path.join(root, 'modules/learning-path/core.js'), 'utf8'), ctx);
    const core = ctx.LerenLearningPath, course = core.catalog(ctx.fixture.DATA, ctx.fixture.LerenCurriculum);
    const d = {}, st = {getItem: k => d[k] || null, setItem: (k, v) => { d[k] = v }}, m = core.create(course, st); m.start();
    const l = course.lessons[0]; m.begin(l.id);
    for (const id of l.ids) m.advance(id, true); m.nextPhase();
    const miss = l.ids[0]; for (const id of l.ids) m.advance(id, id !== miss); m.nextPhase();
    for (const id of l.ids) m.advance(id, true);
    check('engine: a word missed in «Почуй» stays in the mistakes after a right «Перевір»', m.state.mistakes.includes(miss), m.state.mistakes);
    const again = core.create(course, {getItem: k => d[k] || null, setItem: () => {}});
    check('engine: the mistake is stored (survives a reload)', again.state.mistakes.includes(miss), again.state.mistakes);
    m.finish && m.finish(); m.reviewWords([miss]); m.advance(miss, true);
    check('engine: a later review answered right clears it', !m.state.mistakes.includes(miss), m.state.mistakes);
  }
  const app = await start(); const p = await app.tab(); const errors = []; p.on('pageerror', e => errors.push(e.message));
  // 1 · UX-054-01: «Today» line vs the daily goal (real module, all four interface languages)
  {
    const lines = await p.evaluate(() => {
      const say = (lang, min, goal, streak) => { const r = document.createElement('div'); LerenToday.home(r, {lang, name: '', steps: [], minutes: 0, mode: 'done', stats: {min, goal, streak, pct: 3, course: 'A1.1'}}); return r.querySelector('.td-bubble')?.textContent || '' };
      return {uk2: say('uk', 2, 10, 0), uk2s: say('uk', 2, 10, 4), uk10: say('uk', 10, 10, 1), en2: say('en', 2, 10, 0), fr2: say('fr', 2, 10, 0), ar2: say('ar', 2, 10, 0), en12: say('en', 12, 10, 1)};
    });
    check('2 / 10 min: no «today is done», says 8 min are left and the streak starts at the goal', !/виконано|відпочити/.test(lines.uk2) && /8 хв/.test(lines.uk2) && /почнеться серія/.test(lines.uk2), lines.uk2);
    check('2 / 10 min with a streak: «the streak goes on» once the goal is reached', /8 хв/.test(lines.uk2s) && /серія продовжиться/.test(lines.uk2s), lines.uk2s);
    check('goal reached (10 / 10): «today is done» is shown', /виконано/.test(lines.uk10), lines.uk10);
    check('en / fr / ar say the minutes left too (no «done»)', /8 more min/.test(lines.en2) && !/done\. You can/.test(lines.en2) && /Encore 8 min/.test(lines.fr2) && /8/.test(lines.ar2), [lines.en2, lines.fr2, lines.ar2]);
    check('goal passed (12 / 10, en): «session is done»', /session is done/.test(lines.en12), lines.en12);
  }
  // 2 · UX-054-04: the «Почуй» mistake flow in a real route lesson
  {
    await p.evaluate(() => { window.__said = []; const W = window.LerenLessonWidgets, o = W.speak; W.speak = function (text, auto, button, onDone, rate, kind) { window.__said.push({text, auto: !!auto, kind: kind || ''}); try { onDone && onDone() } catch {} } });
    await p.evaluate(() => { setView('path'); const m = learningPath.model, l = LerenLearningPath.catalog(DATA, LerenCurriculum).lessons.find(x => x.chapter === 'opening') || LerenLearningPath.catalog(DATA, LerenCurriculum).lessons[0]; m.start(); m.begin(l.id); m.state.session.phase = 1; m.save(); learningPath.open() });
    await p.locator('.td-start').click(); await p.waitForSelector('#learningPath .lp-options button');
    const before = await p.evaluate(() => { const w = learningPath.model.current(), txt = document.getElementById('learningPath').innerText; return {id: w.id, nl: w.nl, uk: w.uk, shownNl: txt.includes(w.nl), marked: !!document.querySelector('#learningPath .lp-correct, #learningPath .lp-feedback'), opts: [...document.querySelectorAll('#learningPath .lp-options button')].map(b => b.textContent)} });
    check('before the first attempt: the Dutch word is not written and nothing is marked right', !before.shownNl && !before.marked && before.opts.includes(before.uk), before);
    const xp0 = await p.evaluate(() => ({score, xp: localStorage.getItem('leren_xp_v2')}));
    await p.evaluate(() => { window.__said.length = 0; const w = learningPath.model.current(), b = [...document.querySelectorAll('#learningPath .lp-options button')].find(x => x.textContent !== w.uk); b.click() });
    await p.waitForSelector('#learningPath .lp-feedback.lp-wrong'); await p.waitForTimeout(900);
    const wrong = await p.evaluate(id => { const fb = document.querySelector('#learningPath .lp-feedback'), w = learningPath.model.course?.cards?.get?.(id) || null; return {text: fb.innerText, listen: !!fb.querySelector('.listen, .fh-sound'), retry: [...fb.querySelectorAll('button')].map(b => b.textContent), said: window.__said.slice()} }, before.id);
    check('after a mistake: the right word and its meaning are shown', wrong.text.includes(before.nl) && wrong.text.includes(before.uk), wrong.text);
    check('after a mistake: never «Правильно!» or «Майже!» for a wrong answer (support without false praise)', !/Правильно!|Майже/.test(wrong.text), wrong.text);
    check('after a mistake: 🔊 to listen again and «Спробувати ще раз» are offered', wrong.listen && wrong.retry.some(t => /ще раз|Спробу/i.test(t)), wrong.retry);
    check('after a mistake: the right word is said again (audio manager, voice setting)', wrong.said.some(x => x.text === before.nl), wrong.said);
    await p.waitForTimeout(5000);
    check('after a mistake: no automatic step (time to memorise; waits for «Далі»)', await p.locator('#learningPath .lp-feedback.lp-wrong').count() === 1, null);
    await p.evaluate(() => { window.__said.length = 0; [...document.querySelectorAll('#learningPath .lp-feedback button')].find(b => /ще раз|Спробу/i.test(b.textContent)).click() });
    await p.waitForTimeout(700);
    const retry = await p.evaluate(() => { const fb = document.querySelector('#learningPath .lp-feedback'), pr = fb.querySelector('.comp-practice'); return {fbText: fb.innerText, play: !!pr?.querySelector('.lp-relisten'), opts: [...(pr?.querySelectorAll('.lp-options button') || [])].map(b => b.textContent), said: window.__said.slice()} });
    check('retry: a listening task — the Dutch word is hidden, 🎧 is there', !retry.fbText.includes(before.nl) && retry.play, retry);
    check('retry: the word is played again', retry.said.some(x => x.text === before.nl), retry.said);
    check('retry: the choices are meanings (not Dutch words), the right one among them', retry.opts.length >= 2 && retry.opts.includes(before.uk) && !retry.opts.includes(before.nl), retry.opts);
    await p.evaluate(uk => [...document.querySelectorAll('#learningPath .comp-practice .lp-options button')].find(b => b.textContent === uk).click(), before.uk); await p.waitForTimeout(400);
    const done = await p.evaluate(() => ({text: document.querySelector('#learningPath .lp-feedback').innerText, score, xp: localStorage.getItem('leren_xp_v2'), answers: learningPath.model.state.session.answers.slice(), mistakes: learningPath.model.state.mistakes.slice()}));
    check('retry right: the answer is shown again with a «well done» for the retry', done.text.includes(before.nl), done.text);
    check('retry gives no XP and does not change the first result', done.score === xp0.score && done.xp === xp0.xp && done.answers.at(-1) === false, {xp0, done});
    check('the missed word is in «Повторити помилки»', done.mistakes.includes(before.id), done.mistakes);
  }
  check('no page error', !errors.length, errors);
  await app.close();
  const failed = results.filter(r => !r[1]).length;
  console.log(`\n${results.length - failed}/${results.length} passed`);
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1) });
