const {waitAsync} = require('../../lib/wait-async.cjs'); // TEST-060: waitForFunction does not await a Promise
const assert = require('node:assert/strict');
const {start} = require('../../lib/local-app.cjs');

async function main() {
 const app = await start();
 let failed=false;
 try {
  for (const count of [2,5,10]) {
   const tabs=[];
   for(let i=0;i<count;i++) tabs.push(await app.tab());
   await waitAsync(tabs[0], n => navigator.locks.query().then(s=>s.held.filter(l=>l.name.startsWith('leren-xp-part-')).length===n),count);
   const get = () => tabs[0].evaluate(()=>LerenMerge.xpTotal(xpStored()));
   const before=await get();
   const rounds=60;
   for(let r=0;r<rounds;r++) {
    const ok=await Promise.all(tabs.map((p,i)=>p.evaluate(id=>[addXP(1),addXP(2,id)],'054b:'+count+':'+r+':'+i)));
    assert(ok.every(x=>x.every(Boolean)));
   }
   const expected=count*rounds*3;
   // Storage-event delivery differs under load. Assert the exact total after
   // bounded convergence, then independently read it again after a reload.
   await tabs[0].waitForFunction(n=>LerenMerge.xpTotal(xpStored())===n,before+expected,{timeout:5000});
   const actual=await get()-before;
   const reboot=await app.tab();
   const reopened=await reboot.evaluate(()=>score)-before;
   console.log(JSON.stringify({tabs:count,rounds,writes:2*count*rounds,expected,actual,reopened}));
   if(actual!==expected||reopened!==expected)failed=true;
   await Promise.all([...tabs,reboot].map(p=>p.close()));
  }
 } finally {await app.close()}
 if(failed) process.exitCode=1;
}
main().catch(e=>{console.error(e);process.exitCode=1});
