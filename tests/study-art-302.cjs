// Real lesson cards on localhost with a synthetic learner. No remote services.
const assert=require('node:assert/strict');
const {start}=require('./lib/local-app.cjs');
(async()=>{
 const app=await start();
 try{
  const p=await app.tab();
  await p.waitForFunction(()=>window.LerenPictureCheck && DATA.bwstation);
  const rows=await p.evaluate(()=>{
   learningPath.start();
   const c=LerenLearningPath.catalog(DATA,LerenCurriculum);
   return [...c.cards.keys()].filter(id=>LerenPictureCheck.studySrc(id)).map(id=>({
    id,lesson:c.lessons.find(l=>l.ids.includes(id)).id,src:LerenPictureCheck.studySrc(id)
   }));
  });
  assert.equal(rows.length,136+309);
  const byId=new Map(rows.map(r=>[r.id,r.src]));
  assert.equal(byId.get('bw_lavabo'),byId.get('bw_wastafel'));
  assert.equal(byId.get('bw_vaatdoen'),byId.get('b_afwassen'));
  for(const id of ['bw_instappen','bw_uitstappen','bw_conducteur','bw_machinist','bw_passagier']){
   assert.equal(byId.get(id),'./img/study-302/'+id+'.webp');
  }
  assert.equal(new Set(rows.map(r=>r.src)).size,126+272);
  for(const row of rows){
   await p.evaluate(async ({id,lesson,src})=>{
    const m=learningPath.model;
    m.begin(lesson);
    const s=m.state.session;
    s.index=s.ids.indexOf(id);
    m.save();learningPath.refresh();
    const w=m.current(),img=document.querySelector('#learningPath .lp-word-art img');
    if(w.id!==id||img?.getAttribute('src')!==src)throw Error('Missing art: '+id);
    await img.decode();
    if(!img.naturalWidth||!img.clientWidth||img.alt!==w.nl)throw Error('Rendering: '+id);
    if(questionPicture(w,{study:true}).querySelector('img')?.getAttribute('src')!==src)throw Error('Classic: '+id);
    if(!questionPicture(w).hidden)throw Error("Stale quiz art: "+id);
    for(const phase of [1,2]){
     s.phase=phase;m.save();learningPath.refresh();
     if(document.querySelector('#learningPath img[src="'+src+'"]'))throw Error('Quiz hint: '+id);
    }
   },row);
  }
  console.log('PASS 445 lesson illustrations, classic study and hidden answers');
 }finally{await app.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
