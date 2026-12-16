// TEST-054 · QA-054-009 deep check (isolated): what can come back after an account is deleted on device A
// while device B is still signed in. No real network: lerenbe.com is served from this checkout by route.fulfill,
// firestore.googleapis.com is an in-memory mock (the users/{uid} document is already deleted), the signed-in user is a stub.
// No real account, no real Firestore document, no production Worker.
// Usage: node tests/qa054/security/resurrect-matrix.cjs [outdir]
const {chromium} = require('playwright'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../../..'), OUT = process.argv[2] || path.resolve(__dirname, 'out');
const types = {'.html': 'text/html', '.js': 'application/javascript', '.mjs': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.webmanifest': 'application/manifest+json', '.m4a': 'audio/mp4', '.jpg': 'image/jpeg'};
// Progress that a real learner would have on device B (synthetic values).
const PROGRESS = {poly_score: '420', leren_goal_min: '15', leren_mywords: JSON.stringify([{nl: 'de hond', uk: 'собака', note: 'мій пес Барсік'}]),
  leren_mistakes: JSON.stringify(['phr_3', 'kt_19']), leren_profile_v1: JSON.stringify({v: 1, goals: ['belgium', 'work'], pace: 'balanced'}),
  leren_ai_consent18: 'true', leren_path_v1: JSON.stringify({version: 1, started: true, completed: {'comm:phrases:0': 4}, course: 'A1.1'}),
  leren_learner_name: '"Оля"', leren_ai_memory: JSON.stringify({notes: 'Оля працює в лікарні'})};
const SCEN = [
  {id: 'R1', title: 'B synced before the deletion, then changed one value (new word) — token still valid', base: 'all', change: {leren_mywords: JSON.stringify([{nl: 'de hond', uk: 'собака', note: 'мій пес Барсік'}, {nl: 'de kat', uk: 'кіт'}])}, status: 'valid'},
  {id: 'R2', title: 'B never finished a sync (no merge base) and holds full progress — token still valid', base: 'none', change: {}, status: 'valid'},
  {id: 'R3', title: 'B synced and changed nothing since — token still valid', base: 'all', change: {}, status: 'valid'},
  {id: 'R4', title: 'B comes back after the ID token expired (> 1 h): Firestore answers 401', base: 'all', change: {poly_score: '440'}, status: 'expired'},
  {id: 'R5', title: 'B changed XP only (lesson finished after the deletion) — token still valid', base: 'all', change: {poly_score: '460'}, status: 'valid'}];
async function run(b, sc) {
  const ctx = await b.newContext({serviceWorkers: 'block'}), p = await ctx.newPage(), log = []; let doc = null;
  await ctx.route('**/*', async r => { const u = new URL(r.request().url());
    if (u.hostname === 'lerenbe.com') { let f = path.join(ROOT, decodeURIComponent(u.pathname)); if (u.pathname.endsWith('/')) f = path.join(f, 'index.html');
      if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.fulfill({status: 404, body: ''});
      return r.fulfill({status: 200, contentType: types[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f)}) }
    if (u.hostname === 'firestore.googleapis.com') { const m = r.request().method(); log.push(m + ' ' + u.search.replace(/updateMask[^&]*&?/g, ''));
      if (sc.status === 'expired') return r.fulfill({status: 401, contentType: 'application/json', body: '{"error":{"code":401,"status":"UNAUTHENTICATED"}}'});
      if (m === 'GET') return doc ? r.fulfill({status: 200, contentType: 'application/json', body: JSON.stringify(doc)}) : r.fulfill({status: 404, contentType: 'application/json', body: '{"error":{"code":404,"status":"NOT_FOUND"}}'});
      if (m === 'PATCH') { const q = u.searchParams; if (q.get('currentDocument.exists') === 'false') { if (doc) return r.fulfill({status: 409, body: '{}'}); doc = {...JSON.parse(r.request().postData()), updateTime: '2026-12-10T10:00:00Z'}; return r.fulfill({status: 200, contentType: 'application/json', body: JSON.stringify(doc)}) }
        if (q.get('currentDocument.updateTime') && !doc) return r.fulfill({status: 400, contentType: 'application/json', body: '{"error":{"code":400,"status":"FAILED_PRECONDITION"}}'}) }
      return r.fulfill({status: 500, body: '{}'}) }
    return r.abort() });
  p.on('dialog', d => d.dismiss());
  await p.goto('https://lerenbe.com/index.html'); await p.waitForTimeout(1500);
  const before = await p.evaluate(([P, sc]) => { for (const [k, v] of Object.entries(P)) localStorage.setItem(k, v);
    acct.user = {uid: 'uSYNTH', email: 'x@example.invalid', getIdToken: async () => 'id-token', providerData: []};
    const snap = syncSnapshot(); if (sc.base === 'all') { localStorage.setItem('leren_sync_base', JSON.stringify(snap)); acct.rev = '2026-12-10T09:00:00Z'; acct.lastSnap = JSON.stringify(snap) } else { localStorage.removeItem('leren_sync_base'); acct.rev = ''; acct.lastSnap = '' }
    localStorage.setItem('leren_sync_uid', JSON.stringify('uSYNTH'));
    for (const [k, v] of Object.entries(sc.change)) localStorage.setItem(k, v);
    return Object.fromEntries(Object.keys(localStorage).filter(k => /^(poly_|leren_)/.test(k) && !/sync|epoch|device/.test(k)).sort().map(k => [k, localStorage.getItem(k).slice(0, 80)])) }, [PROGRESS, sc]);
  let ended = ''; try { await p.evaluate(async () => { await syncPush(); await new Promise(r => setTimeout(r, 700)) }) } catch (e) { ended = 'reload' }
  await p.waitForTimeout(1500);
  const after = await p.evaluate(() => ({status: typeof syncStatus === 'function' ? syncStatus() : null, err: acct.err || null, keys: Object.fromEntries(Object.keys(localStorage).filter(k => /^(poly_|leren_)/.test(k) && !/sync|epoch|device/.test(k)).sort().map(k => [k, localStorage.getItem(k).slice(0, 80)])), backup: !!localStorage.getItem('leren_sync_backup')}));
  const blob = doc ? JSON.parse(doc.fields.blob.stringValue) : null;
  await ctx.close();
  const lostOnB = Object.keys(before).filter(k => !(k in after.keys) || after.keys[k] !== before[k]);
  return {id: sc.id, title: sc.title, firestore: log, docRecreated: !!doc, recreatedKeys: blob ? Object.keys(blob).sort() : [], recreated: blob ? Object.fromEntries(Object.entries(blob).map(([k, v]) => [k, String(v).slice(0, 80)])) : null, deviceB: {changedOrRemoved: lostOnB, reloaded: !!ended, backupKept: after.backup, status: after.status}};
}
(async () => { const b = await chromium.launch(), res = []; for (const sc of SCEN) { const r = await run(b, sc); res.push(r); console.log(r.id, 'recreated=' + r.docRecreated, 'keys=' + r.recreatedKeys.join(','), '| B changed/removed: ' + r.deviceB.changedOrRemoved.join(',')) }
  fs.mkdirSync(OUT, {recursive: true}); fs.writeFileSync(path.join(OUT, 'account-resurrect-matrix.json'), JSON.stringify(res, null, 1)); await b.close() })().catch(e => { console.error(e); process.exit(1) });
