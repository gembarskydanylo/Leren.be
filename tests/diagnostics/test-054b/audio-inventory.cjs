const assert=require('node:assert/strict');
const fs=require('node:fs');
const {start}=require('../../lib/local-app.cjs');
(async()=>{
 const s=await start();
 try{
  const p=await s.tab();
  const data=await p.evaluate(async()=>{
   await Promise.all(['en','fr'].map(id=>LerenCourses.load(id)));
   const rows={nl:DATA,en:LerenCourseData.en.data,fr:LerenCourseData.fr.data};
   return Promise.all(['nl','nl-f','en','fr'].map(async lang=>{
    const ids=await fetch('./audio/'+lang+'/manifest.json').then(r=>r.json());
    const words=new Set(Object.values(rows[lang==='nl-f'?'nl':lang]).flatMap(t=>(t.items||[]).map(w=>audioHash(w[lang==='nl-f'?'nl':lang]))));
    const set=new Set(ids);
    return {lang,ids,words:words.size,coverage:[...words].filter(h=>set.has(h)).length};
   }));
  });
  const result=data.map(({lang,ids,...stats})=>{
   const missing=[],invalid=[];
   for(const id of ids){
    const fixed=lang.startsWith('nl')&&['7dc692a9','c79493aa'].includes(id);
    const file='audio/'+lang+'/'+(fixed?'pronunciation-v105/':'')+id+'.m4a';
    if(!fs.existsSync(file)){missing.push(id);continue}
    const buffer=Buffer.alloc(12),fd=fs.openSync(file,'r');
    try{if(fs.readSync(fd,buffer)!==12||buffer.toString('ascii',4,8)!=='ftyp')invalid.push(id)}
    finally{fs.closeSync(fd)}
   }
   return {lang,clips:ids.length,duplicate:ids.length-new Set(ids).size,missing,invalid,...stats};
  });
  console.log(JSON.stringify(result,null,2));
  assert(result.every(x=>!x.missing.length&&!x.invalid.length&&!x.duplicate));
 }finally{await s.close()}
})().catch(err=>{console.error(err.message);process.exitCode=1});
