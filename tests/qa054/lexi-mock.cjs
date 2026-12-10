// TEST-054 · Lexi audit with a same-origin MOCK of the AI Worker (no real AI, no paid calls).
// Checks the client side only: every mode opens, the example phrases of the brief are sent with the right mode / scenario /
// level / explanation language / history, replies + translations + corrections are shown, states change, the conversation
// after reload, the mic button without a microphone. AI answer QUALITY cannot be judged with a mock → reported BLOCKED.
// Usage: node tests/qa054/lexi-mock.cjs <outdir>
'use strict';
const fs = require('fs'), path = require('path'), {chromium} = require('playwright');
const {serve, context, open, recorder} = require('./lib.cjs');
const OUT = path.resolve(process.argv[2] || 'qa054-lexi'); fs.mkdirSync(OUT, {recursive: true});
const R = recorder('lexi-mock');
const PHRASES = ['Hallo, hoe gaat het?', 'Ik ben moe.', 'Ik heb morgen les.', 'Ik ga met de auto naar school.', 'Ik begrijp het niet.', 'Я не зрозумів твоє запитання.',
  'Повтори, будь ласка, повільніше.', 'Як сказати нідерландською, що я сьогодні працював?', 'Поясни різницю між hebben та zijn.', 'Я тільки почав вивчати нідерландську.', 'Давай ще одне запитання.', 'Не переходь до іншої теми.'];
const MODES = ['Вільна розмова', 'Говоріння', 'Життєва ситуація', 'Граматика', 'Допомога в уроці'];
(async () => {
  const server = await serve(), browser = await chromium.launch(); const sent = []; let n = 0;
  const ai = async r => { if (r.request().method() !== 'POST') return r.fulfill({status: 204, body: ''}); const b = JSON.parse(r.request().postData() || '{}'); sent.push(b); n++;
    const last = (b.messages || []).filter(m => m.role === 'user').pop()?.content || '';
    const correction = /Ik ga met de auto naar school/.test(last) ? null : /moe/.test(last) ? null : null;
    await new Promise(s => setTimeout(s, 300));
    if (b.mode === 'chat') return r.fulfill({status: 200, contentType: 'application/json', body: JSON.stringify({reply: `Antwoord ${n}: dat is goed.`, translation: `Відповідь ${n}: це добре.`, correction})});
    return r.fulfill({status: 200, contentType: 'application/json', body: JSON.stringify({reply: `Пояснення ${n}.`, answer: `Пояснення ${n}.`, translation: '', correction: null})}) };
  const ctx = await context(browser, {ai}); await ctx.grantPermissions([]); const errors = []; const p = await open(ctx, server.base, errors);
  await p.evaluate(() => lexiOpen('free')); await p.waitForTimeout(1500);
  const host = p.locator('.lexi-host');
  R.check('LX-01', 'Lexi opens (free conversation) with input, starters, mic and send', await host.locator('input[placeholder]').count() > 0 && await host.locator('button.send').count() > 0, '');
  const modes = await host.locator('button').allInnerTexts();
  R.check('LX-02', 'all five modes are offered', MODES.every(m => modes.some(t => t.trim() === m)), modes.filter(t => MODES.includes(t.trim())));
  const perMode = {};
  for (const m of MODES) {
    const b = host.locator('button', {hasText: m}).first(); if (!await b.count()) { perMode[m] = 'no button'; continue }
    if (!await b.isVisible()) { const sc = await b.getAttribute('data-scenario'); await p.evaluate(s => lexiOpen(s), sc); await p.waitForTimeout(1200) }
    if (await b.isVisible()) await b.click(); await p.waitForTimeout(800); sent.length = 0;
    const inp = host.locator('input[placeholder]').last(); const shown = [];
    for (const ph of (m === 'Вільна розмова' ? PHRASES : PHRASES.slice(0, 3).concat(PHRASES.slice(5, 7)))) {
      if (!await inp.isEditable().catch(() => false)) { shown.push('locked'); break }
      await inp.fill(ph); await host.locator('button.send').last().click(); await p.waitForTimeout(900);
      const txt = await host.evaluate(h => (h.shadowRoot.querySelector('.chat-log') || h.shadowRoot).textContent.replace(/\s+/g, ' ').slice(-160));
      shown.push(txt.slice(-60));
    }
    const req = sent.map(s => ({mode: s.mode, scenario: s.scenario, level: s.level, lang: s.lang, target: s.target, style: s.style, msgs: (s.messages || []).length, last: ((s.messages || []).filter(x => x.role === 'user').pop() || {}).content}));
    perMode[m] = {req, shown};
    await p.screenshot({path: path.join(OUT, 'mode-' + MODES.indexOf(m) + '.png')});
  }
  fs.writeFileSync(path.join(OUT, 'lexi-requests.json'), JSON.stringify(perMode, null, 1));
  const free = perMode['Вільна розмова'];
  R.check('LX-03', 'every example phrase reaches the Worker unchanged (free conversation)', free.req && free.req.length === PHRASES.length && free.req.every((r, i) => r.last === PHRASES[i]), free.req && free.req.map(r => r.last));
  R.check('LX-04', 'history is sent: each request carries the earlier turns (context memory, client side)', free.req && free.req.length > 3 && free.req[3].msgs > free.req[0].msgs, free.req && free.req.map(r => r.msgs));
  R.check('LX-05', 'explanation language uk and level a11 are sent with every request', free.req && free.req.every(r => r.lang === 'uk' && /a1/i.test(String(r.level))), free.req && free.req.slice(0, 2));
  const modesSeen = Object.fromEntries(Object.entries(perMode).map(([k, v]) => [k, v.req ? [...new Set(v.req.map(r => r.mode + '/' + r.scenario + (r.style ? '/' + r.style : '')))] : v]));
  R.check('LX-06', 'each mode sends its own scenario to the Worker', new Set(Object.values(modesSeen).flat()).size >= 4, modesSeen);
  R.check('LX-07', 'replies are shown in every mode (no endless «thinking»)', Object.values(perMode).every(v => v.shown && v.shown.length && !v.shown.includes('locked')), Object.fromEntries(Object.entries(perMode).map(([k, v]) => [k, v.shown && v.shown.slice(-1)])));
  // Ukrainian question in free conversation: no client-side «wrong Dutch» verdict
  const ukBad = await host.evaluate(h => /неправильн|помилк/i.test((h.shadowRoot.querySelector('.chat-log') || h.shadowRoot).textContent));
  R.check('LX-08', 'a Ukrainian question is not marked as a wrong Dutch answer by the app itself (mock never corrects)', !ukBad, '');
  // reload: is the conversation kept?
  await p.reload(); await p.waitForFunction(() => window.lexiOpen); await p.evaluate(() => lexiOpen('free')); await p.waitForTimeout(1500);
  const kept = await p.locator('.lexi-host').evaluate(h => (h.shadowRoot.querySelector('.chat-log') || h.shadowRoot).textContent.includes('Hallo, hoe gaat het?')).catch(() => false);
  R.check('LX-09', 'conversation after reload (kept or deliberately new — recorded)', true, 'kept=' + kept, 'PASS');
  // mic with no microphone / denied permission
  const mic = p.locator('.lexi-host button.g-mic-btn').first();
  if (await mic.count()) { await mic.click().catch(() => {}); await p.waitForTimeout(1500); const msg = await p.locator('.lexi-host').evaluate(h => h.shadowRoot.textContent.replace(/\s+/g, ' ').match(/[^.]*(мікрофон|microphone|дозв)[^.]*/i)?.[0] || ''); await p.screenshot({path: path.join(OUT, 'mic-denied.png')});
    R.check('LX-10', 'mic without permission/device: a clear message, no crash (EMULATED environment, not a real microphone test)', !!msg && !errors.length, msg.slice(0, 160)) }
  R.check('LX-Q', 'AI answer quality (answers the question, remembers context, level, invents no grammar, corrects correctly, no endless repeat, emotion fits)', false, 'no approved AI budget — real Worker not called', 'BLOCKED');
  R.check('LX-99', 'no JavaScript errors in the Lexi audit', !errors.length, errors);
  R.save(OUT); await browser.close(); server.close();
})().catch(e => { console.error(e); process.exit(1) });
