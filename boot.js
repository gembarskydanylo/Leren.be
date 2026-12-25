/* lerenbe.com: loaded before every other script (end of <body>), so it sees their errors. */
// 311: a reload can cut off the preload of a file, and its <script> or stylesheet then fails with it: one lost module stopped app.js (about 1
// fast reload in 100). A lost file of this site is asked for once more: a blocking script in its place, before the next one runs.
(()=>{const again=new Set();
const retry=n=>{const css=n.tagName==="LINK"&&n.rel==="stylesheet"&&!n.dataset.lazy,src=css?n.href:n.tagName==="SCRIPT"&&!n.async&&n.src;
 if(!src||document.readyState==="complete"||!src.startsWith(location.origin+"/")||again.has(src))return;again.add(src);
 if(!css&&!n.defer&&document.readyState==="loading"){document.write('<script src="'+n.getAttribute("src")+'"><\/script>');return}
 const c=document.createElement(n.tagName);for(const a of n.attributes)c.setAttribute(a.name,a.value);
 if(css)n.after(c);else{c.async=false;document.head.appendChild(c)}};
addEventListener("error",e=>{if(e.target&&e.target.tagName)retry(e.target)},true);
for(const n of document.querySelectorAll('link[rel="stylesheet"]:not([disabled])'))if(!n.sheet)retry(n); // the ones above this script have already loaded or failed
})();
// Clickjacking guard: GitHub Pages cannot send X-Frame-Options / frame-ancestors (and <meta> CSP ignores frame-ancestors),
// so a page on another site that puts the app in an <iframe> gets only a link that opens lerenbe.com in the whole tab.
// Same-origin frames (our own widgets, tests) are left alone.
(()=>{if(window.top===window.self)return;let same=false;try{same=!!window.top.location.href}catch(e){}if(same)return;
 try{window.top.location.replace(location.href)}catch(e){}
 const st=document.createElement("style");st.textContent="body>*:not(#lbeFramed){display:none!important}#lbeFramed{display:block;margin:40px 16px;font:600 18px/1.4 system-ui,sans-serif;text-align:center}";
 const a=document.createElement("a");a.id="lbeFramed";a.href=location.href;a.target="_top";a.rel="noopener";a.textContent="lerenbe.com ↗";
 document.head.appendChild(st);document.body.appendChild(a)})();
// Error reports: uncaught errors, unhandled promise rejections and CSP violations on lerenbe.com go to the AI server's
// log (POST /errors), at most 5 different ones per page. Only technical text: no answers, names, e-mail or progress.
(()=>{let on=/^(www\.)?lerenbe\.com$/.test(location.hostname);try{on=on||localStorage.getItem("leren_err_test")==="1"}catch(e){}if(!on)return;
const seen=new Set();
const send=(kind,msg,src,stack)=>{msg=String(msg==null?"":msg).slice(0,300);src=String(src||"").slice(0,200);
 if(seen.size>=5||!msg||msg==="Script error."||/ResizeObserver loop|extension:\/\//.test(msg+" "+src))return;
 const k=kind+"|"+msg+"|"+src;if(seen.has(k))return;seen.add(k);
 try{fetch("https://leren-ai.gembarsky-d.workers.dev/errors",{method:"POST",keepalive:true,headers:{"Content-Type":"text/plain"},body:JSON.stringify({kind,msg,src,stack:String(stack||"").slice(0,1500),
  v:typeof RELEASE_VERSION==="string"?RELEASE_VERSION:"",page:location.pathname,ui:document.documentElement.lang,online:navigator.onLine,ua:navigator.userAgent.slice(0,200)})}).catch(()=>{})}catch(e){}};
addEventListener("error",e=>{if(e instanceof ErrorEvent)send("error",e.message,(e.filename||"")+":"+(e.lineno||0)+":"+(e.colno||0),e.error&&e.error.stack)});
addEventListener("unhandledrejection",e=>{const r=e.reason;send("rejection",r&&r.message||r,"",r&&r.stack)});
addEventListener("securitypolicyviolation",e=>send("csp",e.effectiveDirective+" "+e.blockedURI,(e.sourceFile||"")+":"+(e.lineNumber||0),""));
})()
// Release 283: files that only some screens need load when that screen opens, not with the first screen. A stylesheet
// stands in index.html at its place in the cascade as <link rel="stylesheet" … data-lazy="key" disabled> (a disabled
// stylesheet is not downloaded); scripts are listed by the module that needs them (LerenCourses.FILES). The Service
// Worker keeps all of them, so these screens open offline as before.
//   LerenLazy.style(key) → Promise<boolean>: switches that stylesheet on (once); true when it is applied (false: failed, 4 s);
//   LerenLazy.gate(node, key): the node stays invisible until that stylesheet is applied (no unstyled flash);
//   LerenLazy.script(src) → Promise<boolean>: adds a script once; scripts run in the order they were asked for.
globalThis.LerenLazy=(()=>{const css=new Map(),js=new Map(),held=new WeakMap();
 const failed=new Map();
 function style(key){
  if(css.has(key))return css.get(key).p;
  let link=document.querySelector('link[rel="stylesheet"][data-lazy="'+key+'"]');
  if(!link)return Promise.resolve(false);
  if(failed.has(key)){
   const fresh=link.cloneNode(false);fresh.disabled=true;link.replaceWith(fresh);link=fresh;
  }
  const record={ok:false};css.set(key,record);
  record.p=new Promise(resolve=>{
   let poll,timeout,settled=false;
   const applied=()=>{try{return !link.disabled&&link.sheet.cssRules.length>0}catch(e){return false}};
   const done=ok=>{
    if(settled)return;settled=true;clearInterval(poll);clearTimeout(timeout);
    link.removeEventListener("load",loaded);link.removeEventListener("error",error);
    record.ok=ok;
    if(ok)failed.delete(key);
    else{
     css.delete(key);
     const delay=Math.min(60000,(failed.get(key)||500)*2);
     failed.set(key,delay);
     setTimeout(()=>{if(failed.get(key)===delay && navigator.onLine)style(key)},delay);
    }
    resolve(ok);
   };
   const loaded=()=>done(applied()),error=()=>done(false);
   link.addEventListener("load",loaded);link.addEventListener("error",error);
   poll=setInterval(()=>{if(applied())done(true)},50);timeout=setTimeout(loaded,4000);
   link.disabled=false;if(applied())done(true);
  });
  return record.p;
 }
 addEventListener("online",()=>{for(const key of failed.keys())style(key)});
 const ready=key=>!!css.get(key)?.ok;
 function gate(node,key){const p=style(key);if(ready(key)||!node||!node.style)return p;
  const n=held.get(node)||0;if(!n)node.style.visibility="hidden";held.set(node,n+1);
  p.then(()=>{const m=(held.get(node)||1)-1;held.set(node,m);if(!m)node.style.visibility=""});return p}
 function script(src){let p=js.get(src);if(p)return p;
  p=new Promise(res=>{const s=document.createElement("script");s.src=src;s.async=false;
   s.onload=()=>res(true);s.onerror=()=>{js.delete(src);s.remove();res(false)};document.head.appendChild(s)});
  js.set(src,p);return p}
 return {style,ready,gate,script}})();
// 302 · the first screen before the app. On a phone with slow 4G the scripts take 6–8 s; until then there were only empty
// frames. This draws a greeting, Lexi and «Почати навчання» at once (its picture is preloaded in index.html). It promises
// nothing it does not know (no lesson, no numbers; a new learner is told that the introduction comes first); a tap on the button is kept and starts the real session as soon as the
// app is ready. On a first run it comes after the language screen (splash.js calls LerenFirstScreen when it closes), only if
// the app is still loading by then. Not in «Навчання без JavaScript» (.seo-shell).
// Own class names (fs-*): nothing in the app or its tests can take it for the real home (.td-home).
(()=>{const d=document,root=d.documentElement,path=d.getElementById("learningPath");let started=false;
 if(!path||window.top!==window.self)return;
 d.addEventListener("DOMContentLoaded",()=>{started=true});
 const draw=()=>{if(started||d.getElementById("firstScreen"))return;
 const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
 const T={uk:["Привіт!","Готую твій урок…","Почати навчання","Відкриваю урок…","Інтернет повільний. Урок ще завантажується.","Оновити","Познайомимось","Відкриваю…"],
  en:["Hi!","Getting your lesson ready…","Start learning","Opening the lesson…","The connection is slow. Your lesson is still loading.","Reload","Let’s meet","Opening…"],
  fr:["Salut !","Je prépare ta leçon…","Commencer","J’ouvre la leçon…","La connexion est lente. Ta leçon se charge encore.","Recharger","Faisons connaissance","J’ouvre…"],
  ar:["مرحباً!","أجهّز درسك…","ابدأ التعلّم","أفتح الدرس…","الاتصال بطيء. درسك ما زال يُحمَّل.","إعادة التحميل","لنتعارف","أفتح…"]};
 const lang=T[get("poly_ui")]?get("poly_ui"):"uk",t=T[lang],theme=get("poly_theme");
 root.dataset.theme=theme==="dark"||theme==="glass"?"dark":"light"; // the same rule as start() in app.js
 const css=d.createElement("style");css.textContent="main.fs-on>:not(header):not(#firstScreen){display:none!important}#firstScreen{width:min(100%,560px);margin:0 auto;padding:1.25rem 1rem;box-sizing:border-box;display:flex;flex-direction:column;gap:.6rem;text-align:center;background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:1.45rem;font-family:var(--font-body)}#firstScreen h2{margin:0;font:900 1.5rem/1.2 var(--font-body)}#firstScreen p{margin:0;font-size:1rem;line-height:1.4}#firstScreen img{width:min(224px,60vw,34vh);height:auto;aspect-ratio:1;margin:0 auto}#firstScreen button{min-height:54px;border:0;border-radius:1rem;background:#ffd449;color:#143a33;font:900 1.2rem/1.2 var(--font-body);cursor:pointer}#firstScreen button[aria-disabled=true]{opacity:.75}#firstScreen .fs-re{background:none;color:inherit;font-size:1rem;text-decoration:underline;min-height:44px}";
 const node=(tag,text)=>{const e=d.createElement(tag);if(text)e.textContent=text;return e};
 const box=node("section"),img=node("img"),say=node("p",t[1]),newcomer=!get("leren_welcome_seen")&&!get("leren_tour_done")&&!Number(get("poly_score")),go=node("button",t[newcomer?6:2]);let wanted=false;
 box.id="firstScreen";box.lang=lang;box.dir=lang==="ar"?"rtl":"ltr";say.setAttribute("role","status");
 img.alt="";img.width=img.height=512;img.fetchPriority="high";img.src="./img/home/hero-cat-v196-512.webp";
 go.type="button";go.onclick=()=>{wanted=true;go.setAttribute("aria-disabled","true");say.textContent=t[newcomer?7:3]};
 box.append(node("h2",t[0]),img,say,go);d.head.appendChild(css);path.before(box);path.parentNode.classList.add("fs-on");
 const trouble=()=>{say.textContent=t[4];if(box.querySelector(".fs-re"))return;const re=node("button",t[5]);re.type="button";re.className="fs-re";re.onclick=()=>location.reload();box.appendChild(re)};
 const slow=setTimeout(trouble,25000);
 // This listener is registered before app.js's own, so the screen is gone and #learningPath is laid out again when start() runs
 // (the home reads its own layout), and nothing is painted in between.
 d.addEventListener("DOMContentLoaded",()=>{clearTimeout(slow);
  // the app itself did not load (network): keep the message with «Reload» instead of an empty page
  if(typeof setView!=="function"){go.remove();trouble();return}
  const focused=box.contains(d.activeElement);box.remove();css.remove();path.parentNode.classList.remove("fs-on");
  // FIX-061C: a dialog in the way (the onboarding of a new learner) keeps the wish. The onboarding starts the lesson itself; if the
  // learner is back on the home after it with nothing started, the kept tap is pressed then — once, never over another choice.
  const finish=()=>{const real=d.querySelector("#learningPath [data-action=start]");if(!real||!real.getClientRects().length)return;
   if(wanted){wanted=false;real.click()}else if(focused)real.focus({preventScroll:true})};
  setTimeout(()=>{if(!d.querySelector("dialog[open]"))return finish();if(!wanted)return;
   const o=new MutationObserver(()=>{if(!d.querySelector("dialog[open]")){o.disconnect();setTimeout(()=>{if(!d.querySelector("dialog[open]"))finish()},400)}});
   o.observe(d.body,{subtree:true,childList:true,attributes:true,attributeFilter:["open"]})},0)});
};
 if(root.classList.contains("splash-on"))window.LerenFirstScreen=draw;else draw();
})();
