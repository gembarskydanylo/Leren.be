// Synthetic profile on localhost. No account or real progress.
const assert=require('node:assert/strict');
const {start}=require('./lib/local-app.cjs');
(async()=>{
 const a=await start();
 try{
  const p=await a.tab(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.evaluate(()=>{
   lsSet('leren_minutes_v2',LerenMerge.minutesAdd({},'synthetic',dayStr(),240000));
   openToday();
  });
  await p.waitForSelector('.td-week');
  await p.evaluate(()=>document.fonts.ready);
  for(const [lang,theme] of [['uk','light'],['en','dark'],['fr','light'],['ar','dark']]){
   await p.evaluate(([l,t])=>{changeUiLang(l);document.documentElement.dataset.theme=t;openToday()},[lang,theme]);
   await p.locator('.td-scene').evaluate(i=>i.decode());
   assert.equal(await p.locator('.td-days li').count(),7);
   assert.equal(await p.locator('.td-days .td-practised[aria-current=date]').count(),1);
   assert.equal(await p.locator('.td-home').getAttribute('dir'),lang==='ar'?'rtl':'ltr');
   for(const width of [320,360,390,412,768,1024,1440,1920,2560]){
    await p.setViewportSize({width,height:width<360?640:width<768?780:900});
    const layout=await p.evaluate(()=>{
     const btn=document.querySelector('.td-start').getBoundingClientRect(),dock=document.querySelector('#modeButtons').getBoundingClientRect();
     return document.documentElement.scrollWidth<=innerWidth && btn.height>=44 && btn.bottom<=Math.min(innerHeight,dock.height?dock.top:innerHeight)+1;
    });
    assert(layout,lang+' '+width+' start action');
   }
   await p.setViewportSize({width:360,height:800});
   const main=await p.evaluate(()=>{openLearn();return learningPath.model.main});
   for(const level of ['A1.1','A1.2','A2']){
    await p.locator('.fh-level[data-level="'+level+'"]').click();
    const result=await p.evaluate(level=>{
     const {done,total}=learningPath.model.courseStats(level),meter=document.querySelector('.lp-level-progress progress');
     return [learningPath.model.main,meter.value===done && meter.max===total,document.documentElement.scrollWidth<=innerWidth];
    },level);
    assert.deepEqual(result,[main,true,true]);
   }
   await p.evaluate(()=>openToday());
  }
  assert.deepEqual(errors,[]);
  console.log('PASS Today 36 layouts, local week, 12 level previews, main route unchanged');
 }finally{await a.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
