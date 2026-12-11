// TEST-055B · QA-054-004 (owner decision, round 2): the learner may freely view and practise A1.1, A1.2 and A2; viewing never
// changes the main route; changing the main level is a separate step with a confirmation; each level keeps its own progress.
// Chromium on localhost, synthetic learner, no network; emulated phone, not a physical device.
// FAILs on release 298: a look at the A1.2 tab of the course map, or at the A2 tab of the classic tests, made «Today» offer that
// level's lessons (leren_path_v1.course changed), with no question asked.
// Run: node tests/qa055b-levels-browser.cjs
'use strict';
const {start} = require('./lib/local-app.cjs');
const results = [], check = (title, ok, detail) => { results.push([title, !!ok]); console.log((ok ? 'PASS ' : 'FAIL ') + title + (ok ? '' : ' — ' + JSON.stringify(detail).slice(0, 700))) };
const stored = p => p.evaluate(() => { const r = JSON.parse(localStorage.getItem('leren_path_v1') || '{}'); return {course: r.course, main: r.main, parked: Object.keys(r.parked || {}), completed: Object.keys(r.completed || {})} });
const todayLevel = p => p.evaluate(() => { const m = learningPath.model, l = m.recommended(); return {course: m.course, main: m.main, next: l && l.id, nextLevel: l && m.course} });
(async () => {
  // 0 · engine (node, no browser): old saves get main = their course; main is stored separately from the open level
  {
    const fs = require('node:fs'), vm = require('node:vm'), path = require('node:path'), root = path.join(__dirname, '..');
    const html = require('./lib/app-source.cjs')(), script = html.match(/<script>([\s\S]*?)<\/script>/)[1], ctx = vm.createContext({console});
    vm.runInContext(fs.readFileSync(path.join(root, 'course-curriculum.js'), 'utf8') + '\n' + script.slice(0, script.indexOf('function validStored')) + '\nglobalThis.fixture={DATA,LerenCurriculum};', ctx);
    vm.runInContext(fs.readFileSync(path.join(root, 'modules/learning-path/core.js'), 'utf8'), ctx);
    const core = ctx.LerenLearningPath, course = core.catalog(ctx.fixture.DATA, ctx.fixture.LerenCurriculum);
    const mem = init => { const d = {...init}; return {getItem: k => d[k] || null, setItem: (k, v) => { d[k] = v }, d} };
    const a12 = course.lessons.find(l => course.chapters.find(c => c.id === l.chapter).level === 'A1.2');
    const old = core.create(course, mem({leren_path_v1: JSON.stringify({version: 1, started: true, entry: a12.id, course: 'A1.2', completed: {}, mistakes: []})}));
    check('engine: an old save without «main» keeps its course as the main level', old.main === 'A1.2' && old.course === 'A1.2', {main: old.main, course: old.course});
    const st = mem({}), m = core.create(course, st); m.start(); m.begin(a12.id);
    check('engine: practising an A1.2 lesson does not change the main level', m.main === 'A1.1' && m.course === 'A1.2', {main: m.main, course: m.course});
    m.setMain('A1.2'); const again = core.create(course, mem({leren_path_v1: st.d.leren_path_v1}));
    check('engine: setMain is stored and read back', again.main === 'A1.2', again.main);
  }
  // 1 · course map: the A1.2 tab only shows A1.2
  {
    const app = await start(); const p = await app.tab(); const errors = []; p.on('pageerror', e => errors.push(e.message));
    await p.evaluate(() => { learningPath.model.start(); openLearn() }); await p.waitForTimeout(400);
    // the map: «Choose a lesson yourself» shows the level tabs
    await p.evaluate(() => { const b = [...document.querySelectorAll('#learningPath button')].find(x => /самостійно|Карта|усі теми/i.test(x.textContent)); b && b.click() }); await p.waitForTimeout(400);
    let tabs = await p.locator('#learningPath .fh-level').count();
    if (!tabs) { await p.evaluate(() => { const lp = learningPath; lp.chapter && lp.home(); }); }
    tabs = await p.locator('#learningPath .fh-level').count();
    const before = await stored(p);
    await p.locator('#learningPath .fh-level').filter({hasText: 'A1.2'}).first().click(); await p.waitForTimeout(400);
    const map = await p.evaluate(() => ({note: document.querySelector('#learningPath .lp-level-note')?.innerText || '', pressed: document.querySelector('#learningPath .fh-level[aria-pressed=true]')?.textContent || '',
      tiles: [...document.querySelectorAll('#learningPath .fh-topic-grid button, #learningPath .fh-topic-grid [role=button]')].length}));
    await p.evaluate(() => openToday()); await p.waitForTimeout(500);
    const after = await stored(p), today = await todayLevel(p);
    check('course map has level tabs (' + tabs + ')', tabs >= 3, tabs);
    check('A1.2 tab shows A1.2 and says the main level stays A1.1', /A1\.2/.test(map.pressed) && /A1\.1/.test(map.note) && /A1\.2/.test(map.note), map);
    check('after viewing A1.2, «Today» still follows A1.1 (stored course/main A1.1)', before.course === 'A1.1' && after.course === 'A1.1' && today.course === 'A1.1' && today.main === 'A1.1', {before, after, today});
    check('no page error (map)', !errors.length, errors);
    await app.close();
  }
  // 2 · classic tests tab A2 (host level) does not move the route
  {
    const app = await start(); const p = await app.tab();
    await p.evaluate(() => { learningPath.model.start(); setView('toets') }); await p.waitForTimeout(400);
    await p.evaluate(() => switchCourse('a21')); await p.waitForTimeout(400);
    const browsing = await p.evaluate(() => curLevel);
    await p.evaluate(() => openToday()); await p.waitForTimeout(500);
    const after = await stored(p), today = await todayLevel(p), host = await p.evaluate(() => curLevel);
    check('while viewing A2 in «Tests» the tests stay on A2 (no jump back)', browsing === 'a21', browsing);
    check('A2 tab in «Tests» does not change the route (Today stays A1.1)', today.course === 'A1.1' && after.course === 'A1.1', {after, today});
    check('on «Today» lessons, games and tests follow the main level again (A1.1)', host === 'a11', host);
    await app.close();
  }
  // 3 · practise another level, then the explicit change with a confirmation
  {
    const app = await start(); const p = await app.tab(); const errors = []; p.on('pageerror', e => errors.push(e.message));
    // an A1.1 lesson in progress and one A1.1 lesson finished (synthetic progress)
    const pausedA11 = await p.evaluate(() => { const m = learningPath.model; m.start(); const first = m.recommended(); m.state.completed[first.id] = first.ids.length; m.save(); const second = m.recommended(); m.begin(second.id); m.save(); return second.id });
    const s0 = await stored(p);
    // practise an A1.2 lesson from the map
    await p.evaluate(() => { const ch = learningPath.model.recommended('A1.2'); learningPath.chapter(ch.chapter) }); await p.waitForTimeout(400);
    await p.locator('#learningPath .fh-lesson-row').first().click(); await p.waitForTimeout(500);
    const intro = await p.evaluate(() => ({eyebrow: document.querySelector('#learningPath .lp-eyebrow')?.textContent || '', practice: document.querySelector('#learningPath [data-practice]')?.dataset.practice || ''}));
    await p.evaluate(() => openToday()); await p.waitForTimeout(600);
    const s1 = await stored(p), t1 = await todayLevel(p);
    check('a lesson of another level opens as practice («Практика · A1.2 …»)', /Практика/.test(intro.eyebrow) && intro.practice === 'A1.2', intro);
    check('after practice, «Today» is back on A1.1 with its paused lesson', t1.course === 'A1.1' && t1.main === 'A1.1' && t1.next === pausedA11, {pausedA11, s1, t1});
    check('each level keeps its own progress: the A1.1 lesson stays finished, the A1.2 practice is parked', s1.completed.length === s0.completed.length && s1.parked.includes('A1.2'), {s0, s1});
    // explicit change: the map note offers it, a confirmation is required, «Cancel» keeps A1.1
    await p.evaluate(() => { openLearn() }); await p.waitForTimeout(300);
    await p.evaluate(() => { learningPath.chapter(learningPath.model.recommended('A1.2').chapter) }); await p.waitForTimeout(300);
    await p.evaluate(() => { const back = [...document.querySelectorAll('#learningPath button')].find(b => /Усі теми|Назад|карт/i.test(b.textContent)); back && back.click() }); await p.waitForTimeout(300);
    let make = await p.locator('#learningPath [data-make-main]').count();
    if (!make) { await p.locator('#learningPath .fh-level').filter({hasText: 'A1.2'}).first().click().catch(() => {}); await p.waitForTimeout(300); make = await p.locator('#learningPath [data-make-main]').count() }
    check('the map offers «Make A1.2 my main level»', make === 1, make);
    if (make) {
      await p.locator('#learningPath [data-make-main]').click(); await p.waitForTimeout(300);
      const ask = await p.evaluate(() => document.querySelector('#learningPath [data-confirm-level]')?.innerText || '');
      check('a confirmation is asked before the change', /Змінити основний рівень на A1\.2\?/.test(ask) && /A1\.1 не зникне/.test(ask), ask);
      await p.locator('#learningPath [data-confirm-level] button').filter({hasText: 'Скасувати'}).click(); await p.waitForTimeout(300);
      check('«Cancel» keeps the main level A1.1', (await todayLevel(p)).main === 'A1.1', await todayLevel(p));
      await p.locator('#learningPath [data-make-main]').click().catch(() => {}); await p.waitForTimeout(300);
      if (!(await p.locator('#learningPath [data-confirm-level]').count())) { await p.locator('#learningPath .fh-level').filter({hasText: 'A1.2'}).first().click().catch(() => {}); await p.waitForTimeout(300); await p.locator('#learningPath [data-make-main]').click(); await p.waitForTimeout(300) }
      await p.locator('#learningPath [data-confirm-level] button').filter({hasText: 'Так, змінити'}).click(); await p.waitForTimeout(500);
      await p.evaluate(() => openToday()); await p.waitForTimeout(500);
      const s2 = await stored(p), t2 = await todayLevel(p);
      check('after «Yes, change» the main level is A1.2 and «Today» follows it', s2.main === 'A1.2' && t2.course === 'A1.2' && t2.main === 'A1.2', {s2, t2});
      check('changing the main level keeps the A1.1 progress (finished lesson, paused lesson)', s2.completed.length === s0.completed.length && s2.parked.includes('A1.1'), {s0, s2});
      await p.reload(); await p.waitForFunction(() => window.learningPath && learningPath.model, null, {timeout: 30000}); await p.waitForTimeout(300);
      check('the main level survives a reload', (await todayLevel(p)).main === 'A1.2', await todayLevel(p));
    }
    check('no page error (practice / change)', !errors.length, errors);
    await app.close();
  }
  const failed = results.filter(r => !r[1]).length;
  console.log(failed ? `FAIL: ${failed} of ${results.length} level checks` : `PASS: ${results.length} level checks — view and practise any level, the main route changes only after a confirmation, progress per level`);
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1) });
