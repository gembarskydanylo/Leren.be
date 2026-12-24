// 309 · Reviews are open again. This page must stay honest: no stars preselected, critical reviews welcome, nobody's text is published
// without the owner, a message for the team can never be published, no reward, one sentence is enough, no name needed.
// Firebase is replaced by a small fake (no network, no real documents). Chromium with an emulated phone, NOT a physical device.
// Run: node tests/reviews-honest.cjs
const fs = require('node:fs'), path = require('node:path'), http = require('node:http'), assert = require('node:assert/strict');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const html = read('reviews.html'), js = read('reviews.js'), sw = read('sw.js'), rules = read('firestore.rules');
assert.doesNotMatch(html.replace(/<!--[\s\S]*?-->/g, ''), /Тестов|test version|version de test|تجريبي/i, 'the page does not call itself a test version');
assert.ok(html.includes('href="#write"') && !/id="write"[^>]*hidden/.test(html), 'the button leads to a visible form');
assert.ok(!/name="rating"[^>]*checked/.test(html), 'no rating is chosen for the learner');
assert.match(html, /<meta name="robots" content="noindex">/, 'not for search engines while there is nothing to read'); assert.ok(!read('sitemap.xml').includes('reviews.html'));
const ver = (t, f) => (t.match(new RegExp(f.replaceAll('.', '\\.') + '\\?v=([\\w.-]+)')) || [])[1];
for (const f of ['reviews-i18n.js', 'reviews.js', 'reviews.css']) { assert.ok(ver(html, f), f + ' has a version'); assert.equal(ver(sw, f), ver(html, f), 'sw.js caches ' + f + ' at the version the page loads') }
// what the page sends must fit the rules that are already deployed: these five fields, 20–600 characters, rating 1–5
assert.match(rules, /d\.text\.size\(\) >= 20 && d\.text\.size\(\) <= 600/); assert.match(rules, /hasOnly\(\['name','text','rating','locale','createdAt'\]\)/);
assert.match(js, /MIN=20,MAX=600-TEAM\.length/);
const FAKE = `const db=()=>window.__db;
export const initializeApp=()=>({}),initializeAppCheck=()=>{},ReCaptchaEnterpriseProvider=class{},getAuth=()=>window.__auth,getFirestore=()=>({});
export const onAuthStateChanged=(a,f)=>{a.on=f;setTimeout(()=>f(a.currentUser),0)},signInAnonymously=async a=>({user:a.currentUser={uid:'u1'}}),GoogleAuthProvider=class{setCustomParameters(){}},signInWithPopup=async a=>{a.currentUser={uid:'own',email:'${js.match(/owner='([^']+)'/)[1]}',emailVerified:true};a.on(a.currentUser)},signInWithRedirect=async()=>{},getRedirectResult=async()=>null,signOut=async()=>{};
const snap=(c,id)=>({id,data:()=>db()[c][id],exists:()=>!!db()[c][id]});
export const collection=(d,c)=>({c}),doc=(d,c,id)=>({c,id}),query=x=>x,orderBy=()=>{},limit=()=>{},serverTimestamp=()=>({toDate:()=>new Date()});
export const getDocs=async q=>{const l=Object.keys(db()[q.c]).map(id=>snap(q.c,id));return{empty:!l.length,size:l.length,forEach:f=>l.forEach(f)}},getDoc=async r=>snap(r.c,r.id);
export const setDoc=async(r,v)=>{window.__writes=(window.__writes||0)+1;if(window.__hold)await window.__hold;if(window.__down)throw new Error('offline');db()[r.c][r.id]=v},deleteDoc=async r=>{delete db()[r.c][r.id]};
export const writeBatch=()=>{const o=[];return{set:(r,v)=>o.push(()=>setDoc(r,v)),delete:r=>o.push(()=>deleteDoc(r)),commit:async()=>{for(const f of o)await f()}}};`;
(async () => {
 const {chromium} = require('playwright'), T = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.woff': 'font/woff'};
 const server = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end() } r.setHeader('content-type', T[path.extname(f)] || 'application/octet-stream'); r.end(fs.readFileSync(f)) });
 await new Promise(r => server.listen(0, '127.0.0.1', r)); const base = 'http://127.0.0.1:' + server.address().port + '/reviews.html', br = await chromium.launch();
 const open = async (q, width = 360) => { const ctx = await br.newContext({viewport: {width, height: 800}}), errors = [];
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => /gstatic\.com\/firebasejs/.test(r.request().url()) ? r.fulfill({contentType: 'text/javascript', headers: {'access-control-allow-origin': '*'}, body: FAKE}) : r.abort());
  await ctx.addInitScript(() => { window.__db = {reviews_public: {}, reviews_pending: {}}; window.__auth = {currentUser: null} });
  const p = await ctx.newPage(); p.on('pageerror', e => errors.push(e.message)); p.on('dialog', d => d.accept()); await p.goto(base + q); await p.waitForFunction(() => !document.getElementById('submitReview').disabled); return {p, ctx, errors} };
 const pending = p => p.evaluate(() => Object.values(window.__db.reviews_pending).map(({name, text, rating, locale}) => ({name, text, rating, locale})));
 try {
  for (const lang of ['uk', 'en', 'fr', 'ar']) { // one sentence without a name, a critical rating
   const {p, ctx, errors} = await open('?lang=' + lang), send = p.locator('#submitReview');
   const s = await p.evaluate(() => ({dir: document.documentElement.dir, scroll: document.documentElement.scrollWidth - document.documentElement.clientWidth, rated: !!document.querySelector('[name="rating"]:checked'), small: [...document.querySelectorAll('.star,.kind,#submitReview')].filter(e => e.getBoundingClientRect().height < 44).length, empty: [...document.querySelectorAll('[data-i18n]')].filter(e => !e.textContent.trim() && !e.closest('[hidden]')).length}));
   assert.deepEqual([s.rated, s.small, s.empty], [false, 0, 0], lang + ': nothing preselected, large enough to tap, every text there'); assert.ok(s.scroll <= 1, lang + ': no sideways scroll'); assert.equal(s.dir, lang === 'ar' ? 'rtl' : 'ltr');
   await p.fill('#reviewText', 'short'); await p.locator('#reviewConsent').check(); await send.click(); assert.deepEqual(await pending(p), [], lang + ': not sent without a rating');
   await p.locator('[name="rating"][value="2"]').check(); await send.click(); assert.deepEqual(await pending(p), [], lang + ': too short is not sent'); assert.match(await p.textContent('#formStatus'), /15/, lang + ': says how much is missing');
   await p.fill('#reviewText', 'Too few exercises about my own work.'); await send.click(); await p.waitForFunction(() => Object.keys(window.__db.reviews_pending).length);
   const [r] = await pending(p); assert.equal(r.rating, 2); assert.equal(r.locale, lang); assert.ok(r.name.length >= 2 && !r.text.startsWith('🔒')); assert.equal(await p.evaluate(() => Object.keys(window.__db.reviews_public).length), 0, lang + ': waits for the owner');
   assert.ok(await p.evaluate(() => JSON.parse(localStorage.getItem('leren_review_v1')).done > 0), lang + ': the app stops asking'); assert.deepEqual(errors, []);
   if (process.env.SHOTS && lang === 'uk') await p.screenshot({path: path.join(process.env.SHOTS, 'reviews.png'), fullPage: true}); await ctx.close() }
  { // a message for the team, then the owner's list: no way to publish it; an ordinary review can be published, a critical one too
   const {p, ctx, errors} = await open('?lang=uk&team=1'); assert.ok(await p.isChecked('[name="kind"][value="team"]')); assert.match(await p.textContent('[data-consent]'), /для команди/);
   await p.locator('#reviewConsent').check(); await p.locator('[name="kind"][value="public"]').check(); assert.equal(await p.isChecked('#reviewConsent'), false, 'changing who can read it asks for consent again'); assert.match(await p.textContent('[data-consent]'), /опублікувати/);
   await p.locator('[name="kind"][value="team"]').check(); await p.locator('#reviewConsent').check(); await p.locator('[name="rating"][value="3"]').check(); await p.fill('#reviewText', 'Не знаю, як замовити матеріал.'); await p.click('#submitReview'); await p.waitForFunction(() => window.__db.reviews_pending.u1);
   assert.ok((await pending(p))[0].text.startsWith('🔒 '));
   await p.evaluate(() => { window.__db.reviews_pending.u2 = {name: 'Test', text: 'Замало вправ на слух для роботи.', rating: 2, locale: 'uk', createdAt: {toDate: () => new Date()}} });
   await p.click('#adminLogin'); await p.waitForSelector('#pendingList .review-card >> nth=1'); const team = p.locator('#pendingList .review-card', {has: p.locator('.is-team')}), pub = p.locator('#pendingList .review-card', {hasText: 'Замало вправ'});
   assert.equal(await team.locator('.moderation button').count(), 1, 'a message for the team can only be deleted'); assert.equal(await pub.locator('.moderation button').count(), 2);
   if (process.env.SHOTS) await p.screenshot({path: path.join(process.env.SHOTS, 'reviews-admin.png'), fullPage: true});
   await pub.locator('.moderation button').first().click(); await p.waitForSelector('#reviewList .review-card'); assert.match(await p.textContent('#reviewList'), /Замало вправ/); await team.locator('.moderation button').click(); await p.waitForFunction(() => !Object.keys(window.__db.reviews_pending).length);
   assert.deepEqual(await p.evaluate(() => Object.keys(window.__db.reviews_public)), ['u2'], 'the team message never became public'); assert.deepEqual(errors, []); await ctx.close() }
  { // Firebase itself does not load: no dead buttons, and the page says why, at once and in the learner's language
   const ctx = await br.newContext({viewport: {width: 360, height: 800}}); await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort()); const p = await ctx.newPage(); await p.goto(base + '?lang=fr');
   await p.waitForFunction(() => /connexion/.test(document.getElementById('formStatus').textContent), null, {timeout: 6000}); assert.equal(await p.isDisabled('#submitReview'), true); assert.equal(await p.isVisible('.hero-cta'), false); await ctx.close() }
  { // the database refuses or there is no connection: the text stays in the form and the learner is told
   const {p, ctx} = await open('?lang=uk'); await p.evaluate(() => { window.__down = true }); await p.locator('[name="rating"][value="5"]').check(); await p.fill('#reviewText', 'Сьогодні замовив каву нідерландською.'); await p.locator('#reviewConsent').check(); await p.click('#submitReview'); await p.waitForSelector('#formStatus.error');
   assert.match(await p.inputValue('#reviewText'), /замовив каву/); assert.equal(await p.evaluate(() => localStorage.getItem('leren_review_v1')), null); await ctx.close() }
  for(const lang of ['uk','en','fr','ar']){
   const {p,ctx}=await open('?lang='+lang), draft='A synthetic draft that survives losing connection.';
   await p.fill('#reviewText',draft);
   await p.check('[name="rating"][value="4"]'); await p.check('#reviewConsent');
   await ctx.setOffline(true);
   await p.waitForFunction(()=>!navigator.onLine && document.querySelector('#submitReview').disabled && document.querySelector('#connectionStatus')?.innerText.trim(),null,{timeout:5000});
   assert(await p.isVisible('#connectionStatus'));
   await p.evaluate(()=>document.querySelector('#reviewForm').requestSubmit());
   assert.deepEqual(await pending(p),[]);
   await ctx.setOffline(false);
   await p.waitForFunction(()=>!document.querySelector('#submitReview').disabled);
   assert(await p.isHidden('#connectionStatus'));
   assert.equal(await p.inputValue('#reviewText'),draft);
   assert(await p.isChecked('#reviewConsent')); assert(await p.isChecked('[name="rating"][value="4"]'));
   await p.click('#submitReview');
   await p.waitForFunction(()=>document.querySelector('#reviewText').value==='');
   assert.deepEqual((await pending(p)).map(r=>r.text),[draft]);
   await ctx.close();
  }
  { // A reconnect cannot unlock a write that is still in progress.
   const {p,ctx}=await open('?lang=en');
   await p.fill('#reviewText','Synthetic message that should only be sent once.');
   await p.check('[name="rating"][value="4"]'); await p.check('#reviewConsent');
   await p.evaluate(()=>{window.__hold=new Promise(resolve=>window.__release=resolve)});
   await p.click('#submitReview'); await p.waitForFunction(()=>window.__writes===1);
   await ctx.setOffline(true); await p.waitForSelector('#connectionStatus');
   await ctx.setOffline(false); await p.waitForSelector('#connectionStatus',{state:'hidden'});
   assert(await p.isDisabled('#submitReview'));
   await p.evaluate(()=>{document.querySelector('#reviewForm').requestSubmit();window.__release()});
   await p.waitForFunction(()=>!document.querySelector('#submitReview').disabled);
   assert.equal(await p.evaluate(()=>window.__writes),1); await ctx.close();
  }
  console.log('PASS: reviews in uk / en / fr / ar; no preselected stars; critical and nameless reviews accepted; only the owner publishes; team messages cannot be published; a failed send keeps the text');
 } finally { await br.close(); server.close() }
})().catch(e => { console.error(e); process.exit(1) });
