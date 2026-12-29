// EDU-001 · content of the learning centre (modules/grammar): every lesson, exercise, reason and verb, checked without a browser.
// Structure (4 languages, no empty text), no duplicate exercises or examples, every exercise solvable by its own checker, every wrong
// option really wrong, every sentence with all its accepted word orders, verb forms equal in the table, examples and exercises.
// It does not prove that the translations read naturally: French and Arabic still need a native reader (docs/EDU-001-TEST-RESULTS.md).
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const root = path.join(__dirname, '..');
for (const f of ['review/srs', 'smart/engine', 'grammar/core', 'grammar/notes', 'grammar/lessons', 'grammar/verbs', 'grammar/talk', 'grammar/jobs']) require(path.join(root, 'modules', f + '.js'));
const C = LerenGrammarCore, L = LerenGrammarLessons, V = LerenGrammarVerbs, N = LerenGrammarNotes, text = src => C.orders(src)[0].text;
const four = (a, at) => { assert(Array.isArray(a) && a.length === 4, at + ': four languages'); a.forEach((x, i) => assert(typeof x === 'string' && x.trim().length > 1, at + ' language ' + i));
 assert(/[а-яіїєґ]/i.test(a[0]), at + ': Ukrainian'); assert(/[\u0600-\u06ff]/.test(a[3]), at + ': Arabic'); assert(!/[а-яіїєґ\u0600-\u06ff]/i.test(a[1] + a[2]), at + ': English / French alphabet');
 assert(!/[ыэъё]/i.test(a[0]), at + ': Russian letters in Ukrainian') };
const note = (n, at) => { assert(Array.isArray(n) && N[n[0]], at + ': unknown reason ' + JSON.stringify(n)); const need = new Set(N[n[0]].join('').match(/\{\d\}/g) || []); assert.equal(n.length - 1, need.size, at + ': arguments of ' + n[0]) };
for (const [k, v] of Object.entries(N)) { four(v, 'reason ' + k); const p = v.map(x => [...new Set(x.match(/\{\d\}/g) || [])].sort().join()); assert(p.every(x => x === p[0]), 'reason ' + k + ': the same words in every language') }

// ---- lessons
assert.deepEqual(L.map(l => l.id), ['zijn', 'hebben', 'pron', 'pres', 'order', 'inv', 'wh', 'yn', 'short', 'neg', 'art', 'plural', 'poss', 'modal', 'sep', 'perf', 'irr', 'dem', 'prep', 'adj', 'fut', 'refl', 'imp', 'sub'], 'the ten lessons of the first module and the later ones, ids never change');
const seenEx = new Map(), seenQ = new Map(), count = {}; let examples = 0, exercises = 0;
const once = (map, k, at) => { assert(!map.has(k), at + ' repeats ' + map.get(k) + ': ' + k); map.set(k, at) };
for (const l of L) {
 four(l.sub, l.id + ' sub'); four(l.rule, l.id + ' rule'); four(l.tip, l.id + ' tip'); assert(l.table.length >= 3, l.id + ': table');
 assert(['standard', 'spoken', 'regional'].includes(l.be[1]), l.id + ': label of the Belgian note'); four(l.be[2], l.id + ' be');
 assert(l.ex.length >= 8, l.id + ': 8 examples'); assert(l.q.length >= 10, l.id + ': 10 exercises'); assert(l.bad.length >= 3, l.id + ': common mistakes'); assert(new Set(l.q.map(q => q[0])).size >= 5, l.id + ': varied exercises');
 l.ex.forEach((e, i) => { const at = l.id + ' example ' + (i + 1); examples++; once(seenEx, C.norm(e[0]), at); four(e.slice(1), at); assert(/^[A-ZÀ-Þ’'].*[.!?]$/.test(e[0]), at + ': capital and end mark: ' + e[0]) });
 l.bad.forEach(([a, b, ...n], i) => { assert.notEqual(C.norm(a), C.norm(b)); note(n, l.id + ' mistake ' + (i + 1)) });
 l.q.forEach((q, i) => { const at = l.id + '.' + (i + 1), t = q[0]; exercises++; count[t] = (count[t] || 0) + 1; once(seenQ, JSON.stringify([t, C.norm(q[1]), t === 'c' || t === 'g' ? q[2] : '']), at);
  assert('cgbwhlas'.includes(t), at + ': type');
  if ('cwah'.includes(t)) { const o = (t === 'w' || t === 'h' ? q[1] + '|' + q[2] : q[2]).split('|'); assert(o.length >= 2 && new Set(o.map(C.norm)).size === o.length, at + ': different options ' + o) }
  if ('cg'.includes(t)) { assert.equal(q[1].split('___').length, 2, at + ': one gap'); note(q[3], at); four(q[4], at) }
  if (t === 'g') { for (const r of q[2].split('|')) assert.equal(C.typed(r, q[2], q[5] ? [q[5]] : []), 'ok', at); if (q[5] && !q[2].split('|').includes(q[5])) assert.equal(C.typed(q[5], q[2], [q[5]]), 'no', at + ': the base form is not a typo'); for (const w of (q[6] || '').split('|').filter(Boolean)) assert.equal(C.typed(w, q[2], [q[5], ...q[6].split('|')]), 'no', at + ': a known misspelling is a mistake: ' + w) }
  if (t === 'w' || t === 'a') { note(q[3], at); four(q[4], at) }
  if (t === 'h') { four(q[4], at); assert(C.norm(q[1]).includes(C.norm(q[3])), at + ': the heard word is in the sentence') }
  if (t === 'l') { four(q[3], at); assert((' ' + C.norm(q[1]) + ' ').includes(' ' + C.norm(q[2]) + ' '), at + ': the missing word'); assert.equal(C.typed(q[2], q[2], []), 'ok') }
  if (t === 's') { four(q[1], at); assert(/[.!?]$/.test(q[2]), at + ': model answer') }
  if (t === 'b') four(q[3], at) });
}
assert(examples >= 80, examples + ' examples'); assert(exercises >= 100, exercises + ' exercises');

// ---- word order: every accepted order is accepted, the verb never leaves its place, tiles always build a right sentence
const src = [...L.flatMap(l => l.q.filter(q => q[0] === 'b').map((q, i) => [l.id, q[1], q[2], q[3]])), ...V.flatMap(v => [v.s, v.n, v.q].map(x => [v.inf, x[0], '', x[1]]))]; let orders = 0; const seenSet = new Map();
for (const [id, s, odd] of src) {
 const P = C.parse(s), all = C.orders(s), verb = P.parts.find(p => p.k === 'V').t, at = id + ' «' + text(s) + '»'; orders += all.length;
 assert(all.length && all.length <= 24, at); assert.equal(new Set(all.map(o => C.norm(o.text))).size, all.length, at + ': the same order twice'); assert(all.some(o => o.tier === 1), at);
 for (const o of all) { const r = C.check(s, o.text); assert(r.ok, at + ' rejects ' + o.text); assert(/^[A-ZÀ-Þ’'].*[.!?]$/.test(o.text), o.text) }
 for (const lv of [1, 2, 3]) { const t = C.tiles(s, lv, []); assert(t.length > 1, at + ': tiles at level ' + lv); assert(all.some(o => o.tier === 1 && C.norm(o.text) === C.norm(t.join(' '))) || C.norm(t.join(' ')).split(' ').sort().join() === C.norm(all[0].text).split(' ').sort().join(), at + ': tiles level ' + lv + ' ' + t) }
 // a wrong order always has a reason in words
 const words = C.norm(all[0].text).split(' '); let wrong = 0;
 for (let k = 0; k < words.length - 1; k++) { const w = words.slice(); [w[k], w[k + 1]] = [w[k + 1], w[k]]; const r = C.check(s, w.join(' ')); if (r.ok) continue; wrong++; note(r.why, at + ' → ' + w.join(' ')) }
 once(seenSet, C.norm(all[0].text).split(' ').sort().join(' '), at); // not the same sentence in another order or lesson
 assert(wrong || words.length < 3, at + ': some order must be wrong');
}
// The rule the module teaches: right variants are never refused, inversion is explained.
const S = 'T:vandaag|V:werk|S:ik|P:thuis.';
for (const ok of ['Vandaag werk ik thuis.', 'Ik werk vandaag thuis.', 'ik werk vandaag thuis', 'Thuis werk ik vandaag.']) assert(C.check(S, ok).ok, ok);
assert.equal(C.check(S, 'Vandaag ik werk thuis.').ok, false); assert.equal(C.check(S, 'Vandaag ik werk thuis.').why[0], 'inv', 'the reason is inversion'); assert.equal(C.check(S, 'werk ik vandaag thuis').ok, false);
for (const ok of ['Ik sta om zeven uur op.', 'Om zeven uur sta ik op.', 'Ik sta op om zeven uur.']) assert(C.check('S:ik|V:sta|T:om zeven uur|E:op.', ok).ok, ok); assert.equal(C.check('S:ik|V:sta|T:om zeven uur|E:op.', 'Ik sta op om zeven uur.').tier, 2);
assert.equal(C.check('S:ik|V:heb|T:gisteren|O:een fiets|E:gekocht.', 'Ik heb gekocht gisteren een fiets.').ok, false, 'an object never follows the last verb'); assert.equal(C.check('S:ik|V:heb|O:een fiets|E:gekocht.', 'Ik heb gekocht een fiets.').why[0], 'end');
// 312: the helper verb and the participle in the reasons and the table agree with the dictionary and the verb trainer
{ const D = new Map(JSON.parse(fs.readFileSync(path.join(root, 'dict/nl.json'), 'utf8')).filter(e => e.p === 'v').map(e => [e.w, e.f || ''])), l = L.find(x => x.id === 'perf'); let n = 0;
 for (const [w, f] of l.table) { assert(D.has(w), w); const z = /aux=z/.test(D.get(w)) || ['gaan', 'komen', 'blijven'].includes(w); /* the dictionary marks zijn only for some verbs */ assert.equal(/^ik ben /.test(f), z, w + ': helper verb'); const v = V.find(x => x.inf === w); if (v) assert.equal(v.d, f); n++ }
 for (const [w] of L.find(x => x.id === 'sep').table) { assert(/sep=/.test(D.get(w) || ''), w + ': separable in the dictionary'); n++ } console.log('PASS: ' + n + ' verbs of the lessons on separable verbs and the perfect agree with the dictionary') }
{ // 314: clauses with omdat / dat / als and reflexive verbs
 const B = 'S:ik|V:drink|O:water|B:omdat ik dorst heb.', R = 'T:morgen|V:moet|S:ik|R:me|E:haasten.';
 for (const ok of ['Ik drink water omdat ik dorst heb.', 'Omdat ik dorst heb, drink ik water.']) assert(C.check(B, ok).ok, ok); assert(C.orders(B).some(o => o.text === 'Omdat ik dorst heb, drink ik water.'), 'the comma');
 assert.deepEqual(C.check(B, 'Ik drink water omdat ik heb dorst').why, ['subend', 'omdat']); assert.deepEqual(C.check(B, 'Omdat ik dorst heb ik drink water').why, ['subinv', 'drink']);
 assert(C.check(R, 'Ik moet me morgen haasten.').ok); assert.deepEqual(C.check(R, 'Ik moet morgen haasten me.').why, ['reflpos', 'me']); assert(!C.orders(R).some(o => /^Me /.test(o.text)), 'the reflexive word never opens the sentence') }
{ const F = {werken: 'werkte', wonen: 'woonde', gaan: 'ging', komen: 'kwam', zijn: 'was', hebben: 'had'}; for (const [w, a, b] of L.find(l => l.id === 'imp').table) { const v = V.find(x => x.inf === w); assert.equal(a, 'ik ' + v.p[0]); assert.equal(b, 'wij ' + v.p[1]); assert.equal(v.p[0], F[w]) } }
assert.equal(C.typed('wekt', 'werkt', ['werk', 'werken']), 'close'); assert.equal(C.typed('werk', 'werkt', ['werk', 'werken']), 'no', 'another form is a mistake, not a typo');

// ---- de / het: every singular noun after de or het in the lessons, verbs and situations has the article of the dictionary (dict/nl.json)
{ const G = new Map(); for (const e of JSON.parse(fs.readFileSync(path.join(root, 'dict/nl.json'), 'utf8'))) if (e.p === 'n') G.set(e.w, (G.get(e.w) || '') + ' ' + (e.g || '')); const checked = new Set(), bad = [];
 const dutch = [...L.flatMap(l => [...l.table.flat(), l.rule[1], l.tip[1], ...l.ex.map(e => e[0]), ...l.bad.map(b => b[1]), ...l.q.map(q => q[0] === 's' ? q[2] : q[0] === 'b' ? text(q[1]) : 'cg'.includes(q[0]) ? q[1].replace('___', q[2].split('|')[0]) : q[0] === 'a' ? q[1] + ' ' + q[2].split('|')[0] : q[1])]),
  ...V.flatMap(v => [v.s, v.n, v.q].map(x => text(x[0]))), ...[...LerenGrammarJobs, ...LerenGrammarThemes].flatMap(j => [...[...j.words, ...j.hear, ...j.say].map(w => w.nl), ...j.react.flatMap(r => [r[0], r[1].split('|')[0]]), ...j.build.map(b => text(b[0]))]), ...[...LerenGrammarTalk, ...LerenGrammarJobs, ...LerenGrammarThemes].flatMap(k => [...k.turns.flatMap(t => [t[0], t[2]]), ...k.q.flatMap(q => [q[0], q[2].split('|')[0]])])];
 for (const s of dutch) for (const [, a, n] of C.norm(s).matchAll(/(?<![\p{L}])(de|het) (\p{L}+)/gu)) { const g = (G.get(n) || '').trim(); if (!g || n.endsWith('en') && a === 'de' || ['hetwas', 'hetpijn', 'hetbij'].includes(a + n)) continue; /* plurals; «het» = it: het was, doet het pijn, het bij de buren */ checked.add(a + ' ' + n); if (!g.split(' ').join('/').split('/').includes(a)) bad.push(a + ' ' + n + ' (dictionary: ' + g + ') in «' + s + '»') }
 assert(checked.size >= 25, 'articles checked: ' + checked.size); assert.deepEqual(bad, [], 'article differs from the dictionary');
 for (const [w, a] of L.find(l => l.id === 'art').q.flatMap(q => Array.isArray(q[3]) && /^(het|de)word$/.test(q[3][0]) ? [[q[3][1], q[3][0].slice(0, -4)]] : [])) assert.equal((G.get(w) || '').trim(), a, 'reason for ' + w);
 // plurals: every pair in a reason or in the table of the lesson «Meervoud» is the plural of the dictionary
 const PL = new Map(); for (const e of JSON.parse(fs.readFileSync(path.join(root, 'dict/nl.json'), 'utf8'))) if (e.p === 'n' && e.pl) PL.set(e.w, e.pl); const pl = L.find(l => l.id === 'plural');
 const pairs = [...pl.table.map(r => r.map(x => x.split(' ')[1])), ...L.flatMap(l => [...l.bad.map(b => b.slice(2)), ...l.q.map(q => q[3])]).filter(n => Array.isArray(n) && /^pl(en|s|apo|one|double|z|irr)$/.test(n[0])).map(n => n.slice(1)), ...[...pl.rule[1].matchAll(/(\p{L}+) → ([\p{L}’]+)/gu), ...pl.tip[1].matchAll(/(\p{L}+) → ([\p{L}’]+)/gu)].map(m => [m[1], m[2]])];
 assert(pairs.length >= 25, 'plurals checked: ' + pairs.length); for (const [a, b] of pairs) assert.equal(C.norm(b), C.norm(PL.get(a)), 'plural of ' + a);
 // ons / onze: ons only before a singular het-word (dictionary); the marked mistakes and the regional example are not scanned
 const D = new Map(), many = new Set(); for (const e of JSON.parse(fs.readFileSync(path.join(root, 'dict/nl.json'), 'utf8'))) if (e.p === 'n') { D.set(e.w, e.g); if (e.pl) many.add(e.pl) } let ours = 0;
 const po = L.find(l => l.id === 'poss'), good = [po.tip[1], ...po.ex.map(e => e[0]), ...po.bad.map(b => b[1]), ...po.q.flatMap(q => q[0] === 'b' ? [text(q[1])] : q[0] === 's' ? [q[2]] : 'cg'.includes(q[0]) ? [q[1].replace('___', q[2].split('|')[0])] : [q[1]])];
 for (const s of good) for (const m of s.matchAll(/\b(ons|onze) (\p{L}+)(?: (\p{L}+))?/giu)) { const w = [m[2], m[3]].find(x => D.has(x) || many.has(x)); if (!w) continue; ours++; assert.equal(m[1].toLowerCase(), D.has(w) && D.get(w).includes('het') && !many.has(w) ? 'ons' : 'onze', s) } assert(ours >= 8, 'ons / onze checked: ' + ours);
 console.log('PASS: ' + ours + ' times ons / onze agree with the dictionary');
 console.log('PASS: ' + pairs.length + ' plurals agree with the dictionary; ' + checked.size + ' nouns with de / het agree with the dictionary') }

// ---- verbs
const WANT = 'zijn hebben gaan komen wonen werken leren spreken eten drinken slapen maken doen nemen geven kunnen moeten mogen willen weten begrijpen vragen antwoorden'.split(' ');
assert.deepEqual(V.map(v => v.inf), WANT);
const dict = JSON.parse(fs.readFileSync(path.join(root, 'dict/nl.json'), 'utf8')), words = new Set(dict.map(e => e.w));
const heeft = /^ik (heb|ben) (\S+)$/;
for (const v of V) { four(v.tr, v.inf); assert(words.has(v.inf), v.inf + ': in the dictionary'); assert.equal(v.f.length, 5); assert.equal(v.p.length, 2); assert.match(v.d, heeft); assert.equal(/^ik ben/.test(v.d), ['zijn', 'gaan', 'komen'].includes(v.inf), v.inf + ': helper verb');
 for (const [k, x] of [['s', v.s], ['n', v.n], ['q', v.q]]) { four(x[1], v.inf + ' ' + k); const P = C.parse(x[0]), vb = P.parts.find(p => p.k === 'V').t; assert(new Set([...v.f.flatMap(f => f.split('/')), 'kunt', 'bent']).has(vb), v.inf + ' ' + k + ': form ' + vb); once(seenQ, 'b' + C.norm(text(x[0])), v.inf + ' ' + k) }
 assert(/\b(niet|geen|niets)\b/.test(text(v.n[0])), v.inf + ': negation'); assert(/\?$/.test(v.q[0]), v.inf + ': question') }
// regular spelling: stem / stem+t / infinitive
for (const inf of ['wonen', 'werken', 'leren', 'spreken', 'drinken', 'slapen', 'maken', 'nemen', 'geven', 'begrijpen', 'vragen', 'antwoorden']) { const v = V.find(x => x.inf === inf); assert.equal(v.f[1], v.f[0] + 't'); assert.equal(v.f[2], v.f[1]); assert.equal(v.f[3], inf); assert.equal(v.f[4], v.f[0]) }

// ---- situations and Belgian words
const K = LerenGrammarTalk, W = LerenGrammarVlaams; let turns = 0;
assert.deepEqual(K.map(k => k.id), ['intro', 'family', 'address', 'way', 'food', 'doctor', 'teacher', 'work', 'checkout', 'pharmacy', 'ticket', 'neighbours', 'viewing', 'interview', 'bank', 'post'], 'the eight situations of the brief and the later ones, ids never change');
for (const k of K) { four(k.tr, k.id); assert.equal(k.turns.length, 5, k.id); assert(k.q.length >= 2, k.id);
 k.turns.forEach(([a, ta, b, tb], i) => { const at = k.id + ' turn ' + (i + 1); turns++; four(ta, at); four(tb, at); for (const x of [a, b]) assert(/^[A-Z].*[.!?]$/.test(x), at + ': ' + x); assert(b.split(' ').length <= 9, at + ': a line a beginner can say') });
 k.q.forEach(([q, tq, o], i) => { const at = k.id + ' question ' + (i + 1), a = o.split('|'); four(tq, at); assert(/\?$/.test(q), at); assert(a.length === 3 && new Set(a).size === 3, at) }) }
assert(W.length >= 10); for (const [w, s, std, n] of W) { assert(['standard', 'spoken', 'regional'].includes(s), w); assert(std, w); four(n, w); if (s !== 'standard') assert.notEqual(C.norm(w), C.norm(std), w + ': has a standard form') }
for (const s of ['standard', 'spoken', 'regional']) assert(W.some(w => w[1] === s), s);
// ---- trades: the same shape everywhere, four languages, options that differ, every noun with its article
const J = LerenGrammarJobs; assert.deepEqual(J.map(j => j.id), ['bouw', 'kapper', 'kok', 'poets', 'magazijn', 'zorg', 'koerier', 'elektricien', 'loodgieter', 'schilder', 'schrijnwerker', 'automecanicien', 'tuinier', 'kelner', 'winkel', 'vrachtwagen', 'productie', 'hotel', 'landbouw', 'it', 'kinderen'], 'ids are in the links of the posts (?beroep=…) and in saved results: never change them'); let jobEx = 0;
const NOUNS = new Map(JSON.parse(fs.readFileSync(path.join(root, 'dict/nl.json'), 'utf8')).filter(e => e.p === 'n').map(e => [e.w, e.g])), byHand = [], TH = LerenGrammarThemes, line = (s, at) => assert(/^[A-ZÀ-Þ].*[.!?]$/.test(s), at + ': ' + s);
assert.deepEqual(TH.map(j => j.id), ['auto'], 'themes for everyone: ids never change'); for (const j of [...J, ...TH]) { four(j.tr, j.id); assert(/^\p{Extended_Pictographic}/u.test(j.icon)); assert.deepEqual([j.words.length, j.hear.length, j.say.length, j.react.length, j.build.length, j.turns.length, j.q.length], [20, 4, 4, 3, 3, 5, 2], j.id); jobEx += 41;
 for (const w of [...j.words, ...j.hear, ...j.say]) four(w.tr, j.id + ' ' + w.nl); for (const w of [...j.hear, ...j.say]) line(w.nl, j.id);
 for (let i = 0; i < 4; i++) for (const list of [j.words, j.hear]) assert.equal(new Set(list.map(w => w.tr[i].toLowerCase())).size, list.length, j.id + ': the same translation twice, language ' + i); assert.equal(new Set(j.words.map(w => w.nl)).size, 20, j.id);
 for (const w of j.words) { const m = /^(de|het) (\p{L}[\p{L}-]*)$/u.exec(w.nl); if (!m) { assert(/^\p{Ll}+en$|^op(sta|sla)an$/u.test(w.nl), j.id + ': noun without article or not a verb: ' + w.nl); continue } if (NOUNS.has(m[2])) assert(NOUNS.get(m[2]).includes(m[1]), w.nl + ' (dictionary: ' + NOUNS.get(m[2]) + ')'); else byHand.push(w.nl) }
 j.react.forEach(([q, o, key, tr]) => { const a = o.split('|'); line(q, j.id); a.forEach(x => line(x, j.id)); assert(a.length === 3 && new Set(a).size === 3); assert(C.norm(q).includes(key), j.id + ': key word «' + key + '» in ' + q); four(tr, q) });
 j.build.forEach(([s, odd, tr]) => { const all = C.orders(s), t = text(s); four(tr, t); assert(all.length <= 24, t); for (const o of all) assert(C.check(s, o.text).ok, o.text); assert(!C.norm(t).split(' ').includes(odd), t + ': odd word'); const w = C.norm(t).split(' '); [w[0], w[1]] = [w[1], w[0]]; const r = C.check(s, w.join(' ')); if (!r.ok) note(r.why, t) });
 j.turns.forEach(([a, ta, b, tb], i) => { const at = j.id + ' turn ' + (i + 1); four(ta, at); four(tb, at); line(a, at); line(b, at); assert(b.split(' ').length <= 9, at) });
 j.q.forEach(([q, tq, o]) => { const a = o.split('|'); four(tq, q); assert(/\?$/.test(q)); assert(a.length === 3 && new Set(a).size === 3, q) });
 assert(['standard', 'spoken', 'regional'].includes(j.be[1])); four(j.be[2], j.id + ' be') }
// ---- EDU-003: the second level of a trade (own file, loaded on demand)
{ for (const j of J) if (j.file) require(path.join(root, j.file.split('?')[0])); const M = LerenGrammarJobsMore, app = fs.readFileSync(path.join(root, 'app.js'), 'utf8'), sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
 assert.deepEqual(J.filter(j => j.file).map(j => j.id), Object.keys(M)); assert.deepEqual([...app.match(/const TRADES=\{(.*)\};/)[1].matchAll(/(\w+):\["([^"]+)",("[^\]]+)\]/g)].map(m => [m[1], m[2], ...JSON.parse('[' + m[3] + ']')]), J.map(j => [j.id, j.icon, ...j.tr]), 'the names in the first-run setup are the names of the trades');
 for (const [id, m] of Object.entries(M)) { const j = J.find(x => x.id === id), at = id + ' level 2'; assert(!sw.includes('grammar/jobs/' + id), 'not part of the first install'); assert.deepEqual([m.words.length, m.hear.length, m.say.length, m.instr.length, m.dict.length, m.gram.length, m.day.length, m.packs.length], [30, 11, 11, 6, 4, 12, 9, 3], at); assert.equal(j.parts, 25);
  const words = [...j.words, ...m.words], hear = [...j.hear, ...m.hear], say = [...j.say, ...m.say]; for (const list of [words, hear, say]) { assert.equal(new Set(list.map(w => w.nl)).size, list.length); for (let i = 0; i < 4; i++) assert.equal(new Set(list.map(w => w.tr[i].toLowerCase())).size, list.length, at + ': the same translation twice, language ' + i) }
  for (const w of [...m.words, ...m.hear, ...m.say]) four(w.tr, w.nl); for (const w of [...m.hear, ...m.say]) line(w.nl, at); m.packs.forEach(p => four(p, at));
  for (const w of m.words) { const a = /^(de|het) (\p{L}[\p{L}-]*)$/u.exec(w.nl); if (!a) { assert(/en$/.test(w.nl), w.nl); continue } if (NOUNS.has(a[2])) assert(NOUNS.get(a[2]).includes(a[1]), w.nl); else byHand.push(w.nl) }
  for (const [s, ...o] of m.instr) { line(s, at); assert.equal(o.length, 3); o.forEach(x => four(x, s)); for (let i = 0; i < 4; i++) assert.equal(new Set(o.map(x => x[i])).size, 3, s) } for (const [s, w, tr] of m.dict) { line(s, at); four(tr, s); assert(C.norm(s).split(' ').includes(w), s) }
  const long = l => l.filter(x => x.split(' ').length > 3), first = long([...j.hear, ...j.say].map(w => w.nl).concat(j.turns.flatMap(t => [t[0], t[2]]))), more = long([...m.hear, ...m.say].map(w => w.nl).concat(m.instr.map(x => x[0]), m.dict.map(x => x[0]), m.day.flatMap(d => d.turns.flatMap(t => [t[0], t[2]]))));
  assert.deepEqual(more.filter((x, i) => more.indexOf(x) !== i || first.includes(x)), [], at + ': a sentence of the second level is used twice'); // the published first level may repeat its own phrase in its conversation
  for (const q of m.gram) { const [t] = q, tr = t === 'b' ? q[3] : q[4]; four(tr, q[1]); if (t === 'b') { const all = C.orders(q[1]); assert(all.length <= 24, text(q[1])); for (const o of all) assert(C.check(q[1], o.text).ok, o.text); assert(!C.norm(text(q[1])).split(' ').includes(q[2])) } else { note(q[3], q[1]); if (t !== 'g') { const a = q[t === 'w' ? 2 : 2].split('|'); assert.equal(new Set([...(t === 'w' ? [q[1]] : []), ...a]).size, 3, q[1]) } if (t !== 'w') assert.equal(q[1].split('___').length, 2, q[1]) } }
  assert.deepEqual(m.day.map(d => d.time), [...m.day.map(d => d.time)].sort((a, b) => parseFloat(a.replace(':', '.')) - parseFloat(b.replace(':', '.'))), 'the day goes forward');
  for (const d of m.day) { four(d.tr, d.nl); assert(/^\d{1,2}:\d\d$/.test(d.time)); assert.deepEqual([d.turns.length, d.q.length], [5, 2]); for (const [a, ta, b, tb] of d.turns) { line(a, d.nl); line(b, d.nl); four(ta, a); four(tb, b); assert(b.split(' ').length <= 9, b) } for (const [q, tq, o] of d.q) { four(tq, q); assert(/\?$/.test(q)); assert.equal(new Set(o.split('|')).size, 3) } }
  const pics = Object.entries(m.pic); assert(pics.length >= 25); for (const [w, svg] of pics) { assert(words.some(x => x.nl === w), 'a picture without its word: ' + w); const file = path.join(root, svg); assert(/^\.\/img\/(jobs|emoji|study-302|study-313)\/[\w./-]+\.(webp|png)$/.test(svg) && fs.existsSync(file), w + ': no picture ' + svg); assert(fs.statSync(file).size < 60000, svg + ' is too heavy'); assert(!sw.includes(svg.replace('./img/jobs/', 'img/jobs/')) || !svg.includes('/jobs/'), 'not part of the first install') } assert.equal(new Set(pics.map(p => p[1])).size, pics.length, at + ': one picture for two words'); m.alike.forEach(x => x.split('|').forEach(w => assert(m.pic[w], w)));
  console.log('PASS: ' + id + ' at full size: ' + words.length + ' words, ' + pics.length + ' pictures, ' + (hear.length + say.length) + ' phrases, ' + (m.day.length + 1) + ' conversations, ' + m.instr.length + ' instructions, ' + m.gram.length + ' grammar exercises') } }
{ // 311: every other accepted order has exactly the words of one example and is not an example itself
 const bag = s => C.norm(s).split(' ').sort().join(' '), models = [...J.flatMap(j => [...j.say.map(x => x.nl), ...j.turns.map(x => x[2])]), ...Object.values(LerenGrammarJobsMore).flatMap(m => [...m.say.map(x => x.nl), ...m.day.flatMap(d => d.turns.map(x => x[2]))])], bags = new Set(models.map(bag)), said = new Set(models.map(C.norm));
 const O = LerenGrammarOrders; assert(O.length > 60); assert.equal(new Set(O.map(C.norm)).size, O.length); for (const o of O) { assert(bags.has(bag(o)), 'no example with these words: ' + o); assert(!said.has(C.norm(o)), 'is the example itself: ' + o) }
 console.log('PASS: ' + O.length + ' other correct orders belong to an example') }
console.log('PASS: ' + J.length + ' trades, ' + J.length * 20 + ' words, ' + J.length * 8 + ' phrases, ' + jobEx + ' exercises; ' + byHand.length + ' nouns are not in the dictionary, their article needs a teacher: ' + byHand.join(', '));
console.log('PASS: ' + K.length + ' situations with ' + turns + ' turns, ' + W.length + ' Belgian words labelled');
console.log('PASS: ' + L.length + ' lessons, ' + examples + ' examples, ' + exercises + ' exercises ' + JSON.stringify(count) + ', no duplicates; ' + src.length + ' built sentences with ' + orders + ' accepted orders; ' + V.length + ' verbs; ' + Object.keys(N).length + ' reasons; all texts in uk / en / fr / ar');
