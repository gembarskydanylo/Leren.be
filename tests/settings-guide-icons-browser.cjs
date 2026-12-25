// 311 · Found by a test before Google Play (Chromium, emulated phone, synthetic learner): a list lay over the text in the settings, the guide named the
// sections of an old menu and its button stuck out, and offline (or without our picture) an emoji became a broken image or a blue book.
const assert = require('node:assert/strict'), {start} = require('./lib/local-app.cjs');
(async () => {
 const app = await start(), errors = [];
 const one = async lang => { const p = await app.tab(); p.on('pageerror', e => errors.push(lang + ' ' + e.message)); await p.evaluate(l => { const s = document.getElementById('uiLangPicker'); s.value = l; s.dispatchEvent(new Event('change', {bubbles: true})) }, lang); await p.waitForFunction(l => uiLang === l, lang);
  for (const width of [320, 360, 390]) { await p.setViewportSize({width, height: 780}); await p.evaluate(() => openSheet('settingsSheet')); await p.waitForTimeout(350);
   const r = await p.evaluate(() => [...document.querySelectorAll('#settingsSheet .set-row')].filter(x => x.getClientRects().length).flatMap(row => { const l = row.querySelector('.set-l'), t = l && [...l.childNodes].flatMap(n => { const g = document.createRange(); g.selectNodeContents(n); return [...g.getClientRects()] }), out = []; for (const c of row.querySelectorAll('select,button')) { if (l?.contains(c) || !c.getClientRects().length) continue; const b = c.getBoundingClientRect(); if ((t || []).some(a => a.width && a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1)) out.push(row.textContent.trim().slice(0, 30) + ' under ' + (c.id || c.className)); if (b.right > row.getBoundingClientRect().right + 1) out.push('sticks out: ' + (c.id || c.className)) } return out }));
   assert.deepEqual(r, [], lang + ' settings ' + width); if (process.env.SHOTS && width === 360) await p.screenshot({path: process.env.SHOTS + '/set-' + lang + '.png'}); await p.evaluate(() => closeSheet('settingsSheet')) }
  await p.setViewportSize({width: 360, height: 780}); const dock = await p.$$eval('#modeButtons [data-tab], #modeButtons [data-dock]', b => b.filter(x => x.getClientRects().length).map(x => x.textContent.trim())); assert.equal(dock.length, 5, 'five sections ' + dock);
  await p.evaluate(() => startTour()); let seen = 0;
  for (let i = 0; i < 12; i++) { await p.waitForTimeout(320); const r = await p.evaluate(() => { const c = document.querySelector('.tour-card'); return c && {over: c.scrollWidth - c.clientWidth, out: [...c.querySelectorAll('button')].filter(b => b.getBoundingClientRect().right > c.getBoundingClientRect().right - 4 || b.getBoundingClientRect().left < c.getBoundingClientRect().left + 4).map(b => b.textContent), names: [...c.querySelectorAll('p b')].map(b => b.textContent), text: c.innerText} }); if (!r) break;
   assert(r.over <= 0 && !r.out.length, lang + ' guide step ' + (i + 1) + ': ' + JSON.stringify(r.out)); assert.doesNotMatch(r.text, /1000/); if (r.names.length === 5 && r.names.includes('Lexi')) { seen++; assert.deepEqual(r.names, dock, lang + ': the guide names the sections as the menu does') }
   await p.locator('.tour-card .btn.primary').last().click() } assert.equal(seen, 1, lang + ': the step about the sections'); await p.close() };
 try {
  await Promise.all([one('uk'), one('en')]); await Promise.all([one('fr'), one('ar')]);
  const p = await app.tab(); await p.route('**/img/emoji/**', r => r.abort('internetdisconnected'));
  const r = await p.evaluate(async () => { const d = document.createElement('div'); d.textContent = '⭐ +25 · 🏅 · ⚙ · 🎛'; document.body.append(d); await new Promise(r => setTimeout(r, 700)); return {text: d.textContent, broken: [...d.querySelectorAll('img')].filter(i => i.complete && !i.naturalWidth).length, book: d.innerHTML.includes('animal-11')} });
  assert.equal(r.broken, 0, 'no broken image'); assert.equal(r.book, false); for (const e of ['⭐', '🏅', '⚙']) assert(r.text.includes(e), e + ' stays readable: ' + r.text); await p.close();
  assert.deepEqual(errors, []); console.log('PASS: settings rows at 320–390 px and the guide in four languages; the guide names the menu’s own sections; an emoji without its picture stays an emoji');
 } finally { await app.close() }
})().catch(e => { console.error(e); process.exitCode = 1 });
