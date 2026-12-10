const {start} = require('../../lib/local-app.cjs');
(async()=>{
 const s=await start();
 try {
  const p=await s.tab();
  const result=await p.evaluate(async()=>{
   await LerenCourses.load('en').catch(()=>{});
   await LerenCourses.load('fr').catch(()=>{});
   const audit=await fetch('./data/picture-audit.json').then(r=>r.json());
   const pack=await fetch('./docs/image-generation/test-052/pack.json').then(r=>r.json());
   const bad=audit.cards.filter(c=>c.status==='incorrect');
   const all={nl:DATA,...Object.fromEntries(Object.entries(LerenCourseData).map(([k,v])=>[k,v.data]))};
   const stat=Object.fromEntries(Object.entries(all).map(([lang,topics])=>{
    const ids=new Map(), lacking=[];
    for(const [tab,topic] of Object.entries(topics)) for(const w of topic.items||[]){
     if(!w.id||!w[lang]) lacking.push([tab,w.id]);
     ids.set(w.id,[...(ids.get(w.id)||[]),[tab,w[lang]]]);
    }
    return [lang,{topics:Object.keys(topics).length,unique:ids.size,lacking,duplicate:[...ids].filter(([,v])=>v.length>1)}];
   }));
   const sceneBypass=bad.filter(c=>Object.hasOwn(LerenScenes,c.id)).map(c=>{
    const w=Object.values(DATA).flatMap(t=>t.items||[]).find(w=>w.id===c.id);
    return {id:c.id,word:w?.nl,picture:w?.picture,scene:questionPicture(w||{id:c.id}).querySelector('img')?.getAttribute('src')};
   });
   return {stat,badCount:bad.length,packShape:Object.fromEntries(Object.entries(pack).map(([k,v])=>[k,Array.isArray(v)?v.length:typeof v])),sceneBypass};
  });
  console.log(JSON.stringify(result,null,2));
 }finally{await s.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
