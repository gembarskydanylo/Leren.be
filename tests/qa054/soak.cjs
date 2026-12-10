// TEST-054 · soak test: one page, one synthetic learner, a long session of lessons (card transitions) mixed with screen
// switches. Samples heap, DOM nodes and event listeners (Chrome DevTools Performance.getMetrics) after forced GC.
// Usage: node tests/qa054/soak.cjs <outdir> [minutes=35]
'use strict';
const fs = require('fs'), path = require('path'), {chromium} = require('playwright');
const {serve, context, open} = require('./lib.cjs');
const [OUT, MIN = '35'] = process.argv.slice(2); fs.mkdirSync(OUT, {recursive: true});
(async () => {
  const server = await serve(), browser = await chromium.launch(); const ctx = await context(browser, {}); const errors = [];
  const p = await open(ctx, server.base, errors); const cdp = await ctx.newCDPSession(p); await cdp.send('Performance.enable');
  const metric = async () => { await cdp.send('HeapProfiler.collectGarbage').catch(() => {}); const m = (await cdp.send('Performance.getMetrics')).metrics; const g = k => (m.find(x => x.name === k) || {}).value;
    return {t: Date.now(), heapMB: +(g('JSHeapUsedSize') / 1048576).toFixed(2), nodes: g('Nodes'), listeners: g('JSEventListeners'), docs: g('Documents')} };
  const samples = [await metric()]; let cards = 0, screens = 0, lessons = 0; const end = Date.now() + MIN * 60000;
  const views = [() => openToday(), () => setView('games'), () => setView('dict'), () => setView('progress'), () => setView('toets'), () => openLearn(), () => { mode = 'quiz'; setView('lesson'); newRound() }];
  while (Date.now() < end) {
    // a lesson in the learning path: every step = one card transition
    await p.evaluate(() => openToday()); await p.waitForTimeout(300);
    const go = p.getByRole('button', {name: /Почати навчання|Продовжити|Пройти урок ще раз/}).first();
    if (await go.count()) { await go.click({timeout: 3000}).catch(() => {}); await p.waitForTimeout(500) }
    for (let i = 0; i < 40; i++) {
      const st = await p.evaluate(() => { const c = learningPath.model.current && learningPath.model.current(); return {c: c && {nl: c.nl, uk: c.uk}, fb: !!document.querySelector('.lp-feedback'), opts: [...document.querySelectorAll('.lp-options button')].map(b => b.innerText.trim()), screen: learningPath.screen} }).catch(() => ({}));
      if (st.screen !== 'lesson') { lessons++; break }
      if (st.opts && st.opts.length && st.c) { const right = st.opts.find(o => o === st.c.uk || o === st.c.nl) || st.opts[0]; const wrong = Math.random() < 0.15 ? st.opts.find(o => o !== right) : null; await p.locator('.lp-options button', {hasText: wrong || right}).first().click({timeout: 3000}).catch(() => {}); cards++; await p.waitForTimeout(150); continue }
      const n = p.locator('#learningPath button.lp-primary').last(); if (await n.count()) { await n.click({timeout: 3000}).catch(() => {}); cards++ } await p.waitForTimeout(150);
    }
    // classic lesson cards (quiz): answer, then «Далі»
    await p.evaluate(() => { mode = 'quiz'; lessonMode = 'quiz'; setView('lesson'); newRound() }).catch(() => {}); await p.waitForTimeout(300);
    for (let i = 0; i < 15; i++) { const o = p.locator('#card .opt:not(.correct):not(.incorrect)'); const n = await o.count(); if (!n) break; await o.nth(Math.floor(Math.random() * n)).click({timeout: 2000}).catch(() => {}); await p.waitForTimeout(120); await p.locator('#view-lesson .btn.primary:visible').first().click({timeout: 2000}).catch(() => {}); cards++; await p.waitForTimeout(150) }
    // screen switches
    for (let k = 0; k < 8; k++) { await p.evaluate(views[(screens + k) % views.length]).catch(() => {}); screens++; await p.waitForTimeout(120) }
    if (samples.length < 2 || Date.now() - samples[samples.length - 1].t > 60000) { const m = await metric(); m.cards = cards; m.screens = screens; m.lessons = lessons; samples.push(m); console.log(JSON.stringify(m)) }
  }
  samples.push({...(await metric()), cards, screens, lessons});
  const first = samples[1] || samples[0], last = samples[samples.length - 1];
  const res = {minutes: +MIN, cards, screens, lessons, errors, first, last, growth: {heapMB: +(last.heapMB - first.heapMB).toFixed(2), nodes: last.nodes - first.nodes, listeners: last.listeners - first.listeners}, samples};
  fs.writeFileSync(path.join(OUT, 'soak.json'), JSON.stringify(res, null, 1));
  console.log('RESULT', JSON.stringify({cards, screens, lessons, errors: errors.length, growth: res.growth}));
  await browser.close(); server.close();
})().catch(e => { console.error(e); process.exit(1) });
