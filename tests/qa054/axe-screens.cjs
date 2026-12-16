// TEST-054 · axe-core (WCAG 2.1 A/AA rules) on the main screens, local server, synthetic learner, uk + ar, light + dark.
// Needs axe-core installed somewhere: AXE=/path/to/axe.min.js. Usage: node tests/qa054/axe-screens.cjs <outdir>
'use strict';
const fs = require('fs'), path = require('path'), {chromium} = require('playwright');
const {serve, context, open} = require('./lib.cjs');
const OUT = path.resolve(process.argv[2] || 'qa054-axe'); fs.mkdirSync(OUT, {recursive: true});
const AXE = fs.readFileSync(process.env.AXE, 'utf8');
const SCREENS = [
  ['today', 'openToday()'], ['learn-map', 'openLearn()'],
  ['lp-lesson', `(async()=>{openToday();await new Promise(r=>setTimeout(r,400));document.querySelector('#learningPath .lp-primary')?.click();await new Promise(r=>setTimeout(r,500));for(let i=0;i<6;i++){document.querySelector('#learningPath .lp-primary')?.click();await new Promise(r=>setTimeout(r,250))}})()`],
  ['lesson-quiz', `(()=>{mode='quiz';lessonMode='quiz';setView('lesson');newRound()})()`],
  ['toets', `setView('toets')`], ['dict', `setView('dict')`], ['progress', `setView('progress')`], ['games', `setView('games')`],
  ['more', 'openMore()'], ['settings', `document.getElementById('settingsBtn').click()`], ['lexi', `lexiOpen('free')`],
  ['course-en', `(async()=>{await LerenCourses.load('en');LerenCoursePlayer.open('en',uiLang,{start:true})})()`],
];
(async () => {
  const server = await serve(), browser = await chromium.launch(); const all = [];
  for (const [lang, theme] of [['uk', 'light'], ['uk', 'dark'], ['ar', 'light']]) {
    for (const [name, js] of SCREENS) {
      const ctx = await context(browser, {extra: {poly_ui: JSON.stringify(lang), poly_theme: JSON.stringify(theme)}, ctx: {colorScheme: theme, bypassCSP: true}}); const p = await open(ctx, server.base, []);
      await p.evaluate(js).catch(() => {}); await p.waitForTimeout(1500);
      await p.addScriptTag({content: AXE});
      const r = await p.evaluate(async () => { const res = await axe.run(document, {runOnly: {type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']}, resultTypes: ['violations']});
        return res.violations.map(v => ({id: v.id, impact: v.impact, help: v.help, n: v.nodes.length, nodes: v.nodes.slice(0, 4).map(n => ({t: n.target.join(' '), s: (n.failureSummary || '').split('\n').slice(1, 2).join(' ').slice(0, 160)}))})) });
      all.push({lang, theme, screen: name, violations: r});
      console.log(lang, theme, name.padEnd(12), r.length ? r.map(v => `${v.impact}:${v.id}×${v.n}`).join(' ') : 'clean');
      await ctx.close();
    }
  }
  fs.writeFileSync(path.join(OUT, 'axe.json'), JSON.stringify(all, null, 1));
  const agg = {}; for (const s of all) for (const v of s.violations) { const k = v.id; agg[k] = agg[k] || {impact: v.impact, help: v.help, screens: [], nodes: 0, sample: v.nodes}; agg[k].screens.push(s.lang + '/' + s.theme + '/' + s.screen); agg[k].nodes += v.n }
  fs.writeFileSync(path.join(OUT, 'axe-summary.json'), JSON.stringify(agg, null, 1));
  console.log('\nRULES:', Object.entries(agg).map(([k, v]) => `${v.impact}:${k} (${v.screens.length} screens, ${v.nodes} nodes)`).join('\n'));
  await browser.close(); server.close();
})().catch(e => { console.error(e); process.exit(1) });
