const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const out={};
 for(const variant of ['clean','bad-mistakes']){const ctx=await b.newContext({serviceWorkers:'block'});const p=await ctx.newPage();
 await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.hostname!=='localhost')return r.abort();if(u.pathname==='/__mock_ai')return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({reply:'Goed zo',translation:'ok'})});return r.continue()});
 p.on('dialog',d=>d.dismiss());
 await p.goto('http://localhost:8754/index.html');await p.waitForTimeout(1000);
 if(variant!=='clean')await p.evaluate(()=>backupRestore(JSON.stringify({app:'leren.be',v:3,keys:{leren_mistakes:'{"nl":5}'}})));
 await p.evaluate(()=>{localStorage.setItem('leren_ai_endpoint',JSON.stringify('http://localhost:8754/__mock_ai'));localStorage.setItem('leren_ai_consent18','true')});
 await p.reload();await p.waitForTimeout(1200);
 const prof=await p.evaluate(()=>{try{aiProfile();return 'ok'}catch(e){return 'throws: '+e.message}});
 await p.evaluate(()=>window.lexiOpen('free',{}));await p.waitForTimeout(1200);
 await p.evaluate(()=>{const r=document.querySelector('.lexi-host').shadowRoot;const t=r.querySelector('[name=draft]');t.value='ik ben';t.dispatchEvent(new Event('input',{bubbles:true}));r.querySelector('form').requestSubmit()});await p.waitForTimeout(1500);
 out[variant]={aiProfile:prof,chat:await p.evaluate(()=>document.querySelector('.lexi-host').shadowRoot.querySelector('.chat-log')?.textContent.slice(0,120))};
 await p.screenshot({path:(process.env.EV||require('path').resolve(__dirname,'out'))+'/typeconf-'+variant+'.png'});await ctx.close()}
 console.log(JSON.stringify(out,null,1));require('fs').writeFileSync((process.env.EV||require('path').resolve(__dirname,'out'))+'/typeconf2-result.json',JSON.stringify(out,null,1));await b.close()})();
