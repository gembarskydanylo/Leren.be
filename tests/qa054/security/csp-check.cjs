const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({serviceWorkers:'block'});const p=await ctx.newPage();
 await ctx.route('**/*',r=>new URL(r.request().url()).hostname!=='localhost'?r.abort():r.continue());
 await p.addInitScript(()=>{window.__v=[];document.addEventListener('securitypolicyviolation',e=>window.__v.push(e.violatedDirective+' '+e.blockedURI+' '+(e.sourceFile||'')+':'+e.lineNumber),true)});
 p.on('dialog',d=>d.dismiss());
 await p.goto('http://localhost:8754/index.html');await p.waitForTimeout(1500);
 for(const v of ['path','progress','dict','games','toets','lesson']){await p.evaluate(v=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());try{setView(v)}catch(e){}},v);await p.waitForTimeout(500)}
 const before=await p.evaluate(()=>window.__v.slice());
 // defence-in-depth: an injected inline handler / inline script is blocked by the meta CSP
 const r=await p.evaluate(async()=>{window.__x=0;const d=document.createElement('div');d.innerHTML='<img src="/nope.png" onerror="window.__x=1"><svg onload="window.__x=2"></svg>';document.body.appendChild(d);const s=document.createElement('script');s.textContent='window.__x=3';document.body.appendChild(s);await new Promise(r=>setTimeout(r,500));return {x:window.__x,v:window.__v.slice(-3)}});
 const out={violationsDuringNormalUse:before,injectedInline:r};console.log(JSON.stringify(out,null,1));
 require('fs').writeFileSync((process.env.EV||require('path').resolve(__dirname,'out'))+'/csp-check-result.json',JSON.stringify(out,null,1));await b.close()})();
