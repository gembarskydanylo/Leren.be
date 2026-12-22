// FIX-061C · the two protections of security/firestore.candidate.rules together (TEST-061C, blocker 2): the learner's name never
// gets into an account copy (A-11 / B7), and a deleted copy never comes back. LOCAL Firestore emulator, synthetic uids and name.
// 1. every way to write the name is refused and changes nothing; ordinary sync is not. 2. an old copy that holds the name can be
// read, cleaned and erased. 3. both rules hold at once: before, during and after a deletion, for queued writes and for a new
// registration. 4. real sync code of 264, 301, 303, 304 and this tree with a name on the device. 5. control: with either
// protection taken out of the Rules the same checks notice it. Without the emulator: SKIP, but a FAILURE in CI.
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), cp = require('node:child_process');
const E = require('./lib/firestore-emulator.cjs'), root = path.join(__dirname, '..'), must = process.env.REQUIRE_FIRESTORE_EMULATOR === '1';
const candidate = fs.readFileSync(path.join(root, 'security/firestore.candidate.rules'), 'utf8'), KEY = 'leren_learner_name', NAME = JSON.stringify({name: 'Synthetic B7', forAI: false});
const found = E.find(); if (found.skip) { console.log('SKIP: ' + found.skip); process.exit(0) }
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url'), now = () => Math.floor(Date.now() / 1000);
const token = (uid, extra = {}) => b64({alg: 'none', typ: 'JWT'}) + '.' + b64({iss: 'https://securetoken.google.com/leren-be', aud: 'leren-be', sub: uid, user_id: uid, iat: now(), exp: now() + 3600, auth_time: now(), firebase: {sign_in_provider: 'google.com', identities: {}}, ...extra}) + '.';
(async () => {
 const e = await E.start({jar: found.jar}), db = 'projects/leren-be/databases/(default)/documents', done = []; let n = 0;
 const call = (m, p, uid, body) => fetch(p.startsWith(':') ? e.docs + p : e.docs + '/' + p, {method: m, headers: {'content-type': 'application/json', ...(uid ? {Authorization: 'Bearer ' + (uid.token || token(uid))} : {})}, body: body ? JSON.stringify(body) : undefined}).then(r => r.status);
 const copy = blob => ({fields: {blob: {stringValue: typeof blob === 'string' ? blob : JSON.stringify(blob)}, updated: {integerValue: String(Date.now())}, v: {integerValue: '2'}}});
 const mark = uid => ({update: {name: db + '/deleted/' + uid, fields: {expireAt: {timestampValue: new Date(Date.now() + 180 * 864e5).toISOString()}}}, updateTransforms: [{fieldPath: 'at', setToServerValue: 'REQUEST_TIME'}]});
 const set = (uid, blob, by = uid) => call('PATCH', 'users/' + uid, by, copy(blob)), commit = (uid, blob, by = uid) => call('POST', ':commit', by, {writes: [{update: {name: db + '/users/' + uid, ...copy(blob)}}]}), erase = (uid, by = uid) => call('POST', ':commit', by, {writes: [{delete: db + '/users/' + uid}, mark(uid)]});
 const ok = async (p, what) => { assert.equal(await p, 200, what); n++ }, no = async (p, what) => { assert.equal(await p, 403, what); n++ };
 const stored = async uid => { const d = await e.adminGet('users/' + uid); return d && d.fields.blob.stringValue }, marked = async uid => !!(await e.adminGet('deleted/' + uid)), seed = (uid, blob) => e.adminPatch('users/' + uid, copy(blob).fields);
 const NAMED = {'name first': {[KEY]: NAME, poly_score: '1'}, 'name in the middle': {poly_score: '1', [KEY]: NAME, poly_x: '2'}, 'name last': {poly_score: '1', [KEY]: NAME}, 'only the name': {[KEY]: NAME}, 'empty name': {poly_score: '1', [KEY]: ''}, 'with spaces and line breaks': '{ "poly_score":"1",\n  "' + KEY + '"\t: "x" }', 'after a value with quotes': {poly_notes: '{"a":"b"}', [KEY]: NAME}};
 const FINE = {'ordinary progress': {poly_score: '42', leren_xp_v2: '42'}, 'the same text inside a value': {poly_notes: JSON.stringify({a: 1, [KEY]: 'text'}), poly_score: '1'}, 'the key as a value': {poly_x: KEY}, 'a longer key': {[KEY + '_seen']: '1'}, 'today plan': {leren_today_v1: '{"v":1}', poly_score: '1'}, 'Unicode and line breaks in a value': {poly_x: 'їжа 🍎\n"' + KEY + '": x'}};
 try {
  // 1
  await e.setRules(candidate); await e.wipe(); await ok(set('a', FINE['ordinary progress']), 'own copy');
  for (const [what, blob] of Object.entries(NAMED)) { const was = await stored('a'); await no(set('a', blob), what + ': update'); await no(commit('a', blob), what + ': commit'); assert.equal(await stored('a'), was, what + ': the copy is unchanged'); await no(set('new', blob), what + ': create'); assert.equal(await stored('new'), null, what + ': no copy') }
  for (const [what, blob] of Object.entries(FINE)) { await ok(set('a', blob), what); await ok(commit('a', blob), what + ' (commit)') }
  await no(call('GET', 'users/a', 'b'), 'foreign read'); await no(set('a', FINE['ordinary progress'], 'b'), 'foreign write'); await no(set('a', FINE['ordinary progress'], null), 'write without sign-in'); await no(erase('a', 'b'), 'foreign deletion'); assert(await stored('a')); done.push('name refused, ordinary sync allowed');
  // 2 · written before the Rules
  for (const uid of ['old1', 'old2']) await seed(uid, {poly_score: '70', [KEY]: NAME});
  await ok(call('GET', 'users/old1', 'old1'), 'an old copy with the name can be read'); await no(set('old1', {poly_score: '71', [KEY]: NAME}), 'it cannot be written on with the name'); await ok(set('old1', {poly_score: '71'}), 'it can be cleaned'); assert(!(await stored('old1')).includes(KEY));
  await no(call('DELETE', 'users/old2', 'old2'), 'the name does not open deletion without the marker'); await ok(erase('old2'), 'an old copy with the name can be erased'); assert.equal(await stored('old2'), null); assert(await marked('old2')); done.push('old copies: read, clean, erase');
  // 3
  const both = {writes: [{delete: db + '/users/a'}, mark('a'), {update: {name: db + '/users/a', ...copy(NAMED['only the name'])}}]}; await no(call('POST', ':commit', 'a', both), 'erase and write the name in one request'); assert(await stored('a')); assert(!(await marked('a')));
  await no(call('POST', ':commit', 'a', {writes: [mark('a'), {update: {name: db + '/users/a', ...copy(FINE['ordinary progress'])}}]}), 'marker next to a live copy');
  const queued = {token: token('a', {iat: now() - 3000, auth_time: now() - 864000})}; await ok(erase('a'), 'deletion');
  for (const by of ['a', queued]) for (const blob of [FINE['ordinary progress'], NAMED['name last']]) { await no(set('a', blob, by), 'queued write after the deletion'); await no(commit('a', blob, by), 'queued commit after the deletion') } assert.equal(await stored('a'), null);
  await ok(erase('a'), 'the deletion can be repeated'); await no(call('DELETE', 'deleted/a', 'a'), 'marker removed'); await no(set('a2', NAMED['name first']), 'new registration: the name is refused too'); await ok(set('a2', FINE['ordinary progress']), 'new registration: progress syncs'); await no(call('GET', 'users/a2', 'a'), 'the former identity does not see the new one'); await no(call('GET', 'deleted/a', 'a2'), 'nor the other way round'); done.push('both together: deletion, queued writes, new registration');
  // 4 · real code: which keys a release sends (syncSnapshot), how it reads, writes and reports
  const show = r => { const x = cp.spawnSync('git', ['-C', root, 'show', r + ':app.js'], {encoding: 'utf8', maxBuffer: 1 << 28}); return x.status ? null : x.stdout }, tested = [];
  const client = (src, uid, ls) => { const a = src.indexOf('async function fsUserDoc('), z = src.indexOf('function acctRender(){', a), k = src.indexOf('const SYNC_SKIP='), k2 = src.indexOf('\n', src.indexOf('function syncSnapshot(){', k)); assert(a > 0 && z > a && k > 0 && k2 > k, 'client code found'); const inPart = k > a && k < z, toasts = [], statuses = [];
   const store = {getItem: k => ls[k] ?? null, setItem: (k, v) => { ls[k] = String(v) }, removeItem: k => { delete ls[k] }, key: i => Object.keys(ls)[i], get length() { return Object.keys(ls).length }};
   const env = {console, setTimeout, clearTimeout, URL, JSON, Date, Math, Object, Promise, Error, String, Number, Set, encodeURIComponent, navigator: {onLine: true}, location: {origin: 'x', pathname: '/', reload() {}}, addEventListener() {}, confirm: () => true, view: 'path', renderRewards() {}, prodOnly() {}, prodServices: () => true, PUSH_CONFIG: {projectId: 'leren-be'}, appCheckHeaders: async h => h,
    acct: {user: {uid, getIdToken: async () => token(uid), delete: async () => {}}, mod: {signOut: async () => {}}, rev: ''}, acctU: () => ({deleted: 'OK', err: 'ERR', delAgain: 'AGAIN'}), toast: m => toasts.push(m), acctRender() {}, lsGet: (k, d) => { try { return k in ls ? JSON.parse(ls[k]) : d } catch { return d } }, lsSet: (k, v) => { ls[k] = JSON.stringify(v) }, localStorage: store, loadNumber: (k, d) => d, xpLedger: () => false, progressRepair() {}, progressEpochBump() {}, syncMerge: (b, l, c) => ({...c, ...l}), syncObj: o => !!o && typeof o === 'object', LerenMerge: {applyAll: () => true},
    fetchT: async (u, o = {}) => { const r = await fetch(u.replace('https://firestore.googleapis.com', e.url), o); statuses.push((o.method || 'GET') + ' ' + r.status); return r }};
   vm.createContext(env); vm.runInContext((inPart ? '' : src.slice(k, k2) + '\n') + src.slice(a, z) + '\nglobalThis.__c={del:acctDeleteNow,pull:()=>syncPull(),snap:()=>syncSnapshot()};', env); return {ls, toasts, statuses, ...env.__c} };
  const mine = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
  for (const [v, ref, sendsName] of [['264', '1312d866fdc28c22302ca977c2845f79ef128d1f', true], ['301', '3d5ed117', false], ['303', 'a96550c8', false], ['304', 'a377e087', false], ['this tree', null, false]]) {
   const src = ref ? show(ref) : mine; if (!src) { if (must) assert.fail('release ' + v + ' is not in this checkout'); continue } const id = 'r' + (parseInt(v) || 305), device = () => ({poly_score: '42', [KEY]: NAME});
   const c = client(src, id, device()); assert.equal(KEY in c.snap(), sendsName, v + ': sends the name');
   await c.pull(); if (sendsName) { assert.equal(await stored(id), null, v + ': its write with the name is refused'); assert(c.statuses.some(s => / 403$/.test(s))); assert.equal(c.ls.poly_score, '42', v + ': its progress stays on the device'); const clean = client(src, id, {poly_score: '42'}); await clean.pull() }
   assert.deepEqual(JSON.parse(await stored(id)).poly_score, '42', v + ': progress syncs'); assert(!(await stored(id)).includes(KEY), v + ': without the name'); assert.equal(c.ls[KEY], NAME, v + ': the name stays on the device');
   const d = client(src, id, device()); await d.del(); if (v === 'this tree') { assert.deepEqual(d.toasts, ['OK']); assert(await marked(id)) } else { assert(!d.toasts.includes('OK'), v + ': no false success'); assert(await stored(id), v + ': nothing half-done'); await client(mine, id, device()).del() }
   assert.equal(await stored(id), null, v + ': erased by this release'); await client(src, id, device()).pull(); await client(src, id, {poly_score: '42'}).pull(); assert.equal(await stored(id), null, v + ': does not bring it back, with or without the name'); tested.push(v); n += 5 }
  done.push('real sync code with a name on the device: ' + tested.join(', '));
  // 5 · control: the checks above depend on the Rules
  const noGuard = candidate.replace('\n        && noLearnerName();', ';'), noMarker = candidate.replace(' && !exists(marker()) && !existsAfter(marker())', ''); assert(noGuard !== candidate && noMarker !== candidate, 'both protections are in the candidate');
  await e.setRules(noGuard); await e.wipe(); await ok(set('m', NAMED['name last']), 'control: without the guard the name gets in'); await ok(erase('m'), 'control'); await no(set('m', FINE['ordinary progress']), 'control: the marker works without the guard');
  await e.setRules(noMarker); await e.wipe(); await ok(set('m', FINE['ordinary progress']), 'control'); await ok(erase('m'), 'control'); await ok(set('m', FINE['ordinary progress']), 'control: without the marker check a deleted copy comes back'); await no(set('m', NAMED['name last']), 'control: the guard works without the marker'); done.push('control without each protection');
  console.log('PASS: candidate Rules, name and deletion together (Firestore emulator) — ' + n + ' checks: ' + done.join('; '));
 } finally { await e.stop() }
})().catch(x => { console.error(x.stack || x); process.exit(1) });
