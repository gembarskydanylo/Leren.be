/* 311 · Android / browser «Back» goes one step back inside the app instead of leaving it: an open window or sheet closes, a game goes to
   the list of games, a topic to the map, any other screen to «Сьогодні». On «Сьогодні» Back leaves the app as before.
   One history entry {lb:1} stands under everything that is not «Сьогодні»; it is added after a tap (browsers skip entries added without
   one). A lesson {fl:1}, Lexi {lexi:1} and the learning centre {gram:1} keep their own entries on top of it. Nothing is stored. */
(()=>{'use strict';
const q=s=>[...document.querySelectorAll(s)].filter(e=>e.getClientRects().length).pop(),html=document.documentElement;
const own=()=>{try{return !!lexiView||!!document.querySelector('.gc-stage')||html.classList.contains('lp-focus')}catch{return false}};
// What Back closes now: a function, or null on the main screen.
function layer(){
 const d=q('dialog[open]');
 if(d){const back=d.querySelector('.td-back');if(d.classList.contains('td-onb'))return back?()=>back.click():null; // the first steps with Lexi: the step before; step 1 leaves
  return ()=>{if(d.dispatchEvent(new Event('cancel',{cancelable:true})))d.close()}} // the same as Escape
 const sheet=q('.sheet:not([hidden])');if(sheet)return ()=>closeSheet(sheet.id);
 const player=q('.cp-stage .cp-close');if(player)return ()=>player.click();
 if(view==='games'){const g=q('#card .g-back');if(g)return ()=>g.click()}
 if(targetLang!=='nl')return view==='lesson'?null:()=>setView('lesson');
 if(view!=='path')return openToday;
 const s=learningPath&&learningPath.screen;if(!s||s==='home')return null;
 const up=s==='map'&&q('#learningPath .fh-back');return up?()=>up.click():openToday;
}
let at=false; // the current history entry is ours
function sync(){try{if(!own()&&!history.state&&layer())history.pushState({lb:1},'');at=!!history.state?.lb}catch{}}
document.addEventListener('click',()=>{setTimeout(sync,0);setTimeout(sync,400)},true); // 400 ms: windows that open after a short pause
// capture: read before Lexi, the lesson or the learning centre close themselves. Not «at»: a lesson or Lexi took its own entry away
// (left with ✕), nobody pressed Back, so a window opened in the same moment stays.
addEventListener('popstate',e=>{if(own()||e.state||!at){setTimeout(sync,60);return}
 let run=null;at=false;try{run=layer()}catch{}
 if(run){run();setTimeout(sync,60)}else history.back()},true); // our entry was left over from a window closed with ✕: Back does what it says at once
window.LerenBack={layer};
})();
