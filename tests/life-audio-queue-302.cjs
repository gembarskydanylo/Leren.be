const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('modules/learn-life/story-ui.mjs','utf8');
const calls=[],clips=[];
const g={
 session:{state:{mode:0}},RATE:[1],REC:{m:new Set(['clip']),f:new Set()},DIRS:{m:'audio/'},hash:x=>x,
 SpeechSynthesisUtterance:class{constructor(text){this.text=text}},
 speechSynthesis:{cancel(){},getVoices:()=>[],speak(u){calls.push(u)}},
 Audio:class{constructor(){clips.push(this)}play(){}pause(){this.paused=true}},
 setTimeout,clearTimeout // the guard for a device voice that never ends (story-ui.mjs) uses the browser timers
};
vm.runInNewContext(src.slice(src.indexOf('let audio ='),src.indexOf('\n',src.indexOf('function sayInTurn('))),g);
g.sayInTurn('een');g.sayInTurn('twee');
assert.deepEqual(calls.map(x=>x.text),['een']);
calls[0].onend();assert.equal(calls[1].text,'twee');
g.sayInTurn('clip');g.sayInTurn('drie');calls[1].onend();
clips[0].onerror();assert.equal(calls[2].text,'clip');
calls[2].onend();assert.equal(calls[3].text,'drie');
g.sayInTurn('vier');g.stopAudio();calls[3].onend();
assert.equal(calls.length,4);
console.log('PASS LIFE speech order, broken recording, cancelled scene');
