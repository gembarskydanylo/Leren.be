// Synthetic profile on localhost. No remote services or real progress.
const assert = require('node:assert/strict');
const fs = require('node:fs'), vm = require('node:vm');
const {start} = require('./lib/local-app.cjs');

(async () => {
 const app = await start();
 try {
  const page = await app.tab(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.setViewportSize({width:360,height:800});
  await page.evaluate(() => {
   curLevel='a11'; window.say=()=>{}; setView('games'); renderGamesHome();
  });
  await page.locator('[data-game="wb"]').click();
  await page.waitForSelector('.wb-art img');
  assert.equal(await page.locator('#card .g-mini').getAttribute('src'),'./img/lexi/states/thinking.webp','avoid spelling KAT above the question');
  const words = await page.evaluate(() => LerenWordBuilder.pictures);
  const base = await page.evaluate(() => LerenWordBuilder.WORDS.map(w=>w[0]));
  assert.equal(base.length,95);
  assert.equal(new Set(base.map(k=>words[k])).size,95);
  for(const k of base) assert(words[k],k);
  // Finish a real round and make sure the summary doesn't revert to the old drawings.
  for(let i=0;i<10;i++){
   const pic = page.locator('.wb-art img');
   await pic.evaluate(img=>img.decode());
   const src = await pic.getAttribute('src');
   const word = base.find(k=>words[k]===src);
   assert(word,src);
   assert.notEqual(await pic.getAttribute('alt'),word);
   for(const c of word) await page.locator('.wb-tile[aria-label="'+c+'"]:enabled').first().click({timeout:3000});
   await page.locator('.wb-result .primary').click({timeout:4000});
  }
  assert.equal(await page.locator('.wb-mini img').count(),10);
  await page.evaluate(()=>{curLevel='a12';renderGamesHome();wbStart()});
  await page.locator('.wb-art img').first().evaluate(img=>img.decode());
  assert(await page.locator('.wb-meaning').isVisible());
  await page.evaluate(()=>{curLevel='a11';renderGamesHome()});
  await page.locator('[data-game="afval"]').click();
  await page.locator('.afv-level[data-level="1"]').click();
  const target = page.locator('.afv-item-pic img');
  await target.evaluate(img=>img.decode());
  const waste = await page.evaluate(()=>LerenAfval.pictures);
  const items = await page.evaluate(()=>Object.values(LerenAfval.LEVELS).flat().map(i=>i.art));
  assert.equal(items.length,37);
  assert.deepEqual(Object.keys(waste).sort(),items.sort());
  assert.equal(new Set(Object.values(waste)).size,37);
  const env = {self:{addEventListener(){},location:{origin:'http://localhost',hostname:'localhost'}},console,URL};
  vm.runInNewContext(fs.readFileSync('sw.js','utf8')+';this.optional=APP_FILES.filter(f=>!shellFiles().includes(f))',env);
  const paths = [...new Set([...Object.values(words),...Object.values(waste)])];
  for(const path of paths) assert(env.optional.includes(path),path+' must be available offline and optional');
  await page.evaluate(async paths=>{
   for(const src of paths){
    const img=new Image();img.src=src;await img.decode();
    if(!img.naturalWidth||!img.naturalHeight)throw Error(src);
   }
  },paths);
  await target.evaluate(img=>{img.src='./missing-card.webp'});
  await page.waitForSelector('.afv-item-pic svg');
  await page.evaluate(()=>{renderGamesHome();wbStart()});
  await page.locator('.wb-art img').evaluate(img=>{img.src='./missing-card.webp'});
  await page.waitForSelector('.wb-art svg');
  assert.deepEqual(errors,[]);
  console.log('PASS 95 base words, A1.2, 10 results, 37 sorting cards, both fallbacks and '+paths.length+' optional images');
 }finally{await app.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
