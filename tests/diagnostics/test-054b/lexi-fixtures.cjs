const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const context=vm.createContext({AbortController,setTimeout,clearTimeout,Response});
for(const f of ['modules/ai-coach/core.js','modules/lexi/engine.js']) vm.runInContext(fs.readFileSync(f,'utf8'),context);
const engine=context.LerenLexi;
const observed=[];
let respond=b=>b.mode==='ask'?Response.json({answer:'Пояснення нідерландського слова.',examples:[{lang:'nl',text:'Ik heb morgen les.',translation:'Завтра в мене урок.'}]}):Response.json({reply:'Goed, dank je.',translation:'Добре, дякую.'});
engine.configure({local:()=>true,online:()=>true,endpoint:'http://localhost/mock-ai',fetch:(_url,{body,signal})=>{
 const parsed=JSON.parse(body);
 observed.push(parsed);
 return respond(parsed,signal);
}});
const ctx={ui:'uk',target:'nl',level:'a11',topic:'Перша тема',lesson:'Вітання',question:'Hoe gaat het?'};
const messages=text=>[{role:'user',content:text}];
(async()=>{
 for(const [scenario,mode,extra,text] of [
  ['free','chat',{},'Hallo, hoe gaat het?'],
  ['speaking','chat',{},'Ik ben moe.'],
  ['roleplay','chat',{scene:'school'},'Ik heb morgen les.'],
  ['grammar','ask',{},'Поясни різницю між hebben та zijn.'],
  ['lesson','ask',{},'Повтори, будь ласка, повільніше.'],
 ]){
  const res=await engine.send(scenario,ctx,messages(text),extra);
  const req=observed.at(-1);
  assert.equal(req.mode,mode);assert.equal(req.target,'nl');assert.equal(req.lang,'uk');assert.equal(res.kind,mode);
  assert.equal(req.messages.at(-1).content,text);
  if(scenario==='lesson')assert.equal(req.focus,'lesson');
  console.log('PASS',scenario,req.mode,req.target,req.lang);
 }
 for(const [status,body,code] of [[403,{error:'forbidden'},'unavailable'],[429,{error:'slow',retry_after:1},'slow'],[500,{error:'error'},'network'],[200,{},'format']]){
  respond=()=>Response.json(body,{status});
  await assert.rejects(engine.send('free',ctx,messages('Ik begrijp het niet.')),{code});
  console.log('PASS HTTP',status,code);
 }
 respond=(_req,signal)=>new Promise((_,reject)=>signal.addEventListener('abort',()=>reject(Error('aborted')),{once:true}));
 await assert.rejects(engine.send('free',ctx,messages('Davaai.'),{timeout:20}),{code:'timeout'});
 console.log('PASS mocked timeout');
})().catch(err=>{console.error(err);process.exitCode=1});
