// TEST-054 · dumps the learning catalogue the real app builds (NL DATA tabs, book words, EN/FR packs) to JSON for the
// structural / language audit. Local server, synthetic learner, no network. Usage: node tests/qa054/dump-catalog.cjs out.json
const fs = require('node:fs');
const {start} = require('../lib/local-app.cjs');
(async () => {
  const app = await start(); const p = await app.tab();
  try {
    await p.waitForFunction(() => window.LerenCourses, null, {timeout: 20000});
    const out = await p.evaluate(async () => {
      const pick = x => { const o = {}; for (const [k, v] of Object.entries(x)) if (['string', 'number', 'boolean'].includes(typeof v) || Array.isArray(v) && v.every(s => typeof s === 'string')) o[k] = v; return o };
      const nl = {}; for (const [k, v] of Object.entries(DATA)) if (v && v.items) nl[k] = v.items.map(pick);
      const cats = CATEGORIES.map(c => ({id: c.id, lvl: c.lvl, tabs: c.tabs}));
      const packs = {};
      const C = window.LerenCourses; for (const id of Object.keys(C.FILES || {})) { try { await C.load(id) } catch (e) {} }
      const raw = window.LerenCourseData || {};
      for (const [id, d] of Object.entries(raw)) packs[id] = JSON.parse(JSON.stringify(d, (k, v) => typeof v === 'function' ? undefined : v));
      return {release: RELEASE_VERSION, cats, nl, packs};
    });
    fs.writeFileSync(process.argv[2] || 'catalog.json', JSON.stringify(out));
    console.log('tabs', Object.keys(out.nl).length, 'items', Object.values(out.nl).reduce((a, b) => a + b.length, 0), 'packs', JSON.stringify(out.packs).slice(0, 300));
  } finally { await app.close() }
})().catch(e => { console.error(e); process.exit(1) });
