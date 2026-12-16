// Samsung recording 04:34, A1.2 Perfectum. Synthetic learner on localhost.
const assert=require('node:assert/strict');
const {start}=require('./lib/local-app.cjs');
(async()=>{
 const app=await start();
 try{
  const p=await app.tab();
  const id=await p.evaluate(()=>{
   learningPath.start();
   const lesson=LerenLearningPath.catalog(DATA,LerenCurriculum).lessons.find(l=>l.ids.includes('b_pf_werken'));
   learningPath.model.begin(lesson.id);learningPath.refresh();return lesson.id;
  });
  const finish=()=>p.evaluate(id=>{
   const m=learningPath.model;m.begin(id);
   const s=m.state.session;s.phase=2;s.index=s.ids.length;s.answers=s.ids.map(()=>true);
   m.save();learningPath.refresh();
   const x=document.querySelector('#learningPath .fl-xp');
   return {xp:score,label:x?.getAttribute('aria-label'),counter:x?.textContent,gain:document.querySelector('.lp-points')?.textContent};
  },id);
  const first=await finish();console.log(first);
  assert.match(first.gain,/^\+25\b/);assert.equal(first.xp,25);
  assert.equal(first.counter,'★ 25');assert.equal(first.label,'25 балів');
  const repeat=await finish();assert.equal(repeat.xp,25);assert.equal(repeat.counter,'★ 25');assert(!repeat.gain);
  await p.reload();await p.waitForFunction(()=>typeof learningPath!=='undefined'&&learningPath);
  assert.equal(await p.evaluate(()=>score),25);
  console.log('PASS A1.2 XP on result, repeat, reload');
 }finally{await app.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
