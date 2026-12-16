// Offline HTML-injection probe: seeds crafted localStorage values, mocks the AI worker on a same-origin route,
// visits the main views and opens Lexi, then searches the DOM (including shadow roots) for injected markup.
const {chromium}=require('playwright');const fs=require('fs');
const EV=(process.env.EV||require('path').resolve(__dirname,'out'))+'/';
const P='"\'><b class="xssprobe">XSS</b><img class="xssprobe" src="/x.png">{N}';
(async()=>{
 const b=await chromium.launch();const ctx=await b.newContext({serviceWorkers:'block'});const p=await ctx.newPage();
 const ext=[],ai=[];
 await ctx.route('**/*',async r=>{const u=new URL(r.request().url());
  if(u.hostname!=='localhost'){ext.push(u.href);return r.abort()}
  if(u.pathname==='/__mock_ai'){const body=JSON.parse(r.request().postData()||'{}');ai.push(body.mode);
   const out=body.mode==='ask'?{answer:P,examples:[{lang:'nl',text:P,translation:P}],answer_type:'grammar'}
    :body.mode==='memo'?{memory:P}
    :{reply:P,translation:P,correction:{has_error:true,original:P,corrected:P+' extra',explanation:P,severity:'major'},asks_about_language:true,explain:P,reply_type:'correction'};
   return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(out)})}
  return r.continue()});
 const logs=[];p.on('console',m=>{if(m.type()==='error')logs.push(m.text())});p.on('pageerror',e=>logs.push('pageerror: '+e.message));
 p.on('dialog',d=>d.dismiss());
 await p.goto('http://localhost:8754/index.html');
 await p.evaluate(P=>{const j=JSON.stringify;const S=(k,v)=>localStorage.setItem(k,j(v));
  S('leren_ai_endpoint','http://localhost:8754/__mock_ai');S('leren_ai_consent18',true);
  S('leren_mistakes',[{nl:P,why:P,d:'2026-12-10'}]);S('leren_mywords',[P]);S('leren_dict_recent',[P]);S('leren_ai_memory',P);
  S('leren_learner_name',{name:P,forAI:true});S('leren_acct_email',P);S('leren_story',P);
  S('leren_achievements_v1',{version:1,earned:{[P]:'2026-12-10T00:00:00Z'}});
  S('poly_progress',{[P]:{seen:3,correct:1,wrong:2,t:1}});
  S('leren_welcome_seen',true);S('leren_tour_done',true);S('leren_level_asked',true);
 },P);
 await p.reload();await p.waitForTimeout(2000);
 const found=async label=>p.evaluate(label=>{const hits=[];const walk=(root,path)=>{root.querySelectorAll('.xssprobe').forEach(e=>hits.push(path+' '+e.tagName));root.querySelectorAll('*').forEach(e=>{if(e.shadowRoot)walk(e.shadowRoot,path+'>'+e.tagName+'#shadow')})};walk(document,label);return hits},label);
 const res={};
 for(const v of ['path','progress','dict','games','toets']){try{await p.evaluate(v=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());setView(v)},v);await p.waitForTimeout(700);if(v==='dict'){try{await p.evaluate(()=>{const i=document.querySelector('#dictQ,input[type=search]');if(i){i.value='xssprobe';i.dispatchEvent(new Event('input'))}})}catch(e){}await p.waitForTimeout(400)}res[v]=await found(v);await p.screenshot({path:EV+'xss-view-'+v+'.png'})}catch(e){res[v]='ERR '+e.message}}
 // Lexi free chat with crafted AI reply
 try{await p.evaluate(()=>window.lexiOpen('free',{}));await p.waitForTimeout(1500);
  const host=await p.$('.lexi-host');
  await p.evaluate(()=>{const r=document.querySelector('.lexi-host').shadowRoot;const t=r.querySelector('[name=draft]');t.value='Ik ben test';t.dispatchEvent(new Event('input',{bubbles:true}));});
  await p.waitForTimeout(200);
  await p.evaluate(()=>{const r=document.querySelector('.lexi-host').shadowRoot;const f=r.querySelector('form');if(f)f.requestSubmit?f.requestSubmit():f.submit();else r.querySelector('[data-action=send]')?.click()});
  await p.waitForTimeout(2000);
  res.lexiFree=await found('lexi-free');
  res.lexiText=await p.evaluate(()=>document.querySelector('.lexi-host').shadowRoot.querySelector('.chat-log')?.textContent.slice(0,400));
  await p.screenshot({path:EV+'xss-lexi-free.png'});
  await p.evaluate(()=>{const r=document.querySelector('.lexi-host').shadowRoot;r.querySelector('[data-action=help]')?.click()});await p.waitForTimeout(1500);
  res.lexiHelp=await found('lexi-help');
 }catch(e){res.lexi='ERR '+e.message}
 try{await p.evaluate(()=>window.lexiOpen('grammar',{}));await p.waitForTimeout(1200);
  await p.evaluate(()=>{const r=document.querySelector('.lexi-host').shadowRoot;const t=r.querySelector('[name=draft]');t.value='Wat is de?';t.dispatchEvent(new Event('input',{bubbles:true}));});await p.waitForTimeout(200);
  await p.evaluate(()=>{const r=document.querySelector('.lexi-host').shadowRoot;const f=r.querySelector('form');f.requestSubmit()});await p.waitForTimeout(2000);
  res.lexiAsk=await found('lexi-ask');await p.screenshot({path:EV+'xss-lexi-ask.png'});
 }catch(e){res.lexiAsk='ERR '+e.message}
 res.aiModes=ai;res.ext=ext;res.consoleErrors=logs.slice(0,15);
 res.storedMistakes=await p.evaluate(()=>localStorage.getItem('leren_mistakes').slice(0,300));
 fs.writeFileSync(EV+'xss-probe-result.json',JSON.stringify(res,null,1));console.log(JSON.stringify(res,null,1));
 await b.close();
})();
