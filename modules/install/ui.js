/* Install lerenbe.com as an app (PWA) — a quiet offer, never a dialog.
   - Chromium (Android, desktop): the browser's own `beforeinstallprompt` is kept and shown from our button; without it
     (browser not ready, already installed, Firefox) the offer is not shown at all.
   - iPhone / iPad Safari has no install event: a short how-to («Share → Add to Home Screen»).
   - When: only after the onboarding and at least one finished lesson, on the home screen, with no lesson, Lexi, dialog
     or update bar open. «Not now» rests the offer for 14 days; after the third «Not now» the bar is not shown again.
     Settings keep a row «App on your phone» for as long as installing is possible.
   - Never inside the installed app (display-mode standalone) and never after `appinstalled`.
   State: localStorage leren_install_v1 = {n: times declined, until: ms, done: true}. Device only (not synced). */
(function () {
 'use strict';
 const KEY = 'leren_install_v1', REST = 14 * 864e5, MAX_DECLINES = 3;
 const T = {
  uk: {title: 'Встанови lerenbe.com на телефон', text: 'Уроки відкриватимуться з головного екрана, навіть без інтернету.', go: 'Встановити', later: 'Не зараз',
   ios: 'У Safari натисни «Поділитися» (квадрат зі стрілкою), потім «На початковий екран».', ok: 'Зрозуміло',
   row: 'Застосунок на телефоні', hint: 'Відкривати з головного екрана, працює офлайн', how: 'Як встановити', close: 'Закрити'},
  en: {title: 'Install lerenbe.com on your phone', text: 'Open your lessons from the home screen, even offline.', go: 'Install', later: 'Not now',
   ios: 'In Safari, tap Share (the square with an arrow), then “Add to Home Screen”.', ok: 'Got it',
   row: 'App on your phone', hint: 'Open from the home screen, works offline', how: 'How to install', close: 'Close'},
  fr: {title: 'Installe lerenbe.com sur ton téléphone', text: 'Ouvre tes leçons depuis l’écran d’accueil, même hors ligne.', go: 'Installer', later: 'Pas maintenant',
   ios: 'Dans Safari, touche Partager (le carré avec une flèche), puis « Sur l’écran d’accueil ».', ok: 'Compris',
   row: 'Application sur le téléphone', hint: 'Depuis l’écran d’accueil, fonctionne hors ligne', how: 'Comment installer', close: 'Fermer'},
  ar: {title: 'ثبّت lerenbe.com على هاتفك', text: 'افتح دروسك من الشاشة الرئيسية، حتى دون اتصال بالإنترنت.', go: 'تثبيت', later: 'ليس الآن',
   ios: 'في Safari اضغط «مشاركة» (المربع مع السهم)، ثم «إضافة إلى الشاشة الرئيسية».', ok: 'حسناً',
   row: 'التطبيق على الهاتف', hint: 'افتحه من الشاشة الرئيسية، يعمل دون إنترنت', how: 'طريقة التثبيت', close: 'إغلاق'}
 };
 let deferred = null, bar = null, shownThisVisit = false;
 const lang = () => { const l = document.documentElement.lang; return T[l] ? l : 'uk' };
 const tr = () => T[lang()];
 const read = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || '{}'); return v && typeof v === 'object' ? v : {} } catch (e) { return {} } };
 const write = v => { try { localStorage.setItem(KEY, JSON.stringify(v)) } catch (e) {} };
 const standalone = () => { try { return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true } catch (e) { return false } };
 // iPadOS reports a Mac with touch; Chrome / Firefox / Edge on iOS add CriOS / FxiOS / EdgiOS and have no «Add to Home Screen» of their own in older iOS
 const iosSafari = () => { const u = navigator.userAgent || ''; return (/iP(hone|ad|od)/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1)) && /Safari\//.test(u) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(u) };
 const mode = () => standalone() || read().done ? '' : deferred ? 'prompt' : iosSafari() ? 'ios' : '';
 function learned() { // finished at least one lesson of the learning path (or has points from the classic lessons)
  try { const p = JSON.parse(localStorage.getItem('leren_path_v1') || 'null'); if (p && p.completed && Object.keys(p.completed).length) return true } catch (e) {}
  try { const x = JSON.parse(localStorage.getItem('leren_xp_v2') || 'null'); if (x && ((x.base | 0) > 0 || Object.keys(x.d || {}).length)) return true } catch (e) {}
  return false;
 }
 function quietHome() { // the learner is looking at the home screen and nothing else asks for attention
  const h = document.documentElement;
  if (h.classList.contains('lp-focus') || h.classList.contains('lexi-open') || h.classList.contains('cp-open')) return false;
  if (document.getElementById('updBar') || document.querySelector('dialog[open],[role="dialog"]:not([hidden]) .onb-panel,.sheet:not([hidden])')) return false;
  const home = document.querySelector('#learningPath .td-home');
  return !!home && home.getClientRects().length > 0 && document.visibilityState === 'visible';
 }
 function eligible() {
  const s = read();
  if (!mode() || shownThisVisit || (s.n | 0) >= MAX_DECLINES || (Number(s.until) || 0) > Date.now()) return false;
  try { if (localStorage.getItem('leren_welcome_seen') !== 'true') return false } catch (e) { return false }
  return learned() && quietHome();
 }
 async function install() {
  const ev = deferred; if (!ev) return;
  deferred = null; hide(); paintRow();
  try { ev.prompt(); const r = await ev.userChoice; if (r && r.outcome === 'accepted') write({...read(), done: true}); else decline() } catch (e) {}
  paintRow();
 }
 function decline() { const s = read(); write({...s, n: (s.n | 0) + 1, until: Date.now() + REST}) }
 function hide() { if (bar) { bar.remove(); bar = null } }
 function place() { // above the bottom mode bar when it is shown
  if (!bar) return; const dock = document.querySelector('.modes-wrapper'), r = dock && dock.getClientRects().length ? dock.getBoundingClientRect() : null;
  bar.style.bottom = r && r.top > innerHeight / 2 ? Math.round(innerHeight - r.top + 10) + 'px' : '';
 }
 function show() {
  const m = mode(), c = tr(); if (!m || bar) return;
  shownThisVisit = true;
  bar = document.createElement('div'); bar.className = 'inst-bar'; bar.id = 'installBar'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', c.title);
  bar.lang = lang(); bar.dir = lang() === 'ar' ? 'rtl' : 'ltr';
  const icon = document.createElement('img'); icon.src = './icon-192.png'; icon.alt = ''; icon.width = 40; icon.height = 40;
  const txt = document.createElement('div'); txt.className = 'inst-txt';
  const b = document.createElement('b'); b.textContent = c.title; const p = document.createElement('span'); p.textContent = m === 'ios' ? c.ios : c.text;
  txt.append(b, p);
  const acts = document.createElement('div'); acts.className = 'inst-acts';
  const btn = (label, cls, fn) => { const x = document.createElement('button'); x.type = 'button'; x.className = cls; x.textContent = label; x.onclick = fn; return x };
  if (m === 'prompt') acts.append(btn(c.go, 'btn primary', install), btn(c.later, 'inst-later', () => { decline(); hide() }));
  else acts.append(btn(c.ok, 'btn primary', () => { decline(); hide() }));
  bar.append(icon, txt, acts); document.body.appendChild(bar); place();
 }
 function paintRow() { // Settings → «App on your phone»
  const row = document.getElementById('installRow'); if (!row) return;
  const m = mode(), c = tr(); row.hidden = !m; if (!m) return;
  const set = (id, s) => { const e = document.getElementById(id); if (e && e.textContent !== s) e.textContent = s };
  set('installLabel', c.row); set('installHint', m === 'ios' ? c.ios : c.hint); set('installBtn', m === 'ios' ? c.how : c.go);
  const b = document.getElementById('installBtn'); if (b) b.hidden = m === 'ios';
 }
 addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; paintRow() });
 addEventListener('appinstalled', () => { deferred = null; write({...read(), done: true}); hide(); paintRow() });
 addEventListener('resize', place);
 function tick() { paintRow(); if (bar && !quietHome()) hide(); else if (!bar && eligible()) show() }
 // Not needed for the first screen: app.js loads this file after the page has loaded and keeps the browser's install event
 // from the start (globalThis.__lerenBip / __lerenInstalled). The style and the Settings row come with the module.
 const CSS = '.inst-bar{position:fixed;z-index:205;left:50%;bottom:calc(12px + env(safe-area-inset-bottom));transform:translateX(-50%);width:min(94vw,520px);display:flex;align-items:center;gap:12px;padding:12px 12px 12px 14px;border-radius:var(--r-md);background:var(--surface,#fff);color:var(--ink);border:2px solid var(--line);box-shadow:0 5px 0 var(--line),0 18px 40px -12px rgba(0,0,0,.35)}\n.inst-bar img{flex:none;width:40px;height:40px;border-radius:10px}\n.inst-bar .inst-txt{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;line-height:1.3}.inst-bar .inst-txt b{font-size:15px}.inst-bar .inst-txt span{font-size:14px;color:var(--ink-2,inherit)}\n.inst-bar .inst-acts{flex:none;display:flex;flex-direction:column;gap:6px;align-items:stretch}.inst-bar .btn{min-height:40px;padding:6px 14px}\n.inst-bar .inst-later{background:none;border:0;color:inherit;font:700 13px var(--font-body,inherit);padding:6px 10px;cursor:pointer;opacity:.8;min-height:44px}\n@media (max-width:420px){.inst-bar{flex-wrap:wrap}.inst-bar .inst-acts{flex:1 1 100%;flex-direction:row}.inst-bar .inst-acts .btn{flex:1}}\n#installRow small{overflow-wrap:anywhere}';
 function setup() {
  if (!document.getElementById('instCss')) { const s = document.createElement('style'); s.id = 'instCss'; s.textContent = CSS; document.head.appendChild(s) }
  if (!document.getElementById('installRow')) {
   const after = document.getElementById('acctRow'); if (!after) return;
   const row = document.createElement('div'); row.className = 'set-row'; row.id = 'installRow'; row.hidden = true;
   row.innerHTML = '<span class="ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/></svg></span><span class="set-l"><span id="installLabel"></span><small id="installHint"></small></span><button class="set-btn" id="installBtn" type="button"></button>';
   after.after(row);
  }
  if (globalThis.__lerenBip && !deferred) deferred = globalThis.__lerenBip;
  if (globalThis.__lerenInstalled) { deferred = null; write({...read(), done: true}) }
 }
 function start() {
  setup(); paintRow();
  const b = document.getElementById('installBtn'); if (b) b.addEventListener('click', install);
  let lastLang = document.documentElement.lang;
  // a new interface language redraws the offer; a lesson, Lexi or a dialog opening hides it at once (not at the next 4 s tick)
  new MutationObserver(() => { const l = document.documentElement.lang; if (l !== lastLang) { lastLang = l; paintRow(); if (bar) { hide(); shownThisVisit = false } } else if (bar && !quietHome()) hide() })
   .observe(document.documentElement, {attributes: true, attributeFilter: ['lang', 'class']});
  setTimeout(tick, 2500); setInterval(tick, 4000); document.addEventListener('visibilitychange', tick);
 }
 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
 globalThis.LerenInstall = {mode, eligible, show, hide, state: read, _set: e => { deferred = e; paintRow() }};
})();
