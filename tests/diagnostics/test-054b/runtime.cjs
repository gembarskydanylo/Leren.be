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
   await page.route(/\/modules\/course-player\/style\.css/,r=>{requests++;return online?r.continue():r.fulfill({status:503,body:''})});
   const before=await page.evaluate(()=>LerenLazy.style('course-player'));
   online=true;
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
     const old=say('de afspraak',null,null,1,true);
     setView('games');
     loaded();
     await old;
     return calls;
    }finally{LerenAudio.play=play}
   });
   console.log(JSON.stringify({afterNavigation:observed}));
   assert(!observed.some(x=>x.text==='de afspraak'),'a retired screen passed its clip to playback after the manifest resolved');
  } else if(mode==='mic-local'){
   const observed=await page.evaluate(async()=>{
    const k='leren_lexi_mic_v1';
    localStorage.setItem(k,JSON.stringify({chat:'explain',ask:'target'}));
    return {snapshot:Object.hasOwn(syncSnapshot(),k),backup:JSON.stringify(await backupData()).includes(k)};
   });
   console.log(JSON.stringify(observed));
   assert.deepEqual(observed,{snapshot:false,backup:false},'device-only microphone preference must be absent');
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
