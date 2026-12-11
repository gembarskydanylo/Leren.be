// Reference transaction semantics for a future trusted backend. Memory only.
const assert = require('node:assert/strict');
const deleted = new Set();
const documents = new Map();
function commit(uid, data) {
  if (deleted.has(uid)) return false;
  documents.set(uid, data);
  return true;
}
function revoke(uid) {
  deleted.add(uid);
  documents.delete(uid);
}
for (const order of ['write-first','delete-first']) {
  deleted.clear();
  documents.clear();
  const uid='synthetic-former';
  if(order==='write-first')commit(uid,'progress');
  revoke(uid);
  assert.equal(commit(uid,'queued old device'),false);
  assert.equal(documents.has(uid),false);
  assert.equal(commit('synthetic-new','new registration'),true);
}
console.log('PASS: deletion marker blocks a later write in both serial transaction orders');
