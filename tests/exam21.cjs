// The final exam A2.1 (modules/exam/exam21*.js): content, own checklists, and the whole exam in a real browser (phone, desktop, Arabic).
// It loads when it is opened: not in index.html, not in the first install. Run: node tests/exam21.cjs
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), assert = require('node:assert/strict');
const {start, root} = require('./lib/local-app.cjs'), read = p => fs.readFileSync(path.join(root, p), 'utf8');
const ctx = vm.createContext({console, uiLang: 'uk', lsGet: () => ({}), lsSet() {}, shuffle: a => a.slice(), DATA: {}}); ctx.window = ctx;
vm.runInContext(read('course-curriculum.js'), ctx); for (const f of ['exam-core', 'exam12-data', 'exam12', 'exam21-data', 'exam21']) vm.runInContext(read('modules/exam/' + f + '.js'), ctx);
const D = ctx.EXAM21_DATA, E = ctx.EXAM21, four = (x, at) => { for (const l of ['uk', 'en', 'fr', 'ar']) assert(x && x[l], at + ': ' + l) };
// ---- content
assert.deepEqual([Object.keys(D.TEXTS).length, D.LEZEN.length, Object.keys(D.DLG).length, D.LUISTEREN.length, D.WRITE.length, D.SPREKEN.length], [6, 18, 6, 18, 8, 6]); assert(D.GRAM.length >= 30);
for (const t of Object.values(D.TEXTS)) { assert(t.title && t.body.length > 200 && t.uk.length > 200); assert.equal(t.body.split('\n').length, t.uk.split('\n').length, t.title + ': the same lines'); }
for (const [list, key, src] of [[D.LEZEN, 't', D.TEXTS], [D.LUISTEREN, 'd', D.DLG]]) { for (const x of list) { assert(src[x[key]]); four(x.q, x.o[0]); assert.equal(x.o.length, 3); assert.equal(new Set(x.o).size, 3, x.o[0]) } for (const k of Object.keys(src)) assert.equal(list.filter(x => x[key] === k).length, 3, k) }
for (const d of Object.values(D.DLG)) for (const l of d) assert(l[0] && l[1] && l[2]);
const seen = new Set(); for (const g of D.GRAM) { four(g.e, g.s || g.a); assert(g.u); const id = g.s || g.a; assert(!seen.has(id), id); seen.add(id); if (g.s) { assert(g.s.includes('___')); assert(g.o.length === 3 && new Set(g.o).size === 3, g.s) } else { const bag = x => x.toLowerCase().replace(/[.,]/g, '').split(' ').sort().join(' '); assert.equal(g.w.join(' '), g.a); assert.equal(g.alt.length, 1); assert(bag(g.alt[0]) === bag(g.a) && g.alt[0] !== g.a, 'the other correct order: ' + g.a) } }
for (const w of D.WRITE) { four(w.title, w.id); assert(w.task && w.task_uk && w.task_tr.en && w.task_tr.fr && w.task_tr.ar && w.model_uk); assert(w.checks.length >= 5); const r = E.score(w, w.model); assert.equal(r.pct, 100, w.id + ': ' + r.items.filter(x => !x.ok).map(x => x.label)); assert.equal(r.tips.length, 0, w.id + ': ' + r.tips); assert(E.score(w, w.card || 'Hallo').pct < 50, w.id + ': an empty form or text does not pass') }
{ const w = id => D.WRITE.find(x => x.id === id), ok = (id, label, text) => assert(w(id).checks.find(c => c[0].startsWith(label))[1].test(text), id + ' accepts: ' + text);
 for (const a of [['a2_vrij', 'Vrij', 'Ik wil graag een vrije dag.'], ['a2_vrij', 'Wie', 'Tom kan mijn werk doen.'], ['a2_vrij', 'Welke', 'Kan het vrijdagnamiddag?'], ['a2_lek', 'sinds', 'Ze werkt al drie dagen niet.'], ['a2_lek', 'Wat', 'Ik heb de ketel nagekeken.'], ['a2_klacht', 'Het', 'Ze werkt sinds gisteren niet.'], ['a2_klacht', 'Wat', 'Ik wil de machine omruilen.'], ['a2_afspraak', 'Nieuwe', 'Ik kan wel op 12 juni.'], ['a2_club', 'Waarom', 'want ik wil Nederlands spreken'], ['a2_cursusform', 'Cursus', 'Cursus: NT2']]) ok(...a) }
const tip = s => D.COMMON.some(([re]) => re.test(s));
for (const s of ['Ik kom niet, omdat ik ben ziek.', 'Ik denk dat hij is moe.', 'Toen ik was klein.', 'Ik kom om te een brief halen.', 'Ik krijgde een brief.', 'Hij is ouder als ik.', 'Ik heb gegaan.']) assert(tip(s), 'tip expected: ' + s);
for (const s of ['Ik kom niet, omdat ik ziek ben.', 'Ik denk dat hij moe is.', 'Toen ik klein was, woonde ik in Lviv.', 'Ik kom om een brief te halen.', 'Ik heb werk nodig om te leven.', 'Als ik werk, ben ik moe.', 'Ik weet dat hij werkt en leert.', 'Hij is ouder dan ik.', 'Ik blijf hier omdat ik werk zoek.', 'Ik kom niet omdat ik moet werken.', 'Ik zag dat hij is vertrokken.', 'Bel je dokter als je ziek bent.', 'Ik kom later als ik tijd heb.', 'Het duurt langer als het regent.', 'Er is iets gaande.']) assert(!tip(s), 'no tip expected: ' + s);
for (const t of D.SPREKEN) { four(t.t, t.id); assert.equal(t.qa.length, 6); for (const q of t.qa) { assert.equal(q.length, 4); assert(/\?$/.test(q[0]) && /[.?]$/.test(q[1]), q[0]) } }
for (const w of D.WOORDEN) assert.equal(w.length, 5, w[0]); assert.equal(E.tasks().length, 8);
assert(!read('index.html').includes('exam21') && !read('sw.js').includes('exam21'), 'not part of the first install'); assert(read('app.js').includes('"./modules/exam/exam21-data.js?v='));
console.log(`PASS: A2.1 exam content: ${D.LEZEN.length} reading, ${D.LUISTEREN.length} listening, ${D.GRAM.length} grammar, ${D.WRITE.length} writing tasks with valid models, ${D.SPREKEN.length * 6} speaking questions; loads on demand`);
// ---- in the app
async function run(part) { // answers every question of one part correctly
 const w = ms => new Promise(r => setTimeout(r, ms)), card = document.getElementById('card'), flat = x => x.replace(/[.,!?]+$/, '').toLowerCase(); EXAM21._quiz(part, true); let n = 0;
 for (;;) { await w(3); const it = EXAM21._current(); if (!it || card.querySelector('.ex-end')) break;
  if (it.kind === 'mc') [...card.querySelectorAll('.ex-opts .opt')].find(x => x.textContent === it.ok).click(); else { const chips = [...card.querySelectorAll('.ex-pool .ex-chip')]; for (const word of n % 2 && it.alt ? it.alt[0].split(' ') : it.w) chips.find(x => !x.disabled && x.textContent === flat(word)).click() }
  await w(3); if (!card.querySelector('.ex-fb.ok')) return {error: it.q || it.gap || it.a}; card.querySelector('#nx').click(); if (++n > 100) return {error: 'loop'} }
 return {n, pct: card.querySelector('.ex-end h2')?.textContent} }
(async () => {
 const errors = []; await Promise.all([['phone', {width: 360, height: 780}, 'uk'], ['desktop', {width: 1366, height: 900}, 'ar']].map(async ([name, size, lang]) => {
   const app = await start({poly_ui: lang, leren_auto_speech: 'false'}); try { const p = await app.ctx.newPage(), // each its own learner
    wait = f => p.waitForFunction(f, null, {timeout: 30000}); p.on('pageerror', e => errors.push(name + ': ' + e)); await p.setViewportSize(size); await p.goto(app.base); await wait(() => window.learningPath && window.EXAM12);
   assert.equal(await p.evaluate(() => typeof window.EXAM21), 'undefined'); await p.evaluate(l => { uiLang = l; switchCourse('a21'); setView('toets') }, lang); await p.locator('#examPick').click(); await p.waitForSelector('.ex-tile'); assert.match(await p.locator('.ex-h').innerText(), /A2\.1/); assert.equal(await p.locator('.ex-tile').count(), 7);
   const fits = async at => assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), name + ' ' + at + ': fits'); await fits('home'); if (process.env.SHOTS) await p.screenshot({path: process.env.SHOTS + '/exam21-' + name + '.png'});
   for (const [part, min] of [['lezen', 18], ['luisteren', 18], ['woorden', 25], ['grammatica', 30], ['proef', 22]]) { const r = await p.evaluate(run, part); assert(!r.error, name + ' ' + part + ': ' + r.error); assert.equal(r.pct, '100%'); assert(r.n >= min, part + ' ' + r.n) } await fits('parts');
   const bad = await p.evaluate(async () => { const out = []; for (const w of EXAM21.tasks()) { EXAM21._write(w); await new Promise(r => setTimeout(r, 2)); const t = document.querySelector('.ex-ta'); t.value = w.model; t.dispatchEvent(new Event('input')); document.querySelector('#card .row .btn.primary').click(); if (document.querySelector('.ex-check li.bad')) out.push(w.id) } return out }); assert.deepEqual(bad, []); await fits('writing');
   await p.evaluate(async () => { for (const t of EXAM21.data.SPREKEN) { EXAM21._speak(t, 0); for (let i = 0; i < t.qa.length; i++) { await new Promise(r => setTimeout(r, 2)); document.querySelector('.ex-mark .ex-ok').click() } } });
   // seven parts passed, kept after a reload, counted for the A2 course only
   await p.reload(); await wait(() => window.learningPath && window.EXAM12); const best = await p.evaluate(() => JSON.parse(localStorage.getItem('leren_exam21')).best); assert.deepEqual(Object.values(best), Array(7).fill(100));
   if (name === 'phone') { const sk = await p.evaluate(() => { const v = LerenMerge.skillsView(lsGet('leren_skills_v2', {})); return [v.a21?.lezen?.n > 0, !(v.a11?.lezen?.n > 0)] }); assert.deepEqual(sk, [true, true], 'the answers count for A2') }
   await p.evaluate(() => { switchCourse('a21'); setView('toets') }); await p.locator('#examPick').click(); await p.waitForSelector('.ex-tile'); assert.equal(await p.locator('.ex-tile.ok').count(), 7);
   // no connection and never opened: said, and the tests stay
   if (name === 'phone') { await p.route('**/exam21*.js*', r => r.abort()); await p.reload(); await wait(() => window.learningPath && window.EXAM12); await p.evaluate(() => { switchCourse('a21'); setView('toets') }); await p.locator('#examPick').click(); await p.waitForSelector('#examPick'); assert.equal(await p.locator('.ex-tile').count(), 0) }
   } finally { await app.close() }
  })); assert.deepEqual(errors, []); console.log('PASS: A2.1 exam in the app, phone and desktop, Ukrainian and Arabic: every part to 100%, results kept, A2 only; offline before the first opening it says so');
})().catch(e => { console.error(e); process.exit(1) });
