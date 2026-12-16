// Samsung role play. Exercise the real controls without network, microphone or user data.
const assert=require('node:assert/strict');
const {start}=require('./lib/local-app.cjs');
(async()=>{
 let count=0;
 for(const lang of ['uk','fr','en','ar']){
  const app=await start({poly_ui:lang,poly_theme:'dark'});
  try{
   const p=await app.tab(),errors=[];p.setDefaultTimeout(5000);
   p.on('pageerror',e=>errors.push(e.message));
   await p.evaluate(()=>{setView('games');renderGamesHome();gameMuted=true});
   for(const [width,height] of [[320,568],[360,720],[390,745],[412,844],[640,320],[740,360],[844,390]]){
    await p.setViewportSize({width,height});
    for(const level of [1,2,3]){
     await p.evaluate(level=>{
      const d=DIALOGUES.find(d=>d.id==='course_holiday');
      rpStart(d,'B',level);
      Object.assign(gState,{i:4,log:[0,1,2,3],tiles:null});rpStep(false);
     },level);
     await p.evaluate(()=>document.fonts.ready);
     await p.waitForFunction(()=>{const e=document.querySelector('.rp-thread');return e.scrollHeight-e.scrollTop-e.clientHeight<2});
     const result=await p.evaluate(()=>{
      const card=document.querySelector('#card'),chat=card.querySelector('.rp-thread'),reply=card.lastElementChild;
      const a=chat.getBoundingClientRect(),b=reply.getBoundingClientRect();
      return {dark:document.documentElement.dataset.theme,dir:getComputedStyle(chat).direction,
       dutch:getComputedStyle(chat.querySelector('[lang=nl]')).direction,
       overflow:Math.max(card.scrollWidth-card.clientWidth,card.scrollHeight-card.clientHeight,b.bottom-innerHeight),
       overlap:a.bottom>b.top&&a.right>b.left&&a.left<b.right,replyHeight:b.height};
     });
     const tag=[lang,width,height,level,JSON.stringify(result)].join(' ');
     assert.equal(result.dark,'dark',tag);assert.equal(result.dir,lang==='ar'?'rtl':'ltr',tag);
     assert.equal(result.dutch,'ltr',tag);assert(!result.overlap&&result.overflow<2&&result.replyHeight>=44,tag);
     count++;
    }
   }
   assert.deepEqual(errors,[]);
  }finally{await app.close()}
 }
 console.log('PASS',count,'dark layouts, 4 languages, all reply modes, portrait and landscape');
})().catch(e=>{console.error(e);process.exitCode=1});
