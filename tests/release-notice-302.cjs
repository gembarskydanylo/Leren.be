// The release announcement is local to this installation. No forced reload or takeover of a lesson.
const assert=require('node:assert/strict');
const {start}=require('./lib/local-app.cjs');
(async()=>{
 const a=await start();
 try{
  const p=await a.tab();
  const version=await p.evaluate(()=>RELEASE_VERSION);
  assert.equal(await p.locator('#releaseNotice').count(),0);
  for(const [lang,width] of [['uk',360],['en',1440],['fr',320],['ar',390]]){
   await p.setViewportSize({width,height:800});
   await p.evaluate(([l,v])=>{
    changeUiLang(l);
    lsSet('leren_release_seen',String(+v-1));
   },[lang,version]);
   await p.reload();
   const notice=p.locator('#releaseNotice');
   await notice.waitFor({state:'visible',timeout:5000});
   assert((await notice.locator('summary').innerText()).includes(version));
   assert.equal(await notice.getAttribute('dir'),lang==='ar'?'rtl':'ltr');
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await notice.locator('summary').click();
   assert.equal(await notice.locator('li:visible').count(),3);
   await notice.locator('button').click();
   assert(await p.evaluate(()=>!syncable('leren_release_seen')&&!syncable('leren_upd_done')));
   await p.reload();assert.equal(await notice.count(),0);
  }
  await p.evaluate(()=>{window.swVersion=async()=>String(+RELEASE_VERSION+1);return Promise.all([showUpdateBar(),showUpdateBar()])});
  assert.equal(await p.locator('#updBar').count(),1);
  assert((await p.locator('#updBar').innerText()).includes(String(+version+1)));
  console.log('PASS version notice in 4 languages, once per version, manual update');
 }finally{await a.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
