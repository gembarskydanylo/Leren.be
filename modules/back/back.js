/* 311 · Android / browser «Back» goes one step back inside the app instead of leaving it: an open window or sheet closes, a game goes to
   the list of games, a topic to the map, any other screen to «Сьогодні». On «Сьогодні» Back leaves the app as before.
   Chrome skips history entries that a page adds without a tap, so nothing can be added after a Back: every tap that leaves something open
   fills up a small stock of entries {lb:1}…{lb:5}, each Back uses one, and what is left is taken away on «Сьогодні». A lesson {fl:1}, Lexi
   {lexi:1} and the learning centre {gram:1…5} keep their own entries on top of it. Nothing is stored. */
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
const FULL=5,lb=()=>{try{return history.state?.lb||0}catch{return 0}};
let was=0,moving=false,last=0; // the number of our entry before this event; we are moving ourselves
function sync(tap){try{was=lb();if(moving||own()||history.state&&!was)return;
 if(layer()){if(tap)for(let i=was+1;i<=FULL;i++)history.pushState({lb:i},'');was=lb()}
 else if(was&&Date.now()-last>600){moving=true;setTimeout(()=>{moving=false},800);history.go(-was)}}catch{}}
// real taps only (a Back presses «up» buttons itself). 0: at once, 400 ms: windows that open after a short pause, 700 ms: the rest is taken away when nothing opened
document.addEventListener('click',e=>{if(!e.isTrusted)return;last=Date.now();for(const ms of [0,400,700])setTimeout(()=>sync(ms<700),ms)},true);
// capture: read before Lexi, the lesson or the learning centre close themselves
addEventListener('popstate',e=>{const now=lb(),before=was;was=now;
 if(moving){moving=false;if(own()){e.stopImmediatePropagation();history.pushState(lexiView?{lexi:1}:document.querySelector('.gc-stage')?{gram:1}:{fl:1},'')}return} // something opened while we were moving: it stays
 // not a Back on our entry: Forward, or a lesson / Lexi that took its own entry away (a window opened in the same moment stays)
 if(own()||e.state&&!now||now>=before){setTimeout(sync,60);return}
 let run=null;try{run=layer()}catch{}
 last=0;if(run){run();setTimeout(sync,60);setTimeout(sync,450)}else history.go(-now-1)},true);
// after a reload, or back from another page, the app starts on «Сьогодні» with the entries of before: they go away
setTimeout(()=>{try{const s=history.state;if(!s||own()||layer())return;if(s.fl||s.lexi||s.gram){moving=true;setTimeout(()=>{moving=false;last=0;sync()},300);history.go(-(s.gram||1))}else sync()}catch{}},1200);
window.LerenBack={layer};
})();
