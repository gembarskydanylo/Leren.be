// Offline: does a backup with wrongly-typed values (accepted by readBackup because they have no CHECK rule) break screens?
const {chromium}=require('playwright');const fs=require('fs');
const EV=(process.env.EV||require('path').resolve(__dirname,'out'))+'/';
(async()=>{
 const b=await chromium.launch();const ctx=await b.newContext({serviceWorkers:'block'});const p=await ctx.newPage();
 await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.hostname!=='localhost')return r.abort();if(u.pathname==='/__mock_ai')return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({reply:'Goed zo',translation:'ok',correction:{has_error:true,original:'ik ben',corrected:'Ik ben blij',explanation:'x',severity:'major'}})});return r.continue()});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.dismiss());
 await p.goto('http://localhost:8754/index.html');await p.waitForTimeout(1200);
 const res=await p.evaluate(async()=>backupRestore(JSON.stringify({app:'leren.be',v:3,keys:{leren_mistakes:'{"nl":5}',leren_week:'"x"',leren_profile_v1:'[1]',leren_today_v1:'1',leren_home_v1:'null',leren_goal_min:'99'}})));
 await p.evaluate(()=>{localStorage.setItem('leren_ai_endpoint',JSON.stringify('http://localhost:8754/__mock_ai'));localStorage.setItem('leren_ai_consent18','true')});
 await p.reload();await p.waitForTimeout(1500);const steps={restore:res};
 for(const v of ['path','progress','games','toets','dict']){const n=errs.length;try{await p.evaluate(v=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());setView(v)},v);await p.waitForTimeout(600)}catch(e){errs.push('eval '+v+': '+e.message)}steps[v]=errs.slice(n)}
 const n=errs.length;
 try{await p.evaluate(()=>window.lexiOpen('roleplay',{scene:'super'}));await p.waitForTimeout(1200);
  await p.evaluate(()=>{const r=document.querySelector('.lexi-host').shadowRoot;const t=r.querySelector('[name=draft]');t.value='ik ben';t.dispatchEvent(new Event('input',{bubbles:true}));r.querySelector('form').requestSubmit()});await p.waitForTimeout(2000);
  steps.lexiLog=await p.evaluate(()=>document.querySelector('.lexi-host')?.shadowRoot.querySelector('.chat-log')?.textContent.slice(0,200));
 }catch(e){errs.push('lexi: '+e.message)}
 steps.lexi=errs.slice(n);steps.allErrors=errs;
 await p.screenshot({path:EV+'typeconf-lexi.png'});
 fs.writeFileSync(EV+'typeconf-probe-result.json',JSON.stringify(steps,null,1));console.log(JSON.stringify(steps,null,1));await b.close();
})();
