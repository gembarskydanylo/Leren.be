const assert=require('node:assert/strict');
const {start}=require('../../lib/local-app.cjs');
(async()=>{
 const s=await start();
 try {
  const p=await s.tab();
  const got=await p.evaluate(()=>{
   setView('path');learningPath.start();
   const m=learningPath.model;
   if(!m.state.session?.ids?.length) throw Error('lesson did not start');
   m.state.session.phase=2;m.state.session.index=0;m.state.session.answers=[];
   const answer=m.current().nl,counts=[0,0,0,0],n=600,random=Math.random;let seed=298054;
   Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
   try{
    for(let i=0;i<n;i++){
     learningPath.refresh();
     const labels=[...document.querySelectorAll('#learningPath .lp-options button')].map(e=>e.textContent);
     if(labels.length!==4||labels.filter(x=>x===answer).length!==1)throw Error('wrong option fixture '+JSON.stringify(labels));
     counts[labels.indexOf(answer)]++;
    }
   }finally{Math.random=random}
   return {n,counts,answer};
  });
  const expected=got.n/4,chi2=got.counts.reduce((sum,k)=>sum+(k-expected)**2/expected,0);
  console.log(JSON.stringify({...got,chi2}));
  assert(chi2<16.27,'position distribution differs from uniform (chi-square, df=3, p<0.001)');
 }finally{await s.close()}
})().catch(err=>{console.error(err.message);process.exitCode=1});
