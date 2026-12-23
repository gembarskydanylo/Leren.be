import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {getAuth,onAuthStateChanged,signInAnonymously,GoogleAuthProvider,signInWithPopup,signInWithRedirect,getRedirectResult,signOut} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import {initializeAppCheck,ReCaptchaEnterpriseProvider} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-check.js';
import {getFirestore,collection,doc,getDoc,getDocs,query,orderBy,limit,setDoc,deleteDoc,writeBatch,serverTimestamp} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const app=initializeApp({apiKey:'AIzaSyA-v4mkpSlmpjwM5s34nD6jlgRZfVuxOwQ',authDomain:'leren-be.firebaseapp.com',projectId:'leren-be',appId:'1:533895640416:web:770d52f1926e13a186da05'},'reviews');
// App Check (reCAPTCHA Enterprise, only on lerenbe.com): Firestore can then refuse requests that do not come from this site.
if(/(^|\.)lerenbe\.com$/.test(location.hostname)){try{initializeAppCheck(app,{provider:new ReCaptchaEnterpriseProvider('6Lct5RYuAAAAABhPFLfNjJzc-QTy4hleZyGPAQHV'),isTokenAutoRefreshEnabled:true})}catch(error){console.error('App Check:',error)}}
const auth=getAuth(app),db=getFirestore(app);
const owner='gembarsky.d@gmail.com';
const $=id=>document.getElementById(id);
const T=window.LerenReviewCopy,t=T.t; // texts and language: reviews-i18n.js
// Swearing. STRONG: unambiguous swear stems at the START of a word (so «рахуй», «люблять», «дебати» stay allowed); the page refuses them and firestore.rules refuses the same list (keep both in
// sync, tests/reviews-filter.cjs checks it). SOFT: rude or ambiguous words; only highlighted for the moderator, never refused.
const STRONG=/(^|[^a-zа-яёіїєґ])(хуй|хуя|хує|хуї|хуе|нахуй|нахуя|похуй|похуя|ніхуя|нихуя|охуе|охуї|пизд|розпизд|спизд|запизд|напизд|впизд|підпизд|бляд|блять|їбан|їбат|їбал|заїба|йобан|ебан|ебат|ебал|заеба|наеба|уеба|проеба|виеба|выеба|єбан|єбат|єбал|заєба|мудак|мудил|підор|підар|пидор|пидар|гандон|залуп|шлюх|курв|fuck|motherf|shit|cunt|asshole|klootzak|godverdomme|putain|connard|salope|encul)/i,SOFT=/сука|суки|дебіл|дебил|ідіот|идиот|лох|придур|урод|срак|жоп|idiot|stupid|bitch|damn|kut|lul|kanker|tering|merde|con /i;
const swears=x=>STRONG.test(String(x||'').toLowerCase()),rude=x=>SOFT.test(' '+String(x||'').toLowerCase()+' ');
// A message for the team only: same collection (the rules allow only these fields), marked at the start of the text, and the
// moderation offers no «Publish» for it. Everyone else's review is published only by the owner.
const TEAM='🔒 ',isTeam=x=>String(x||'').startsWith(TEAM);
const dateOf=x=>x&&typeof x.toDate==='function'?x.toDate():null;
function reviewCard(data){
 const card=document.createElement('article');card.className='review-card';
 const top=document.createElement('div');top.className='review-top';
 const name=document.createElement('strong');name.textContent=data.name;
 const stars=document.createElement('span');stars.className='stars';stars.setAttribute('aria-label',String(data.rating)+'/5');stars.textContent='★'.repeat(data.rating)+'☆'.repeat(5-data.rating);
 top.append(name,stars);card.append(top);
 const body=document.createElement('p');body.textContent=isTeam(data.text)?data.text.slice(TEAM.length):data.text;card.append(body);
 const date=dateOf(data.approvedAt||data.createdAt);
 if(date){const time=document.createElement('time');time.dateTime=date.toISOString();time.textContent=new Intl.DateTimeFormat(T.lang()==='uk'?'uk-UA':T.lang()==='fr'?'fr-BE':T.lang()==='ar'?'ar':'en-GB',{year:'numeric',month:'long',day:'numeric'}).format(date);card.append(time)}
 return card;
}
async function loadPublic(){
 $('listStatus').textContent=t().loading;$('listStatus').hidden=false;$('reviewList').replaceChildren();
 try{
  const docs=await getDocs(query(collection(db,'reviews_public'),orderBy('approvedAt','desc'),limit(30)));
  $('reviewCount').hidden=docs.empty;$('reviewCount').textContent=String(docs.size);
  if(docs.empty){$('listStatus').textContent=t().empty;return}
  $('listStatus').hidden=true;docs.forEach(item=>$('reviewList').append(reviewCard(item.data())));
 }catch(error){console.error('Review list:',error);$('listStatus').textContent=t().loadError}
}
async function loadOwn(user){
 if(!user || user.email===owner)return;
 try{const snap=await getDoc(doc(db,'reviews_pending',user.uid));if(snap.exists())$('formStatus').textContent=t().pending}
 catch(error){console.error('Own review:',error)}
}
function isOwner(user){return !!user&&user.email===owner&&user.emailVerified}
async function loadPending(){
 $('adminStatus').textContent=t().loading;$('pendingList').replaceChildren();
 try{
  const docs=await getDocs(query(collection(db,'reviews_pending'),orderBy('createdAt','desc'),limit(100)));
  $('adminStatus').textContent=docs.empty?t().adminEmpty:'';
  docs.forEach(item=>{
   const data=item.data(),card=reviewCard(data),actions=document.createElement('div');actions.className='moderation';
   if(swears(data.name)||swears(data.text)||rude(data.name)||rude(data.text)){card.classList.add('is-flagged');const flag=document.createElement('p');flag.className='flag';flag.textContent=t().flagged;card.prepend(flag)}
   if(isTeam(data.text)){const tag=document.createElement('p');tag.className='flag is-team';tag.textContent=t().team;card.prepend(tag);
    const done=document.createElement('button');done.type='button';done.textContent=t().read;done.addEventListener('click',()=>{if(confirm(t().confirmRead))moderate(item,false,done,actions)});actions.append(done);card.append(actions);$('pendingList').append(card);return}
   const approve=document.createElement('button');approve.type='button';approve.textContent=t().approve;
   approve.addEventListener('click',()=>moderate(item,true,approve,actions));
   const reject=document.createElement('button');reject.type='button';reject.textContent=t().reject;
   reject.addEventListener('click',()=>{if(confirm(t().confirmReject))moderate(item,false,reject,actions)});
   actions.append(approve,reject);card.append(actions);$('pendingList').append(card);
  });
 }catch(error){console.error('Moderation list:',error);$('adminStatus').textContent=t().adminError}
}
async function moderate(item,publish,button,actions){
 [...actions.querySelectorAll('button')].forEach(x=>x.disabled=true);
 try{
  const pending=doc(db,'reviews_pending',item.id);
  if(publish){
   if(isTeam(item.data().text))throw new Error('a message for the team is never published');
   const {name,text,rating,locale,createdAt}=item.data();
   const batch=writeBatch(db);
   batch.set(doc(db,'reviews_public',item.id),{name,text,rating,locale,createdAt,approvedAt:serverTimestamp()});
   batch.delete(pending);await batch.commit();await loadPublic();
  }else await deleteDoc(pending);
  actions.closest('.review-card').remove();
  if(!$('pendingList').children.length)$('adminStatus').textContent=t().adminEmpty;
 }catch(error){console.error('Moderation:',error);$('adminStatus').textContent=t().moderateError;[...actions.querySelectorAll('button')].forEach(x=>x.disabled=false)}
}
T.onChange(()=>{count();loadPublic();if(isOwner(auth.currentUser))loadPending()});
const MIN=20,MAX=600-TEAM.length;
function count(){const n=$('reviewText').value.trim().length;$('charCount').textContent=n&&n<MIN?t().left.replace('{n}',MIN-n):$('reviewText').value.length+' / '+MAX}
$('reviewText').addEventListener('input',count);
$('reviewForm').addEventListener('submit',async event=>{
 event.preventDefault();
 if(!$('reviewForm').reportValidity()||$('reviewForm').website.value)return;
 const name=$('reviewName').value.trim(),text=$('reviewText').value.trim(),rating=Number($('reviewForm').rating.value),team=T.team();
 if(name.length===1){$('reviewName').focus();return}if(!(rating>=1&&rating<=5)||text.length>MAX)return;
 if(text.length<MIN){$('formStatus').textContent=t().left.replace('{n}',MIN-text.length);$('formStatus').classList.add('error');$('reviewText').focus();return}
 if(swears(name)||swears(text)){$('formStatus').textContent=t().noSwear;$('formStatus').classList.add('error');return}
 const button=$('submitReview');button.disabled=true;button.textContent=t().sending;$('formStatus').textContent='';$('formStatus').classList.remove('error');
 try{
  const user=auth.currentUser|| (await signInAnonymously(auth)).user;
  await setDoc(doc(db,'reviews_pending',user.uid),{name:name||t().anon,text:(team?TEAM:'')+text,rating,locale:T.lang(),createdAt:serverTimestamp()});
  try{localStorage.setItem('leren_review_v1',JSON.stringify({done:Date.now()}))}catch(e){} // the app no longer asks
  $('formStatus').textContent=t()[team?'sentTeam':'sent'];$('reviewForm').reset();count();document.querySelector('input[name="kind"]').dispatchEvent(new Event('change'));
 }catch(error){console.error('Review submission:',error);$('formStatus').textContent=t().sendError;$('formStatus').classList.add('error')}
 finally{button.disabled=false;button.textContent=t().send}
});
$('adminLogin').addEventListener('click',async()=>{
 try{const provider=new GoogleAuthProvider();provider.setCustomParameters({prompt:'select_account'});await signInWithPopup(auth,provider)}
 catch(error){
  if(error.code==='auth/popup-blocked'||error.code==='auth/cancelled-popup-request'){
   try{await signInWithRedirect(auth,new GoogleAuthProvider())}catch(redirectError){console.error('Moderation redirect:',redirectError);$('adminMessage').textContent=t().loginError}
  }else{$('adminMessage').textContent=t().loginError}
 }
});
$('adminLogout').addEventListener('click',()=>signOut(auth));
onAuthStateChanged(auth,user=>{
 const admin=isOwner(user);$('adminLogin').hidden=admin;$('adminPanel').hidden=!admin;
 $('adminMessage').textContent=!admin&&user&&user.email?t().notOwner:'';
 if(admin)loadPending();
 loadOwn(user);
});
getRedirectResult(auth).catch(error=>console.error('Moderation sign-in:',error));
T.ready=true;$('submitReview').disabled=false;count();loadPublic();
