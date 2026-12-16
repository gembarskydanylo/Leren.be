// Local Chromium, synthetic player, no microphone or external requests.
const assert=require('node:assert/strict');
const {start}=require('./lib/local-app.cjs');
(async()=>{
 const app=await start();
 try{
  const p=await app.tab(),errors=[];
  p.setDefaultTimeout(5000);p.on('pageerror',e=>errors.push(e.message));
  await p.evaluate(()=>{setView('games');renderGamesHome()});
  const games=await p.evaluate(()=>GAMES.map(([id])=>id));
  for(const id of games){
   const meta=await p.evaluate(async id=>{
    const card=gHead(id,id,'Test');gBar(.5);
    const art=card.querySelector('.g-mini');await art.decode();
    return [art.naturalWidth,card.querySelector('.g-center small').textContent,card.querySelector('progress').value];
   },id);
   assert(meta[0]>0);assert.match(meta[1],/≈ \d+ хв/);assert.equal(meta[2],50);
  }
  await p.evaluate(()=>{curLevel='a12';renderGamesHome()});
  await p.locator('[data-game=rp]').click();
  await p.locator('.g-voice').click();
  assert.equal(await p.evaluate(()=>gameVoiceOff()),true);
  await p.evaluate(()=>rpStart(DIALOGUES.find(d=>d.id==='course_holiday'),'B',1));
  const options=p.locator('#card>.g-list .opt');
  const reply=()=>p.evaluate(()=>{
   const t=gState.d.lines[gState.i][1];
   [...document.querySelectorAll('#card>.g-list .opt')].find(x=>x.textContent===t).click();
  });
  await reply();await p.waitForFunction(()=>gState.log.length>=3);
  assert.equal(await p.locator('.rp-thread .g-bub').count(),3);
  const avatars=await p.locator('.rp-avatar').evaluateAll(async a=>{await Promise.all(a.map(i=>i.decode()));return a.map(i=>i.src)});
  assert.equal(new Set(avatars).size,2);
  await p.locator('.rp-translation').click();
  assert.equal(await p.locator('.rp-thread em:visible').count(),0);
  assert(await p.locator('.g-turn').isVisible());
  await reply();await p.waitForFunction(()=>gState.log.length>=5);
  assert.equal(await p.locator('.rp-thread em:visible').count(),0);
  await p.locator('.rp-translation').click();
  assert.equal(await p.locator('.rp-thread em:visible').count(),5);
  for(const [width,height] of [[320,568],[360,720],[390,745],[412,844],[768,1024],[1440,900]]){
   await p.setViewportSize({width,height});
   await p.waitForFunction(()=>{const e=document.querySelector('.rp-thread');return e.scrollHeight-e.scrollTop-e.clientHeight<2});
   const chat=await p.locator('.rp-thread').boundingBox(),first=await options.first().boundingBox(),list=await p.locator('#card>.g-list').boundingBox();
   assert(chat.y+chat.height<=first.y&&list.y+list.height<=height&&list.y+list.height>=height-40,JSON.stringify({width,chat,first,list}));
   assert(await p.evaluate(()=>document.querySelector('#card').scrollWidth<=document.querySelector('#card').clientWidth+1));
  }
  await p.locator('.g-voice').click();
  await p.evaluate(()=>{window.say=(t,b)=>updateSpeechState(true,b)});
  await p.locator('.rp-thread button').last().click();
  assert.equal(await p.locator('.rp-thread .is-speaking[aria-busy=true]').count(),1);
  await p.locator('.rp-thread button').first().click();
  assert.equal(await p.locator('.rp-thread .is-speaking').count(),1);
  await p.locator('.g-back').click();await p.waitForSelector('[data-game=rp]');
  assert.deepEqual(errors,[]);console.log('PASS',games.length,'game headers, avatar pair, mute, translations, 6 reply layouts, active line and exit');
 }finally{await app.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
