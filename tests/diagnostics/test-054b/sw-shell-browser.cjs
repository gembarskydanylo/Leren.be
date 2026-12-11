// Real worker install/activate under a local static-host error. The previous shell is a fixture.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const http=require('node:http');
const {chromium}=require('playwright');
const source=fs.readFileSync('sw.js','utf8');
const candidate=source.match(/const CACHE_NAME = "([^"]+)"/)[1];
const prior='leren-be-v297-qa-fixture';
const shell=rel=>'<meta charset="utf-8"><script src="/app.js?v='+rel+'"></script>';
(async()=>{
 let next=false;
 const server=http.createServer((req,res)=>{
  const u=new URL(req.url,'http://127.0.0.1');
  res.setHeader('Cache-Control','no-store');
  const put=(mime,body)=>{res.setHeader('Content-Type',mime);res.end(body)};
  if(u.pathname==='/sw.js')return put('text/javascript',next?source:source.replace(candidate,prior).replaceAll('app.js?v=298','app.js?v=297'));
  if(u.pathname==='/'||u.pathname==='/index.html')return put('text/html',shell(next?298:297));
  if(u.pathname==='/app.js'&&u.searchParams.get('v')==='298'){
   res.setHeader('X-Content-Type-Options','nosniff');return put('text/html','<p>Local maintenance fixture</p>');
  }
  if(u.pathname==='/app.js')return put('text/javascript','globalThis.qaShellWorks=true');
  if(u.pathname.endsWith('.js')||u.pathname.endsWith('.mjs'))return put('text/javascript','/* local fixture */');
  if(u.pathname.endsWith('.css'))return put('text/css','body{}');
  put('application/json','{}');
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let b, ctx;
 try {
  b=await chromium.launch();
  ctx=await b.newContext();
  if(process.env.QA_TRACE) await ctx.tracing.start({screenshots:false,snapshots:true,sources:false});
  const page=await ctx.newPage(), origin='http://127.0.0.1:'+server.address().port;
  await ctx.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
  await page.goto(origin);
  assert(await page.evaluate(()=>window.qaShellWorks));
  await page.evaluate(async()=>{await navigator.serviceWorker.register('/sw.js');await navigator.serviceWorker.ready});
  await page.waitForFunction(()=>navigator.serviceWorker.controller);
  const oldKeys=await page.evaluate(()=>caches.keys());
  assert(oldKeys.includes(prior));
  next=true;
  const outcome=await page.evaluate(async()=>{
   const r=await navigator.serviceWorker.getRegistration();
   const done=new Promise(resolve=>{
    setTimeout(()=>resolve('timeout'),12000);
    r.addEventListener('updatefound',()=>{const w=r.installing;w.addEventListener('statechange',()=>{if(['activated','redundant'].includes(w.state))resolve(w.state)})},{once:true});
   });
   await r.update();return done;
  });
  const keys=await page.evaluate(()=>caches.keys());
  await ctx.setOffline(true);
  await page.reload();
  const offlineBoot=await page.evaluate(()=>window.qaShellWorks===true);
  console.log(JSON.stringify({outcome,oldKeys,keys,offlineBoot}));
  assert.equal(outcome,'redundant','candidate must reject the wrong critical script response');
  assert(keys.includes(prior)&&offlineBoot,'previous working shell must be available offline');
 }finally{
  if(ctx&&process.env.QA_TRACE)await ctx.tracing.stop({path:process.env.QA_TRACE});
  if(b)await b.close();server.close();
 }
})().catch(err=>{console.error(err.message);process.exitCode=1});
