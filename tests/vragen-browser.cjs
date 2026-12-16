const assert=require('node:assert/strict');
const {start}=require('./lib/local-app.cjs');
const questions=['waar werkt Noor','wie wacht buiten','waar woon je','wat is dat','hoe heet je','wie zit beneden','wanneer vertrek je','waar staat Sara','wat koopt hij','wanneer verhuizen jullie','welke_taal leren jullie','wie woont in Leuven','wat drinken de buren','wanneer is ze jarig','hoe reis je'];
const answers=['in de keuken werkt Noor','Amir wacht buiten','ik woon in Mechelen','dat is een fiets','ik heet Lina','Omar zit beneden','ik vertrek op vrijdag','Sara staat bij de halte','hij koopt een brood','we verhuizen in juni','wij leren Frans','Emma woont in Leuven','de buren drinken koffie','ze is in mei jarig','ik reis met de trein'];
(async()=>{
 const a=await start();
 try{
  const p=await a.tab(),errors=[];p.setDefaultTimeout(4000);p.on('pageerror',e=>errors.push(e.message));
  const shot=async name=>{if(process.env.VRAAG_SHOTS)await p.screenshot({path:process.env.VRAAG_SHOTS+'/'+name+'.png',fullPage:true})};
  const state=()=>p.evaluate(()=>JSON.stringify(learningPath.model.state));
  await p.click('#learningPath [data-action=learn]');await p.click('.vq-entry');
  const before=await state();
  await shot('rules');
  for(const [mode,items] of [questions,answers].entries()){
   const check=p.locator('.vq > .lp-primary');
   await p.locator('.vq > button').nth(mode).click();
   for(const [n,text] of items.entries()){
    await p.setViewportSize({width:[390,320,412,768,1440][n%5],height:780});
    assert.equal(await p.locator('.vq-prompt u').count(),1-mode);
    assert(await check.isDisabled());
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    if(n===0)await shot(mode?'answer':'question');
    const fill=async words=>p.evaluate(words=>{
     for(const word of words){
      const b=Array.from(document.querySelectorAll('.vq-bank button:enabled')).find(b=>b.textContent===word.replace('_',' '));
      if(!b)throw Error('Missing '+word);b.click();
     }
    },words);
    if(!n){
     await p.locator('.vq-bank button').first().click();await p.click('.vq-line button');
     await fill(text.split(' ').reverse());await check.click();
     assert(await check.isDisabled());assert.match(await p.innerText('.vq-feedback'),/Спробувати/);
    }
    await fill(text.split(' '));await check.click();
    assert.match(await p.innerText('.vq-feedback'),/Правильно/);await check.click();
   }
   assert.match(await p.innerText('.vq'),/14 \/ 15/);
   await p.click('.fl-exit');await p.click('.vq-entry');
  }
  assert.equal(await state(),before);assert.deepEqual(errors,[]);
  await p.click('.fl-exit');await p.locator('.fh-topic-grid button').first().click();await p.click('.vq-entry');await p.click('.fl-exit');
  assert(await p.locator('.fh-lesson-list').isVisible());
  console.log('PASS 15 questions, 15 answers, inversion, wrong order, retry, scoring, exit, curriculum unchanged');
 }finally{await a.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
