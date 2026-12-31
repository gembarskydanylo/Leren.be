// Finds every Dutch text the app says that has no recording yet. Writes lists for tools/make-audio-azure.sh ("hash<TAB>text", most
// important first) in two rounds, and audio/nl/missing-overview.tsv (group, text, voice, round) for a person to read:
//   round 1  audio/nl/missing-1-arnaud.tsv, missing-1-dena.tsv: every text once. The second speaker of a conversation (the learner's
//            part) is Dena, the rest Arnaud: conversations sound in two voices, and the app plays the other voice when one is missing.
//   round 2  audio/nl/missing-2-arnaud.tsv, missing-2-dena.tsv: the same texts in the other voice.
// Covers: courses, dictionary and exams (tools/collect-audio-texts.js), the learning centre (modules/grammar: lessons, verbs, situations,
// trades, the car), the games and the LIFE stories.
// Run from the repo root (needs Playwright; no Azure key, sends nothing): node tools/collect-missing-audio.cjs
const fs = require('node:fs'), path = require('node:path');
const root = path.join(__dirname, '..'), {start} = require('../tests/lib/local-app.cjs');
const norm = t => String(t || '').trim().replace(/\s+/g, ' ').toLowerCase();
const hash = t => { let h = 0x811c9dc5; const s = norm(t); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0 } return h.toString(16).padStart(8, '0') };
const B = new Set(); // hashes said by the second speaker
const G = new Map(); // hash → {t, g}; the first group that has the text keeps it
const adder = g => t => { t = String(t || '').trim().replace(/\s+/g, ' '); if (/[a-z]/i.test(t) && !G.has(hash(t))) G.set(hash(t), {t, g}) };

// ---- the learning centre: the same texts as modules/grammar/ui.js says
function centre() {
 for (const f of ['core', 'notes', 'lessons', 'verbs', 'talk', 'jobs']) require(path.join(root, 'modules/grammar', f + '.js'));
 const C = LerenGrammarCore, best = src => C.orders(src)[0].text;
 const full = (q, w) => { const s = q.replace('___', w); return /^\s*___/.test(q) ? s.charAt(0).toUpperCase() + s.slice(1) : s.replace(/([.?!]\s+)(\p{L})/gu, (m, a, b) => a + b.toUpperCase()) };
 // an exercise [type, …] → what is heard
 const said = q => ({c: () => [full(q[1], q[2].split('|')[0])], g: () => [full(q[1], q[2].split('|')[0])], w: () => [q[1]], h: () => [q[1]], l: () => [q[1]], i: () => [q[1]], b: () => [best(q[1])], a: () => [q[1], q[2].split('|')[0]], s: () => [q[3], q[2]], d: () => [q[2].split('|')[0]]})[q[0]]();
 const talk = (add, x) => { x.turns.forEach(t => { add(t[0]); add(t[2]); B.add(hash(t[2])) }); x.turns.forEach(t => B.delete(hash(t[0]))); x.q.forEach(q => add(q[2].split('|')[0])) };
 const trades = [...LerenGrammarJobs, ...LerenGrammarThemes];
 for (const j of LerenGrammarJobs) if (j.file) require(path.join(root, j.file.split('?')[0]));
 const M = LerenGrammarJobsMore, of = (j, k) => [...(j[k] || []), ...((M[j.id] || {})[k] || [])];
 const words = adder('1 trades: words'), phrases = adder('2 trades: phrases'), days = adder('3 trades: conversations'), tasks = adder('4 trades: exercises');
 for (const j of trades) of(j, 'words').forEach(w => words(w.nl));
 for (const j of trades) { of(j, 'hear').forEach(w => phrases(w.nl)); of(j, 'say').forEach(w => phrases(w.nl)) }
 for (const j of trades) { talk(days, j); ((M[j.id] || {}).day || []).forEach(d => talk(days, d)) }
 for (const j of trades) { const m = M[j.id] || {}; j.react.forEach(r => { tasks(r[0]); tasks(r[1].split('|')[0]) }); j.build.forEach(b => tasks(best(b[0]))); (m.instr || []).forEach(x => tasks(x[0])); (m.dict || []).forEach(x => tasks(x[0])); (m.gram || []).forEach(q => said(q).forEach(tasks)) }
 const les = adder('5 grammar lessons'), verb = adder('6 verbs'), sit = adder('7 situations'), be = adder('8 Belgian words'), one = x => x.split('/')[0];
 for (const l of LerenGrammarLessons) { l.ex.forEach(e => les(e[0])); l.q.forEach(q => said(q).forEach(les)) }
 for (const v of LerenGrammarVerbs) {
  ['jij ' + one(v.f[1]), 'ik ' + one(v.f[0]), 'ik ' + v.f[0], 'u ' + one(v.inf === 'hebben' ? 'hebt' : v.inf === 'zijn' ? 'bent' : v.f[1]).replace(/^kan$/, 'kunt'), 'hij ' + v.f[2], 'hij ' + one(v.f[2]), 'wij ' + v.f[3], one(v.f[4]) + ' jij?', v.d, 'ik ' + one(v.p[0]), 'wij ' + v.p[1]].forEach(verb);
  [v.s, v.n, v.q].forEach(x => verb(best(x[0]))) }
 LerenGrammarTalk.forEach(s => talk(sit, s));
 LerenGrammarVlaams.forEach(x => be(x[0]));
}
(async () => {
 centre();
 const app = await start(); try {
  const p = await app.tab();
  await p.evaluate(async () => { for (const f of [...EXAM21_JS, ...AFVAL_JS]) if (!await LerenLazy.script(f)) throw Error(f) });
  const src = fs.readFileSync(path.join(__dirname, 'collect-audio-texts.js'), 'utf8').match(/p\.evaluate\((async\(\)=>\{[\s\S]*?\n \})\)/)[1];
  const exam = await p.evaluate(() => [EXAM11, EXAM12, EXAM21].flatMap(e => e.texts()));
  const games = await p.evaluate(async () => { const o = []; Object.values(LerenWordBuilder.WORDS).forEach(w => o.push(w[1] + ' ' + w[0])); for (const l of ['a11', 'a12', 'a21']) { try { curLevel = l; wbCourseWords().forEach(w => o.push(w[1] + ' ' + w[0])) } catch {} } Object.values(LerenAfval.LEVELS).flat().forEach(i => o.push(i.nl, LerenAfval.sentence(i)));
   const K = LerenKamer, A1 = K.A1T('en'); Object.values(K.O).forEach(x => o.push(x[0] + ' ' + x[1], x[0] + ' ' + x[1] + '. ' + x[6])); K.TASKS.forEach(t => o.push(t.model));
   K.A1_OBJ.forEach(id => { const w = K.O[id][1]; o.push(w, 'Dit is een ' + w + '.', 'Ik zie een ' + w + '.') }); o.push(A1.ok[0], A1.ok2[0], A1.no[0]); K.TALKS.forEach(d => { o.push(d[0]); d[2].filter(x => x[1]).forEach(x => o.push(x[0])) });
   await dictLoad(); for (const set in KS_SETS) ksPick(set, DICT.ix).forEach(r => o.push(...[r.w, r.ik, r.past, r.perf, r.ik + '. ' + r.past + '. ' + r.perf].filter(t => !t.includes('/')))); // a slash would be read aloud
   return o });
  const course = await p.evaluate('(' + src + ')()');
  exam.forEach(adder('0 exams')); games.forEach(adder('9 games')); course.forEach(([, t]) => adder('10 courses and dictionary')(t));
 } finally { await app.close() }
 fs.readFileSync(path.join(root, 'audio/nl/life-texts.tsv'), 'utf8').split('\n').filter(Boolean).forEach(l => adder('11 LIFE stories')(l.split('\t')[1]));
 // a recording counts when the file is there: a clean checkout has all of them
 const have = d => new Set(fs.readdirSync(path.join(root, d)).filter(f => f.endsWith('.m4a')).map(f => f.slice(0, -4))), m = have('audio/nl'), f = have('audio/nl-f');
 const order = g => +g.split(' ')[0], rows = [...G].map(([h, x]) => ({h, ...x, no: [m.has(h) ? '' : 'm', f.has(h) ? '' : 'f'].join('')})).filter(r => r.no).sort((a, b) => order(a.g) - order(b.g));
const first = r => r.no.length < 2 ? r.no : B.has(r.h) ? 'f' : 'm', NAME = {m: 'arnaud', f: 'dena'};
 const lists = {}; for (const v of 'mf') for (const n of [1, 2]) lists[n + '-' + NAME[v]] = rows.filter(r => r.no.includes(v) && (first(r) === v) === (n === 1));
 for (const k in lists) fs.writeFileSync(path.join(root, 'audio/nl/missing-' + k + '.tsv'), lists[k].map(r => r.h + '\t' + r.t + '\n').join(''));
 fs.writeFileSync(path.join(root, 'audio/nl/missing-overview.tsv'), ['group\ttext\tround 1', ...rows.map(r => [r.g.replace(/^\d+ /, ''), r.t, NAME[first(r)]].join('\t'))].join('\n') + '\n');
 const bill = t => ("<prosody rate='-10%'>" + t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</prosody>').length, S = {};
 for (const [, x] of G) (S[x.g] ||= {all: 0, missing: 0, chars: 0}).all++;
 for (const r of rows) { S[r.g].missing++; S[r.g].chars += bill(r.t) * r.no.length }
 for (const g of Object.keys(S).sort((a, b) => order(a) - order(b))) console.log(g.replace(/^\d+ /, '').padEnd(26), 'texts', S[g].all, ' missing', S[g].missing, ' billable characters', S[g].chars);
 const n = rows.reduce((a, r) => a + r.no.length, 0), c = rows.reduce((a, r) => a + bill(r.t) * r.no.length, 0);
 console.log('TOTAL', rows.length, 'texts,', n, 'recordings,', c, 'billable characters (both voices)');
 for (const k of Object.keys(lists).sort()) console.log('missing-' + k + '.tsv', lists[k].length, 'texts,', lists[k].reduce((a, r) => a + bill(r.t), 0), 'billable characters');
 if (process.env.ALL) fs.writeFileSync(process.env.ALL, [...G].map(([h, x]) => h + '\t' + x.t).join('\n'));
})().catch(e => { console.error(e); process.exit(1) });
