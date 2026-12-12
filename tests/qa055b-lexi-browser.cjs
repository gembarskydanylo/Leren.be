// TEST-055B (QA-054-020, 021, 022): Lexi in the real app, Chromium on localhost, synthetic learner. The AI is a MOCK on the page's own
// origin (no real AI request, no budget used) and the microphone is a CONTROLLED SpeechRecognition (tests/lib/test053.cjs): this checks
// what the app does with the answers and events, NOT real speech recognition or a real model. FAILs on release 298:
//  - 020: a question about the language (asks_about_language, reply_type translation) is praised «Гарна відповідь»;
//  - 021: HTTP 500 from the Worker says «Перевір інтернет» (the learner looks for a fault on their side);
//  - 022: a silent microphone (no-speech) leaves the header on «Відповідь готова» although Lexi answered nothing.
// Run: node tests/qa055b-lexi-browser.cjs
'use strict';
const {start} = require('./lib/local-app.cjs');
const {AUDIO, SR} = require('./lib/test053.cjs');
const ASKED = {reply: 'Ik heb vandaag gewerkt.', translation: 'Я сьогодні працював.', correction: null, asks_about_language: true, reply_type: 'translation', explain: 'Минулий час: heb + gewerkt.'};
const CHAT = {reply: 'Goed zo! Waar werk je?', translation: 'Добре! Де ти працюєш?', correction: null, asks_about_language: false, reply_type: 'conversation'};
(async () => {
  const out = [], check = (id, title, ok, detail) => out.push([id, title, !!ok, detail]);
  let answer = () => ({status: 200, body: ASKED});
  const app = await start({leren_ai_consent18: 'true'});
  await app.ctx.route(/\/mock-ai\//, async r => { const q = r.request(); if (q.method() !== 'POST') return r.fulfill({status: 204, body: ''}); const j = JSON.parse(q.postData() || '{}');
    if (j.mode === 'memo') return r.fulfill({status: 200, contentType: 'application/json', body: '{"memory":""}'}); const a = answer(j); r.fulfill({status: a.status, contentType: 'application/json', body: typeof a.body === 'string' ? a.body : JSON.stringify(a.body)}) });
  await app.ctx.addInitScript(AUDIO); await app.ctx.addInitScript(SR);
  const p = await app.tab(), errors = []; p.on('pageerror', e => errors.push(String(e)));
  await p.evaluate(b => localStorage.setItem('leren_ai_endpoint', JSON.stringify(b + 'mock-ai/')), app.base); await p.reload();
  await p.waitForFunction(() => typeof lexiOpen === 'function' && window.LerenLexi, null, {timeout: 30000});
  const shadow = f => p.evaluate(f => { const r = document.querySelector('.lexi-host')?.shadowRoot; return r ? new Function('r', 'return (' + f + ')(r)')(r) : null }, String(f));
  const status = () => shadow(r => (r.querySelector('.status')?.textContent || '').trim());
  const text = () => shadow(r => r.textContent.replace(/\s+/g, ' '));
  const send = async msg => { await p.fill('.lexi-host >> input[name=draft]', msg); await p.click('.lexi-host >> button.send'); await p.waitForTimeout(1500) };
  await p.evaluate(() => lexiOpen('free')); await p.waitForTimeout(1500);
  // 022 first, on a fresh conversation: the microphone hears nothing
  await p.evaluate(() => { window.__srError = ''; window.__heard = null; window.__sr = [] });
  await p.click('.lexi-host >> [data-action=mic]'); await p.waitForFunction(() => !document.querySelector('.lexi-host').shadowRoot.querySelector('.live-state'), null, {timeout: 20000}).catch(() => {});
  const s022 = await status(), n022 = await shadow(r => r.querySelector('.notice')?.textContent || '');
  check('QA-054-022', 'silent microphone: the header does not say «Відповідь готова»; «nothing heard» is explained', !/Відповідь готова/.test(s022) && /нічого не почув/i.test(n022), {status: s022, notice: n022});
  // 020: a Ukrainian question about the language is not graded
  answer = () => ({status: 200, body: ASKED}); await send('Як сказати нідерландською, що я сьогодні працював?');
  const s020 = await status(), t020 = await text();
  check('QA-054-020', 'a question about the language is not praised as a «good answer»', !/Гарна відповідь/.test(s020 + t020) && /Ik heb vandaag gewerkt/.test(t020), {status: s020});
  // …while a plain Dutch reply with no correction still is (the rule is not switched off)
  answer = () => ({status: 200, body: CHAT}); await send('Ik werk in Gent.');
  const sOk = await status();
  check('QA-054-020b', 'a correct Dutch sentence is still praised', /Гарна відповідь/.test(sOk), {status: sOk});
  // and after Lexi's answer the idle header still says the answer is ready (022 did not hide it)
  // 021: the Worker fails with 500
  answer = () => ({status: 500, body: 'oops'}); await send('Hoe gaat het?');
  const t021 = await text();
  check('QA-054-021', 'HTTP 500: «server problem, your internet is fine», not «check your internet»', /сервер/i.test(t021) && !/Перевір інтернет/.test(t021), {tail: t021.slice(-260)});
  const typed = await p.locator('.lexi-host >> input[name=draft]').isEditable().catch(() => false) || /Редагувати/.test(t021);
  check('QA-054-021b', 'after the 500 the learner can retry or edit', typed, {typed});
  check('errors', 'no page errors', !errors.length, errors);
  await app.close();
  for (const [id, t, ok, d] of out) console.log(`${ok ? 'PASS' : 'FAIL'} ${id} ${t}${ok ? '' : ' — ' + JSON.stringify(d).slice(0, 400)}`);
  if (out.some(x => !x[2])) { console.log('FAIL'); process.exit(1) }
  console.log('PASS');
})().catch(e => { console.error(e); process.exit(1) });
