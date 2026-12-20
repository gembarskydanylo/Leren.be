// TEST-060 · Firestore Rules: a deleted account cannot be written back (QA-054-009 R2). Runs only against the local Firestore
// emulator (never production): needs Java, firebase-tools and @firebase/rules-unit-testing (NODE_PATH). Without them: SKIP.
//   cd <dir with firebase-tools> && NODE_PATH=$PWD/node_modules npx firebase emulators:exec --only firestore \
//     --project demo-leren "node <repo>/tests/diagnostics/test-060/firestore-delete-guard.cjs <repo>/firestore.rules"
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
let T; try { T = require('@firebase/rules-unit-testing') } catch { console.log('SKIP: @firebase/rules-unit-testing not installed'); process.exit(0) }
if (!process.env.FIRESTORE_EMULATOR_HOST) { console.log('SKIP: no Firestore emulator (run through firebase emulators:exec)'); process.exit(0) }
const {doc, setDoc, getDoc, deleteDoc, Timestamp, serverTimestamp} = require('firebase/firestore');
const rules = fs.readFileSync(process.argv[2] || path.join(__dirname, '../../../firestore.rules'), 'utf8');
(async () => {
 const env = await T.initializeTestEnvironment({projectId: 'demo-leren', firestore: {rules}});
 const ok = T.assertSucceeds, no = T.assertFails, seen = [];
 const db = uid => env.authenticatedContext(uid).firestore();
 const user = {blob: '{}', updated: 1, v: 1};
 const tomb = () => ({at: serverTimestamp(), expireAt: Timestamp.fromMillis(Date.now() + 2 * 864e5)});
 // 1 · a normal account works as before
 await ok(setDoc(doc(db('alice'), 'users/alice'), user)); await ok(getDoc(doc(db('alice'), 'users/alice'))); seen.push('own document read/write');
 await no(setDoc(doc(db('bob'), 'users/alice'), user)); seen.push('other user refused');
 // 2 · tombstone: only the account itself, only the server time and a TTL date within 3 days
 await no(setDoc(doc(db('bob'), 'deleted/alice'), tomb())); seen.push('tombstone of another account refused');
 await no(setDoc(doc(db('alice'), 'deleted/alice'), {...tomb(), email: 'x@y.z'})); seen.push('tombstone with personal data refused');
 await no(setDoc(doc(db('alice'), 'deleted/alice'), {at: Timestamp.fromMillis(Date.now()), expireAt: tomb().expireAt})); seen.push('tombstone with the device clock (not server time) refused');
 await no(setDoc(doc(db('alice'), 'deleted/alice'), {at: serverTimestamp(), expireAt: Timestamp.fromMillis(Date.now() + 365 * 864e5)})); seen.push('tombstone kept for a year refused');
 await ok(setDoc(doc(db('alice'), 'deleted/alice'), tomb())); seen.push('own tombstone written');
 await no(getDoc(doc(db('alice'), 'deleted/alice'))); await no(deleteDoc(doc(db('alice'), 'deleted/alice'))); await no(setDoc(doc(db('alice'), 'deleted/alice'), tomb())); seen.push('tombstone cannot be read, removed or rewritten');
 // 3 · the account document is deleted; a second device with a still-valid token tries to write it back
 await ok(deleteDoc(doc(db('alice'), 'users/alice'))); seen.push('account document deleted');
 await no(setDoc(doc(db('alice'), 'users/alice'), user)); seen.push('write-back (create) refused while the tombstone exists');
 // 4 · time-bounded: a tombstone older than 2 hours (e.g. the deletion itself failed) no longer blocks the account
 await env.withSecurityRulesDisabled(async c => { await setDoc(doc(c.firestore(), 'deleted/dave'), {at: Timestamp.fromMillis(Date.now() - 3 * 3600e3), expireAt: Timestamp.fromMillis(Date.now() + 864e5)}) });
 await ok(setDoc(doc(db('dave'), 'users/dave'), user)); seen.push('a 3-hour-old tombstone no longer blocks (no permanent lock-out)');
 // 5 · other accounts are not affected
 await ok(setDoc(doc(db('carol'), 'users/carol'), user)); await ok(setDoc(doc(db('carol'), 'users/carol'), {...user, updated: 2})); seen.push('other accounts unaffected');
 await env.cleanup();
 console.log('PASS: delete guard (Firestore emulator, synthetic uids) — ' + seen.join('; '));
})().catch(e => { console.error(e); process.exit(1) });
