const assert=require('node:assert/strict');
const {start}=require('../../lib/local-app.cjs');

(async()=>{
 const s=await start({leren_ai_consent18:'true',leren_auto_speech:'false',leren_audio_prefs:'{"advance":"manual","answerSounds":false}'});
 try{
  await s.ctx.route('**/qa-mock-ai/',r=>r.fulfill({json:{reply:'Goed zo!',translation:'Добре!',correction:null}}));
  const p=await s.tab(), c=await s.ctx.newCDPSession(p), errors=[];
  await p.evaluate(base=>localStorage.setItem('leren_ai_endpoint',JSON.stringify(base+'qa-mock-ai/')),s.base);
  await p.reload();
  p.on('pageerror',e=>errors.push(e.message));
  const size=async()=>{
   await c.send('HeapProfiler.collectGarbage');
   const dom=await c.send('Memory.getDOMCounters');
   const heap=await c.send('Runtime.getHeapUsage');
   return {...dom,heap:heap.usedSize};
  };
  const measure=()=>p.evaluate(()=>({hosts:document.querySelectorAll('.lexi-host').length,uniquePassed:Object.keys(learningPath.model.state.completed).length,score}));
  let cards=0,screens=0,lexis=0,lessons=0;
  let seed=298054;
  const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};
  for(let n=0;n<100;n++){
   await p.evaluate(()=>{setView('path');if(!learningPath.startFirst())throw Error('lesson did not start')});
   const root=p.locator('#learningPath');
   const primary=root.locator('.lp-primary:visible').last(), options=root.locator('.lp-options button:visible');
   for(let i=0;i<42;i++){
    const state=await root.evaluate(r=>({result:!!r.querySelector('.lp-result,.td-step-done,.td-result'),finished:r.querySelector('[data-action=retry-lesson]')!==null,saveFailure:!!r.querySelector('.lp-save-failed'),index:learningPath.model.state.session?.index,phase:learningPath.model.state.session?.phase}));
    if(state.result||state.finished){lessons++;break}
    assert(!state.saveFailure);
    const count=await options.count();
    if(count){
     const ans=options.nth(random()%count);
     if(await ans.isEnabled())await ans.evaluate(b=>b.click());else await primary.evaluate(b=>b.click());
    }else if(await primary.isVisible())await primary.evaluate(b=>b.click());else break;
    const pos=await p.evaluate(()=>({index:learningPath.model.state.session?.index,phase:learningPath.model.state.session?.phase}));
    if(pos.index!==state.index||pos.phase!==state.phase)cards++;
   }
   for(const v of ['games','progress','dict','lesson','path']){
    await p.evaluate(v=>setView(v),v);
    screens++;
   }
   await p.evaluate(()=>lexiOpen('free',{}));
   await p.locator('.lexi-host >> .ai-chat-card').waitFor({state:'attached',timeout:10000});
   await p.evaluate(()=>lexiClose());lexis++;
   if(n===0||n%20===19) console.log(JSON.stringify({n:n+1,cards,screens,lexis,lessons,errors:errors.slice(0,5),...await size(),...await measure()}));
  }
  assert.deepEqual(errors,[]);
  assert.equal(lexis,100);
  assert(cards>=1000,'observed 1,000 card transitions');
  assert.equal(lessons,100,'100 lesson results');
  console.log('PASS: '+cards+' card transitions; '+screens+' screens; '+lexis+' Lexi cycles; '+lessons+' lesson results');
 }finally{await s.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
