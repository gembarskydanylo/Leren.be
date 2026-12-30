// Service Worker install regression. Run: node tests/sw-install.cjs
// LerenBe 273 (Codex P1-02): every page, script and stylesheet of the release (the app shell) must be in the new cache before
// the update installs; one unavailable shell file (503, network error) fails the install, so the working release and its
// cache stay. Optional media must not block an update. Older caches are deleted only when the new shell is complete.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('sw.js','utf8');
const CACHE=(source.match(/const CACHE_NAME = "([^"]+)"/)||[])[1];
const info=vm.createContext({self:{addEventListener(){},location:{origin:'http://x',hostname:'x'}},console,URL});
vm.runInContext(source+';this.__F=APP_FILES;this.__S=shellFiles();',info);
const APP=[...info.__F],SHELL=[...info.__S];
// Every local study illustration must be available offline, but none may block installation.
for(const path of new Set(Object.values(require('./fixtures/card-art-313.json')))){
 assert(APP.includes(path)&&!SHELL.includes(path),path+' must be optional and cached');
}
const studyDir='./img/study-302/';
const studyFiles=fs.readdirSync(studyDir).filter(f=>f.endsWith('.webp')).map(f=>studyDir+f);
assert.deepEqual(APP.filter(f=>f.startsWith(studyDir)).sort(),studyFiles.sort());
assert(!SHELL.some(f=>f.startsWith(studyDir)));
for(const lang of ['nl','nl-f','en','fr']){
 const manifest='./audio/'+lang+'/manifest.json';
 assert(APP.includes(manifest)&&!SHELL.includes(manifest));
}
// FIX-061C: the fake server and the fake cache hold the real bytes and types, because the worker checks what the cache gives back.
const disk=new Map(),bytes=file=>{const f=file==='./'?'index.html':file.slice(2).split('?')[0];if(!disk.has(f))disk.set(f,fs.readFileSync(f));return disk.get(f)};
const typeOf=file=>file.includes(".css")?"text/css":/\.m?js(?:\?|$)/.test(file)?"text/javascript":file.endsWith(".webmanifest")?"application/manifest+json":"text/html";
const answer=(file,body=bytes(file),type=typeOf(file))=>new Response(body,{headers:{"Content-Type":type}});
async function simulate(fail,{evict=null,damage=null}={}){
 const handlers={},added=new Set(),opened=[],deleted=[];
 let waiting=0,claimed=0,installed=false,away=2;const pauses=[];
 const old=['leren-be-v167','unrelated-cache',CACHE];
 const cache={
  async put(file,response){assert.equal(response.status,200);await this.add(file)},
  async addAll(){throw Error('install must check every shell file itself (cache.add per file)')},
  async add(file){
   if(typeof fail==='string'&&fail.startsWith('shell:')&&file===fail.slice(6))throw Error('HTTP 503');
   if(typeof fail==='string'&&fail.startsWith('flaky:')&&file===fail.slice(6)&&away-->0)throw Error('HTTP 503'); // away twice, then back
   if(fail==='optional'&&file.includes('img/'))throw Error('optional image unavailable');
   if(fail==='quota'&&added.size>=600){const e=Error('The quota has been exceeded.');e.name='QuotaExceededError';throw e}
   if(fail==='slow')await new Promise(r=>setTimeout(r,1));
   added.add(file);
  },
  async match(file){if(!added.has(file)||installed&&file===evict)return undefined;if(installed&&damage&&file===damage[0])return answer(file,damage[1],damage[2]);return SHELL.includes(file)?answer(file):{}},
 };
 const caches={open:async name=>{opened.push(name);return cache},keys:async()=>old,delete:async key=>{deleted.push(key);return true}};
 const self={addEventListener:(type,fn)=>handlers[type]=fn,skipWaiting:async()=>{waiting++},clients:{claim:async()=>{claimed++}},location:{origin:'http://x',hostname:'x'}};
 const ctx=vm.createContext({self,caches,Promise,URL,Response,crypto,btoa,console,setTimeout:(f,ms)=>{pauses.push(ms);return setTimeout(f,1)}, // FIX-061C: the pauses between the tries are recorded, not waited
  fetch:async(file,opts)=>{assert.match(opts.integrity,/^sha256-/);return answer(file)}});
 vm.runInContext(source,ctx,{timeout:2000});
 let install;handlers.install({waitUntil:p=>install=p});
 let error=null;try{await install}catch(e){error=e}
 if(typeof fail==='string'&&fail.startsWith('shell:')){
  assert.deepEqual(pauses,[1000,3000,8000],'three more tries, then the installation is refused');assert(error,'a missing shell file must reject the installation: '+fail);assert.equal(waiting,0,'no skipWaiting: '+fail);
  return;
 }
 assert.equal(error,null);assert.equal(waiting,1);
 assert(opened.every(name=>name===CACHE));
 for(const f of SHELL)assert(added.has(f),'shell file cached: '+f);
 assert(added.has('./dict/nl.json'));assert(added.has('./modules/learning-path/invitation.js?v=301'));assert(added.has('./modules/learning-path/invitation.css?v=1'));
 if(fail==='optional')assert(added.size<APP.length,'some optional files should fail');
 else if(fail==='quota')assert.equal(added.size,600,'cache quota: the shell and the files that fit are kept, the update still installs');
 else assert.equal(added.size,1097+132+125+272+1+28+4+2+1+2-10+9+1+52+67); // 311: +1 (modules/back/back.js) // EDU-001: +9 (modules/grammar: 7 scripts and a stylesheet, modules/smart/engine.js; optional, not in the shell) // 305: ten Peter / Dafna portraits out (#113) // TEST-060B: +2 (fonts/unbounded-core.woff2, favicon-96.png) // TEST-060: +1 (modules/install/ui.js, install offer); +2 (fonts/nunito.woff2, fonts/unbounded.woff2; the WOFF files stay for LIFE and guides); TEST-052 picture check: +1 (modules/card-art/check.js), Lexi correct / support in the answer feedback: +2; book words: +1 (modules/book-words/data.js); «In welke bak?»: +4 (afval game.js, art.js, style.css, tile); TEST-051: +2 (audio-manager/audio.js, img/lexi/states/thinking.webp); release 292: +2 (lesson-conversation engine.js, lessons.js); LerenBe 3.0: +28 files (Lexi, home v2, design system, LIFE i18n), −4 unused PNGs; TEST-050: +3 (guided/core.js, today/ui.js, today/style.css); TEST-050 focus: +2 (focus-lesson/ui.js, focus-lesson/style.css)
 installed=true;let activate;handlers.activate({waitUntil:p=>activate=p});await activate;
 if(evict||damage)assert.deepEqual(deleted,[],'a shell file vanished or was damaged before activation: the previous caches stay');
 else assert.deepEqual(deleted,['leren-be-v167']);
 assert.equal(claimed,1);
}
(async()=>{
 // The shell: every script and stylesheet the release has, the pages and the manifest; media is not in it.
 assert(SHELL.length>=100,'shell lists the scripts and stylesheets ('+SHELL.length+')');
 for(const f of ['./app.js?v=318','./boot.js?v=311','./modules/focus-lesson/style.css?v=2'])await simulate('flaky:'+f); // a file that comes back does not cost the whole update
 for(const f of ['./','./index.html','./manifest.webmanifest','./app.js?v=318','./modules/learning-path/core.js?v=301','./modules/guided/core.js?v=281','./modules/focus-lesson/style.css?v=2'])assert(SHELL.includes(f),'in the shell: '+f);
 assert(!SHELL.some(f=>/\.(png|webp|jpg|m4a|json|woff2?)(\?|$)/.test(f)),'no media in the shell');
 const html=fs.readFileSync('index.html','utf8');
 for(const [,f] of html.matchAll(/<(?:script src|link rel="stylesheet" href)="(\.\/[^"]+)"/g))assert(SHELL.includes(f),'first-screen file in the shell: '+f);
 await simulate(null);
 await simulate('optional');
 for(const f of SHELL)await simulate('shell:'+f); // every single shell file, not a sample
 await simulate('quota'); // storage full while caching optional media
 await simulate('slow'); // slow network: every file still arrives, one batch of 20 at a time
 await simulate(null,{evict:'./modules/learning-path/core.js?v=301'}); // evicted between install and activate
 // damaged between install and activation: the previous, working cache is kept too
 const core='./modules/learning-path/core.js?v=301';
 for(const d of [[core,'/* damaged */'],[core,''],[core,bytes(core).subarray(0,500)],[core,'<!doctype html>','text/html'],[core,bytes(core),'text/plain'],['./','<!doctype html>']])await simulate(null,{damage:d});
 console.log('PASS: full install, optional failure tolerance, '+SHELL.length+' shell files each required (503 → no install, previous cache kept), cache quota, slow network, activation only with a complete and undamaged shell');
})().catch(e=>{console.error(e);process.exitCode=1});
