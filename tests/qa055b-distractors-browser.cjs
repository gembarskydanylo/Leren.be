// TEST-055B (QA-054-001, QA-054-002): a quiz must never offer, as a WRONG option, an answer that is also right.
// Runs the app's own makeOptions() 300 times per card on the real catalogue, and the learning-path options of every course card,
// in Chromium on localhost (synthetic learner, no network, no real data). FAILs on release 298:
//  - kt_19 «Moet ik dit medicijn voor of ___ de maaltijd nemen?» offered «tijdens» (300/300), kt_3 «… slecht voor de ___» offered «longen»;
//  - words with the same translation were wrong options for each other (balie/loket, afval/vuilnis, bovenbeen/heup, speeksel/spuug …).
// Rule checked for every card: no wrong option shares a whole meaning (one of its «, / ;» parts, brackets kept) with the asked word.
// Run: node tests/qa055b-distractors-browser.cjs
'use strict';
const {start} = require('./lib/local-app.cjs');
// [card id, answers that are also right for its prompt]
const CASES = [
  ['kt_19', ['tijdens']],
  ['kt_3', ['longen', 'de longen', 'hart', 'het hart']],
  ['bw_balie', ['het loket', 'loket']], ['gem_11', ['de balie', 'balie']],
  ['bw_afval', ['het vuilnis', 'vuilnis']], ['bw_vuilnis', ['het afval', 'afval']],
  ['bw_bovenbeen', ['de heup', 'heup']], ['bw_heup', ['het bovenbeen', 'bovenbeen']],
  ['bw_speeksel', ['het spuug', 'spuug']], ['bw_spuug', ['het speeksel', 'speeksel']],
];
(async () => {
  const app = await start(); const p = await app.tab(); const errors = []; p.on('pageerror', e => errors.push(e.message));
  // 1. app quiz (makeOptions), uk → nl and nl → uk
  const res = await p.evaluate(CASES => {
    const out = [], parts = v => String(v || '').toLowerCase().replace(/\([^)]*\)/g, m => m.replace(/[\/,;]/g, ' ')).split(/[\/,;]|\s[–-]\s/).map(z => z.trim()).filter(Boolean);
    const find = id => { for (const [t, d] of Object.entries(DATA)) { const c = (d.items || []).find(x => x.id === id); if (c) return [c, t] } return [] };
    for (const [id, alts] of CASES) {
      const [card, at] = find(id); if (!card) { out.push({id, missing: true}); continue }
      const keep = {tab, mode}; tab = at; const bad = {};
      for (const m of ['quiz', 'review']) { mode = m; for (let i = 0; i < 300; i++) for (const x of makeOptions(card)) { const l = String(x.label || '').trim().toLowerCase(); if (!x.ok && alts.some(a => a.toLowerCase() === l)) bad[m + ':' + l] = (bad[m + ':' + l] || 0) + 1 } }
      tab = keep.tab; mode = keep.mode; out.push({id, tab: at, wrongButValid: bad});
    }
    // the general rule over every word tab (no gap cards, no de/het tab): 40 draws per card in both directions
    const general = []; let cards = 0, short = 0; const keep = {tab, mode};
    for (const [t, d] of Object.entries(DATA)) { if (t === 'dehet' || !Array.isArray(d.items)) continue; tab = t;
      for (const card of d.items) { if (card.gap) continue; cards++; const mine = new Set(parts(meaningFor(card)));
        for (const m of ['quiz', 'review']) { mode = m; for (let i = 0; i < 40; i++) { const o = makeOptions(card); if (o.length < 4) short++;
          for (const x of o) { if (x.ok) continue; const it = d.items.find(y => (m === 'review' ? meaningFor(y) : labelFor(y)) === x.label && y.id !== card.id); if (it && parts(meaningFor(it)).some(z => mine.has(z))) { general.push(t + ':' + card.id + '→' + it.id); break } } } } } }
    tab = keep.tab; mode = keep.mode;
    return {out, general: [...new Set(general)], cards, short};
  }, CASES);
  for (const r of res.out) console.log(JSON.stringify(r));
  console.log(`app quiz: ${res.cards} cards, ${res.general.length} with a same-meaning wrong option${res.general.length ? ': ' + res.general.slice(0, 20).join(', ') : ''}; draws with < 4 options: ${res.short}`);
  // 2. learning path (its own option builder): every course card, 6 draws, both kinds of question
  const lp = await p.evaluate(() => {
    const api = typeof learningPath !== "undefined" && learningPath; if (!api || typeof api.optionsFor !== 'function') return {missing: true};
    const parts = v => String(v || '').toLowerCase().replace(/\([^)]*\)/g, m => m.replace(/[\/,;]/g, ' ')).split(/[\/,;]|\s[–-]\s/).map(z => z.trim()).filter(Boolean);
    const cards = api.courseCards(), byNl = new Map(cards.map(c => [c.nl, c])), byUk = new Map(cards.map(c => [c.uk, c])), bad = [];
    let short = 0, firstRight = 0, n = 0;
    for (const w of cards) { const mine = new Set(parts(w.uk));
      for (const listen of [false, true]) for (let i = 0; i < 6; i++) { const o = api.optionsFor(w.id, listen); if (o.length < 4) short++; n++; if (o[0] && o[0].ok) firstRight++;
        for (const x of o) { if (x.ok) continue; const it = (listen ? byUk : byNl).get(x.text); if (it && it.id !== w.id && parts(it.uk).some(z => mine.has(z))) { bad.push(w.id + '→' + it.id); break } } } }
    return {cards: cards.length, bad: [...new Set(bad)], short, firstShare: firstRight / n};
  });
  console.log('learning path:', JSON.stringify({...lp, bad: (lp.bad || []).slice(0, 20), badCount: (lp.bad || []).length}));
  await app.close();
  const fails = [];
  for (const r of res.out) if (r.missing || Object.keys(r.wrongButValid).length) fails.push(r.id);
  if (res.general.length) fails.push('app general rule (' + res.general.length + ')');
  if (lp.missing) fails.push('learningPath.optionsFor missing'); else if (lp.bad.length) fails.push('learning path (' + lp.bad.length + ')');
  // QA-054-032: with an unbiased shuffle the right answer is first in about 1 of 4 questions (≈23 000 draws, so ±2 points is generous)
  if (!lp.missing && Math.abs(lp.firstShare - .25) > .02) fails.push('learning path: right answer first in ' + (lp.firstShare * 100).toFixed(1) + ' %');
  if (errors.length) fails.push('page errors: ' + errors.join(' | '));
  if (fails.length) { console.log('FAIL: ' + fails.join('; ')); process.exit(1) }
  console.log('PASS');
})().catch(e => { console.error(e); process.exit(1) });
