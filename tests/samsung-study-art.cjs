// Samsung Perfectum study cards, local resources and synthetic learner only.
const assert=require('node:assert/strict');
const {start}=require('./lib/local-app.cjs');
(async()=>{
 const app=await start();
 try{
  const p=await app.tab();
  await p.evaluate(()=>{
   learningPath.start();
   const m=learningPath.model;
   m.begin(LerenLearningPath.catalog(DATA,LerenCurriculum).lessons.find(l=>l.ids.includes('b_pf_werken')).id);
   learningPath.refresh();
   window.__manualAudio=[];
   window.say=(text,button,done,rate,auto)=>{if(!auto)window.__manualAudio.push(text);return Promise.resolve('ended')};
  });
  await p.waitForSelector('.fl-task .lp-word-art img');
  await p.evaluate(()=>document.fonts.ready);
  const pictures=new Set();
  for(const [width,height] of [[320,568],[360,720],[390,745],[412,844],[768,1024],[1440,900]]){
   await p.setViewportSize({width,height});
   for(let index=0;index<5;index++){
    const src=await p.evaluate(async i=>{
     const m=learningPath.model;m.state.session.index=i;m.save();learningPath.refresh();
     const q=s=>document.querySelector('#learningPath '+s);
     const img=q('.fl-task .lp-word-art img');await img.decode();
     const rect=e=>e.getBoundingClientRect();
     const art=rect(img),word=rect(q('.fl-task .lp-word')),speaker=rect(q('.fl-speaker')),actions=rect(q('.fl-actions'));
     if(art.width<(innerHeight>=720?150:88)||art.bottom>word.top||word.right>speaker.left||
       speaker.right>innerWidth||word.left<0||rect(q('.fl-task')).bottom>actions.top||
       actions.bottom>innerHeight+1||document.documentElement.scrollWidth>innerWidth)
       throw Error('Study layout: '+innerWidth+' '+m.current().nl);
     return img.getAttribute('src');
    },index);
    assert.match(src,/^\.\/img\/emoji\/.+\.png$/);pictures.add(src);
   }
  }
  assert.equal(pictures.size,5);
  const word=p.locator('.fl-task .lp-word'),value=await word.innerText();
  await word.click();await p.locator('.fl-speaker').click();await p.locator('.fl-task .fh-say').press('Enter');
  assert.deepEqual(await p.evaluate(()=>window.__manualAudio),[value,value,value]);
  await p.locator('.fl-task summary').click();assert(await p.locator('.fl-task .lp-example').isVisible());
  console.log('PASS 30 study card layouts, 5 local images, phrase / speaker / Enter, example');
 }finally{await app.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
