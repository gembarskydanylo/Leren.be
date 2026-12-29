const assert=require('node:assert/strict');
const {start}=require('../../lib/local-app.cjs');
(async()=>{
 const s=await start();
 try {
  const page=await s.tab();
  const result=await page.evaluate(()=>{
   const course=LerenLearningPath.catalog(DATA,LerenCurriculum,{text:'nl'});
   const outcomes=[];
   const learner=(label,select)=>{
    let seed=81231,xp=0,passed=0;
    const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
    const keys=new Map(),best=new Map();
    const m=LerenLearningPath.create(course,{getItem:k=>keys.get(k)||null,setItem:(k,v)=>keys.set(k,v)});
    for(let n=0;n<40;n++) {
     const next=n%5===4&&label==='review'?course.lessons[0]:m.recommended();
     if(!next)break;
     m.begin(next.id);
     for(let phase=0;phase<3;phase++) {
      for(let i=0;i<next.ids.length;i++) m.advance(m.current().id,phase===0||select(n,i,random));
      if(phase<2)m.nextPhase();
     }
     const r=m.finish();
     const old=best.get(r.id)||0;
     xp+=5*Math.max(0,r.correct-old);best.set(r.id,Math.max(old,r.correct));
     if(r.passed)passed++;
    }
    outcomes.push({label,passed,unique:m.stats().done,mastered:Object.keys(m.state.completed).filter(m.mastered).length,xpModel:xp,mistakes:m.mistakes().length,next:m.recommended()?.id});
   };
   for(const pct of [0,25,50,75,100]) learner(String(pct),(n,i)=>((n*5+i)*7)%20<pct/5);
   learner('guess',(_n,_i,r)=>r()<0.25);
   learner('improve',(n,i)=>n>=i*4);
   learner('review',()=>true);
   return {lessons:course.lessons.length,outcomes};
  });
  assert.equal(result.outcomes.length,8);
  assert.equal(result.outcomes[0].unique,0);
  assert(result.outcomes[4].unique>0);
  console.log(JSON.stringify(result,null,2));
 }finally{await s.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
