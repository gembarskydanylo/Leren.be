// Low-volume public smoke only. No account, external requests or Service Worker.
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const fs=require('node:fs/promises');
const origin='https://lerenbe.com';
(async()=>{
 const browser=await chromium.launch();
 try {
  const ctx=await browser.newContext({serviceWorkers:'block',viewport:{width:390,height:844},hasTouch:true});
  await ctx.route('**/*',r=>new URL(r.request().url()).origin===origin&&r.request().method()==='GET'?r.continue():r.abort());
  await ctx.addInitScript(()=>Object.assign(localStorage,{leren_release_seen:'"298"',poly_ui:'uk',leren_welcome_seen:'true',leren_tour_done:'true',leren_level_asked:'1',leren_onboarding_language_v1:'1',leren_start_known_v1:'"zero"',leren_profile_v1:'{"v":1,"namePrompt":"done","source":"existing"}'}));
  const page=await ctx.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(origin+'/',{waitUntil:'domcontentloaded'});
  await page.locator('#modeButtons [data-tab=learn]').click();
  const tiles=page.locator('.fh-topic-grid .fh-topic');
  await tiles.first().waitFor();
  assert.equal(await page.evaluate(()=>RELEASE_VERSION),process.env.QA_RELEASE||'298');
  const first=await tiles.first().locator('.fh-topic-picture img').evaluate(async i=>{await i.decode();return i.currentSrc});
  assert.match(first,/\/topics\/scenes\//);
  await tiles.first().click();
  await page.locator('.fh-lesson-row').first().waitFor();
  console.log(JSON.stringify({version:await page.evaluate(()=>RELEASE_VERSION),first,lessons:await page.locator('.fh-lesson-row').count(),errors}));
  assert.deepEqual(errors,[]);
  if(process.env.QA_SCREENSHOT)await page.screenshot({path:process.env.QA_SCREENSHOT});
  for(const [url,file] of [['app.js?v=298','app.js'],['sw.js','sw.js'],['modules/audio-manager/audio.js?v=298','modules/audio-manager/audio.js']]){
   const res=await ctx.request.get(origin+'/'+url);
   assert(res.ok(),url);
   assert((await res.body()).equals(await fs.readFile(file)),url+' exact release bytes');
  }
  console.log('PASS production: app, worker and audio manager match checkout');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
