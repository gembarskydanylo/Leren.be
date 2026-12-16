// QA-054 regression: the learning path must not throw when the level changes while its «intro» screen is the current
// screen and the page is then re-rendered (UI language change). Expected to FAIL on release 298
// (TypeError: Cannot read properties of null (reading 'lesson') at intro, modules/learning-path/ui.js).
'use strict';
const {chromium} = require('playwright');
const {serve, context, open} = require('../lib.cjs');
(async () => {
  const server = await serve(), browser = await chromium.launch(); const ctx = await context(browser, {}); const errors = [];
  const p = await open(ctx, server.base, errors);
  await p.evaluate(() => openLearn()); await p.waitForTimeout(400);
  await p.locator('#learningPath button').filter({hasText: 'Котра година'}).first().click(); await p.waitForTimeout(400);
  await p.locator('#learningPath button').filter({hasText: /Частина 1/}).first().click(); await p.waitForTimeout(500);
  const s1 = await p.evaluate(() => learningPath.screen);
  await p.evaluate(() => setView('toets')); await p.waitForTimeout(300);
  await p.locator('button').filter({hasText: /^A2$/}).first().click(); await p.waitForTimeout(400);
  await p.evaluate(() => changeUiLang('fr')); await p.waitForTimeout(600);
  await p.evaluate(() => openToday()); await p.waitForTimeout(500);
  const pageErrors = errors.filter(e => /PAGEERROR/.test(e));
  console.log(JSON.stringify({screenBefore: s1, pageErrors}));
  await browser.close(); server.close();
  if (s1 !== 'intro') { console.log('PRECONDITION not met (screen was ' + s1 + ')'); process.exit(2) }
  if (pageErrors.length) { console.log('FAIL: learning path threw after a level change on the intro screen'); process.exit(1) }
  console.log('PASS');
})().catch(e => { console.error(e); process.exit(1) });
