// TEST-055B · wrong pictures stay hidden in every learning mode (owner request after TEST-055B round 1).
// This is NOT QA-054-010 (a picture that fails to load gets a drawing instead): it checks the hiding rule itself
// (modules/card-art/check.js, data/picture-audit.json «incorrect»). A card whose picture shows another thing must show no picture —
// in the classic quiz / gap cards / review / tests (questionPicture), the learning path (catalog photo or drawing), the English and
// French courses, and the dictionary. Chromium on localhost, synthetic learner, no network; emulated phone, not a device.
// FAILs on release 298: questionPicture() looked up the generated scene picture (img/scenes/<id>.webp) BEFORE the hiding rule, so
// course_kt_31 «mond» (a gap card) and k1_pen «pen» (sounds) still showed the scene the audit marked as wrong.
// Run: node tests/qa055b-pictures-browser.cjs
'use strict';
const fs = require('node:fs'), path = require('node:path');
const {start, root} = require('./lib/local-app.cjs');
const results = [], check = (title, ok, detail) => { results.push([title, !!ok, detail]); console.log((ok ? 'PASS ' : 'FAIL ') + title + (ok ? '' : ' — ' + JSON.stringify(detail).slice(0, 900))) };
(async () => {
  // static: the photo catalog of the learning path never carries a card the audit marked as wrong
  const src = fs.readFileSync(path.join(root, 'modules/card-art/check.js'), 'utf8'), BAD = new Set(JSON.parse(src.match(/BAD=new Set\((\[.*?\])\)/)[1]));
  const catalog = JSON.parse(fs.readFileSync(path.join(root, 'data/image-catalog.json'), 'utf8'));
  const inCatalog = catalog.concepts.flatMap(c => Object.values(c.words || {}).flat().filter(id => BAD.has(id)).map(id => id + '→' + c.id));
  check('learning-path photo catalog has no card marked «incorrect»', inCatalog.length === 0, inCatalog);
  // static: no renderer reads the scene map for a card id except questionPicture (checked below) and card-art (cleared by the check)
  const readers = [];
  for (const f of ['app.js', ...fs.readdirSync(path.join(root, 'modules'), {recursive: true}).filter(f => f.endsWith('.js')).map(f => 'modules/' + f)]) {
    if (/modules\/(scenes|card-art)\//.test(f)) continue;
    const s = fs.readFileSync(path.join(root, f), 'utf8'); if (/LerenScenes/.test(s)) readers.push(f + ':' + (s.match(/LerenScenes/g) || []).length);
  }
  check('only questionPicture reads the scene map directly', readers.length === 1 && readers[0] === 'app.js:1', readers);

  const app = await start(); const p = await app.tab(); const errors = []; p.on('pageerror', e => errors.push(e.message));
  const r = await p.evaluate(() => {
    const PC = window.LerenPictureCheck, out = {cards: 0, leftIcon: [], shown: [], shownStale: [], shownById: [], ids: []};
    const shows = node => !!node && !node.hidden && (node.matches?.('img,svg,[role=img]') || !!node.querySelector?.('img,svg,[role=img]'));
    for (const topic of Object.values(DATA)) for (const it of topic.items || []) {
      if (!it || !it.id || PC.status(it.id) !== 'incorrect') continue; out.cards++; out.ids.push(it.id);
      if (it.icon || it.picture !== 'none') out.leftIcon.push(it.id + ':' + String(it.icon).slice(0, 40));
      if (shows(questionPicture(it))) out.shown.push(it.id);                                       // the card itself (quiz, gap cards, learn)
      if (shows(questionPicture({id: it.id, nl: it.nl}))) out.shownById.push(it.id);               // a review / saved copy without the picture fields
      if (shows(questionPicture({...it, icon: '🦷', picture: undefined}))) out.shownStale.push(it.id); // a stale copy that still carries an icon
    }
    // learning path: every card it can show
    const lp = (learningPath.courseCards ? learningPath.courseCards() : []).filter(w => PC.status(w.id) === 'incorrect' && w.icon).map(w => w.id);
    // the other way round: a card with a scene picture that is not marked wrong still shows it (the fix must not hide too much)
    const lost = []; let sceneCards = 0;
    for (const topic of Object.values(DATA)) for (const it of topic.items || []) if (it?.id && window.LerenScenes?.[it.id] && PC.status(it.id) !== 'incorrect') { sceneCards++; if (!shows(questionPicture(it))) lost.push(it.id) }
    return {...out, lp, scenesOfBad: out.ids.filter(id => window.LerenScenes?.[id]), sceneCards, lost};
  });
  check('every «incorrect» card has no icon after start (' + r.cards + ' cards)', r.cards > 300 && r.leftIcon.length === 0, r.leftIcon.slice(0, 10));
  check('questionPicture shows no picture for an «incorrect» card (incl. ' + r.scenesOfBad.length + ' with a scene picture: ' + r.scenesOfBad.join(', ') + ')', r.shown.length === 0, r.shown);
  check('… nor for a review copy that has only the id', r.shownById.length === 0, r.shownById);
  check('… nor for a stale copy that still carries an icon', r.shownStale.length === 0, r.shownStale);
  check('cards with a scene picture that is not wrong still show it (' + r.sceneCards + ')', r.sceneCards > 200 && r.lost.length === 0, r.lost.slice(0, 20));
  check('learning path cards: no «incorrect» card keeps an icon', r.lp.length === 0, r.lp);

  // English and French courses (loaded on demand): the hiding rule runs on the pack before the player draws it
  const packs = await p.evaluate(async () => {
    const load = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s) });
    const res = {};
    for (const l of ['en', 'fr']) {
      if (!window.LerenCourseData?.[l]) await load('./modules/courses/' + l + '.js');
      const pack = LerenCourseData[l]; LerenPictureCheck.applyData(pack.data); let bad = 0; const left = [];
      for (const t of Object.values(pack.data)) for (const it of t.items || []) if (LerenPictureCheck.status(it.id) === 'incorrect') { bad++; if (it.icon) left.push(it.id) }
      res[l] = {bad, left};
    }
    return res;
  });
  check('English / French course packs: «incorrect» cards lose their picture', !packs.en.left.length && !packs.fr.left.length, packs);
  // the player calls the rule on the pack it draws (both entry points)
  const player = fs.readFileSync(path.join(root, 'modules/course-player/ui.js'), 'utf8');
  check('course player applies the hiding rule before drawing', (player.match(/LerenPictureCheck\?\.applyData\?\.\(/g) || []).length >= 2, null);
  check('no page error', errors.length === 0, errors);
  await app.close();
  const failed = results.filter(x => !x[1]).length;
  console.log(failed ? `FAIL: ${failed} of ${results.length} picture checks` : `PASS: ${results.length} picture checks — wrong pictures stay hidden in quiz, gap cards, review, learning path and EN/FR courses`);
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1) });
