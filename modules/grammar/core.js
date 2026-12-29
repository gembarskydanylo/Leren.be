/* EDU-001 · Grammar centre, pure logic: no DOM, no storage, no network (tests run it in node).
   - sentences are written as parts («T:vandaag|V:werk|S:ik|P:thuis.»), so every correct word order is COMPUTED, not listed;
   - a wrong order gets a reason (why), not only «wrong»;
   - an exercise keeps the state shape of a word card, scheduled by LerenSRS + LerenSmart (modules/review, modules/smart).
   Parts: X fixed opening («Ja,») · Q question word · S subject · V conjugated verb · T time · K known object · O object ·
   N niet · P place · D direction · A predicate · E verb at the end ·
   R reflexive word (me, zich; right after the verb or the subject) · B a clause with omdat / dat / als, kept whole. */
(()=>{'use strict';
 const DAY=864e5,W={S:0,R:.5,T:1,K:1.5,O:2,N:3,P:4,D:5,A:5,E:9};
 const norm=s=>String(s||'').toLowerCase().replace(/[’‘`]/g,"'").replace(/[.,!?;:«»"]/g,' ').replace(/\s+/g,' ').trim();
 const cap=s=>s.replace(/^(['’]\w\s+)?(\p{L})/u,(m,a,b)=>(a||'')+b.toUpperCase());
 // jij/je drops the -t behind the verb («jij werkt», «werk jij»), so its verb form fits one order only — except these.
 const SAME=new Set(['moet','weet','eet','heet','zit','praat','mag','kan','wil','zal']);

 function parse(src){
  const end=/[.?!]$/.exec(src)?.[0]||'.';
  const parts=src.replace(/[.?!]$/,'').split('|').map((p,i)=>{const m=/^([XQSVRTKONPDAEB]):(.+)$/.exec(p.trim());if(!m)throw Error('Bad sentence part: '+src);return {k:m[1],t:m[2],i}});
  const type=end==='?'?(parts.some(p=>p.k==='Q')?'wh':'yn'):'st';
  return {parts,end,type};
 }
 const text=(list,end)=>cap(list.map((p,i)=>p.t+(p.k==='B'&&i<list.length-1?',':'')).join(' '))+end;
 const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(r=>[x,...r]));
 // The part after the verb. 1 = usual, 2 = heard and understood, not what a course teaches, 0 = wrong.
 function middle(list){
  const b=list.findIndex(p=>p.k==='B');if(b>=0)return b===list.length-1&&b>0?middle(list.slice(0,b)):0;
  const s=list.findIndex(p=>p.k==='S'),e=list.findIndex(p=>p.k==='E');
  // «Ik sta op om zeven uur»: a time or place with a preposition may follow the last verb. Heard everywhere, not what a course teaches first.
  if(e>=0&&e===list.length-2&&'TP'.includes(list[e+1].k)&&/^(om|in|op|bij|met|voor|na|aan|tot|tijdens|rond) /i.test(list[e+1].t))return middle([...list.slice(0,e),list[e+1],list[e]])?2:0;
  if(s>0||e>=0&&e!==list.length-1)return 0;
  const m=list.filter(p=>p.k!=='S'&&p.k!=='E');
  const usual=a=>a.every((p,i)=>a.slice(i+1).every(q=>W[p.k]<=W[q.k]||p.k==='K'&&q.k==='T'||p.k==='P'&&q.k==='O'||p.k==='O'&&q.k==='T'&&p.free));
  if(usual(m))return 1;
  const last=m[m.length-1];
  return last&&last.k==='T'&&!m.some(p=>p.k==='N')&&usual(m.slice(0,-1))?2:0;
 }
 // Every accepted order: [{text, tier, seq}], the written one first.
 function orders(src){
  const {parts,end,type}=parse(src),X=parts.filter(p=>p.k==='X'),V=parts.find(p=>p.k==='V'),rest=parts.filter(p=>p.k!=='X'&&p.k!=='V'),out=new Map();
  const add=(seq,tier)=>{const t=text([...X,...seq],end),k=norm(t);if(!out.has(k)||out.get(k).tier>tier)out.set(k,{text:t,tier,seq:seq.map(p=>p.k)})};
  add(parts.filter(p=>p.k!=='X'),1);
  if(type==='yn')for(const m of perms(rest)){const t=middle(m);if(t&&m[0].k==='S')add([V,...m],t)}
  if(type==='wh'){const Q=rest.find(p=>p.k==='Q');for(const m of perms(rest.filter(p=>p!==Q))){const t=middle(m);if(t)add([Q,V,...m],t)}}
  if(type==='st'){
   const S=rest.find(p=>p.k==='S'),first=parts.filter(p=>p.k!=='X')[0]===S,jij=S&&/^(jij|je)$/i.test(S.t)&&!SAME.has(V.t.toLowerCase());
   for(const f of rest){if('NER'.includes(f.k)||jij&&(f===S)!==first)continue;
    for(const m of perms(rest.filter(p=>p!==f))){const t=middle(m);if(t)add([f,V,...m],Math.max(t,'STP'.includes(f.k)||f.k==='B'&&!/^dat /i.test(f.t)?1:2))}}
  }
  return [...out.values()];
 }
 // Which parts the learner's words form, in order; null when a word group is broken up or a word is missing.
 function split(words,parts){
  if(!words.length)return parts.length?null:[];
  for(const p of parts){const w=norm(p.t).split(' ');if(w.every((x,i)=>x===words[i])){const r=split(words.slice(w.length),parts.filter(q=>q!==p));if(r)return [p,...r]}}
  return null;
 }
 /* Check an order. → {ok, tier, best, why:[note key, …args]} ; extra: {wrongWord:[note…]} for the odd tile. */
 function check(src,answer,extra={}){
  const all=orders(src),best=all[0].text,a=norm(answer),hit=all.find(o=>norm(o.text)===a);
  if(hit)return {ok:true,tier:hit.tier,best,said:hit.text,why:hit.tier===2?['tier2']:null};
  const bad=a.split(' ').find(w=>extra[w]);if(bad)return {ok:false,best,why:extra[bad]};
  const {parts,type}=parse(src),need=norm(parts.map(p=>p.t).join(' ')).split(' ').length;
  if(a.split(' ').filter(Boolean).length<need)return {ok:false,best,why:['short']};
  const seq=split(a.split(' '),parts);
  if(!seq){const g=parts.find(p=>norm(p.t).includes(' ')&&!a.includes(norm(p.t)));return {ok:false,best,why:g?g.k==='B'?['subend',g.t.split(' ')[0]]:['chunk',g.t]:['order']}}
  const s=seq.filter(p=>p.k!=='X'),v=s.findIndex(p=>p.k==='V'),V=s[v],S=s.find(p=>p.k==='S'),low=p=>p?p.t:'';
  let why=['order'];
  if(seq[0]!==s[0]?false:parts.some(p=>p.k==='X'))why=['open',low(parts.find(p=>p.k==='X'))];
  else if(type==='yn')why=v!==0?['yn',V.t]:s[1]!==S?['sub',low(S),V.t]:tail(s);
  else if(type==='wh')why=s[0].k!=='Q'?['wh',low(s.find(p=>p.k==='Q'))]:v!==1?['whv',V.t]:S&&s[2]!==S?['sub',low(S),V.t]:tail(s);
  else if(v===0)why=['v1',V.t];
  else if(v>=2)why=s[0].k==='B'?['subinv',V.t]:s[0]===S?['v2',V.t]:['inv',s[0].t,V.t,low(S)];
  else if(s[0]!==S&&s[2]!==S)why=['sub',low(S),V.t];
  else if(S&&/^(jij|je)$/i.test(S.t)&&!all.some(o=>o.seq[0]===s[0].k))why=['jijform',V.t];
  else why=tail(s);
  return {ok:false,best,why};
 }
 function tail(s){if(s[s.length-1].k==='B')s=s.slice(0,-1);const e=s.findIndex(p=>p.k==='E'),n=s.findIndex(p=>p.k==='N'),r=s.findIndex(p=>p.k==='R');
  if(r>=0&&!'VS'.includes(s[r-1]?.k))return ['reflpos',s[r].t];
  if(e>=0&&e!==s.length-1)return ['end',s[e].t];
  if(n>=0&&s.some((p,i)=>i>n&&'TK'.includes(p.k)||i<n&&i>1&&'PDA'.includes(p.k)))return ['nietpos'];
  return ['order']}
 // Tiles: easy = whole groups, else single words; hard adds the odd word. Capital only for names.
 function tiles(src,level,odd=[]){
  const {parts}=parse(src),low=t=>t.replace(/^(Ja|Nee),?$/,(m,w)=>w.toLowerCase());
  const t=level<=1?parts.map(p=>low(p.t)):parts.flatMap(p=>low(p.t).split(' '));
  return level>=3?t.concat(odd):t;
 }
 const lev=(a,b)=>{let r=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const n=[i];for(let j=1;j<=b.length;j++)n[j]=Math.min(n[j-1]+1,r[j]+1,r[j-1]+(a[i-1]===b[j-1]?0:1));r=n}return r[b.length]};
 // A typed word: right, one-letter slip that is NOT another real form (close), or wrong. forms: known wrong forms.
 function typed(answer,right,forms=[]){const a=norm(answer),R=String(right).split('|').map(norm);if(R.includes(a))return 'ok';
  if(!a||forms.map(norm).includes(a))return 'no';return R.some(r=>r.length>=5&&lev(a,r)===1&&a.slice(-2)===r.slice(-2))?'close':'no'}

 // ---- Progress: leren_grammar_v1 = {v:1, l:{lesson:{b best right answers,n of,t}}, x:{exercise: card state}}
 const obj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v),int=v=>Number.isFinite(Number(v))&&Number(v)>0?Math.floor(Number(v)):0;
 const KEYS=/^[a-z0-9.:_-]{1,40}$/i,unsafe=new Set(['__proto__','constructor','prototype']);
 function clean(raw){const o={v:1,l:{},x:{}};if(!obj(raw))return o;
  if(obj(raw.l))for(const [k,v] of Object.entries(raw.l))if(KEYS.test(k)&&!unsafe.has(k)&&obj(v))o.l[k]={b:Math.min(int(v.b),int(v.n)),n:int(v.n),t:int(v.t)};
  if(obj(raw.x))for(const [k,v] of Object.entries(raw.x))if(KEYS.test(k)&&!unsafe.has(k)&&obj(v))o.x[k]={...v,seen:int(v.seen),correct:int(v.correct),wrong:int(v.wrong),streak:int(v.streak),due:int(v.due),t:int(v.t),known:!!v.known};
  return o}
 function observe(state,id,ok,{ms=0,hint=false,now=Date.now()}={}){
  const s=state.x[id]||(state.x[id]={seen:0,correct:0,wrong:0,streak:0,due:0,known:false,t:0}),prevT=s.t,prevStreak=s.streak;
  s.seen++;globalThis.LerenSRS.update(s,ok,now);
  const Sm=globalThis.LerenSmart;if(Sm){Sm.observe(s,{ok,ms,hint,prevT,prevStreak,now});Sm.adjust(s,{ok,ms,hint,now})}
  return s}
 const AREAS=['words','grammar','order','verbs','listening','writing','speaking'];
 const areaOf=(ex,lesson)=>({b:'order',l:'listening',h:'listening',g:'writing',s:'speaking',v:'verbs'})[ex.t]||(['zijn','hebben','pres','irr','imp'].includes(lesson)?'verbs':['order','inv','yn','short','sub'].includes(lesson)?'order':'grammar');
 // Accuracy per area from the last answers of each exercise; null until 4 answers.
 function areas(state,index){const a=Object.fromEntries(AREAS.map(k=>[k,{ok:0,n:0}]));
  for(const [id,s] of Object.entries(state.x)){const e=index.get(id);if(!e)continue;const r=typeof s.r==='string'&&s.r?s.r:'1'.repeat(s.correct)+'0'.repeat(s.wrong);for(const c of r.slice(-8)){a[e.area].n++;if(c==='1')a[e.area].ok++}}
  return Object.fromEntries(AREAS.map(k=>[k,{...a[k],pct:a[k].n>=4?Math.round(a[k].ok/a[k].n*100):null}]))}
 const due=(state,index,now=Date.now())=>Object.entries(state.x).filter(([id,s])=>index.has(id)&&s.seen&&s.due<=now).sort((a,b)=>globalThis.LerenSRS.weight(b[1],now)-globalThis.LerenSRS.weight(a[1],now)).map(([id])=>id);
 // Practice made of what the learner has already met: due and wrong first, then the weakest areas, then the least seen.
 function practice(state,index,{n=10,area=null,now=Date.now(),rnd=Math.random,ok=()=>true}={}){
  const open=[...index.values()].filter(e=>(!area||e.area===area)&&ok(e)&&(state.x[e.id]||state.l[e.lesson])),A=areas(state,index),D=new Set(due(state,index,now));
  const score=e=>{const s=state.x[e.id];return (D.has(e.id)?100+Math.min(30,(s.wrong||0)*10):0)+(A[e.area].pct===null?20:(100-A[e.area].pct)/2)-(s?Math.min(30,(now-s.due<0?15:0)+s.streak*5):0)+rnd()*10};
  const list=open.map(e=>({e,s:score(e)})).sort((a,b)=>b.s-a.s).map(o=>o.e),out=[];
  // no more than 3 of one kind in a row
  while(out.length<n&&list.length){let i=list.findIndex(e=>!(out.length>=2&&out.slice(-2).every(o=>o.t===e.t)));if(i<0)i=0;out.push(list.splice(i,1)[0])}
  return out}
 // 5 / 10 / 15 / 20 / 30 minutes → how many exercises of each kind; about 2½ a minute, a new lesson takes 6 minutes.
 function plan({min,due:d=0,words=0,next=null,started=false,job=false}){
  const out=[];let left=min;
  const lesson=!!next&&(min>=10||!started);if(lesson){out.push({k:'lesson',id:next,min:Math.min(min,6)});left-=6}
  if(min>=20)left-=5; // for speaking
  if(job&&(min>=15||min>=10&&(d<5||!lesson))){out.push({k:'job',min:4});left-=4}
  if(left<=0)return out;
  const slots=Math.round(left*2.5),w=Math.min(words,Math.max(0,Math.round(slots*(started?.35:1))));
  const g=started?slots-w:0;
  if(g>0)out.push({k:'review',n:g,due:Math.min(d,g),min:Math.max(1,Math.round(g/2.5))});
  if(w>0)out.push({k:'words',n:w,min:Math.max(1,Math.round(w/2.5))});
  if(min>=20)out.push({k:'speak',min:5});
  return out}
 globalThis.LerenGrammarCore={DAY,AREAS,norm,cap,parse,orders,check,tiles,typed,clean,observe,areaOf,areas,due,practice,plan};
})();
