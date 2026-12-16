// QA-054 regression: a quiz must never offer, as a WRONG option, an answer that is also correct.
// Runs the app's own makeOptions() 300 times per card on the real catalogue (local server, no network).
// Expected to FAIL on release 298 (QA-054-001 kt_19 «tijdens», kt_3 «longen»; QA-054-002 near-synonyms).
'use strict';
const {chromium} = require('playwright');
const {serve, context, open} = require('../lib.cjs');
// [card id, answers that are also right for its prompt]
const CASES = [
  ['kt_19', ['tijdens']],          // «Moet ik dit medicijn voor of ___ de maaltijd nemen?» — tijdens is also valid
  ['kt_3', ['longen']],            // «Sigaretten zijn slecht voor de ___» — de longen is also valid
  ['bw_balie', ['het loket', 'loket']], ['gem_11', ['de balie', 'balie']],
  ['bw_afval', ['het vuilnis', 'vuilnis']], ['bw_vuilnis', ['het afval', 'afval']],
  ['bw_bovenbeen', ['de heup', 'heup']], ['bw_heup', ['het bovenbeen', 'bovenbeen']],
  ['bw_speeksel', ['het spuug', 'spuug']], ['bw_spuug', ['het speeksel', 'speeksel']],
];
(async () => {
  const server = await serve(), browser = await chromium.launch(); const ctx = await context(browser, {}); const errors = [];
  const p = await open(ctx, server.base, errors);
  const res = await p.evaluate(CASES => {
    const out = [];
    for (const [id, alts] of CASES) {
      let card = null, at = null;
      for (const [t, d] of Object.entries(DATA)) { const c = (d.items || []).find(x => x.id === id); if (c) { card = c; at = t; break } }
      if (!card) { out.push({id, missing: true}); continue }
      const keep = {tab, mode}; tab = at; mode = 'quiz'; const bad = {}; let runs = 0;
      for (let i = 0; i < 300; i++) { let o; try { o = makeOptions(card) } catch (e) { out.push({id, error: String(e)}); break } runs++;
        for (const x of o || []) { const l = String(x.label || '').trim().toLowerCase(); if (!x.ok && alts.some(a => a.toLowerCase() === l)) bad[l] = (bad[l] || 0) + 1 } }
      tab = keep.tab; mode = keep.mode; out.push({id, tab: at, runs, wrongButValid: bad});
    }
    return out;
  }, CASES);
  for (const r of res) console.log(JSON.stringify(r));
  await browser.close(); server.close();
  const fails = res.filter(r => r.missing || r.error || Object.keys(r.wrongButValid || {}).length);
  if (fails.length) { console.log(`FAIL: ${fails.length} card(s) offer a correct answer as a wrong option`); process.exit(1) }
  console.log('PASS');
})().catch(e => { console.error(e); process.exit(1) });
