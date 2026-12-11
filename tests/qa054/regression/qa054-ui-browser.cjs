// QA-054 UI regressions (local server, synthetic learner, AI = same-origin mock). Each check is expected to FAIL on 298:
//  QA-054-012 brand text clipped in the header at 320 px (learner with 240 XP)
//  QA-054-018 lesson quiz progress bar has no accessible name
//  QA-054-010 a missing lesson picture shows a broken-image icon
//  QA-054-020 Lexi praises («Гарна відповідь») a Ukrainian question that the Worker flagged as a question about language
'use strict';
const {chromium} = require('playwright');
const {serve, context, open} = require('../lib.cjs');
(async () => {
  const server = await serve(), browser = await chromium.launch(); const out = [];
  { // brand at 320
    const ctx = await context(browser, {viewport: {width: 320, height: 720}, extra: {poly_score: '240'}}); const p = await open(ctx, server.base, []);
    const r = await p.evaluate(() => { const box = document.querySelector('.brand'); const h = box && box.querySelector('h1'); if (!h) return null;
      const tn = [...h.childNodes].find(n => n.nodeType === 3 && /Lerenbe/.test(n.textContent)); if (!tn) return {noText: true};
      const rg = document.createRange(); rg.selectNodeContents(tn); const t = rg.getBoundingClientRect(), b = box.getBoundingClientRect();
      return {textRight: Math.round(t.right), boxRight: Math.round(b.right), overflow: getComputedStyle(box).overflow} });
    out.push(['QA-054-012', 'header brand fully visible at 320 px', !!r && !r.noText && r.textRight <= r.boxRight + 1, r]); await ctx.close();
  }
  { // progress bar name
    const ctx = await context(browser, {}); const p = await open(ctx, server.base, []);
    await p.evaluate(() => { mode = 'quiz'; lessonMode = 'quiz'; setView('lesson'); newRound() }); await p.waitForTimeout(500);
    const r = await p.evaluate(() => [...document.querySelectorAll('[role=progressbar]')].filter(e => e.offsetParent).map(e => ({cls: e.className, name: e.getAttribute('aria-label') || e.getAttribute('aria-labelledby') || e.getAttribute('title') || ''})));
    out.push(['QA-054-018', 'every visible progress bar in the lesson has an accessible name', r.length > 0 && r.every(x => x.name), r]); await ctx.close();
  }
  { // missing picture
    const ctx = await context(browser, {}); await ctx.route(/\/img\/catalog\//, r => r.fulfill({status: 404, body: ''})); const p = await open(ctx, server.base, []);
    await p.evaluate(() => openToday()); await p.getByRole('button', {name: /Почати навчання/}).click(); await p.waitForTimeout(1200);
    const r = await p.evaluate(() => [...document.querySelectorAll('#learningPath img')].filter(i => i.complete && i.naturalWidth === 0 && i.offsetParent && getComputedStyle(i).visibility !== 'hidden').map(i => i.src.split('/').pop()));
    out.push(['QA-054-010', 'a missing lesson picture is replaced, not shown as a broken image', r.length === 0, r]); await ctx.close();
  }
  { // Lexi verdict for a Ukrainian question
    const ai = r => r.request().method() !== 'POST' ? r.fulfill({status: 204, body: ''}) : r.fulfill({status: 200, contentType: 'application/json', body: JSON.stringify({reply: 'Je zegt: «Ik heb vandaag gewerkt.»', translation: 'Ти кажеш: «Я сьогодні працював.»', correction: null, asks_about_language: true, reply_type: 'translation', explain: 'Минулий час: hebben + gewerkt.'})});
    const ctx = await context(browser, {ai}); const p = await open(ctx, server.base, []);
    await p.evaluate(() => lexiOpen('free')); await p.waitForTimeout(1500);
    const inp = p.locator('.lexi-host input[placeholder]').last(); await inp.fill('Як сказати нідерландською, що я сьогодні працював?'); await p.locator('.lexi-host button.send').last().click(); await p.waitForTimeout(1500);
    const praised = await p.locator('.lexi-host').evaluate(h => /Гарна відповідь/.test(h.shadowRoot.textContent));
    out.push(['QA-054-020', 'a Ukrainian question about language is not praised as a «good answer»', !praised, {praised}]); await ctx.close();
  }
  await browser.close(); server.close();
  for (const [id, t, ok, d] of out) console.log(`${ok ? 'PASS' : 'FAIL'} ${id} ${t} ${JSON.stringify(d).slice(0, 220)}`);
  if (out.some(x => !x[2])) process.exit(1);
})().catch(e => { console.error(e); process.exit(1) });
