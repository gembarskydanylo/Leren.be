// 304 (owner, 22 Dec 2026): Lexi is the only guide everywhere — «Een dag in België», «Kamer», rewards, exams, texts. Peter and Dafna are
// not shown by name or picture; their recordings stay (the male voice is Lexi's default). Old saved characters change nothing.
// People inside Dutch dialogues («Chat: Eric en Peter», «met Pieter») are ordinary names and stay. Run: node tests/lexi-only-guide-browser.cjs
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const {start} = require('./lib/local-app.cjs');
const NAME = /Пітер|Peter|Pieter|بيتر|Дафн|Dafna|دافنا/, root = path.join(__dirname, '..');
for (const f of ['modules/kamer/game.js', 'modules/companion/ui.js', 'modules/focused-home/ui.js', 'modules/rewards/ui.js', 'modules/home-showcase/ui.js', 'modules/exam/exam11.js', 'modules/exam/exam12.js', 'modules/learning-path/ui.js', 'manifest.webmanifest', 'store/store-listing.md'])
 assert.doesNotMatch(fs.readFileSync(path.join(root, f), 'utf8').replace(/\\u([0-9a-f]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16))), NAME, f);
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8'); for (const m of ['greeting', 'correct', 'thinking', 'support']) assert(sw.includes(`"./img/lexi/states/${m}.webp"`), m + ' picture offline');
(async () => {
 const a = await start(); let scenes = 0;
 try {
  for (const [ui, old] of [['uk', '"peter"'], ['en', '"dafna"'], ['fr', '"lotte"'], ['ar', '"peter"']]) {
   const p = await a.tab(), errors = []; p.on('pageerror', e => errors.push(e.message));
   await p.evaluate(([l, c]) => { localStorage.setItem('poly_ui', l); localStorage.setItem('leren_char', c); localStorage.removeItem('leren_rec_voice'); localStorage.setItem('leren_voice_migrated', 'true') }, [ui, old]);
   await p.reload(); await p.waitForFunction(() => typeof learningPath !== 'undefined' && learningPath?.model && window.LerenKamer);
   const see = async tag => { const v = await p.evaluate(() => { const c = document.querySelector('#card'); return {text: c.innerText + ' ' + [...c.querySelectorAll('[alt],[aria-label],[title]')].map(e => [e.alt, e.ariaLabel, e.title].join(' ')).join(' '), img: [...c.querySelectorAll('img')].map(i => i.getAttribute('src')).join(' ')} });
    assert.doesNotMatch(v.text, NAME, ui + ' ' + tag); assert.doesNotMatch(v.img, /img\/chars\//, ui + ' ' + tag + ': no old portrait'); return v };
   await p.evaluate(() => { setView('games'); gameStart('story')() }); const map = await see('story map'); assert.match(map.text, /Lexi/); assert.match(map.img, /lexi\/states\/greeting/);
   for (const id of await p.evaluate(() => SCENES.map(s => s.id))) { await p.evaluate(id => storyStart(SCENES.find(s => s.id === id)), id); await see('scene ' + id); scenes++ }
   // every guide line and right answer is recorded in the male voice: Lexi keeps it, no silent switch to the phone's voice
   const miss = await p.evaluate(async () => { await new Promise(r => setTimeout(r, 300)); return SCENES.flatMap(s => cxDeep(s.turns).flatMap(t => [t[0], ...t[3].filter(o => o[1]).map(o => o[0])])).filter(t => !recordedClip(t)) });
   assert.deepEqual(miss, [], ui + ': lines without a recording'); assert.equal(await p.evaluate(() => { try { return JSON.parse(localStorage.getItem('leren_rec_voice') || '"m"') } catch { return 'm' } }), 'm');
   for (const [lv, g] of [['a11', 'kamer1'], ['a21', 'kamer']]) { await p.evaluate(([l, g]) => { curLevel = l; setView('games'); renderGamesHome(); document.querySelector('[data-game="' + g + '"]').click() }, [lv, g]); await p.waitForSelector('.k-avatar[src*="lexi/states"]'); const k = await see(g), all = await p.evaluate(() => document.body.innerText); assert.match(all, /Lexi/); assert.doesNotMatch(all, NAME, ui + ' ' + g + ' header'); if (g === 'kamer') { await p.locator('.k-big').first().click(); await p.waitForTimeout(300); assert.doesNotMatch(await p.evaluate(() => document.body.innerText), NAME); } }
   const texts = await p.evaluate(() => JSON.stringify([aiU(), stU(), LerenCompanion.tr(uiLang)])); assert.doesNotMatch(texts, NAME, ui + ' texts');
   assert.deepEqual(errors, []); await p.close();
  }
  console.log('PASS: Lexi is the only guide — 4 languages, ' + scenes + ' scenes, both rooms, no Peter / Dafna in names or pictures, all story lines keep their recording, old saved characters ignored');
 } finally { await a.close() }
})().catch(e => { console.error(e); process.exit(1) });
