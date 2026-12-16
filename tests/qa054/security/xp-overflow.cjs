const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({serviceWorkers:'block'});const p=await ctx.newPage();
 await ctx.route('**/*',r=>new URL(r.request().url()).hostname!=='localhost'?r.abort():r.continue());
 const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.dismiss());
 await p.goto('http://localhost:8754/index.html');await p.waitForTimeout(1000);
 const r=await p.evaluate(()=>backupRestore(JSON.stringify({app:'leren.be',v:3,keys:{leren_xp_v2:JSON.stringify({v:2,base:1e308,g:{a:1e308},d:{}})}})));
 await p.reload();await p.waitForTimeout(1500);
 const s=await p.evaluate(()=>({score:localStorage.getItem('poly_score'),xp:localStorage.getItem('leren_xp_v2'),hdr:document.querySelector('.hdr-stats')?.textContent.replace(/\s+/g,' '),total:LerenMerge.xpTotal(JSON.parse(localStorage.getItem('leren_xp_v2')))}));
 // remote-doc path (code under test: the app's own syncMerge with a crafted cloud copy, no network)
 const m=await p.evaluate(()=>{const local=syncSnapshot();const cloud={...local,poly_score:'999999999',leren_xp_v2:JSON.stringify({v:2,base:0,g:{'route:x':123456789},d:{}}),leren_mistakes:'{"nl":5}'};const out=syncMerge({},local,cloud);return {poly_score:out.poly_score,xp:out.leren_xp_v2,mistakes:out.leren_mistakes}});
 console.log(JSON.stringify({restore:r,after:s,syncMergeCraftedCloud:m,errs},null,1));
 require('fs').writeFileSync((process.env.EV||require('path').resolve(__dirname,'out'))+'/xp-overflow-result.json',JSON.stringify({restore:r,after:s,syncMergeCraftedCloud:m,errs},null,1));
 await p.screenshot({path:(process.env.EV||require('path').resolve(__dirname,'out'))+'/xp-overflow.png'});await b.close()})();
