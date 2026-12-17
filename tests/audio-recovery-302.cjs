const {start}=require('./lib/local-app.cjs');
const assert=require('node:assert/strict');
(async()=>{
 const a=await start();
 try{
  const p=await a.tab();
  const outcome=await p.evaluate(async()=>{
   await loadAudioManifest();
   const before=recordedClip('hallo','B');
   const original=HTMLMediaElement.prototype.play;
   HTMLMediaElement.prototype.play=function(){return Promise.reject(new Error('offline'))};
   const play=LerenAudio.play('hallo',{lang:'nl'});
   await Promise.resolve();await Promise.resolve();LerenAudio.stop();await play;
   HTMLMediaElement.prototype.play=original;
   const after=recordedClip('hallo','B');
   const late=[];
   for(const lang of ['en','fr']){
    await LerenCourses.load(lang);
    const load=window.fetch;
    let release;
    window.fetch=(url,...args)=>String(url)==='audio/'+lang+'/manifest.json'?new Promise(r=>release=r):load(url,...args);
    LerenCoursePlayer.open(lang,'uk',{start:true});
    document.querySelector('.cp-sound').click();
    document.querySelector('.cp-close').click();
    release(new Response('[]'));
    await new Promise(r=>setTimeout(r,0));
    window.fetch=load;
    late.push((window.__cpSaid||[]).length);
   }
   return {before,after,late};
  });
  console.log(outcome);
  assert(outcome.before);assert.equal(outcome.after,outcome.before);
  assert.deepEqual(outcome.late,[0,0]);
 }finally{await a.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
