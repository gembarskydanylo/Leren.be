// /guides/ in a real browser: on phones (320×640, 390×844), a tablet and a desktop, with and without JavaScript, the
// hub and the 16 guides show their h1 and text, have no horizontal scroll and no page errors; without JavaScript the
// hub still lists all 16 guides; the hub in English (?lang=en) shows no "test version" label.
// Needs Playwright with Chromium; skipped otherwise. Run: node tests/guides-browser.cjs
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
let chromium;try{({chromium}=require('playwright'))}catch{console.log('SKIP: Playwright is not installed');process.exit(0)}
const root=path.join(__dirname,'..'),T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.woff':'font/woff'};
const server=http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname));if(f.endsWith(path.sep))f+='index.html';if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
const pages=['guides/','guides/niderlandska-dlia-ukraintsiv-belhiia.html','guides/nt2-dlia-pochatkivtsiv.html','guides/niderlandska-povsiakdenne-zhyttia.html','guides/movna-pidhotovka-intehratsiia-belhiia.html',
 'guides/kotra-hodyna-niderlandskoiu.html','guides/niderlandska-u-likaria-i-v-aptetsi.html','guides/flamandska-chy-niderlandska.html','guides/niderlandska-dlia-roboty-v-belhii.html',
 'guides/niderlandska-dlia-budivnytstva-i-remontu.html','guides/pidhotovka-do-nt2-a1.html','guides/niderlandska-dlia-batkiv-shkoliariv.html','guides/100-niderlandskykh-fraz.html','guides/niderlandska-v-supermarketi.html','guides/niderlandska-v-komuni.html','guides/niderlandska-dlia-vodiiv.html','guides/niderlandska-dlia-poshuku-zhytla.html']; // TEST-060: 16 guides // 20.12.2026: eight guides
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const B='http://127.0.0.1:'+server.address().port+'/';
 let browser;try{browser=await chromium.launch()}catch{console.log('SKIP: no Chromium');server.close();return}
 const done=[];
 try{
  for(const [w,h] of [[320,640],[390,844],[820,1180],[1280,800],[1920,1080]])for(const js of [true,false]){
   const ctx=await browser.newContext({viewport:{width:w,height:h},javaScriptEnabled:js}),page=await ctx.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
   for(const p of pages){
    await page.goto(B+p);
    const r=await page.evaluate(()=>{const h1=document.querySelector('h1');return {h1:h1&&h1.getBoundingClientRect().height>0?h1.textContent.trim():'',over:document.documentElement.scrollWidth-innerWidth,text:document.body.innerText.length,links:[...document.querySelectorAll('nav.related a')].filter(a=>a.getBoundingClientRect().height>0).length}});
    const tag=w+'x'+h+(js?'':'/no-js')+' '+p;
    assert(r.h1,tag+': visible h1');assert(r.over<=1,tag+': no horizontal scroll ('+r.over+'px)');assert(r.text>(p==='guides/'?300:1500),tag+': text visible ('+r.text+')');
    if(p==='guides/')assert.equal(r.links,16,tag+': hub lists the 16 guides');
   }
   assert.deepEqual(errors,[],w+'x'+h);done.push(w+'x'+h+(js?'':' no-JS'));await ctx.close();
  }
  { // TEST-060B: text at 200 % and a wider system font (DejaVu Sans, as on the CI runner) on phones: long words wrap, no sideways scroll
   const ctx=await browser.newContext({viewport:{width:320,height:640},bypassCSP:true}),page=await ctx.newPage();await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
   for(const p of pages){await page.goto(B+p);await page.addStyleTag({content:'html{font-size:200%!important}*{font-family:"DejaVu Sans",sans-serif!important}'});
    for(const w of [320,390]){await page.setViewportSize({width:w,height:640});const over=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);assert(over<=1,p+' '+w+'px, text 200 %: no horizontal scroll ('+over+'px)')}}
   done.push('text 200 % at 320 / 390 px');await ctx.close();
  }
  const ctx=await browser.newContext(),page=await ctx.newPage();await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
  await page.goto(B+'guides/?lang=en');await page.waitForFunction(()=>document.querySelector('h1').textContent==='Dutch for your day');
  assert(!/test version/i.test(await page.textContent('footer')),'English hub: no test label');await ctx.close();
  console.log('PASS: guides in the browser — hub + 16 guides on '+done.join(', ')+': visible h1 and text, hub lists 16 guides, no horizontal scroll, no errors; English hub without a test label');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exit(1)});
