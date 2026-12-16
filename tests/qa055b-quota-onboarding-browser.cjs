// TEST-055B · UX-054-03, UX-054-05 (AI use, owner decision round 2) and the deferred onboarding (a real new learner's tap).
// Chromium on localhost, synthetic learners. The AI is a MOCK on the page's own origin (no real AI request, no budget used): this
// checks which requests the app sends and what the learner can do, NOT a real model. Emulated phone, not a physical device.
//  - UX-054-05: no «memo» (notes) request in the middle of a conversation; one when the conversation is closed after ≥ 3 new
//    learner messages; none once the consent is withdrawn (its answer was thrown away). Worker and its quota unchanged.
//  - UX-054-03: after an error the learner can type and send a new message at once (the failed one is dropped, never sent twice);
//    «Повторити» still works.
//  - Onboarding: a brand-new learner gets the welcome dialog in the same frame as the home (it used to come 0.3–0.9 s later, so a tap
//    on «Почати навчання» started a lesson and skipped the onboarding, or landed on a course chip of the dialog).
// FAILs on release 298: 2 memo requests in 8 messages, a memo after the consent was withdrawn, the field locked after an error, the first frame with
// «Почати навчання» and no dialog.
// Run: node tests/qa055b-quota-onboarding-browser.cjs
'use strict';
const {start} = require('./lib/local-app.cjs');
const results = [], check = (title, ok, detail) => { results.push([title, !!ok]); console.log((ok ? 'PASS ' : 'FAIL ') + title + (ok ? '' : ' — ' + JSON.stringify(detail).slice(0, 700))) };
const CHAT = n => ({reply: 'Goed zo! Vraag ' + n + '?', translation: 'Добре! Питання ' + n + '?', correction: null, asks_about_language: false, reply_type: 'conversation'});
async function lexiApp(seed, answer) {
  const app = await start(seed), calls = [];
  await app.ctx.route(/\/mock-ai\//, async r => { const q = r.request(); if (q.method() !== 'POST') return r.fulfill({status: 204, body: ''}); const j = JSON.parse(q.postData() || '{}'); calls.push(j);
    if (j.mode === 'memo') return r.fulfill({status: 200, contentType: 'application/json', body: '{"memory":"Werkt in Gent."}'});
    const a = answer(j, calls); r.fulfill({status: a.status, contentType: 'application/json', body: JSON.stringify(a.body)}) });
  const p = await app.tab(), errors = []; p.on('pageerror', e => errors.push(String(e)));
  await p.evaluate(b => localStorage.setItem('leren_ai_endpoint', JSON.stringify(b + 'mock-ai/')), app.base); await p.reload();
  await p.waitForFunction(() => typeof lexiOpen === 'function' && window.LerenLexi, null, {timeout: 30000});
  const send = async msg => { await p.fill('.lexi-host >> input[name=draft]', msg); await p.click('.lexi-host >> button.send'); await p.waitForTimeout(700) };
  return {app, p, calls, errors, send};
}
(async () => {
  // 1 · UX-054-05 with memory consent: 8 messages → no memo while talking, one memo on close
  {
    const {app, p, calls, errors, send} = await lexiApp({leren_ai_consent18: 'true'}, (j, c) => ({status: 200, body: CHAT(c.length)}));
    await p.evaluate(() => lexiOpen('free')); await p.waitForTimeout(1200);
    for (let i = 1; i <= 8; i++) await send('Ik werk in Gent, zin ' + i + '.');
    const during = calls.filter(c => c.mode === 'memo').length, talk = calls.filter(c => c.mode !== 'memo').length;
    await p.evaluate(() => lexiClose(false)); await p.waitForTimeout(800);
    const after = calls.filter(c => c.mode === 'memo').length, mem = await p.evaluate(() => localStorage.getItem('leren_ai_memory'));
    check('8 messages: 8 conversation requests and no notes request while talking (was 2)', talk === 8 && during === 0, {talk, during});
    check('closing the conversation sends one notes request and keeps the notes', after === 1 && /Gent/.test(mem || ''), {after, mem});
    await p.evaluate(() => lexiOpen('free')); await p.waitForTimeout(1000); await send('Nog één zin.'); await p.evaluate(() => lexiClose(false)); await p.waitForTimeout(600);
    check('a short follow-up (1 new message) adds no notes request', calls.filter(c => c.mode === 'memo').length === 1, calls.filter(c => c.mode === 'memo').length);
    check('no page error (memo)', !errors.length, errors);
    await app.close();
  }
  // 2 · UX-054-05: the consent (18+, AI and notes) withdrawn during a conversation → no notes request on close
  //     (all AI needs this consent, so this is the only way to get there; the answer used to be thrown away)
  {
    const {app, p, calls, errors, send} = await lexiApp({leren_ai_consent18: 'true'}, (j, c) => ({status: 200, body: CHAT(c.length)}));
    await p.evaluate(() => lexiOpen('free')); await p.waitForTimeout(1200);
    for (let i = 1; i <= 5; i++) await send('Ik woon in Antwerpen, zin ' + i + '.');
    await p.evaluate(() => { localStorage.setItem('leren_ai_consent18', 'false'); lexiClose(false) }); await p.waitForTimeout(800);
    check('consent withdrawn: no notes request is sent on close (its answer would be thrown away)', !calls.some(c => c.mode === 'memo') && calls.length === 5, calls.map(c => c.mode || 'chat'));
    check('no page error (no consent)', !errors.length, errors);
    await app.close();
  }
  // 3 · UX-054-03: after an error the field stays open; the new message replaces the failed one
  {
    let fail = true;
    const {app, p, calls, errors, send} = await lexiApp({leren_ai_consent18: 'true'}, (j, c) => fail ? {status: 500, body: {error: 'server'}} : {status: 200, body: CHAT(c.length)});
    await p.evaluate(() => lexiOpen('free')); await p.waitForTimeout(1200);
    await send('Eerste zin die mislukt.'); await p.waitForTimeout(600);
    const locked = await p.evaluate(() => { const r = document.querySelector('.lexi-host').shadowRoot; return {input: r.querySelector('input[name=draft]').disabled, error: !!r.querySelector('.error-panel'), retry: !!r.querySelector('[data-action=retry]')} });
    check('after an error: the error is shown with «Повторити», and the field is not locked', locked.error && !locked.input, locked);
    fail = false; const n0 = calls.length;
    await send('Een nieuwe zin.'); await p.waitForTimeout(600);
    const sent = calls.slice(n0), last = sent.at(-1) || {}, texts = (last.messages || []).filter(m => m.role === 'user').map(m => m.content);
    const view = await p.evaluate(() => document.querySelector('.lexi-host').shadowRoot.textContent.replace(/\s+/g, ' '));
    check('a new message is sent at once, the failed one is not sent again', sent.length === 1 && texts.includes('Een nieuwe zin.') && !texts.includes('Eerste zin die mislukt.'), texts);
    check('the conversation shows the reply and no error any more', /Goed zo/.test(view) && !(await p.evaluate(() => !!document.querySelector('.lexi-host').shadowRoot.querySelector('.error-panel'))), view.slice(-200));
    fail = true; await send('Nog een mislukte zin.'); fail = false; const n1 = calls.length;
    await p.click('.lexi-host >> [data-action=retry]'); await p.waitForTimeout(900);
    const re = calls.slice(n1).at(-1) || {}, reTexts = (re.messages || []).filter(m => m.role === 'user').map(m => m.content);
    check('«Повторити» still resends the failed message', reTexts.at(-1) === 'Nog een mislukte zin.', reTexts);
    check('no page error (error flow)', !errors.length, errors);
    await app.close();
  }
  // 4 · onboarding: a brand-new learner (no seed at all)
  {
    const {chromium} = require('playwright'), http = require('node:http'), fs = require('node:fs'), path = require('node:path'), {root} = require('./lib/local-app.cjs');
    const T = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.png': 'image/png'};
    const server = http.createServer((q, r) => { let f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (f.endsWith(path.sep)) f += 'index.html'; if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end() } r.setHeader('content-type', T[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r) });
    await new Promise(r => server.listen(0, '127.0.0.1', r)); const base = 'http://localhost:' + server.address().port + '/', b = await chromium.launch();
    const frames = [];
    for (const cpu of [1, 4]) {
      const ctx = await b.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true, serviceWorkers: 'block'}); await ctx.route(/^https?:\/\/(?!localhost)/, r => r.abort());
      const p = await ctx.newPage(), errors = []; p.on('pageerror', e => errors.push(e.message)); const cdp = await ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', {rate: cpu});
      await p.addInitScript(() => { new MutationObserver((_, o) => { if (document.querySelector('.td-start')) { o.disconnect(); requestAnimationFrame(() => { window.__firstFrame = {dialog: !!document.querySelector('dialog.td-onb[open]'), t: performance.now()} }) } }).observe(document, {subtree: true, childList: true}) });
      await p.goto(base); await p.waitForFunction(() => window.__firstFrame, null, {timeout: 20000}); await p.waitForTimeout(300);
      frames.push({cpu, ...(await p.evaluate(() => window.__firstFrame)), errors});
      // a tap where «Почати навчання» was drawn: it does not start a lesson behind the dialog and the onboarding stays
      if (cpu === 1) {
        const box = await p.evaluate(() => { const r = document.querySelector('.td-start').getBoundingClientRect(); return {x: r.x + r.width / 2, y: r.y + r.height / 2} });
        await p.touchscreen.tap(box.x, box.y); await p.waitForTimeout(500);
        const st = await p.evaluate(() => ({dialog: !!document.querySelector('dialog.td-onb[open]'), session: !!learningPath?.model?.state?.session, welcome: localStorage.getItem('leren_welcome_seen')}));
        check('a tap on «Почати навчання» never starts a lesson behind the dialog; the onboarding stays', st.dialog && !st.session && st.welcome === null, st);
      }
      await ctx.close();
    }
    for (const f of frames) check('new learner, CPU ×' + f.cpu + ': the first frame with «Почати навчання» already shows the welcome dialog', f.dialog === true && !f.errors.length, f);
    // a returning learner (seeded by the shared helper) gets no dialog
    const app = await start(); const p2 = await app.tab(); await p2.waitForTimeout(900);
    check('a returning learner gets no onboarding dialog', !(await p2.evaluate(() => !!document.querySelector('dialog[open]'))), null);
    await app.close(); await b.close(); server.close();
  }
  const failed = results.filter(r => !r[1]).length;
  console.log(`\n${results.length - failed}/${results.length} passed`);
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1) });
