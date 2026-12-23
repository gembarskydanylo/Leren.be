// EDU-001 · the learning centre in the real app, as a learner uses it (Chromium, emulated phone 390×844 and desktop; NOT a physical
// device; synthetic learners, no network, no AI). Every exercise of all lessons is done through the interface.
// Run: node tests/grammar-browser.cjs [uk|en|fr|ar|flows] (without an argument: everything)
//  uk / en / fr / ar: all lessons, one after another with «next lesson», every answer right, points, saved results,
//     no horizontal scroll, no untranslated text, no page errors;
//  flows: wrong answers (reason, second try, repetition list), other right word orders, typing mistakes, drag and keyboard, hints,
//     speaking with and without a microphone, verbs, builder, listening, day plan, words, points once per record, reload, two tabs,
//     full storage, back button, Escape, offline, sync merge, existing progress untouched, Dutch course only.
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const {start, root} = require('./lib/local-app.cjs'), WHAT = process.argv[2] || 'all', SHOTS = process.env.SHOTS || '';
const act = (p, a) => p.locator('.gc-stage [data-act="' + a + '"]').first();
const open = async (p, o) => { await p.evaluate(o => grammarOpen(o), o || null); await p.waitForFunction(() => { const s = document.querySelector('.gc-stage'); return s && getComputedStyle(s).visibility === 'visible' }) };
// How a right answer looks for the exercise on the screen (from the module's own data; clicks go through the interface).
const solve = async (p, how = 'right') => {
 const q = await p.evaluate(() => { const a = document.querySelector('.gc-q'), e = LerenGrammar.INDEX.get(a.dataset.ex); return {id: a.dataset.ex, t: a.dataset.t, q: e && e.q, input: !!a.querySelector('.gc-input'), tiles: !!a.querySelector('.gc-build'), opts: !!a.querySelector('.gc-opt')} });
 const right = how === 'right';
 if (q.t === 's' && !q.tiles) { await act(p, 'tiles').click(); q.tiles = true }
 if (q.input) { const w = q.t === 'x' || q.t === 'j' ? q.q[1] : q.t === 'l' ? q.q[2] : q.q[2].split('|')[0]; await p.fill('.gc-input', right ? w : 'xxxxxxxx'); await p.press('.gc-input', 'Enter') }
 else if (q.tiles) {
  const want = await p.evaluate(({q, t}) => { const C = LerenGrammarCore, src = q[t === 's' ? 2 : 1]; return t === 's' ? [C.norm(src)] : C.orders(src).filter(o => o.tier === 1).map(o => C.norm(o.text)) }, q);
  const tiles = await p.$$eval('.gc-pool .gc-tilew', b => b.map(x => ({n: x.dataset.n, w: x.dataset.w}))), norm = await p.evaluate(a => a.map(x => LerenGrammarCore.norm(x)), tiles.map(t => t.w));
  const plan = (left, use) => { if (!left) return use; for (let i = 0; i < tiles.length; i++) if (!use.includes(i) && (left + ' ').startsWith(norm[i] + ' ')) { const r = plan(left.slice(norm[i].length).trim(), [...use, i]); if (r) return r } return null };
  let seq = null; for (const w of want) if ((seq = plan(w, []))) break; assert(seq, q.id + ': the tiles build the sentence: ' + tiles.map(t => t.w));
  if (!right) seq = seq.slice().reverse();
  for (const i of seq) await p.locator('.gc-pool [data-n="' + tiles[i].n + '"]').click();
  await act(p, 'check').click();
 } else await p.locator('.gc-opt[data-ok="' + (right ? 1 : 0) + '"]').first().click();
 await p.waitForSelector('.gc-fb'); return {...q, ok: await p.$eval('.gc-q', a => a.dataset.ok) === '1', why: await p.$$eval('.gc-fb .gc-why', n => n.map(x => x.textContent).join(' ')), text: await p.$eval('.gc-fb', n => n.textContent)};
};
const next = p => act(p, 'next').click();
const layout = async (p, at) => { const r = await p.evaluate(() => { const s = document.querySelector('.gc-stage'), W = s.clientWidth; return {over: s.scrollWidth - W, small: [...s.querySelectorAll('button')].filter(b => b.offsetParent && (b.getBoundingClientRect().height < 43.5 || b.getBoundingClientRect().width < 43.5) && !b.matches('.gc-tilew')).map(b => b.className + ' ' + b.textContent.slice(0, 20)), un: /undefined|\[object|\{\d\}|NaN/.test(s.textContent)} });
 assert(r.over <= 0, at + ': horizontal scroll ' + r.over); assert.deepEqual(r.small, [], at + ': touch targets'); assert(!r.un, at + ': raw text') };
const shot = async (p, n) => { if (SHOTS) await p.screenshot({path: path.join(SHOTS, n + '.png')}) };
const store = (p, k = 'leren_grammar_v1') => p.evaluate(k => JSON.parse(localStorage.getItem(k) || 'null'), k), points = p => p.evaluate(() => Number(localStorage.getItem('poly_score') || 0));
const watch = (p, errors) => { p.on('pageerror', e => errors.push(String(e))); p.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED|Failed to load resource/.test(m.text())) errors.push(m.text()) }) };

// Dutch for a trade: two trades a language, all six parts through the interface; words change from «what does it mean» to «which word».
async function trades(lang) {
 const app = await start({poly_ui: lang, leren_auto_speech: 'false'}), p = await app.ctx.newPage(), errors = []; watch(p, errors); await p.goto(app.base); await p.waitForFunction(() => window.learningPath && typeof grammarOpen === 'function'); let n = 0;
 try {
  await open(p); await act(p, 'jobs').click(); const all = await p.$$eval('[data-job]', b => b.map(x => x.dataset.job)); assert.equal(all.length, 7); await layout(p, lang + ' trades'); await shot(p, lang + '-jobs'); await p.keyboard.press('Escape');
  const k = ['uk', 'en', 'fr', 'ar'].indexOf(lang);
  for (const id of all.filter((x, i) => i % 4 === k)) {
   await p.evaluate(() => LerenGrammar.close(true)); await open(p, {job: id}); await layout(p, lang + ' ' + id); await shot(p, 'job-' + id);
   if (n === 0) { await act(p, 'own').click(); assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem('leren_grammar_job'))), id) }
   await p.locator('[data-part="1"]').click();
   for (let part = 1; part <= 6; part++) { const total = [10, 10, 8, 6, 7, 12][part - 1], kinds = new Set();
    for (let i = 0; i < total; i++) { await p.waitForSelector('.gc-q[data-ex]'); if (i < 3 || i === total - 1) await layout(p, lang + ' ' + id + ' part ' + part + ' ' + i); if (id === 'bouw' && (part === 3 || part === 4) && !i) await shot(p, 'job-ex' + part); const r = await solve(p); assert(r.ok, r.id + ' ' + r.text); assert(r.id.startsWith('j:' + id + '.')); kinds.add(r.t); n++; await next(p) }
    await p.waitForSelector('.gc-result'); assert.equal((await store(p)).l['j:' + id + '-' + part].b, total); await layout(p, lang + ' result'); if (part === 6) assert(kinds.size >= 4, 'the working day mixes: ' + [...kinds]); else await act(p, 'next-part').click() }
   assert.equal(await p.locator('[data-act="next-part"]').count(), 0) }
  assert.equal(await points(p), n * 5); assert.deepEqual(errors, []); console.log('PASS trades ' + lang + ': ' + all.filter((x, i) => i % 4 === k).join(', ') + ' — ' + n + ' exercises, no page errors');
 } finally { await app.close() }
}
async function course(lang) {
 const app = await start({poly_ui: lang, leren_auto_speech: 'false'}), p = await app.ctx.newPage(), errors = []; watch(p, errors); await p.goto(app.base); await p.waitForFunction(() => window.learningPath && typeof grammarOpen === 'function');
 try {
  assert.equal(await p.evaluate(() => typeof LerenGrammar), 'undefined', 'nothing of the centre is on the first screen');
  // the learner's way in: «Learn» → the card
  await p.evaluate(() => openLearn()); await p.locator('[data-learn="grammar"]').click(); await p.waitForSelector('.gc-lessons'); await layout(p, lang + ' home'); await shot(p, lang + '-home');
  assert.equal(await p.$eval('.gc-stage', s => s.dir), lang === 'ar' ? 'rtl' : 'ltr');
  const ids = await p.$$eval('[data-lesson]', b => b.map(x => x.dataset.lesson)); const all = await p.evaluate(() => LerenGrammarLessons.map(l => l.q.length)), sum = all.reduce((a, b) => a + b, 0); assert.equal(ids.length, all.length); assert(all.length >= 12 && sum >= 154); let done = 0, said = 0;
  await p.locator('[data-lesson="' + ids[0] + '"]').click();
  for (let i = 0; i < ids.length; i++) {
   await p.waitForSelector('.gc-intro'); await layout(p, lang + ' ' + ids[i] + ' rule'); if (!i || ids[i] === 'inv' || ids[i] === 'art' || ids[i] === 'plural') await shot(p, lang + '-rule-' + ids[i]);
   assert((await p.$$('.gc-ex li')).length >= 8); await act(p, 'start').click(); const total = await p.evaluate(id => LerenGrammarLessons.find(l => l.id === id).q.length, ids[i]);
   for (let k = 0; k < total; k++) {
    const id = await p.$eval('.gc-q', a => a.dataset.ex); assert.equal(id, ids[i] + '.' + (k + 1)); if (k < 4 || k === total - 1) await layout(p, lang + ' ' + id);
    const r = await solve(p); assert(r.ok, lang + ' ' + id + ': the right answer is accepted: ' + r.text); if (r.t === 's') said++; if (k === 1) { await layout(p, lang + ' ' + id + ' answer'); if (!i) await shot(p, lang + '-answer') } done++; await next(p) }
   await p.waitForSelector('.gc-result'); assert.equal(await p.$eval('.gc-result', r => r.dataset.good + '/' + r.dataset.total), total + '/' + total); await layout(p, lang + ' result'); if (!i) await shot(p, lang + '-result');
   assert.equal((await store(p)).l[ids[i]].b, total, 'saved'); assert.equal(await points(p), done * 5, 'five points per right answer');
   if (i < ids.length - 1) await act(p, 'next-lesson').click();
  }
  assert.equal(done, sum); const st = await store(p); assert.equal(Object.keys(st.x).length, sum, 'every exercise has its repetition date'); assert.equal(await p.locator('[data-act="next-lesson"]').count(), 0);
  assert.deepEqual(errors, []); console.log('PASS ' + lang + ': ' + ids.length + ' lessons, ' + done + ' exercises (' + said + ' spoken tasks built from words), ' + done * 5 + ' points, no page errors');
 } finally { await app.close() }
}

async function flows() {
 const old = {poly_progress: JSON.stringify({w_1: {seen: 3, correct: 2, wrong: 1, streak: 1, due: 4102444800000, known: false}}), leren_path_v1: JSON.stringify({v: 1, started: true, completed: {}, mistakes: []}), poly_score: '40'};
 const app = await start({...old, leren_auto_speech: 'false'}), p = await app.tab(), errors = []; watch(p, errors);
 const step = async (n, f) => { try { await f(); console.log('PASS flows: ' + n) } catch (e) { console.log('FAIL flows: ' + n); throw e } }, home = async (q = p) => { await q.evaluate(() => window.LerenGrammar && LerenGrammar.close(true)); await open(q) };
 const lessonAt = async (id, n, q = p) => { await home(q); await q.locator('[data-lesson="' + id + '"]').click(); await act(q, 'start').click(); for (let k = 1; k < n; k++) { await solve(q); await next(q) } };
 const find = (id, f) => p.evaluate(({id, f}) => LerenGrammarLessons.find(l => l.id === id).q.findIndex(new Function('q', 'return ' + f)) + 1, {id, f});
 try {
  await open(p);
  await step('a wrong answer explains the reason, comes back at the end and goes to the repetition list; the first try counts', async () => {
   await lessonAt('inv', 1); const total = await p.evaluate(() => LerenGrammarLessons.find(l => l.id === 'inv').q.length); let wrong = [];
   for (let k = 0; k < total; k++) { const type = await p.$eval('.gc-q', a => a.dataset.t), bad = k < 3; const r = await solve(p, bad ? 'wrong' : 'right'); assert.equal(r.ok, !bad, r.id + ' ' + type); if (bad) { wrong.push(r.id); if (r.t !== 's') assert(r.why.length > 15, r.id + ': reason') } await next(p) }
   for (const id of wrong) { assert.equal(await p.$eval('.gc-q', a => a.dataset.ex), id, 'the same exercise again'); const r = await solve(p); assert(r.ok); await next(p) }
   assert.equal(await p.$eval('.gc-result', r => r.dataset.good), String(total - 3)); const s = await store(p); assert.equal(s.l.inv.b, total - 3); for (const id of wrong) { assert.equal(s.x[id].wrong, 1); assert.equal(s.x[id].correct, 0, 'the second try is practice, not a result') }
   assert.equal(await points(p), 40 + (total - 3) * 5); assert((await store(p, 'leren_mistakes')).length >= 1, '«My mistakes» got the sentence') });
  await step('repeating a lesson pays only for the improvement, and never twice', async () => {
   const total = await p.evaluate(() => LerenGrammarLessons.find(l => l.id === 'inv').q.length);
   for (const want of [total, total]) { await lessonAt('inv', 1); for (let k = 0; k < total; k++) { await solve(p); await next(p) } await p.waitForSelector('.gc-result'); assert.equal(await points(p), 40 + want * 5) } });
  await step('all usual word orders are right; the reason for a wrong one names inversion', async () => {
   const n = await find('inv', "q[0]==='b' && LerenGrammarCore.orders(q[1]).filter(o=>o.tier===1).length>1"); assert(n > 0);
   const src = await p.evaluate(n => LerenGrammarLessons.find(l => l.id === 'inv').q[n - 1][1], n), all = await p.evaluate(s => LerenGrammarCore.orders(s).map(o => o.text), src);
   for (const t of all) assert(await p.evaluate(([s, t]) => LerenGrammarCore.check(s, t).ok, [src, t]), t);
   await lessonAt('inv', n); const w = await p.$$eval('.gc-pool .gc-tilew', b => b.map(x => x.dataset.w)), P = await p.evaluate(s => LerenGrammarCore.parse(s).parts, src), get = k => P.find(x => x.k === k).t, first = P.find(x => x.k === 'T' || x.k === 'P').t;
   const order = [first, get('S'), get('V'), ...P.filter(x => !['S', 'V'].includes(x.k) && x.t !== first).map(x => x.t)]; assert.equal(order.length, w.length, 'whole groups at the first level: ' + w);
   for (const t of order) await p.locator('.gc-pool .gc-tilew[data-w=' + JSON.stringify(t) + ']').first().click(); await act(p, 'check').click(); await p.waitForSelector('.gc-fb.is-no'); await shot(p, 'inversion'); assert.match(await p.$eval('.gc-why', x => x.textContent), new RegExp(get('V')), 'names the verb') });
  await step('a typing slip is accepted and shown; another form of the verb is not', async () => {
   const n = await find('pres', "q[0]==='g' && q[5] && !q[2].includes('|') && q[2].length>4 && q[5]!==q[2]"); assert(n > 0); const q = await p.evaluate(n => LerenGrammarLessons.find(l => l.id === 'pres').q[n - 1], n);
   await lessonAt('pres', n); await p.fill('.gc-input', q[2].slice(0, 1) + q[2].slice(2)); await p.press('.gc-input', 'Enter'); await p.waitForSelector('.gc-fb'); assert(await p.$('.gc-fb.is-ok .gc-muted'), 'accepted, with the right spelling');
   await lessonAt('pres', n); await p.fill('.gc-input', q[5]); await p.press('.gc-input', 'Enter'); await p.waitForSelector('.gc-fb.is-no') });
  await step('sentence builder: mouse drag in, drag to another place, drag out; keyboard; hint', async () => {
   await home(); await act(p, 'build').click(); await p.waitForSelector('.gc-build'); const pool = () => p.$$eval('.gc-pool .gc-tilew', b => b.map(x => x.dataset.n)), line = () => p.$$eval('.gc-line .gc-tilew', b => b.map(x => x.dataset.n));
   const drag = async (n, to) => { const a = await p.locator('.gc-tilew[data-n="' + n + '"]').boundingBox(); await p.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await p.mouse.down(); await p.mouse.move(a.x + a.width / 2 + 12, a.y + 12, {steps: 3}); await p.mouse.move(to.x, to.y, {steps: 6}); await p.mouse.up() };
   const L = async () => { const b = await p.locator('.gc-line').boundingBox(); return {x: b.x + b.width - 12, y: b.y + b.height / 2} }; const [a, b] = await pool();
   await drag(a, await L()); assert.deepEqual(await line(), [a]); await drag(b, await L()); assert.deepEqual(await line(), [a, b]);
   const first = await p.locator('.gc-line [data-n="' + a + '"]').boundingBox(); await drag(b, {x: first.x + 3, y: first.y + first.height / 2}); assert.deepEqual(await line(), [b, a], 'put before the first word');
   const out = await p.locator('.gc-pool').boundingBox(); await drag(b, {x: out.x + 20, y: out.y + out.height + 30}); assert.deepEqual(await line(), [a], 'dragged out');
   await p.locator('.gc-line [data-n="' + a + '"]').focus(); await p.keyboard.press('Backspace'); assert.deepEqual(await line(), []);
   for (const n of [a, b]) { await p.locator('.gc-pool [data-n="' + n + '"]').focus(); await p.keyboard.press('Enter') } assert.deepEqual(await line(), [a, b]);
   await p.locator('.gc-line [data-n="' + b + '"]').focus(); await p.keyboard.press('ArrowLeft'); assert.deepEqual(await line(), [b, a]); await p.keyboard.press('ArrowRight'); assert.deepEqual(await line(), [a, b]); assert.equal(await p.evaluate(() => document.activeElement.dataset.n), b, 'focus stays on the word');
   for (const n of [a, b]) await p.locator('.gc-line [data-n="' + n + '"]').click(); // following only the hints builds a right sentence
   for (let k = 0; k < 12; k++) { await act(p, 'hint').click(); const left = await pool(); if (!left.length) break; const tip = await p.$eval('.gc-build .gc-tip', x => x.textContent), words = await p.$$eval('.gc-pool .gc-tilew', b => b.map(x => [x.dataset.n, x.dataset.w])), hit = words.filter(([, w]) => tip.includes('«' + w + '»') || tip.endsWith(': ' + w)).sort((x, y) => y[1].length - x[1].length)[0]; if (!hit) break; await p.locator('.gc-pool [data-n="' + hit[0] + '"]').click() }
   await act(p, 'check').click(); await p.waitForSelector('.gc-fb.is-ok') });
  await step('the builder gets harder after right answers: groups → words → an extra word', async () => {
   await home(); await act(p, 'build').click(); for (let k = 0; k < 10; k++) { const r = await solve(p); assert(r.ok, r.id + ' ' + r.text); await next(p) } await p.waitForSelector('.gc-result'); assert.equal(await store(p, 'leren_grammar_build'), 3) });
  await step('leaving in the middle asks first; answers are kept', async () => {
   await home(); await p.locator('[data-lesson="zijn"]').click(); await act(p, 'start').click(); await solve(p); await p.keyboard.press('Escape'); await p.waitForSelector('.gc-leave'); await p.locator('.gc-leave button').first().click(); assert.equal(await p.locator('.gc-leave').count(), 0); await next(p); await p.goBack(); await p.waitForSelector('.gc-leave'); await p.locator('.gc-leave button').nth(1).click(); await p.waitForSelector('.gc-lessons'); assert((await store(p)).x['zijn.1']); assert(!(await store(p)).l.zijn, 'not finished') });
  await step('the browser back button steps back and then closes; the page underneath stays usable', async () => {
   await home(); await p.locator('[data-lesson="zijn"]').click(); await p.goBack(); await p.waitForSelector('.gc-lessons'); await p.goBack(); await p.waitForFunction(() => !document.querySelector('.gc-stage')); assert.equal(await p.evaluate(() => [...document.body.children].some(n => n.inert && n.id !== 'x')), await p.evaluate(() => false)); assert.equal(p.url(), app.base) });
  await step('verbs: 23 cards, forms, first round chosen, second round typed', async () => {
   await home(); await act(p, 'verbs').click(); assert.equal(await p.locator('[data-verb]').count(), 23); await layout(p, 'verbs'); await shot(p, 'verbs'); await p.locator('[data-verb="nemen"]').click(); await layout(p, 'verb'); await shot(p, 'verb');
   for (const t of ['neem', 'neemt', 'nemen', 'nam', 'namen', 'genomen']) assert((await p.$eval('.gc-stage', s => s.textContent)).includes(t), t); await act(p, 'start').click(); let typed = 0, n = 0;
   while (await p.locator('.gc-q').count()) { const r = await solve(p); assert(r.ok, r.id); n++; await next(p) } assert(n >= 8); await p.locator('.gc-result .gc-btn', {hasText: /ще раз|again/i}).click(); while (await p.locator('.gc-q').count()) { const r = await solve(p); assert(r.ok, r.id); if (r.input) typed++; await next(p) } assert(typed >= 4, 'typed forms: ' + typed) });
  await step('listening: every sentence can be heard, slower too; text help when the learner cannot listen', async () => {
   await home(); await p.evaluate(() => { window.SAID = []; const s = say; say = (t, b, d, r, ...x) => { SAID.push([t, r]); return Promise.resolve() } }); await act(p, 'listen').click(); await p.waitForSelector('.gc-audio'); const right = await p.evaluate(() => LerenGrammar.INDEX.get(document.querySelector('.gc-q').dataset.ex).q[1]);
   await act(p, 'play').click(); await p.locator('.gc-audio .gc-btn').nth(1).click(); assert.deepEqual(await p.evaluate(() => SAID), [[right, 1], [right, .7]]); await act(p, 'cant').click(); assert(await p.$('.gc-audio .gc-tr')); await layout(p, 'listening'); const r = await solve(p); assert(r.ok) });
  await step('dictation of a whole sentence: right, a slip, a wrong word named', async () => {
   const ids = await p.evaluate(() => [...LerenGrammar.INDEX.values()].filter(e => e.t === 'x').map(e => e.q[1])); assert(ids.length >= 30, ids.length + ' dictations'); const said = 'Het is koud buiten.'; assert(ids.includes(said));
   const at = async v => { await p.evaluate(s => { const e = [...LerenGrammar.INDEX.values()].find(e => e.t === 'x' && e.q[1] === s), P = LerenGrammarCore.practice; LerenGrammarCore.practice = () => [e]; document.querySelector('.gc-stage') && LerenGrammar.close(true); grammarOpen().then(() => { document.querySelector('[data-act="listen"]').click(); LerenGrammarCore.practice = P }) }, said); await p.waitForSelector('.gc-q[data-t="x"]'); await p.fill('.gc-input', v); await p.press('.gc-input', 'Enter'); await p.waitForSelector('.gc-fb'); return p.$eval('.gc-fb', f => [f.classList.contains('is-ok'), f.textContent]) };
   assert.equal((await at('het is koud buiten'))[0], true); assert.equal((await at('Het is koud buitten'))[0], true); const bad = await at('Het is warm buiten'); assert.equal(bad[0], false); assert(bad[1].includes('koud'), 'names the word'); assert.equal((await at('Het is'))[0], false); await layout(p, 'dictation') });
  await step('plural spelling: «boomen» is a mistake with its reason, not a typing slip', async () => {
   const at = async v => { await p.evaluate(() => { const P = LerenGrammarCore.practice, e = [...LerenGrammar.INDEX.values()].find(e => e.lesson === 'plural' && e.q[2] === 'bomen'); LerenGrammarCore.practice = () => [e]; document.querySelector('.gc-stage') && LerenGrammar.close(true); grammarOpen().then(() => { document.querySelector('[data-act="listen"]').click(); LerenGrammarCore.practice = P }) }); await p.waitForSelector('.gc-q[data-t="g"]'); await p.fill('.gc-input', v); await p.press('.gc-input', 'Enter'); await p.waitForSelector('.gc-fb'); return p.$eval('.gc-fb', f => [f.classList.contains('is-ok'), f.textContent]) };
   assert.equal((await at('bomen'))[0], true); const r = await at('boomen'); assert.equal(r[0], false); assert(/boom.*bomen/.test(r[1]), r[1]); await layout(p, 'plural'); await shot(p, 'plural') });
  await step('speaking: what the phone heard is shown, other right answers are the learner’s decision, failure offers words; no microphone → words', async () => {
   const n = await find('zijn', "q[0]==='s'"), model = await p.evaluate(n => LerenGrammarLessons.find(l => l.id === 'zijn').q[n - 1][2], n); const mic = m => p.evaluate(m => { window.SpeechRecognition = function () {}; listenOnce = (ok, no) => m ? ok([m]) : no('no-speech') }, m);
   await mic(model); await lessonAt('zijn', n); await act(p, 'mic').click(); await p.waitForSelector('.gc-fb.is-ok'); const spoke = await p.evaluate(() => JSON.stringify(localStorage.getItem('leren_skills_v2'))); assert(/spreken/.test(spoke));
   await mic('iets helemaal anders'); await lessonAt('zijn', n); await act(p, 'mic').click(); await p.waitForSelector('.gc-self'); assert((await p.$eval('.gc-speak', x => x.textContent)).includes('iets helemaal anders')); assert.equal(await p.locator('.gc-fb').count(), 0, 'not marked wrong by speech recognition'); await layout(p, 'speaking'); await shot(p, 'speaking'); await p.locator('.gc-self .gc-primary').click(); await p.waitForSelector('.gc-fb.is-ok');
   await mic(null); await lessonAt('zijn', n); await act(p, 'mic').click(); await act(p, 'tiles').click(); assert((await solve(p)).ok);
   await p.evaluate(() => { window.SpeechRecognition = undefined; window.webkitSpeechRecognition = undefined }); await lessonAt('zijn', n); await p.waitForSelector('.gc-speak .gc-build'); assert((await solve(p)).ok) });
  await step('situations: the whole conversation is heard in two voices, two questions, five turns spoken or built from words; saved with points', async () => {
   await home(); await p.locator('[data-link="speak"]').click(); assert.equal(await p.locator('[data-talk]').count(), 8); await layout(p, 'situations'); await shot(p, 'talks');
   await p.evaluate(() => { window.LINES = []; say = (t, b, d, r, a, k, w) => { LINES.push([t, w, r]); if (d) setTimeout(d, 5); return Promise.resolve() } }); const pts = await points(p);
   for (const id of await p.$$eval('[data-talk]', b => b.map(x => x.dataset.talk))) { await home(); await p.locator('[data-link="speak"]').click(); await p.locator('[data-talk="' + id + '"]').click(); await p.evaluate(() => { LINES = [] }); await act(p, 'play').click(); await p.waitForFunction(() => LINES.length >= 10); assert.deepEqual(await p.evaluate(() => [LINES.length, new Set(LINES.map(l => l[1])).size]), [10, 2]); if (id === 'intro') { await act(p, 'cant').click(); assert.equal(await p.locator('.gc-lines p').count(), 10); await layout(p, 'dialogue text'); await shot(p, 'dialogue') }
    let n = 0; while (await p.locator('.gc-q').count()) { if (n === 2) { await layout(p, id + ' turn'); if (id === 'intro') await shot(p, 'turn') } const r = await solve(p); assert(r.ok, r.id + ' ' + r.text); n++; await next(p) } assert.equal(n, 7); assert.equal((await store(p)).l['t:' + id].b, 7) }
   assert.equal(await points(p) - pts, 8 * 7 * 5); await p.reload(); await p.waitForFunction(() => typeof grammarOpen === 'function' && window.learningPath) });
  await step('trades: other people’s trades stay out of general practice, one’s own enters the day plan; a word asked again is typed later', async () => {
   await home(); const out = await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('leren_grammar_v1') || '{"x":{}}'); return Object.keys(s.x).filter(k => k.startsWith('j:')).length }); assert.equal(out, 0);
   await act(p, 'jobs').click(); await p.locator('[data-job="kok"]').click(); await act(p, 'own').click(); await home(); await p.locator('[data-min="15"]').click(); assert.equal(await p.locator('.gc-plan [data-k="job"]').count(), 1); await layout(p, 'plan with a trade');
   for (const [streak, sel] of [[0, '.gc-opt'], [1, '.gc-opt'], [3, '.gc-input']]) { await p.evaluate(streak => { const s = JSON.parse(localStorage.getItem('leren_grammar_v1')); s.x['j:kok.w1'] = {seen: streak || 0, correct: streak, wrong: 0, streak, due: Date.now() + 9e8, t: Date.now(), known: false}; if (!streak) delete s.x['j:kok.w1']; localStorage.setItem('leren_grammar_v1', JSON.stringify(s)) }, streak);
    await p.evaluate(() => LerenGrammar.close(true)); await open(p, {job: 'kok'}); await p.locator('[data-part="1"]').click(); await p.waitForSelector('.gc-q[data-ex="j:kok.w1"] ' + sel); if (streak === 3) { await p.fill('.gc-input', 'mes'); await p.press('.gc-input', 'Enter'); assert.equal(await p.$eval('.gc-q', a => a.dataset.ok), '1', 'without the article too') } else assert.equal((await solve(p)).ok, true) }
   await p.evaluate(() => localStorage.setItem('leren_grammar_job', '""')) });
  await step('Belgian words: twelve, each labelled, the standard form next to a spoken or regional one', async () => { await home(); await p.locator('[data-link="vlaams"]').click(); assert.equal(await p.locator('.gc-vl').count(), 12); assert.equal(await p.locator('.gc-vl .gc-tag').count(), 12); await layout(p, 'Belgian words'); await shot(p, 'vlaams') });
  await step('day plan: minutes, review, words, speaking; it runs to the end', async () => {
   await home(); await p.locator('[data-min="30"]').click(); const plan = await p.$$eval('.gc-plan li', l => l.map(x => x.dataset.k)); assert(plan.includes('lesson') && plan.includes('review'), plan.join()); assert.equal(await p.locator('[data-min="30"][aria-pressed="true"]').count(), 1);
   await p.locator('[data-min="5"]').click(); const small = await p.$$eval('.gc-plan li', l => l.map(x => x.dataset.k)); assert(small.length < plan.length || small.join() !== plan.join()); await p.locator('[data-min="30"]').click(); await act(p, 'plan').click(); let guard = 0;
   for (;;) { assert(guard++ < 200); if (await p.locator('.gc-intro').count()) await act(p, 'start').click(); else if (await p.locator('.gc-result').count()) { if (!await act(p, 'plan-next').count()) break; await act(p, 'plan-next').click() } else { const r = await solve(p); assert(r.ok, r.id + ' ' + r.text); await next(p) } } });
  await step('words: answers move the word card itself, with its own due date', async () => {
   const id = await p.evaluate(() => { const w = dueItems(curLevel)[0] || levelItems(curLevel)[0]; const s = stateFor(w.id); s.seen = 1; s.wrong = 1; s.due = 1; s.last = 1; saveStore(); return w.id }); const r = await p.evaluate(id => { const b = grammarBridge(), w = b.words(5).find(x => x.id === id), before = stateFor(id).correct; b.answerWord(id, true); return {w, up: stateFor(id).correct - before, due: stateFor(id).due > Date.now()} }, id); assert(r.w && r.w.opts.length === 4 && new Set(r.w.opts.map(o => o.text)).size === 4 && r.w.opts.filter(o => o.ok).length === 1); assert.equal(r.up, 1); assert(r.due) });
  await step('progress by area, Lexi’s five ways in, every section opens its screen', async () => {
   await home(); await p.locator('[data-link="progress"]').click(); assert.equal(await p.locator('.gc-area').count(), 7); await layout(p, 'progress'); await shot(p, 'progress'); await home(); await p.locator('[data-link="lexi"]').click(); assert.equal(await p.locator('[data-lexi]').count(), 5); await layout(p, 'lexi'); await p.locator('[data-lexi="4"]').click(); await p.waitForSelector('.gc-lessons');
   for (const [id, view] of [['words', 'lesson'], ['games', 'games'], ['exams', 'toets']]) { await home(); await p.locator('[data-link="' + id + '"]').click(); await p.waitForFunction(v => !document.querySelector('.gc-stage') && view === v, view); await p.evaluate(() => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); setView('path') }) }
   const calls = await p.evaluate(async () => { const out = [], was = lexiOpen; lexiOpen = (s, c) => out.push([s, c && c.topic]); for (const i of [0, 1, 2, 3]) { await grammarOpen(); document.querySelector('[data-link="lexi"]').click(); document.querySelector('[data-lexi="' + i + '"]').click(); await new Promise(r => setTimeout(r, 600)) } lexiOpen = was; return out }); assert.deepEqual(calls.map(c => c[0]), ['lesson', 'free', 'grammar', 'speaking']); assert(calls[0][1] && calls[2][1], 'the topic goes along') });
  await step('reload keeps results; a second tab adds to them, nothing is lost', async () => {
   const before = await store(p); await p.reload(); await p.waitForFunction(() => typeof grammarOpen === 'function' && window.learningPath); assert.deepEqual(await store(p), before); const b = await app.tab(); await open(b); await open(p); await p.locator('[data-lesson="neg"]').click(); await act(p, 'start').click(); await b.locator('[data-lesson="short"]').click(); await act(b, 'start').click(); await solve(p); await solve(b); await next(p); await solve(p); const s = await store(p); for (const id of ['neg.1', 'neg.2', 'short.1']) assert(s.x[id], id); await b.close() });
  await step('a full storage is said, not hidden; no points without a saved result', async () => {
   await home(); const pts = await points(p); await p.evaluate(() => { window.SET = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) { if (k === 'leren_grammar_v1') throw new DOMException('full', 'QuotaExceededError'); return SET.call(this, k, v) } }); await p.locator('[data-lesson="yn"]').click(); await act(p, 'start').click(); let n = 0; while (await p.locator('.gc-q').count()) { await solve(p); if (!n++) assert(await p.$('.gc-warn')); await next(p) } assert(await p.$('.gc-result .gc-warn')); assert.equal(await points(p), pts); await p.evaluate(() => { Storage.prototype.setItem = SET }) });
  await step('existing progress is untouched; sync merges two devices; damaged data opens', async () => {
   const s = await p.evaluate(() => { const M = LerenMerge, x = (n, t) => ({seen: n, correct: n, wrong: 0, streak: n, due: 5, last: t, known: false}), a = {v: 1, l: {zijn: {b: 9, n: 13, t: 5}, inv: {b: 3, n: 12, t: 1}}, x: {'zijn.1': x(2, 9)}}, b = {v: 1, l: {zijn: {b: 13, n: 13, t: 2}, neg: {b: 1, n: 12, t: 1}}, x: {'neg.1': x(1, 3)}}, m = JSON.parse(M.mergeKey('leren_grammar_v1', undefined, JSON.stringify(a), JSON.stringify(b))); return {m, w: JSON.parse(localStorage.getItem('poly_progress')).w_1} });
   assert.equal(s.m.l.zijn.b, 13); assert.equal(s.m.l.inv.b, 3); assert.equal(s.m.l.neg.b, 1); assert.deepEqual(Object.keys(s.m.x).sort(), ['neg.1', 'zijn.1']); assert.equal(s.w.correct, 2, 'an old word card that is not due yet: nothing here answered it');
   for (const bad of ['null', '[]', '"x"', '{', '{"l":5,"x":[]}', '{"v":1,"l":{"zijn":null},"x":{"zijn.1":7}}']) { await p.evaluate(b => localStorage.setItem('leren_grammar_v1', b), bad); await home(); assert.equal(await p.locator('[data-lesson]').count(), await p.evaluate(() => LerenGrammarLessons.length), bad) } });
  await step('dark theme and desktop: layout; keyboard focus starts in the dialog; the rest of the page is inert', async () => {
   await p.evaluate(() => { localStorage.removeItem('leren_grammar_v1'); document.documentElement.dataset.theme = 'dark' }); await home(); await shot(p, 'dark-home'); assert(await p.evaluate(() => document.querySelector('.gc-stage').contains(document.activeElement) && document.querySelector('main').closest('[inert]') !== null)); await p.setViewportSize({width: 1280, height: 800}); await layout(p, 'desktop'); await shot(p, 'dark-desktop'); await p.setViewportSize({width: 320, height: 640}); await layout(p, '320 px'); await p.locator('[data-lesson="order"]').click(); await layout(p, '320 px rule'); await act(p, 'start').click(); await layout(p, '320 px exercise'); await p.setViewportSize({width: 390, height: 844}) });
  await step('the English course does not offer the Dutch centre', async () => { assert.equal(await p.evaluate(async () => { LerenGrammar.close(true); const t = targetLang; targetLang = 'en'; const r = await grammarOpen(); targetLang = t; return r }), false) });
  assert.deepEqual(errors, [], 'no page errors');
 } finally { await app.close() }
 // offline, with the real Service Worker
 const {chromium} = require('playwright'), http = require('node:http'), T = {'.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.txt': 'text/plain', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json'};
 const server = http.createServer((q, r) => { let f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (f.endsWith(path.sep)) f += 'index.html'; if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end() } r.setHeader('content-type', T[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r) }); await new Promise(r => server.listen(0, '127.0.0.1', r));
 const b = await chromium.launch(), c = await b.newContext({viewport: {width: 390, height: 844}}); await c.route(/^https?:\/\/(?!localhost)/, r => r.abort()); await c.addInitScript(() => { for (const [k, v] of Object.entries({poly_ui: 'uk', leren_welcome_seen: 'true', leren_tour_done: 'true', leren_level_asked: '1', leren_onboarding_language_v1: '1', leren_start_known_v1: '"zero"', leren_auto_speech: 'false'})) if (localStorage.getItem(k) === null) localStorage.setItem(k, v) });
 try { const q = await c.newPage(); await q.goto('http://localhost:' + server.address().port + '/'); await q.evaluate(() => navigator.serviceWorker.ready); for (let i = 0; i < 120 && !await q.evaluate(async () => !!(await caches.match('./modules/grammar/ui.js?v=306')) && !!(await caches.match('./modules/grammar/style.css?v=306')) && !!navigator.serviceWorker.controller); i++) { await q.waitForTimeout(500); if (i === 60) await q.reload() }
  await new Promise(r => { server.closeAllConnections(); server.close(r) }); await c.setOffline(true); await q.reload(); await q.waitForFunction(() => typeof grammarOpen === 'function' && window.learningPath); await open(q); await q.locator('[data-lesson="zijn"]').click(); await act(q, 'start').click(); for (let k = 0; k < 3; k++) { assert((await solve(q)).ok); await next(q) } await q.reload(); await q.waitForFunction(() => typeof grammarOpen === 'function'); assert.equal(Object.keys((await store(q)).x).length, 3);
  console.log('PASS flows: offline after installation the centre opens with its style, works and saves') } finally { await b.close(); server.close() }
}
(async () => { for (const two of [['uk', 'ar'], ['en', 'fr']]) await Promise.all(two.filter(l => WHAT === 'all' || WHAT === l).map(course)); for (const two of [['uk', 'ar'], ['en', 'fr']]) await Promise.all(two.filter(l => WHAT === 'all' || WHAT === 'jobs-' + l).map(trades)); if (WHAT === 'all' || WHAT === 'flows') await flows() })().catch(e => { console.error(e); process.exit(1) });
