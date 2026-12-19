const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

(async()=>{
 const handlers={},cache=new Map();
 let skipWaiting=false;
 const self={location:{origin:'http://localhost',hostname:'localhost'},addEventListener:(name,f)=>{handlers[name]=f},skipWaiting:()=>{skipWaiting=true}};
 const c={self,URL,Request,Response,caches:{open:async()=>({
  add:async name=>cache.set(name,name.includes('/app.js?')?new Response('<html>Maintenance</html>',{headers:{'Content-Type':'text/html'}}):new Response('fixture')),
  match:async name=>cache.get(name),
 })}};
 vm.runInNewContext(fs.readFileSync('sw.js','utf8')+';this.shell=shellFiles()',c);
 let done;
 handlers.install({waitUntil:p=>{done=p}});
 const installed=await done.then(()=>true,()=>false);
 console.log(JSON.stringify({shellFiles:c.shell.length,installed,skipWaiting,appMime:cache.get(c.shell.find(s=>s.includes('/app.js?')))?.headers.get('Content-Type')}));
 assert(!installed&&!skipWaiting,'an HTML fallback must not validate as a critical script');
})().catch(err=>{console.error(err.message);process.exitCode=1});
