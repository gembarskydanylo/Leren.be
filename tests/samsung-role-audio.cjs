// Samsung recording, 06:53 and 07:05. Hold speech completion until explicitly released.
const assert=require('node:assert/strict');
const {start}=require('./lib/local-app.cjs');
(async()=>{
 const app=await start();
 try{
  const p=await app.tab();
  await p.clock.install();
  await p.clock.pauseAt(new Date(Date.now()+2000));
  const answer='Bij mijn zus. We hebben ook een museum bezocht.';
  await p.evaluate(answer=>{
   window.__lb057Test=[];
   window.__roles=[];window.say=(text,b,cb,rate,auto,kind,role)=>{window.__roles.push(role);window.__lb057Test.push(text);return new Promise(resolve=>window.finishVoice=resolve)};
   document.querySelector('.td-start').click();
   if(!document.querySelector('.fl-task'))throw Error('Study card missing');
   setView('games');renderGamesHome();
   rpStart({title:'Test',hint:'',a:'Alex',b:'Sam',lines:[['B',answer],['A','Was het mooi weer?'],['B','Ja.']]},'B',1);
   const button=[...document.querySelectorAll('#card .opt')].find(b=>b.textContent===answer);
   button.click();button.click();
  },answer);
  await p.clock.runFor(6000);
  assert.deepEqual(await p.evaluate(()=>window.__lb057Test),[answer]);
  await p.evaluate(()=>finishVoice('ended'));
  assert.deepEqual(await p.evaluate(()=>window.__lb057Test),[answer,'Was het mooi weer?']);
  assert.deepEqual(await p.evaluate(()=>window.__roles),['B','A']);
  console.log('PASS Samsung role audio: no stale lesson, no cut-off or duplicate');
 }finally{await app.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
