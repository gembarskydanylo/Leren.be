// TEST-054 · profile F on a real site: every interface language (uk / en / fr / ar) × every live course (nl / en / fr) from a
// clean profile — first-run dialog, «skip and start», first card, exit to home. Records screenshots, visible text that is in
// the wrong script for the interface language (Cyrillic in en / fr / ar, Latin-only sentences in ar), RTL, sideways scroll
// and page errors. AI Worker and Firestore requests are aborted. Usage: node tests/qa054/prod-languages.cjs [base] [outdir]
const fs = require('node:fs'), path = require('node:path'), {chromium} = require('playwright');
const BASE = process.argv[2] || 'https://lerenbe.com/', OUT = process.argv[3] || 'qa054-langs';
fs.mkdirSync(OUT, {recursive: true});
const UI = {uk: 'Українська', en: 'English', fr: 'Français', ar: 'العربية'};
(async () => {
  const b = await chromium.launch(), rows = [];
  for (const ui of Object.keys(UI)) for (const course of [0, 1, 2]) {
    const ctx = await b.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true, locale: ui === 'uk' ? 'uk-UA' : ui});
    await ctx.route(/workers\.dev|firestore\.googleapis\.com|cloudflareinsights/, r => r.abort());
    const p = await ctx.newPage(), errors = [];
    p.on('pageerror', e => errors.push(e.message));
    const tag = `${ui}-c${course}`, row = {ui, course, errors};
    try {
      await p.goto(BASE, {waitUntil: 'domcontentloaded', timeout: 90000});
      await p.waitForSelector('dialog.td-onb[open]', {timeout: 30000});
      const d = p.locator('dialog.td-onb[open]');
      const sel = d.locator('select'); if (await sel.count()) { const opts = await sel.locator('option').allTextContents(); row.uiOptions = opts; await sel.selectOption({label: UI[ui]}).catch(async () => { await sel.selectOption(ui) }) }
      await p.waitForTimeout(600);
      const courseBtns = d.locator('.td-course, [data-course], button').filter({hasText: /A1|1\.1|Бета|Beta|Bêta|تجريبي/});
      row.courseButtons = await courseBtns.allTextContents();
      if (await courseBtns.count() > course) await courseBtns.nth(course).click();
      await p.waitForTimeout(500);
      row.dialogText = (await d.innerText()).replace(/\s+/g, ' ').slice(0, 400);
      row.dir = await p.evaluate(() => document.documentElement.dir || getComputedStyle(document.documentElement).direction);
      await p.screenshot({path: path.join(OUT, tag + '-1-onb.png')});
      await d.locator('.td-link').last().click(); // «skip and start a lesson»
      await p.waitForTimeout(3500);
      await p.screenshot({path: path.join(OUT, tag + '-2-first.png')});
      row.firstScreen = await p.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 600));
      row.overflowX = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      // leave the lesson / course to the home screen
      const x = p.locator('.lp-exit, .fl-exit, .cp-close, [aria-label*="Вийти"], [aria-label*="Exit"], [aria-label*="Quitter"], [aria-label*="خروج"], [aria-label*="Close"], [aria-label*="Fermer"]').first();
      if (await x.count()) { await x.click().catch(() => {}); await p.waitForTimeout(1500) }
      await p.screenshot({path: path.join(OUT, tag + '-3-home.png')});
      const home = await p.evaluate(() => { const vis = e => e.offsetParent !== null; return [...document.querySelectorAll('h1,h2,h3,button,a,p,span,label,small,strong')].filter(e => vis(e) && e.children.length === 0).map(e => e.innerText.trim()).filter(Boolean) });
      row.home = home.slice(0, 60);
      const cyr = s => /[Ѐ-ӿ]/.test(s), arab = s => /[؀-ۿ]/.test(s);
      if (ui !== 'uk') row.cyrillic = home.filter(cyr).slice(0, 20);
      if (ui === 'ar') row.latinOnly = home.filter(s => !arab(s) && /[a-zA-Z]{4,}\s+[a-zA-Z]{3,}/.test(s)).slice(0, 20);
      row.homeOverflowX = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      row.lang = await p.evaluate(() => ({ui: typeof uiLang !== 'undefined' ? uiLang : null, target: typeof targetLang !== 'undefined' ? targetLang : null, dir: document.documentElement.dir}));
    } catch (e) { row.fail = String(e).slice(0, 300) }
    rows.push(row); console.log(tag, JSON.stringify({lang: row.lang, cyr: row.cyrillic, lat: row.latinOnly, ox: row.overflowX, hox: row.homeOverflowX, err: errors, fail: row.fail}));
    await ctx.close();
  }
  fs.writeFileSync(path.join(OUT, 'languages.json'), JSON.stringify(rows, null, 1));
  await b.close();
})().catch(e => { console.error(e); process.exit(1) });
