const assert=require('node:assert/strict');
const {start}=require('./lib/local-app.cjs');
(async()=>{
 const app=await start();
 try{
  const p=await app.tab();
  p.setDefaultTimeout(5000);
  await p.evaluate(()=>{
   LerenAudio.set('autoAudio',false);LerenAudio.set('advance','manual');
   learningPath.start();
   const m=learningPath.model;m.begin(LerenLearningPath.catalog(DATA,LerenCurriculum).lessons.find(l=>l.ids.includes('b_pf_werken')).id);learningPath.refresh();
   window.__calls=[];
   window.say=(text,b)=>{window.__calls.push([text,LerenAudio.prefs.rate]);updateSpeechState(true,b)};
  });
  const speed=p.locator('.fl-rate');
  await speed.selectOption('0.7');await p.locator('.fl-replay').click();
  await speed.selectOption('0.85');await speed.selectOption('1');
  assert.deepEqual(await p.evaluate(()=>window.__calls),[.7,.7,.85,1].map(n=>['ik heb gewerkt',n]));
  assert.equal(await p.locator('.fh-say').getAttribute('aria-busy'),'true');
  await p.evaluate(()=>updateSpeechState(false));assert.equal(await p.locator('.is-speaking').count(),0);
  const voices=await p.evaluate(()=>{
   speechVoices=[{name:'Maarten',lang:'nl-BE'},{name:'Ellen',lang:'nl-BE'}];
   const pick=s=>{const u={pitch:1};pickVoice(u,'nl',s);return [u.voice.name,u.pitch]};
   const pair=[pick('A'),pick('B')];speechVoices.pop();
   const sample='TEST-voice';for(const sex of ['m','f'])audioSets[sex].add(audioHash(sample));
   return [pair,[pick('A'),pick('B')],['A','B'].map(s=>recordedClip(sample,s))];
  });
  assert.notEqual(voices[0][0][0],voices[0][1][0]);assert.notEqual(voices[1][0][1],voices[1][1][1]);
  assert(voices[2].every(Boolean));assert.notEqual(...voices[2]);
  for(const [width,height] of [[320,568],[360,720],[390,745],[412,844]]){
   await p.setViewportSize({width,height});
   for(const phase of [1,2])for(const index of [0,2]){
    await p.evaluate(([phase,index])=>{const m=learningPath.model,s=m.state.session;s.phase=phase;s.index=index;m.save();learningPath.refresh()},[phase,index]);
    const choices=p.locator('.fl-question .lp-options button');
    assert.equal(await choices.count(),4);
    const last=await choices.last().boundingBox();
    assert(last.height>=48&&last.y+last.height<=height&&last.y+last.height>height*.7,JSON.stringify({width,height,phase,index,last}));
    assert.equal(await p.locator('.fl-question .fl-lexi').count(),index===0?1:0);
    if(phase===2)assert.equal(await p.locator('.fl-audio').count(),0,'no audio hint before translation');
   }
  }
  for(const ok of [false,true]){
   await p.evaluate(ok=>{const word=learningPath.model.current().nl;[...document.querySelectorAll('.lp-options button')].find(x=>(x.textContent===word)===ok).click()},ok);
   const answer=p.locator('.fl-answer');
   assert.equal(await answer.evaluate(x=>getComputedStyle(x).animationName),ok?'lb-rise':'lb-nudge');
   await p.emulateMedia({reducedMotion:'reduce'});assert.equal(await answer.evaluate(x=>getComputedStyle(x).animationName),'none');
   await p.emulateMedia({reducedMotion:'no-preference'});await p.locator('.fl-actions .lp-primary').click();
  }
  console.log('PASS voice selection, pitch fallback, recordings, rate, replay, busy state, 16 layouts, feedback and reduced motion');
 }finally{await app.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
