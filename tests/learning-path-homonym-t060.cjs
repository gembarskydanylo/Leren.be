// TEST-060 · a homonym is never a «wrong» option: «de bank» means «банк» (cit_10, wk_8) and «диван» (bw_bank, a pair of
// bw_sofa). Asked «диван» (de sofa), the learning path must not offer «de bank» as a wrong answer — the integration run of
// qa055b-distractors drew it once (bw_sofa→bw_bank); the old builder offers it in 34 of 5000 draws (0.7 %), so 1500 draws miss it with p ≈ 5e-5; asked «банк», «de bank» stays the right answer.
// Synthetic learner, local server. Run: node tests/learning-path-homonym-t060.cjs
const assert = require('node:assert/strict');
const {start} = require('./lib/local-app.cjs');
(async () => {
 const a = await start();
 try {
  const p = await a.tab(), errors = []; p.on('pageerror', e => errors.push(e.message));
  await p.waitForFunction(() => window.learningPath && typeof learningPath.optionsFor === 'function' && learningPath.courseCards().length > 1000);
  const r = await p.evaluate(() => {
   const cards = new Map(learningPath.courseCards().map(c => [c.id, c])), out = {};
   for (const id of ['bw_sofa', 'bw_bank', 'cit_10']) { const c = cards.get(id); if (!c) { out[id] = 'missing'; continue }
    const wrongNl = new Set(), right = new Set(); let draws = 0;
    for (let i = 0; i < (id === 'bw_sofa' ? 1500 : 200); i++) { const o = learningPath.optionsFor(id, false); draws++; for (const x of o) (x.ok ? right : wrongNl).add(x.text.toLowerCase()) }
    out[id] = {nl: c.nl, uk: c.uk, draws, right: [...right], wrongHasBank: wrongNl.has('de bank'), wrongHasSofa: wrongNl.has('de sofa'), wrong: wrongNl.size} }
   return out;
  });
  for (const id of ['bw_sofa', 'bw_bank', 'cit_10']) assert.notEqual(r[id], 'missing', id + ' is a course card');
  assert.equal(r.bw_sofa.wrongHasBank, false, '«de bank» (also «диван») is never a wrong option for «de sofa / диван»');
  assert.equal(r.bw_bank.wrongHasSofa, false, '«de sofa» is never a wrong option for «de bank / диван»');
  assert.deepEqual(r.cit_10.right, ['de bank'], 'asked «банк», «de bank» is the right answer');
  assert(r.bw_sofa.wrong >= 3 && r.cit_10.wrong >= 3, 'other wrong options are still offered');
  assert.deepEqual(errors, []);
  console.log(`PASS: homonym «de bank» — ${r.bw_sofa.draws} draws for «${r.bw_sofa.uk}» without it as a wrong option (${r.bw_sofa.wrong} other wrong texts); «банк» keeps it as the right answer`);
 } finally { await a.close() }
})().catch(e => { console.error(e); process.exit(1) });
