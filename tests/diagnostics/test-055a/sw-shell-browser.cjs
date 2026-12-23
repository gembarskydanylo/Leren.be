// Real worker install/activate under a local static-host error. The previous shell is a fixture.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const http=require('node:http');
const {chromium}=require('playwright');
const source=fs.readFileSync('sw.js','utf8');
const fault=process.argv[2]||"html-js";
const prior='leren-be-v297-qa-fixture';
const shell=rel=>'<meta charset="utf-8"><script src="/app.js?v='+rel+'"></script>';
(async()=>{
 let next=false,bytes=0;
 const server=http.createServer((req,res)=>{
  const u=new URL(req.url,'http://127.0.0.1');
  res.setHeader('Cache-Control','no-store');
  const put=(mime,body)=>{if(next)bytes+=Buffer.byteLength(body);res.setHeader('Content-Type',mime);res.end(body)};
  const oldWorker=`const key="${prior}";self.addEventListener("install",e=>e.waitUntil(caches.open(key).then(c=>c.addAll(["/","/app.js?v=297"]))));self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));self.addEventListener("fetch",e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))))`;
  if(u.pathname==='/sw.js')return put('text/javascript',next?source:oldWorker);
  if(!next){
   if(u.pathname==='/app.js')return put('text/javascript','globalThis.qaShellWorks=true');
   return put('text/html',shell(297));
  }
  if(fault==='edge' && ['/', '/index.html'].includes(u.pathname))return put('text/html',fs.readFileSync('index.html','utf8')+'<!-- CDN rewrite -->');
  if(fault==='html-css' && u.pathname.endsWith('.css'))return put('text/html','<p>maintenance</p>');
  if(u.pathname==='/app.js'){
   if(fault==='html-js')return put('text/html','<p>maintenance</p>');
   if(fault==='wrong-mime')return put('text/html',fs.readFileSync('app.js'));
   if(fault==='empty')return put('text/javascript','');
   if(fault==='mixed')return put('text/javascript','const RELEASE_VERSION="298";');
   if(fault==='cut'){res.writeHead(200,{'Content-Type':'text/javascript','Content-Length':99999});res.write('/*cut');return res.destroy()}
  }
  const path=require('node:path');
  const file=path.join(process.cwd(),u.pathname==='/'?'index.html':u.pathname);
  const mime={'.txt':'text/plain','.html':'text/html','.css':'text/css','.js':'text/javascript','.mjs':'text/javascript','.webmanifest':'application/manifest+json'};
  if(!fs.existsSync(file)){res.writeHead(404);return res.end()}
  put(mime[path.extname(file)]||'application/octet-stream',fs.readFileSync(file));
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
  next=true;const start=performance.now();
  const outcome=await page.evaluate(async()=>{
   const r=await navigator.serviceWorker.getRegistration();
   const done=new Promise(resolve=>{
    setTimeout(()=>resolve('timeout'),30000); // FIX-061C: a release that stays broken is refused after three more tries (1 + 3 + 8 s), not at once
    r.addEventListener('updatefound',()=>{const w=r.installing;w.addEventListener('statechange',()=>{if(['activated','redundant'].includes(w.state))resolve(w.state)})},{once:true});
   });
   await r.update();return done;
  });
  if(fault==='edge'){
   const disk=await page.evaluate(async()=>(await navigator.storage.estimate()).usageDetails.caches);
   console.log(JSON.stringify({updateMs:Math.round(performance.now()-start),servedBytes:bytes,cacheStorageBytes:disk}));
  }
  const keys=await page.evaluate(()=>caches.keys());
  await ctx.setOffline(true);
  await page.reload();
  const offlineBoot=await page.evaluate(()=>window.qaShellWorks===true || typeof setView==='function');
  console.log(JSON.stringify({fault,outcome,oldKeys,keys,offlineBoot}));
  if(fault==='edge'){assert.equal(outcome,'activated');assert(!keys.includes(prior));assert(offlineBoot);return}
  assert.equal(outcome,'redundant','candidate must reject the wrong critical script response');
  assert(keys.includes(prior)&&offlineBoot,'previous working shell must be available offline');
 }finally{
  if(ctx&&process.env.QA_TRACE)await ctx.tracing.stop({path:process.env.QA_TRACE});
  if(b)await b.close();server.close();
 }
})().catch(err=>{console.error(err.message);process.exitCode=1});
