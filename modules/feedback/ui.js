/* 308 · «Your opinion»: a quiet card at the end of «Сьогодні» after the third finished lesson or trade part. Loaded only when it is due
   (feedbackDue in app.js). Never blocks a lesson, gives no points or gifts, asks again after 14 days at the earliest and never after a
   review was sent. It only opens reviews.html; nothing is sent from here. */
(()=>{'use strict';
const KEY='leren_review_v1',COPY={
 uk:{title:'Яка фраза вже стала тобі в пригоді?',text:'Напиши одне речення. Його прочитають люди, які тільки починають.',write:'Залишити відгук',team:'Чогось бракує?',later:'Пізніше'},
 en:{title:'Which phrase has already helped you?',text:'Write one sentence. People who are just starting will read it.',write:'Leave a review',team:'Something missing?',later:'Later'},
 fr:{title:'Quelle phrase t’a déjà servi ?',text:'Écris une phrase. Les personnes qui débutent la liront.',write:'Laisser un avis',team:'Il manque quelque chose ?',later:'Plus tard'},
 ar:{title:'أي عبارة أفادتك حتى الآن؟',text:'اكتب جملة واحدة. سيقرأها من بدأ التعلّم للتو.',write:'اترك رأيك',team:'هل ينقص شيء؟',later:'لاحقًا'}};
const url=(lang,team)=>'./reviews.html?lang='+encodeURIComponent(lang)+(team?'&team=1':'')+'#write';
function card(lang){const t=COPY[lang]||COPY.uk,el=(n,c,x)=>{const e=document.createElement(n);if(c)e.className=c;if(x)e.textContent=x;return e};
 const box=el('section','td-ask'),row=el('div','td-say'),im=el('img'),words=el('div'),h=el('h2','',t.title),acts=el('div','td-ask-actions');box.dataset.card='review';h.id='fbTitle';box.setAttribute('aria-labelledby','fbTitle');
 h.style.cssText='margin:0 0 4px;font-size:1.125rem;line-height:1.3';im.src='./img/lexi/states/greeting.webp';im.alt='';im.width=im.height=56;im.style.flex='none';im.onerror=()=>im.remove();
 words.append(h,el('p','',t.text));row.append(im,words);
 const link=(x,team,k)=>{const a=el('a','td-btn td-ghost',x);a.href=url(lang,team);a.dataset.action=k;a.style.textDecoration='none';return a},later=el('button','td-btn td-link',t.later);later.type='button';later.style.gridColumn='1/-1';later.dataset.action='later';
 later.onclick=()=>{try{localStorage.setItem(KEY,JSON.stringify({later:Date.now()}))}catch(e){}box.remove()};
 acts.append(link(t.write,false,'review'),link(t.team,true,'team'),later);box.append(row,acts);return box}
window.LerenFeedback={card,url,KEY};
})();
