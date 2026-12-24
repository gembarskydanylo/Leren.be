// Loss of the first synchronous module on a navigation during an update must not disable reviews.
const assert=require('node:assert/strict'), fs=require('node:fs');
const {start,root}=require('./lib/local-app.cjs');
(async()=>{
 const app=await start({leren_auto_speech:'false'});
 try{
  const p=await app.ctx.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  let blocked=0;
  await p.route('**/modules/review/srs.js*',r=>{blocked++;return r.abort('failed')});
  await p.goto(app.base);
  assert(blocked>0);
  assert.deepEqual(errors,[]);
  const result=await p.evaluate(()=>{
   const s={seen:1,correct:0,wrong:0,streak:0,due:0};
   const now=1735689600000;
   LerenSRS.update(s,true,now);
   const due=at=>LerenSRS.due([{id:1}],()=>s,at).length;
   return [s.correct,s.streak,due(now),due(now+86400000),typeof dueItems==='function' && Array.isArray(dueItems())];
  });
  assert.deepEqual(result,[1,1,0,1,true]);
  assert.deepEqual(errors,[]);
  const read=f=>fs.readFileSync(require('node:path').join(root,f),'utf8');
  assert(read('app.js').includes(read('modules/review/srs.js').trim()),'recovery must match the canonical scheduling code byte for byte');
  console.log('PASS: review scheduling survives a failed script request');
 }finally{await app.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
