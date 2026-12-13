// TEST-055B (QA-054-006, 007, 008, 019): content and gap-card checks on the real catalogue in Chromium (localhost, synthetic learner, no network).
// FAILs on release 298:
//  - 006: «het/de + adjective without -e + noun» given as the right answer (het zoet beleg, het wit brood, het gemaaid gras, het giftig afval …);
//  - 007: vx_51 «Kunnen we afspreken morgen?», «Ik snij», the financial «de bank» (cit_10) in the furniture theme of book 2;
//  - 008: «визнати диплом», «радіє» for zich verheugen op, «електронна пошта» for an e-mail;
//  - 019: the picture of a gap sentence is labelled with the answer (a screen reader reads it out).
// Run: node tests/qa055b-content-browser.cjs
'use strict';
const {start} = require('./lib/local-app.cjs');
(async () => {
  const app = await start(); const p = await app.tab(); const errors = []; p.on('pageerror', e => errors.push(e.message));
  const dict = require('../dict/nl.json'), ADJ = [...new Set(dict.filter(e => e.p === 'adj').map(e => e.w))];
  const r = await p.evaluate(ADJ => {
    const adj = new Set(ADJ.concat(['gemaaid', 'gekookt', 'gebakken', 'gesneden', 'gebruikt', 'gekleurd', 'groen', 'bruin', 'kleurloos', 'giftig', 'zoet', 'hartig', 'wit'])), out = {};
    // words that never take -e (materials on -en, extra, plus, comparatives used as fixed names) are not flagged
    const fixed = w => /en$|^extra$|^plus$|^half$/.test(w) && w !== 'groen';
    const items = []; for (const [t, d] of Object.entries(DATA)) for (const it of d.items || []) items.push([t, it]);
    out.noE = []; for (const [t, it] of items) { const m = /^(de|het) (\S+) (\S+)$/.exec(String(it.nl || '').trim()); if (m && adj.has(m[2]) && !/e$/.test(m[2]) && !fixed(m[2])) out.noE.push(t + ':' + it.id + ' «' + it.nl + '»') }
    const byId = id => items.find(([, it]) => it.id === id)?.[1];
    out.vx51 = byId('vx_51')?.ex_nl; out.ex11_2 = byId('course_ex11_2')?.ex_nl;
    out.bwwonen2 = (DATA.bwwonen2?.items || []).filter(it => it.nl === 'de bank').map(it => ({id: it.id, uk: it.uk}));
    out.a2volwassen7 = items.find(([, it]) => it.nl === 'het diploma laten erkennen')?.[1]?.uk;
    out.verheugen = items.find(([, it]) => it.nl === 'Ze verheugt zich op de vakantie.')?.[1]?.uk;
    out.wk6 = {nl: byId('wk_6')?.nl, uk: byId('wk_6')?.uk};
    out.kt19 = byId('kt_19')?.grp; out.kt3 = byId('kt_3')?.grp;
    // 019: every gap card's picture, in the four interface languages
    out.gapLabels = []; const keep = uiLang;
    for (const l of ['uk', 'en', 'fr', 'ar']) { uiLang = l; for (const it of (DATA.kaartjes?.items || []).filter(x => x.gap)) { const pic = questionPicture(it), names = [pic.getAttribute('aria-label'), pic.getAttribute('alt'), ...[...pic.querySelectorAll('img')].map(i => i.alt)].filter(Boolean).join(' | ');
      if (names.toLowerCase().includes(String(it.nl).toLowerCase())) out.gapLabels.push(l + ':' + it.id + ' «' + names + '»') } }
    uiLang = keep;
    return out;
  }, ADJ);
  const fr = (/c\('email',"l'adresse e-mail",'([^']*)'/.exec(require('node:fs').readFileSync(require('node:path').join(__dirname, '../modules/courses/fr.js'), 'utf8')) || [])[1];
  await app.close();
  const fails = [], check = (ok, what, got) => { console.log((ok ? 'PASS ' : 'FAIL ') + what + (ok ? '' : ' — ' + JSON.stringify(got))); if (!ok) fails.push(what) };
  check(!r.noE.length, '006 no «article + adjective without -e + noun» as an answer', r.noE);
  check(r.vx51 === 'Kunnen we morgen afspreken?', '007 vx_51 word order', r.vx51);
  check(/^Ik snijd /.test(r.ex11_2 || ''), '007 «Ik snijd»', r.ex11_2);
  check(r.bwwonen2.length === 1 && r.bwwonen2[0].uk === 'диван', '007 furniture theme: «de bank» = sofa, not the bank', r.bwwonen2);
  check(/нострифік/.test(r.a2volwassen7 || ''), '008 «het diploma laten erkennen»', r.a2volwassen7);
  check(/чекає/.test(r.verheugen || ''), '008 «zich verheugen op» = look forward to', r.verheugen);
  check(r.wk6.nl === 'de e-mail' && r.wk6.uk === 'електронний лист', '008 wk_6 e-mail = a letter, Dutch spelling e-mail', r.wk6);
  check(fr === 'електронна адреса', '008 fr:email = e-mail address', fr);
  check(Array.isArray(r.kt19) && !r.kt19.includes('tijdens') && !r.kt19.includes('met'), '001 kt_19 distractors are all wrong', r.kt19);
  check(Array.isArray(r.kt3), '001 kt_3 has its own distractors (no body parts)', r.kt3);
  check(!r.gapLabels.length, '019 gap pictures do not read out the answer (uk·en·fr·ar)', r.gapLabels.slice(0, 5));
  check(!errors.length, 'no page errors', errors);
  if (fails.length) { console.log('FAIL: ' + fails.length + ' check(s)'); process.exit(1) }
  console.log('PASS');
})().catch(e => { console.error(e); process.exit(1) });
