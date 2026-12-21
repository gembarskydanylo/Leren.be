// TEST-060 · LIFE device-voice guard (modules/learn-life/story-ui.mjs): the queue waits for onend, but a phone that never sends it
// must not stop the dialogue, and a slow voice that is still speaking must not be talked over. Real timers, sandboxed code.
// 1 · onstart, then silence and the voice still «speaking» at the estimate → no move; once it stops → the next line.
// 2 · no onstart and no onend at all → the next line after estimate + 3 s.
// 3 · onend in time → next line once (the guard does not move the queue a second time). Run: node tests/life-tts-guard-302.cjs
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict');
const src = fs.readFileSync('modules/learn-life/story-ui.mjs', 'utf8');
const sleep = ms => new Promise(r => setTimeout(r, ms));
function sandbox() {
 const calls = [];
 const g = {session: {state: {mode: 0}}, RATE: [1], REC: {m: new Set(), f: new Set()}, DIRS: {m: 'audio/'}, hash: x => x,
  SpeechSynthesisUtterance: class { constructor(text) { this.text = text } },
  speechSynthesis: {speaking: false, cancel() {}, getVoices: () => [], speak(u) { calls.push(u) }},
  Audio: class {}, setTimeout, clearTimeout};
 vm.runInNewContext(src.slice(src.indexOf('let audio ='), src.indexOf('\n', src.indexOf('function sayInTurn('))), g);
 return {g, calls};
}
(async () => {
 // est for 'een' at rate 1 × .9: 1000 + 3 × 75 / .9 ≈ 1250 ms
 { const {g, calls} = sandbox(); g.sayInTurn('een'); g.sayInTurn('twee');
   calls[0].onstart(); g.speechSynthesis.speaking = true;
   await sleep(1500); assert.equal(calls.length, 1, 'a voice still speaking at the estimate is not talked over');
   g.speechSynthesis.speaking = false; await sleep(1500);
   assert.equal(calls.length, 2, 'after it stops, the guard moves on'); assert.equal(calls[1].text, 'twee'); calls[1].onend() }
 { const {g, calls} = sandbox(); g.sayInTurn('een'); g.sayInTurn('twee');
   await sleep(3000); assert.equal(calls.length, 1, 'no early move without onstart');
   await sleep(1600); assert.equal(calls.length, 2, 'no onstart, no onend: the next line comes after estimate + 3 s'); calls[1].onend() }
 { const {g, calls} = sandbox(); g.sayInTurn('een'); g.sayInTurn('twee'); g.sayInTurn('drie');
   calls[0].onstart(); calls[0].onend(); assert.equal(calls.length, 2);
   await sleep(1600); assert.equal(calls.length, 2, 'the first guard does not move the queue again after onend'); calls[1].onend(); assert.equal(calls[2].text, 'drie'); calls[2].onend() }
 console.log('PASS: LIFE device-voice guard — waits for a voice still speaking, moves on when it is silent, no double move after onend');
})().catch(e => { console.error(e); process.exit(1) });
