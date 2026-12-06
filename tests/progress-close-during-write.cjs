// Terminate a writer at each side of the synchronous storage commit. The remaining
// tab must be able to continue; an uncommitted gain must never be materialised.
const assert=require('node:assert/strict');
const {start}=require('./lib/local-app.cjs');
(async()=>{
 const app=await start();
 try {
  const reader=await app.tab();
  for(const committed of [false,true]){
   const writer=await app.tab(), cdp=await app.ctx.newCDPSession(writer);
   await cdp.send('Debugger.enable');
   const paused=new Promise(resolve=>cdp.once('Debugger.paused',resolve));
   const before=await reader.evaluate(()=>LerenMerge.xpTotal(xpStored()));
   const writing=writer.evaluate(after=>{
    const set=Storage.prototype.setItem;
    Storage.prototype.setItem=function(k,v){
     if(k!=='leren_xp_v2')return set.call(this,k,v);
     if(!after)debugger;
     set.call(this,k,v);
     if(after)debugger;
    };
    addXP(17);
   },committed).catch(()=>{});
   await paused;
   await writer.close();
   await writing;
   await reader.evaluate(()=>addXP(11));
   await reader.reload();
   await reader.waitForFunction(()=>typeof score==='number');
   assert.equal(await reader.evaluate(()=>score),before+11+(committed?17:0));
  }
  console.log('PASS: closed renderer before and after the ledger write; exactly the committed gain survived');
 } finally {await app.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
