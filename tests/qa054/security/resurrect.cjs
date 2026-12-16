// Offline simulation (no real network): lerenbe.com is served from the local checkout by Playwright route.fulfill and
// firestore.googleapis.com is a mock. Scenario: the account was deleted on another device (users/{uid} gone), this tab still
// holds a signed-in user whose ID token is still valid. Does the app re-create users/{uid}?
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const ROOT=require('path').resolve(__dirname,'../../..'),EV=(process.env.EV||require('path').resolve(__dirname,'out'))+'/';
const types={'.html':'text/html','.js':'application/javascript','.mjs':'application/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2','.webmanifest':'application/manifest+json','.m4a':'audio/mp4','.jpg':'image/jpeg','.ico':'image/x-icon'};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({serviceWorkers:'block'});const p=await ctx.newPage();
 const fsLog=[];let doc=null;
 await ctx.route('**/*',async r=>{const u=new URL(r.request().url());
  if(u.hostname==='lerenbe.com'){let f=path.join(ROOT,decodeURIComponent(u.pathname));if(u.pathname.endsWith('/'))f=path.join(f,'index.html');
   if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory())return r.fulfill({status:404,body:''});
   return r.fulfill({status:200,contentType:types[path.extname(f)]||'application/octet-stream',body:fs.readFileSync(f)})}
  if(u.hostname==='firestore.googleapis.com'){const m=r.request().method();fsLog.push(m+' '+u.pathname.split('/').slice(-2).join('/')+u.search.replace(/updateMask[^&]*&?/g,''));
   if(m==='GET')return doc?r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(doc)}):r.fulfill({status:404,contentType:'application/json',body:'{"error":{"code":404,"status":"NOT_FOUND"}}'});
   if(m==='PATCH'){const q=u.searchParams;if(q.get('currentDocument.exists')==='false'){if(doc)return r.fulfill({status:409,body:'{}'});doc={...JSON.parse(r.request().postData()),updateTime:'2026-12-10T10:00:00Z'};return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(doc)})}
    if(q.get('currentDocument.updateTime')&&!doc)return r.fulfill({status:400,contentType:'application/json',body:'{"error":{"code":400,"status":"FAILED_PRECONDITION"}}'})}
   return r.fulfill({status:500,body:'{}'})}
  return r.abort()});
 p.on('dialog',d=>d.dismiss());
 await p.goto('https://lerenbe.com/index.html');await p.waitForTimeout(1500);
 let res;try{res=await p.evaluate(async()=>{
  const prod=prodServices();localStorage.setItem('poly_score','420');localStorage.setItem('leren_goal_min','15');window.name=JSON.stringify(Object.keys(localStorage).filter(k=>syncable(k)).sort());
  // state of a tab that synced before the account was deleted elsewhere
  acct.user={uid:'uSYNTH',email:'x@example.invalid',getIdToken:async()=>'still-valid-id-token',providerData:[]};
  const snap=syncSnapshot();localStorage.setItem('leren_sync_base',JSON.stringify(snap));localStorage.setItem('leren_sync_uid',JSON.stringify('uSYNTH'));acct.rev='2026-12-10T09:00:00Z';acct.lastSnap=JSON.stringify(snap);
  localStorage.setItem('leren_mywords',JSON.stringify(['hond'])); // the learner keeps working in this tab
  await syncPush();await new Promise(r=>setTimeout(r,500));
  return {prodServices:prod,status:syncStatus(),err:acct.err};
 });}catch(e){res={evaluateEnded:e.message.split('\n')[0]}}
 await p.waitForTimeout(1500);res.afterReload=await p.evaluate(()=>({prodServices:prodServices(),url:location.href,syncableBefore:JSON.parse(window.name||'[]'),syncableAfter:Object.keys(localStorage).filter(k=>syncable(k)).sort(),poly_score:localStorage.getItem('poly_score'),backup:!!localStorage.getItem('leren_sync_backup')}));
 const out={...res,firestoreRequests:fsLog,docRecreated:!!doc,recreatedBlobKeys:doc?Object.keys(JSON.parse(doc.fields.blob.stringValue)):null};
 console.log(JSON.stringify(out,null,1));fs.writeFileSync(EV+'account-resurrect-result.json',JSON.stringify(out,null,1));await b.close()})();
