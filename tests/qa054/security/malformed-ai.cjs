// Offline: Lexi against a same-origin mock worker that returns malformed answers.
const {chromium}=require('playwright');const fs=require('fs');
const EV=(process.env.EV||require('path').resolve(__dirname,'out'))+'/';
const CASES={
 nonJson:{status:200,ct:'text/plain',body:'Sure! Here is your answer: Goed zo'},
 htmlPage:{status:200,ct:'text/html',body:'<html><body><script>window.__pwn=1</script><h1>Error</h1></body></html>'},
 array:{status:200,ct:'application/json',body:'[1,2,3]'},
 nullBody:{status:200,ct:'application/json',body:'null'},
 emptyObj:{status:200,ct:'application/json',body:'{}'},
 wrongTypes:{status:200,ct:'application/json',body:JSON.stringify({reply:{a:1},translation:5,correction:'x',explain:[1]})},
 replyNumberNlString:{status:200,ct:'application/json',body:JSON.stringify({reply:'',reply_nl:42})},
 correctionWeird:{status:200,ct:'application/json',body:JSON.stringify({reply:'Hallo',correction:{has_error:true,corrected:{toString:1},original:5}})},
 huge:{status:200,ct:'application/json',body:JSON.stringify({reply:'A'.repeat(8*1024*1024),translation:'B'.repeat(1024*1024)})},
 err500html:{status:500,ct:'text/html',body:'<h1>500</h1>'},
 err429:{status:429,ct:'application/json',body:JSON.stringify({error:'limit',scope:'device',retry_after:'abc',reset_at:'not-a-date'})},
 err429future:{status:429,ct:'application/json',body:JSON.stringify({error:'slow',retry_after:1e12})},
 protoKeys:{status:200,ct:'application/json',body:'{"reply":"Hallo","__proto__":{"polluted":true},"correction":{"__proto__":{"has_error":true}}}'},
 scriptInReply:{status:200,ct:'application/json',body:JSON.stringify({reply:'<script>window.__pwn=1</script><img src=x onerror="window.__pwn=2">',translation:'<svg onload=window.__pwn=3>'})}
};
(async()=>{const b=await chromium.launch();const out={};
 for(const [name,c] of Object.entries(CASES)){
  const ctx=await b.newContext({serviceWorkers:'block'});const p=await ctx.newPage();
  await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.hostname!=='localhost')return r.abort();if(u.pathname==='/__mock_ai')return r.fulfill({status:c.status,contentType:c.ct,body:c.body});return r.continue()});
  const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.dismiss());
  await p.goto('http://localhost:8754/index.html');
  await p.evaluate(()=>{localStorage.setItem('leren_ai_endpoint',JSON.stringify('http://localhost:8754/__mock_ai'));localStorage.setItem('leren_ai_consent18','true');localStorage.setItem('leren_welcome_seen','true')});
  await p.reload();await p.waitForTimeout(1000);
  await p.evaluate(()=>window.lexiOpen('free',{}));await p.waitForTimeout(1000);
  const t0=Date.now();
  await p.evaluate(()=>{const r=document.querySelector('.lexi-host').shadowRoot;const t=r.querySelector('[name=draft]');t.value='Ik ben moe';t.dispatchEvent(new Event('input',{bubbles:true}));r.querySelector('form').requestSubmit()});
  await p.waitForTimeout(name==='huge'?4000:1500);
  const st=await p.evaluate(()=>{const r=document.querySelector('.lexi-host').shadowRoot;const log=r.querySelector('.chat-log');return {log:(log?.textContent||'').replace(/\s+/g,' ').slice(0,260),logLen:(log?.textContent||'').length,status:r.querySelector('[role=alert],[role=status]')?.textContent.slice(0,160),pwn:window.__pwn||null,polluted:({}).polluted===true,sendDisabled:r.querySelector('form [type=submit],[data-action=send]')?.disabled}});
  st.ms=Date.now()-t0;st.pageErrors=errs.slice(0,3);out[name]=st;
  if(['nonJson','huge','err429','scriptInReply','err429future'].includes(name))await p.screenshot({path:EV+'ai-malformed-'+name+'.png'});
  await ctx.close()}
 fs.writeFileSync(EV+'ai-malformed-result.json',JSON.stringify(out,null,1));console.log(JSON.stringify(out,null,1));await b.close()})();
