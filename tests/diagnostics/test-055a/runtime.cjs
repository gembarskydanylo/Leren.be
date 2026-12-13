const assert=require('node:assert/strict');
const fs=require('node:fs');
const {start}=require('../../lib/local-app.cjs');
const mode=process.argv[2]||'inspect';
(async()=>{
 const s=await start();
 try {
  const page=await s.tab();
  if(mode==='lazy-css'){
   let online=false,requests=0;
   const fault=process.argv[3]||'503';
   await page.route(/\/modules\/course-player\/style\.css/,async r=>{
    requests++;
    if(online)return r.continue();
    if(fault==='timeout'){await new Promise(resolve=>setTimeout(resolve,4500));return r.abort().catch(()=>{})}
    if(fault==='offline'||fault==='cut')return r.abort(fault==='offline'?'internetdisconnected':'connectionreset');
    if(fault==='html')return r.fulfill({contentType:'text/html',body:'<title>Unavailable</title>'});
    if(fault==='empty')return r.fulfill({contentType:'text/css',body:''});
    return r.fulfill({status:Number(fault),body:''});
   });
   const before=await page.evaluate(()=>LerenLazy.style('course-player'));
   online=true;
   if(fault==='offline')await page.evaluate(()=>dispatchEvent(new Event('online')));
   await page.waitForFunction(()=>LerenLazy.ready('course-player'));
   const after=await page.evaluate(()=>LerenLazy.style('course-player'));
   console.log(JSON.stringify({before,after,requests,recovered:await page.locator('link[data-lazy=course-player]').evaluate(e=>!!e.sheet&&!!e.sheet.cssRules.length)}));
   assert.equal(before,false);
   assert.equal(after,true,'try again when the connection recovers');
  } else if(mode==='stale-audio'){
   // Capture the speech boundary, leaving the real deferred manifest logic in place.
   const observed=await page.evaluate(async()=>{
    let loaded;
    audioManifestDone=false;
    audioManifestP=new Promise(r=>loaded=r);
    const calls=[],play=LerenAudio.play;
    LerenAudio.play=(text,opts)=>{calls.push({text,lang:opts.lang});return Promise.resolve('ended')};
    try{
     setView('lesson');
     const transitions=[
      ()=>setView('games'), ()=>newRound(), ()=>nextQuestion(), ()=>switchCourse(curLevel==='a11'?'a12':'a11'),
      ()=>changeUiLang('fr'), ()=>LerenAudio.set('autoAudio',false), ()=>LerenAudio.mic(true),
      ()=>lexiClose(true)
     ];
     for(const [i,transition] of transitions.entries()){
      if(i===7){sessionStorage.setItem('leren_lexi_demo','1');await lexiMount('free',{})}
      audioManifestDone=false;audioManifestP=new Promise(r=>loaded=r);
      const old=say('de afspraak',null,null,1,true);
      transition();loaded();await old;
      LerenAudio.mic(false);LerenAudio.set('autoAudio',true);
     }
     return calls;
    }finally{LerenAudio.play=play}
   });
   console.log(JSON.stringify({afterNavigation:observed}));
   assert(!observed.some(x=>x.text==='de afspraak'),'a retired screen passed its clip to playback after the manifest resolved');
  } else if(mode==='mic-local'){
   const observed=await page.evaluate(async()=>{
    const k='leren_lexi_mic_v1';
    localStorage.setItem(k,JSON.stringify({chat:'explain',ask:'target'}));
    const previous=localStorage.getItem(k);
    const legacy=await LerenMerge.buildBackup({[k]:'{"chat":"target"}',leren_goal_min:'15'});
    const restored=await backupRestore(JSON.stringify(legacy));
    return {snapshot:Object.hasOwn(syncSnapshot(),k),backup:JSON.stringify(await backupData()).includes(k),
     restored:restored.ok,keptPreference:localStorage.getItem(k)===previous,goal:localStorage.getItem('leren_goal_min')};
   });
   console.log(JSON.stringify(observed));
   assert.deepEqual(observed,{snapshot:false,backup:false,restored:true,keptPreference:true,goal:'15'},'device-only microphone preference must be absent');
  } else if(mode==='recorded-audio'){
   // Route an actual bundled clip with its real MIME, using Chromium's media element.
   const file='audio/nl/pronunciation-v105/7dc692a9.m4a';
   await page.route('**/__054b_audio.m4a',r=>r.fulfill({contentType:'audio/mp4',body:fs.readFileSync(file)}));
   await page.evaluate(()=>{
    const button=document.createElement('button');button.textContent='Audio probe';button.id='qaAudio';
    document.body.prepend(button);button.onclick=()=>{
     window.qaStates=[];
     LerenAudio.configure({recorded:()=>'/__054b_audio.m4a'});
     LerenAudio.subscribe(s=>qaStates.push({state:s.status,time:performance.now()}));
     LerenAudio.play('hallo',{lang:'nl'}).then(h=>window.qaAudioResult=h);
    };
   });
   await page.locator('#qaAudio').click();
   await page.waitForFunction(()=>window.qaAudioResult,undefined,{timeout:10000});
   const r=await page.evaluate(()=>({states:window.qaStates,result:window.qaAudioResult}));
   console.log(JSON.stringify(r));assert.equal(r.result,'ended');assert(r.states.some(x=>x.state==='playing'));
  } else {
   const info=await page.evaluate(()=>[typeof indexedDB,typeof setView,typeof lexiOpen,document.documentElement.dir]);
   console.log(info);
  }
 } finally {await s.close()}
})().catch(err=>{console.error(err.message);process.exitCode=1});
