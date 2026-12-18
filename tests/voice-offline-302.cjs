// Offline immediately after install, without an extra online reload to prime audio manifests.
const {start}=require('./lib/local-app.cjs');
const assert=require('node:assert/strict');
const map=require('./lib/voice-variants-302.json');
(async()=>{let a=await start();try{
 await a.tab();
 const ctx=await a.browser.newContext({storageState:await a.ctx.storageState(),viewport:{width:390,height:844}});
 await ctx.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
 const p=await ctx.newPage();p.setDefaultTimeout(45000);await p.goto(a.base);
 await p.waitForFunction(()=>navigator.serviceWorker.controller);
 await ctx.setOffline(true);
 await p.reload({waitUntil:'domcontentloaded'});
 await p.waitForFunction(()=>window.LerenPictureCheck && DATA.bwstation);
 const result=await p.evaluate(async rows=>{
  await loadAudioManifest();let count=0;
  for(const [key,text] of Object.entries(rows))for(const speaker of ['A','B']){
    const url=recordedClip(text,speaker),expected='audio/'+(speaker==='A'?'nl':'nl-f')+'/pronunciation-v302/'+key+'.m4a';
    if(url!==expected)throw Error('Incorrect offline source: '+url+' expected '+expected);
    const r=await fetch(url,{headers:{Range:'bytes=0-127'}});
    if(r.status!==206||(await r.arrayBuffer()).byteLength!==128)throw Error('Range '+r.status);
    count++;
  }
  return {count,week:document.querySelectorAll('.td-days li').length};
 },map);
 assert.deepEqual(result,{count:28,week:7});
 console.log('PASS first offline reload, both voices and 28 partial media responses');
}finally{await a.close()}})().catch(e=>{console.error(e);process.exitCode=1})
