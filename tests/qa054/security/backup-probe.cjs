// Offline: crafted backup files fed to the app's own backupRestore() on localhost (local test origin only).
const {chromium}=require('playwright');const fs=require('fs');
const EV=(process.env.EV||require('path').resolve(__dirname,'out'))+'/';
(async()=>{
 const b=await chromium.launch();const out={};
 async function run(name,makeTxt,after){
  const ctx=await b.newContext({serviceWorkers:'block'});const p=await ctx.newPage();
  await ctx.route('**/*',r=>new URL(r.request().url()).hostname!=='localhost'?r.abort():r.continue());
  const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.dismiss());
  await p.goto('http://localhost:8754/index.html');await p.waitForTimeout(1200);
  const r=await p.evaluate(async src=>{const txt=await (new Function('return ('+src+')()'))();const res=await backupRestore(txt);return {res,xp:localStorage.getItem('leren_xp_v2'),score:localStorage.getItem('poly_score'),protoPolluted:({}).polluted===true}},makeTxt.toString());
  await p.reload();await p.waitForTimeout(1500);
  const shown=await p.evaluate(()=>({score:localStorage.getItem('poly_score'),hdr:(document.querySelector('.hdr-stats')||document.querySelector('header'))?.textContent.replace(/\s+/g,' ').slice(0,200),protoPolluted:({}).polluted===true}));
  if(after)Object.assign(shown,await p.evaluate(after));
  await p.screenshot({path:EV+'backup-'+name+'.png'});
  out[name]={restore:r,afterReload:shown,pageErrors:errs.slice(0,5)};await ctx.close();
 }
 // A: v3 (no digest needed) with a giant XP base
 await run('v3-huge-xp',async()=>JSON.stringify({app:'leren.be',v:3,keys:{leren_xp_v2:JSON.stringify({v:2,base:999999999999,g:{},d:{}}),poly_score:'999999999'}}));
 // B: v4 with a self-computed digest (digest is integrity only, not authenticity)
 await run('v4-selfsigned-xp',async()=>{const keys={leren_xp_v2:JSON.stringify({v:2,base:5e15,g:{},d:{}})};const b=await LerenMerge.buildBackup(keys);return JSON.stringify(b)});
 // C: v2 legacy with score 1e308
 await run('v2-score-1e308',async()=>JSON.stringify({store:{},score:1e308}));
 // D: __proto__ keys at every level
 await run('proto-keys',async()=>JSON.stringify({app:'leren.be',v:3,keys:{"__proto__":JSON.stringify({polluted:true}),leren_path_v1:'{"__proto__":{"polluted":true},"completed":{"__proto__":5},"mistakes":[],"entries":{"__proto__":{"polluted":true}}}',poly_progress:'{"__proto__":{"seen":1,"polluted":true},"hond":{"seen":1,"__proto__":{"polluted":true}}}',leren_xp_v2:'{"v":2,"base":0,"g":{"__proto__":5,"constructor":7},"d":{"__proto__":{"2026-12-10":5}}}'}}),
  ()=>({path:localStorage.getItem('leren_path_v1'),prog:localStorage.getItem('poly_progress'),xp:localStorage.getItem('leren_xp_v2')}));
 // E: type confusion on keys without a CHECK rule (any leren_* key is accepted as an arbitrary string)
 await run('type-confusion',async()=>JSON.stringify({app:'leren.be',v:3,keys:{leren_week:'"string-not-object"',leren_profile_v1:'[1,2,3]',leren_today_x:'x'.repeat(10),leren_mistakes:'{"nl":5}',leren_rewards_whatever:'1'}}),
  ()=>({week:localStorage.getItem('leren_week'),profile:localStorage.getItem('leren_profile_v1'),mist:localStorage.getItem('leren_mistakes')}));
 // F: size: 4.9 MB backup of many arbitrary leren_ keys (accepted? stored?)
 await run('many-keys',async()=>{const keys={};for(let i=0;i<4000;i++)keys['leren_junk_'+i]='x'.repeat(1000);return JSON.stringify({app:'leren.be',v:3,keys})},()=>({junk:Object.keys(localStorage).filter(k=>k.startsWith('leren_junk_')).length}));
 fs.writeFileSync(EV+'backup-probe-result.json',JSON.stringify(out,null,1));console.log(JSON.stringify(out,null,1));
 await b.close();
})();
