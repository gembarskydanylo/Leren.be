const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch();const ctx=await b.newContext({serviceWorkers:'block'});const p=await ctx.newPage();
 const ext=[];await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.hostname!=='localhost'){ext.push(u.href);return r.abort()}return r.continue()});
 const logs=[];p.on('console',m=>logs.push(m.type()+': '+m.text()));p.on('pageerror',e=>logs.push('pageerror: '+e.message));
 await p.goto('http://localhost:8754/index.html');await p.waitForTimeout(2500);
 console.log(JSON.stringify({title:await p.title(),ext,logs:logs.slice(0,20),keys:await p.evaluate(()=>Object.keys(localStorage)),visible:await p.evaluate(()=>[...document.querySelectorAll('dialog[open],.modal:not([hidden])')].map(d=>d.id||d.className))},null,1));
 await p.screenshot({path:(process.env.EV||require('path').resolve(__dirname,'out'))+'/first-load.png'});
 await b.close();
})();
