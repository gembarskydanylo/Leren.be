// EDU-001 · one HTML file with the learning centre on its own, to try it without the site: node tools/edu-demo.cjs [out.html]
// Same modules as the app; speech is the device's voice, results stay in this file's own storage. Not part of a release (not in sw.js).
const fs = require('node:fs'), path = require('node:path'), root = path.join(__dirname, '..'), out = process.argv[2] || path.join(root, 'edu-001-demo.html');
const read = f => fs.readFileSync(path.join(root, f), 'utf8'), js = f => read(f).replace(/<\/script/gi, '<\\/script');
const css = ['modules/design-system/tokens.css', 'modules/grammar/style.css'].map(read).join('\n').replace(/<\/style/gi, '');
const mods = ['smart/engine', 'grammar/core', 'grammar/notes', 'grammar/lessons', 'grammar/verbs', 'grammar/talk', 'grammar/jobs', 'grammar/jobs/bouw', 'grammar/ui'].map(m => '<script>' + js('modules/' + m + '.js') + '</script>').join('\n');
fs.writeFileSync(out, `<!doctype html><html lang="uk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Leren.be: демо навчального центру</title>
<style>${css}
*{box-sizing:border-box}body{margin:0;background:var(--lb-canvas);color:var(--lb-ink);font:16px/1.5 system-ui,sans-serif}main{max-width:34rem;margin:0 auto;padding:32px 20px;display:grid;gap:16px}h1{font-size:1.75rem;margin:0}p{margin:0}select,main button{font:inherit;min-height:48px;padding:10px 16px;border-radius:12px;border:1px solid var(--lb-control);background:var(--lb-surface);color:inherit}main button{background:var(--lb-brand);color:#fff;font-weight:700;border:0}#msg{position:fixed;inset:auto 16px 16px;z-index:99999;background:#17201c;color:#fff;padding:14px 16px;border-radius:12px;text-align:center}</style></head><body>
<main><h1>Навчальний центр</h1><p>Демоверсія для перевірки. Результати зберігаються лише в цьому файлі й не потрапляють у ваш прогрес на сайті. Звук читає голос вашого пристрою.</p>
<label>Мова пояснень<br><select id="lang" name="lang"><option value="uk">Українська</option><option value="en">English</option><option value="fr">Français</option><option value="ar">العربية</option></select></label>
<button id="open" type="button">Відкрити центр</button></main><div id="msg" role="status" hidden></div>
${mods}
<script>(()=>{const $=id=>document.getElementById(id),lang=$('lang'),SR=window.SpeechRecognition||window.webkitSpeechRecognition;let store,rec=null,timer,run=0;
 try{store=localStorage;store.setItem('edu-demo','1')}catch(e){const m=new Map();store={getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>void m.set(k,String(v)),removeItem:k=>void m.delete(k)}}
 const msg=t=>{const m=$('msg');m.textContent=t;m.hidden=false;clearTimeout(timer);timer=setTimeout(()=>{m.hidden=true},3500)},app=()=>msg('Цей розділ відкривається в самому застосунку.');
 const speak=(t,rate,who,done)=>{const s=window.speechSynthesis,my=++run;if(!s){msg('Цей браузер не вміє читати вголос.');return}s.cancel();const u=new SpeechSynthesisUtterance(t),v=s.getVoices().filter(x=>/^nl/i.test(x.lang)).sort((a,b)=>/BE/i.test(b.lang)-/BE/i.test(a.lang));u.lang='nl-BE';if(v.length)u.voice=v[who==='B'&&v.length>1?1:0];if(who==='B')u.pitch=.8;u.rate=rate||1;u.onend=()=>{if(my===run&&done)done()};s.speak(u)};
 const bridge=()=>({storage:store,ui:()=>lang.value,explain:()=>lang.value,level:()=>'a11',minutes:()=>10,say:(t,b,r)=>speak(t,r),sayAuto:t=>speak(t),line:(t,b,r,who,done)=>speak(t,r,who,done),stop:()=>{run++;window.speechSynthesis?.cancel()},
  canListen:()=>!!SR,listen:(ok,fail)=>{try{rec=new SR();rec.lang='nl-BE';rec.maxAlternatives=3;let got=false;rec.onresult=e=>{got=true;ok([...e.results[0]].map(a=>a.transcript))};rec.onerror=e=>{got=true;fail(e.error)};rec.onend=()=>{rec=null;if(!got)fail('no-speech')};rec.start()}catch(e){fail('error')}},stopListening:h=>{if(rec)h==='finish'?rec.stop():rec.abort()},
  log(){},finish:(id,good,write)=>write()?good*5:-1,dueWords:()=>0,words:()=>[],answerWord(){},buildLevel:()=>Number(store.getItem('edu-demo-build'))||1,setBuildLevel:n=>store.setItem('edu-demo-build',String(n)),saved(){},job:()=>store.getItem('edu-demo-job')||'',setJob:id=>store.setItem('edu-demo-job',id),lexi:()=>msg('Lexi відповідає лише в застосунку.'),closed(){},
  go:{words:app,games:app,exams:app,progress:app,read:app,write:app}});
 lang.onchange=()=>{document.documentElement.lang=lang.value;document.documentElement.dir=lang.value==='ar'?'rtl':'ltr'};$('open').onclick=()=>LerenGrammar.open(bridge())})()</script></body></html>`);
console.log(out + ' ' + Math.round(fs.statSync(out).size / 1024) + ' KB');
