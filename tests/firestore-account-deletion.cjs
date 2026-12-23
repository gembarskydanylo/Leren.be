// FIX-061C · account deletion against a LOCAL Firestore emulator (never a real project; synthetic uids, unsigned emulator tokens).
// 1. The candidate Rules (security/firestore.candidate.rules) differ from firestore.rules only in users/ and deleted/, and every
//    refusal of the current Rules is still a refusal. 2. Negative tests of the marker protocol over REST, as the app talks.
// 3. The REAL client code — this tree and the published 301, 303 (and 304 when its branch is here) cut out of app.js — deletes and
//    syncs through the emulator: a deleted copy never comes back; success is reported only after the server confirmed.
// Without a jar / Java: SKIP, but a FAILURE when REQUIRE_FIRESTORE_EMULATOR=1 (CI). Run: node tests/firestore-account-deletion.cjs
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), cp = require('node:child_process');
const E = require('./lib/firestore-emulator.cjs'), root = path.join(__dirname, '..');
const current = fs.readFileSync(path.join(root, 'firestore.rules'), 'utf8'), candidate = fs.readFileSync(path.join(root, 'security/firestore.candidate.rules'), 'utf8');
const found = E.find(); if (found.skip) { if (process.env.REQUIRE_FIRESTORE_EMULATOR === '1') { console.error('FAIL: ' + found.skip); process.exit(1) } console.log('SKIP: ' + found.skip); process.exit(0) }
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url'), now = () => Math.floor(Date.now() / 1000);
const token = (uid, extra = {}) => b64({alg: 'none', typ: 'JWT'}) + '.' + b64({iss: 'https://securetoken.google.com/leren-be', aud: 'leren-be', sub: uid, user_id: uid, iat: now(), exp: now() + 3600, auth_time: now(), firebase: {sign_in_provider: 'google.com', identities: {}}, ...extra}) + '.';
(async () => {
 const e = await E.start({jar: found.jar}), db = 'projects/leren-be/databases/(default)/documents', done = []; let n = 0;
 const call = (m, p, uid, body) => fetch(p.startsWith(':') ? e.docs + p : e.docs + '/' + p, {method: m, headers: {'content-type': 'application/json', ...(uid ? {Authorization: 'Bearer ' + (uid.token || token(uid))} : {})}, body: body ? JSON.stringify(body) : undefined}).then(r => r.status);
 const copy = (xp = 42) => ({fields: {blob: {stringValue: JSON.stringify({leren_xp_v2: String(xp)})}, updated: {integerValue: String(Date.now())}, v: {integerValue: '2'}}});
 const mark = (uid, {days = 180, at = 'server', extra = {}} = {}) => ({update: {name: db + '/deleted/' + uid, fields: {expireAt: {timestampValue: new Date(Date.now() + days * 864e5).toISOString()}, ...(at === 'server' ? {} : {at: {timestampValue: at}}), ...extra}}, ...(at === 'server' ? {updateTransforms: [{fieldPath: 'at', setToServerValue: 'REQUEST_TIME'}]} : {})});
 const erase = (uid, by = uid, o) => call('POST', ':commit', by, {writes: [{delete: db + '/users/' + uid}, mark(uid, o)]});
 const is = async (p, want, what) => { const s = await p; assert.equal(want === 'ok' ? s === 200 : s === 403, true, what + ': HTTP ' + s + ', expected ' + want); n++ };
 const has = async (uid, col = 'users') => !!(await e.adminGet(col + '/' + uid));
 try {
  // 1 · same as production everywhere else; nothing that is refused today becomes allowed
  const cut = s => s.replace(/ {4}\/\/ Optional accounts:[\s\S]*?(?= {4}\/\/ Reviews need no email)/, ''); assert.equal(cut(candidate), cut(current), 'only users/ and deleted/ differ from the production Rules'); assert.notEqual(cut(current), current);
  for (const [name, rules] of [['production', current], ['candidate', candidate]]) { await e.setRules(rules); await e.wipe();
   await is(call('PATCH', 'users/a', 'a', copy()), 'ok', name + ': own copy'); await is(call('GET', 'users/a', 'a'), 'ok', name + ': own read');
   for (const [m, p, by, body] of [['GET', 'users/a', 'b'], ['PATCH', 'users/a', 'b', copy()], ['DELETE', 'users/a', 'b'], ['GET', 'users/a', null], ['PATCH', 'users/a', null, copy()], ['DELETE', 'users/a', null], ['GET', 'users', 'a'], ['PATCH', 'other/x', 'a', copy()],
     ['PATCH', 'users/a', 'a', {fields: {...copy().fields, email: {stringValue: 'x@example.com'}}}], ['PATCH', 'users/a', 'a', {fields: {...copy().fields, blob: {stringValue: 'x'.repeat(900001)}}}], ['PATCH', 'users/a', 'a', {fields: {...copy().fields, updated: {stringValue: 'now'}}}]]) await is(call(m, p, by, body), 'denied', name + ': ' + m + ' ' + p + ' by ' + by) }
  done.push('isolation as in production');
  // 2 · the marker protocol
  await e.wipe(); await call('PATCH', 'users/a', 'a', copy()); await call('PATCH', 'users/b', 'b', copy());
  await is(call('DELETE', 'users/a', 'a'), 'denied', 'deletion without the marker'); assert(await has('a'), 'the copy is still there');
  for (const [what, body] of [['marker alone while the copy exists', {writes: [mark('a')]}], ['marker of another account', {writes: [mark('b')]}], ['another account erased', {writes: [{delete: db + '/users/b'}, mark('b')]}],
    ['device time instead of server time', {writes: [{delete: db + '/users/a'}, mark('a', {at: new Date(Date.now() - 864e5).toISOString()})]}], ['marker that expires in a minute', {writes: [{delete: db + '/users/a'}, mark('a', {days: 1 / 1440})]}], ['expired marker', {writes: [{delete: db + '/users/a'}, mark('a', {days: -1})]}],
    ['marker kept for years', {writes: [{delete: db + '/users/a'}, mark('a', {days: 2000})]}], ['marker with other data', {writes: [{delete: db + '/users/a'}, mark('a', {extra: {email: {stringValue: 'x@example.com'}}})]}], ['erased and written again in one request', {writes: [{delete: db + '/users/a'}, mark('a'), {update: {name: db + '/users/a', ...copy()}}]}]])
   { await is(call('POST', ':commit', 'a', body), 'denied', what); assert(await has('a') && await has('b'), what + ': nothing was erased'); assert(!(await has('a', 'deleted')) && !(await has('b', 'deleted')), what + ': no marker') }
  const queued = token('a', {iat: now() - 3000, auth_time: now() - 864000}); // the token of a device that is offline now
  await is(erase('a'), 'ok', 'atomic deletion'); assert(!(await has('a')) && await has('a', 'deleted'), 'copy gone, marker there');
  for (const [what, by] of [['same session', 'a'], ['a queued write of an offline device', {token: queued}], ['a new sign-in with the same uid', {token: token('a', {auth_time: now() + 5})}]]) {
   await is(call('PATCH', 'users/a?currentDocument.exists=false', by, copy(999)), 'denied', what); await is(call('PATCH', 'users/a', by, copy(999)), 'denied', what + ' (no precondition)'); await is(call('POST', ':commit', by, {writes: [{update: {name: db + '/users/a', ...copy(999)}}]}), 'denied', what + ' (commit)') }
  await is(call('DELETE', 'deleted/a', 'a'), 'denied', 'marker removed by its account'); await is(call('PATCH', 'deleted/a', 'a', {fields: {at: {timestampValue: '2020-01-01T00:00:00Z'}, expireAt: {timestampValue: '2020-01-02T00:00:00Z'}}}), 'denied', 'marker moved to the past');
  await is(call('POST', ':commit', 'a', {writes: [{delete: db + '/deleted/a'}, {update: {name: db + '/users/a', ...copy(999)}}]}), 'denied', 'marker removed and copy written in one request');
  await is(call('GET', 'deleted/a', 'a'), 'ok', 'own marker can be read'); await is(call('GET', 'deleted/a', 'b'), 'denied', 'foreign marker'); await is(call('GET', 'deleted', 'a'), 'denied', 'list of markers');
  await is(erase('a'), 'ok', 'an interrupted deletion can be finished later'); assert(!(await has('a')));
  await is(call('PATCH', 'users/a2', 'a2', copy(0)), 'ok', 'a new registration (new uid) is free'); await is(call('PATCH', 'users/b', 'b', copy(43)), 'ok', 'other accounts go on');
  done.push('marker protocol');
  // 3 · real client code through the emulator
  const show = r => { const x = cp.spawnSync('git', ['-C', root, 'show', r + ':app.js'], {encoding: 'utf8', maxBuffer: 1 << 28}); return x.status ? null : x.stdout };
  const client = (src, uid, {fail = null, authFails = false} = {}) => { const calls = [], ls = {}, toasts = [];
   const a = src.indexOf('async function fsUserDoc('), z = src.indexOf('function acctRender(){', a), cutSrc = src.slice(a, z); assert(a > 0 && z > a, 'client code found');
   const env = {console, setTimeout, clearTimeout, URL, JSON, Date, Math, Object, Promise, Error, String, Number, encodeURIComponent, navigator: {onLine: true}, location: {origin: 'x', pathname: '/', reload() {}}, addEventListener() {}, confirm: () => true, view: 'path', renderRewards() {}, prodOnly() {}, prodServices: () => true, PUSH_CONFIG: {projectId: 'leren-be'}, appCheckHeaders: async h => h,
    acct: {user: {uid, getIdToken: async () => token(uid), delete: async () => { calls.push('AUTH'); if (authFails) throw Object.assign(new Error('x'), {code: 'auth/network-request-failed'}) }}, mod: {signOut: async () => {}}, rev: ''}, acctU: () => ({deleted: 'OK', err: 'ERR', delAgain: 'AGAIN'}), toast: m => toasts.push(m), acctRender() {},
    lsGet: (k, d) => k in ls ? JSON.parse(ls[k]) : d, lsSet: (k, v) => { ls[k] = JSON.stringify(v) }, localStorage: {getItem: k => ls[k] ?? null, setItem: (k, v) => { ls[k] = v }, removeItem: k => { delete ls[k] }}, loadNumber: (k, d) => d, xpLedger: () => false, progressRepair() {}, progressEpochBump() {}, syncSnapshot: () => ({leren_xp_v2: '42'}), syncable: () => true, syncMerge: (b, l, c) => ({...c, ...l}), syncObj: o => !!o && typeof o === 'object', LerenMerge: {applyAll: () => true},
    fetchT: async (u, o = {}) => { calls.push((o.method || 'GET') + (u.includes(':commit') ? ' commit' : u.includes('/deleted/') ? ' marker' : ' copy')); if (fail !== null && o.method && o.method !== 'GET') { if (fail === 0) throw new Error('offline'); return {ok: false, status: fail, json: async () => ({})} } return fetch(u.replace('https://firestore.googleapis.com', e.url), o) }};
   vm.createContext(env); vm.runInContext(cutSrc + '\nglobalThis.__c={del:acctDeleteNow,pull:()=>syncPull()};', env); return {env, calls, ls, toasts, del: () => env.__c.del(), pull: () => env.__c.pull()} };
  const mine = fs.readFileSync(path.join(root, 'app.js'), 'utf8'); await e.setRules(candidate); await e.wipe();
  { const c = client(mine, 'u1'); await c.pull(); assert(await has('u1'), 'the copy is synced'); await c.del(); assert.deepEqual(c.toasts, ['OK']); assert(!(await has('u1')) && await has('u1', 'deleted')); assert.equal(c.ls.leren_del_pending, undefined); n++ }
  for (const fail of [503, 429, 0]) { const uid = 'f' + fail, c = client(mine, uid); await c.pull(); const x = client(mine, uid, {fail}); await x.del(); assert.deepEqual(x.toasts, ['ERR'], fail + ': no success message'); assert(!x.calls.includes('AUTH'), fail + ': the sign-in account is not touched'); assert(await has(uid) && !(await has(uid, 'deleted')), fail + ': nothing half-done'); assert.equal(x.ls.leren_del_pending, 'true', fail + ': stays pending'); n++ }
  { // the copy is erased, removing the sign-in account fails: pending, no success; another device signs in with the same uid → no upload
   const c = client(mine, 'half', {authFails: true}); await c.pull(); await c.del(); assert.deepEqual(c.toasts, ['ERR']); assert(!(await has('half')) && await has('half', 'deleted')); assert.equal(c.ls.leren_del_pending, 'true');
   const d = client(mine, 'half'); await d.pull(); assert(!(await has('half')), 'no upload from another device'); assert.equal(d.ls.leren_del_pending, 'true', 'it says that the deletion is not finished'); await d.del(); assert.deepEqual(d.toasts, ['OK'], 'and can finish it'); n += 2 }
  const old = {301: '3d5ed117', 303: 'a96550c8', 304: 'a377e087'}, tested = [];
  for (const [v, ref] of Object.entries(old)) { const src = show(ref); if (!src) { if (process.env.REQUIRE_FIRESTORE_EMULATOR === '1') assert.fail('release ' + v + ' is not in this checkout'); continue }
   const uid = 'old' + v, o = client(src, uid); await o.pull(); assert(await has(uid), v + ' still syncs with the candidate Rules'); await client(mine, uid).del(); assert(!(await has(uid)));
   for (let i = 0; i < 2; i++) await client(src, uid).pull(); await o.pull(); assert(!(await has(uid)), v + ': an old client does not bring a deleted copy back');
   const own = 'own' + v, w = client(src, own); await w.pull(); await w.del(); assert(!w.toasts.includes('OK') && await has(own), v + ': its unprotected deletion is refused without a false success'); await client(mine, own).del(); assert(!(await has(own)), v + ': the new release finishes it'); await client(src, own).pull(); assert(!(await has(own))); tested.push(v); n += 3 }
  done.push('real client code: this tree, ' + tested.join(', '));
  // the new client on a project that still runs the production Rules: deletion works as today
  await e.setRules(current); await e.wipe(); { const c = client(mine, 'p1'); await c.pull(); await c.del(); assert.deepEqual(c.toasts, ['OK']); assert(!(await has('p1'))); n++ } done.push('works with the production Rules too');
  console.log('PASS: account deletion (Firestore emulator) — ' + n + ' checks: ' + done.join('; '));
 } finally { await e.stop() }
})().catch(e => { console.error(e); process.exit(1) });
