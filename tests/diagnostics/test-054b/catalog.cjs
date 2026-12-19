const assert=require('node:assert/strict');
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
   const lib=await fetch('./data/picture-library.json').then(r=>r.json());
   const known=new Set(lib.concepts.map(c=>c.id));
   const promptIssues=pack.items.filter(c=>!known.has(c.concept)||!c.prompt||!c.composition||!c.alt?.uk||!c.alt?.en).map(c=>c.concept);
   const all={nl:DATA,...Object.fromEntries(Object.entries(LerenCourseData).map(([k,v])=>[k,v.data]))};
   const stat=Object.fromEntries(Object.entries(all).map(([lang,topics])=>{
    const ids=new Map(), lacking=[];
    for(const [tab,topic] of Object.entries(topics)) for(const w of topic.items||[]){
     if(!w.id||!w[lang]) lacking.push([tab,w.id]);
     ids.set(w.id,[...(ids.get(w.id)||[]),[tab,w[lang]]]);
    }
    return [lang,{topics:Object.keys(topics).length,unique:ids.size,lacking,duplicate:[...ids].filter(([,v])=>v.length>1),conflicts:[...ids].filter(([,v])=>new Set(v.map(([,text])=>text)).size>1)}];
   }));
   const sceneBypass=bad.filter(c=>Object.hasOwn(LerenScenes,c.id)).map(c=>{
    const w=Object.values(DATA).flatMap(t=>t.items||[]).find(w=>w.id===c.id);
    return {id:c.id,word:w?.nl,picture:w?.picture,scene:questionPicture(w||{id:c.id}).querySelector('img')?.getAttribute('src')};
   });
   return {stat,promptIssues,badCount:bad.length,packShape:Object.fromEntries(Object.entries(pack).map(([k,v])=>[k,Array.isArray(v)?v.length:typeof v])),sceneBypass};
  });
  console.log(JSON.stringify(result,null,2));
  if(process.env.QA_SCREENSHOT){
   await p.evaluate(()=>{const w=Object.values(DATA).flatMap(t=>t.items||[]).find(w=>w.id==='k1_pen');const area=document.createElement('section');area.id='qa-picture-evidence';area.style.cssText='max-width:380px;padding:20px;margin:auto;background:white;color:#111';const h=document.createElement('h2');h.textContent=w.nl+' / '+w.uk;const note=document.createElement('p');note.textContent='Runtime: picture='+w.picture;area.append(h,note,questionPicture(w));document.body.replaceChildren(area)});
   await p.locator('#qa-picture-evidence img').evaluate(i=>i.decode());
   await p.locator('#qa-picture-evidence').screenshot({path:process.env.QA_SCREENSHOT});
  }
  assert.equal(result.sceneBypass.filter(x=>x.scene).length,0,'flagged scenes are not rendered by the question renderer');
 }finally{await s.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
