(() => {
 'use strict';
 const copy={
  uk:{badge:'Навчальний маршрут',title:'Крок за кроком до нідерландської',intro:'Ми підкажемо, з чого почати, й проведемо через усі теми A1.1 та A1.2.',zero:'Починаю з нуля',know:'Уже знаю основи — перевірити старт',startHint:'Почни зі знайомства: привітайся, назви своє ім’я й зрозумій співрозмовника.',next:'Твій наступний урок',resume:'Продовжити урок',begin:'Почати урок',map:'Твоя карта курсу',free:'Самостійно вивчати',home:'До маршруту',part:'Частина',lesson:'Урок',done:'пройдено',ahead:'Попереду',current:'Ти тут',review:'Варто повторити',reviewBtn:'Повторити мої помилки',reviewHint:'Коротке повторення перед наступним уроком допоможе закріпити складні слова.',study:'Вивчи',listen:'Почуй',check:'Перевір',phaseHint:['Прочитай переклад, послухай і повтори вголос.','Послухай нідерландське слово та вибери його значення.','Прочитай значення й вибери відповідь нідерландською.'],sound:'Послухати',remember:'Зрозуміло, далі',again:'Повтори зі мною',nextQ:'Наступне завдання',right:'Правильно!',wrong:'Запам’ятай цю відповідь:',stepDone:'Цей крок завершено!',nextStep:'Наступний крок',result:'Урок пройдено!',resultReview:'Повторення завершено!',learned:'Сьогодні ти попрактикував:',score:'Правильних відповідей',nextLesson:'До наступного уроку',repeat:'Закріпити цей урок',good:'Гарний результат! Можеш рухатися далі.',help:'Можеш продовжити. Складні слова ми зберегли для повторення.',allDone:'Ти пройшов увесь маршрут A1!',allHint:'Повертайся до складних тем і перевіряй знання в розділі Toets.',minutes:'Три короткі кроки · приблизно 5–10 хв',goal:'Мета заняття',goalText:'Зрозумій та використай ці слова й фрази:',goOn:'Продовжити',place:'Знайдемо зручний старт',placeHint:'12 коротких питань за темами A1.1. Це підказка для старту, а не іспит. Можеш пропустити й почати з першого уроку.',placeDone:'Твоя рекомендована точка старту',placeNote:'Це попередня рекомендація. Будь-яку тему можна відкрити на карті; попередні уроки не позначаємо засвоєними.',accept:'Почати звідси',skip:'Почати з першої теми',lang:'Мова пояснень',saved:'Прогрес зберігається автоматично.',memory:'Сховище браузера недоступне. Прогрес збережеться лише на відкритій сторінці.',points:'балів до загального прогресу',assess:'Перевірка теми',assessHint:'Коли закінчиш тему, пройди її підсумковий тест.',openTest:'Відкрити тест теми',optional:'Можна відкрити будь-який урок. Рекомендований шлях позначений стрілкою.',back:'Назад',retry:'Спробувати ще раз',noItems:'Немає слів для повторення.',newStart:'Змінити точку старту',paused:'Повернися сюди будь-коли — місце в уроці збережене.',topicDone:'Тема пройдена!',topicWell:'Ти добре впорався',nextTopic:'Наступна тема:',startTopic:'Почати наступну тему',blockDone:'Блок пройдено!',blockText:'Ти завершив усі теми цього розділу.',blockGood:'Гарний результат.',nextBlock:'Перейти до наступного блоку'},
  en:{badge:'Learning path',title:'Learn Dutch one step at a time',intro:'We suggest a starting point and guide you through every A1.1 and A1.2 topic.',zero:'Start from zero',know:'I know some Dutch — find my start',startHint:'Start with introductions: greet someone, say your name and understand their reply.',next:'Your next lesson',resume:'Resume lesson',begin:'Start lesson',map:'Your course map',free:'Study on my own',home:'Back to my path',part:'Part',lesson:'Lesson',done:'completed',ahead:'Coming up',current:'You are here',review:'To review',reviewBtn:'Review my mistakes',reviewHint:'A short review helps you remember tricky words before your next lesson.',study:'Learn',listen:'Listen',check:'Check',phaseHint:['Read the meaning, listen and repeat aloud.','Listen to the Dutch word and choose its meaning.','Read the meaning and choose the Dutch answer.'],sound:'Listen',remember:'Got it, next',again:'Repeat with me',nextQ:'Next question',right:'Correct!',wrong:'Remember this answer:',stepDone:'Step complete!',nextStep:'Next step',result:'Lesson complete!',resultReview:'Review complete!',learned:'Today you practised:',score:'Correct answers',nextLesson:'Continue to the next lesson',repeat:'Practise this lesson again',good:'Well done! You can move on.',help:'You can continue. We saved the tricky words for review.',allDone:'You completed the A1 path!',allHint:'Revisit tricky topics and test your knowledge in Toets.',minutes:'Three short steps · about 5–10 min',goal:'Lesson goal',goalText:'Understand and use these words and phrases:',goOn:'Continue',place:'Find your starting point',placeHint:'12 short A1.1 questions. This is a starting guide, not an exam. You can skip and start with lesson one.',placeDone:'Your suggested starting point',placeNote:'This is a preliminary suggestion. Open any topic on the map; earlier lessons are not marked as mastered.',accept:'Start here',skip:'Start with the first topic',lang:'Explanation language',saved:'Progress saves automatically.',memory:'Browser storage is unavailable. Progress lasts while this page is open.',points:'points towards your progress',assess:'Topic check',assessHint:'After finishing a topic, take its final test.',openTest:'Open topic test',optional:'Every lesson is available. An arrow marks the recommended path.',back:'Back',retry:'Try again',noItems:'No words to review.',newStart:'Change starting point',paused:'Come back at any time — your place is saved.',topicDone:'Topic complete!',topicWell:'Well done',nextTopic:'Next topic:',startTopic:'Start the next topic',blockDone:'Block complete!',blockText:'You finished every topic in this section.',blockGood:'Great result.',nextBlock:'Go to the next block'},
  fr:{badge:'Parcours',title:'Le néerlandais, étape par étape',intro:'Nous te proposons un point de départ et te guidons dans tous les thèmes A1.1 et A1.2.',zero:'Je pars de zéro',know:'Je connais les bases — trouver mon départ',startHint:'Commence par les présentations : saluer, dire ton nom et comprendre la réponse.',next:'Ta prochaine leçon',resume:'Reprendre la leçon',begin:'Commencer',map:'Ton parcours',free:'Étudier seul(e)',home:'Retour au parcours',part:'Partie',lesson:'Leçon',done:'terminées',ahead:'À venir',current:'Tu es ici',review:'À revoir',reviewBtn:'Revoir mes erreurs',reviewHint:'Une courte révision aide à retenir les mots difficiles avant la prochaine leçon.',study:'Apprends',listen:'Écoute',check:'Vérifie',phaseHint:['Lis le sens, écoute et répète à voix haute.','Écoute le mot néerlandais et choisis son sens.','Lis le sens et choisis la réponse en néerlandais.'],sound:'Écouter',remember:'Compris, suivant',again:'Répète avec moi',nextQ:'Question suivante',right:'Correct !',wrong:'Retiens cette réponse :',stepDone:'Étape terminée !',nextStep:'Étape suivante',result:'Leçon terminée !',resultReview:'Révision terminée !',learned:'Aujourd’hui, tu as pratiqué :',score:'Bonnes réponses',nextLesson:'Passer à la prochaine leçon',repeat:'Revoir cette leçon',good:'Bravo ! Tu peux continuer.',help:'Tu peux continuer. Les mots difficiles sont sauvegardés pour révision.',allDone:'Tu as terminé le parcours A1 !',allHint:'Revois les thèmes difficiles et vérifie tes acquis dans Toets.',minutes:'Trois étapes courtes · environ 5–10 min',goal:'Objectif',goalText:'Comprendre et utiliser ces mots et expressions :',goOn:'Continuer',place:'Trouvons ton point de départ',placeHint:'12 questions courtes sur A1.1. Un repère pour commencer, pas un examen. Tu peux commencer directement à la première leçon.',placeDone:'Ton point de départ conseillé',placeNote:'Une suggestion préliminaire. Tu peux ouvrir tout thème ; les leçons précédentes ne sont pas marquées comme maîtrisées.',accept:'Commencer ici',skip:'Commencer au premier thème',lang:'Langue des explications',saved:'La progression est sauvegardée automatiquement.',memory:'Stockage indisponible. La progression dure tant que cette page reste ouverte.',points:'points dans ta progression',assess:'Bilan du thème',assessHint:'Après le thème, passe son test final.',openTest:'Ouvrir le test du thème',optional:'Toutes les leçons sont accessibles. Une flèche indique le parcours conseillé.',back:'Retour',retry:'Réessayer',noItems:'Aucun mot à revoir.',newStart:'Changer le point de départ',paused:'Reviens quand tu veux : ta place est sauvegardée.',topicDone:'Thème terminé !',topicWell:'Bien joué',nextTopic:'Thème suivant :',startTopic:'Commencer le thème suivant',blockDone:'Bloc terminé !',blockText:'Tu as terminé tous les thèmes de cette partie.',blockGood:'Beau résultat.',nextBlock:'Passer au bloc suivant'},
  ar:{badge:'مسار التعلّم',title:'تعلّم الهولندية خطوة بخطوة',intro:'نقترح نقطة البداية ونرشدك عبر جميع مواضيع A1.1 وA1.2.',zero:'أبدأ من الصفر',know:'أعرف بعض الهولندية — حدّد بدايتي',startHint:'ابدأ بالتعارف: ألقِ التحية وقل اسمك وافهم الرد.',next:'درسك التالي',resume:'متابعة الدرس',begin:'ابدأ الدرس',map:'خريطة الدورة',free:'أدرس بنفسي',home:'العودة للمسار',part:'الجزء',lesson:'الدرس',done:'مكتمل',ahead:'قادم',current:'أنت هنا',review:'للمراجعة',reviewBtn:'راجع أخطائي',reviewHint:'تساعدك مراجعة قصيرة على تثبيت الكلمات الصعبة قبل الدرس التالي.',study:'تعلّم',listen:'استمع',check:'اختبر',phaseHint:['اقرأ المعنى واستمع وكرّر بصوت عالٍ.','استمع للكلمة الهولندية واختر معناها.','اقرأ المعنى واختر الإجابة الهولندية.'],sound:'استمع',remember:'فهمت، التالي',again:'كرّر معي',nextQ:'السؤال التالي',right:'صحيح!',wrong:'تذكّر هذه الإجابة:',stepDone:'اكتملت الخطوة!',nextStep:'الخطوة التالية',result:'اكتمل الدرس!',resultReview:'اكتملت المراجعة!',learned:'تدرّبت اليوم على:',score:'الإجابات الصحيحة',nextLesson:'تابع إلى الدرس التالي',repeat:'تدرّب على هذا الدرس مجدداً',good:'أحسنت! يمكنك المتابعة.',help:'يمكنك المتابعة. حفظنا الكلمات الصعبة للمراجعة.',allDone:'أكملت مسار A1!',allHint:'راجع المواضيع الصعبة واختبر معرفتك في Toets.',minutes:'ثلاث خطوات قصيرة · نحو ٥–١٠ دقائق',goal:'هدف الدرس',goalText:'افهم واستخدم الكلمات والعبارات التالية:',goOn:'متابعة',place:'لنحدّد نقطة البداية',placeHint:'١٢ سؤالاً قصيراً عن A1.1. إرشاد للبداية وليس امتحاناً. يمكنك البدء من الدرس الأول.',placeDone:'نقطة البداية المقترحة',placeNote:'اقتراح مبدئي. يمكنك فتح أي موضوع، ولا نعتبر الدروس السابقة متقنة.',accept:'ابدأ من هنا',skip:'ابدأ بالموضوع الأول',lang:'لغة الشرح',saved:'يُحفظ التقدّم تلقائياً.',memory:'التخزين غير متاح. يستمر التقدّم ما دامت الصفحة مفتوحة.',points:'نقطة لتقدّمك',assess:'اختبار الموضوع',assessHint:'بعد إنهاء الموضوع أجرِ اختباره النهائي.',openTest:'افتح اختبار الموضوع',optional:'كل الدروس متاحة. يشير السهم إلى المسار المقترح.',back:'عودة',retry:'حاول مجدداً',noItems:'لا كلمات للمراجعة.',newStart:'غيّر نقطة البداية',paused:'عُد في أي وقت، مكانك محفوظ.',topicDone:'اكتمل الموضوع!',topicWell:'أحسنت',nextTopic:'الموضوع التالي:',startTopic:'ابدأ الموضوع التالي',blockDone:'اكتملت الوحدة!',blockText:'أنهيت كل مواضيع هذا القسم.',blockGood:'نتيجة رائعة.',nextBlock:'انتقل إلى الوحدة التالية'}
 };
 const names={
  comm:['👋','Знайомство','Introductions','Présentations','التعارف'],people:['👨‍👩‍👧','Люди навколо','People around you','Les autres','الناس من حولك'],nums:['🔢','Числа, ціни й погода','Numbers, prices and weather','Nombres, prix et météo','الأعداد والأسعار والطقس'],travelTime:['🕒','Котра година?','Telling the time','Quelle heure est-il ?','كم الساعة؟'],birthday:['🎂','День народження','Birthdays','Anniversaires','أعياد الميلاد'],opening:['🗓️','Дні та години роботи','Days and opening hours','Jours et horaires','الأيام وساعات العمل'],forms:['📝','Анкети й документи','Forms and documents','Formulaires et documents','الاستمارات والوثائق'],dag:['☀️','Мій звичайний день','My daily routine','Ma journée','يومي المعتاد'],plans:['🎟️','Плани й запрошення','Plans and invitations','Projets et invitations','الخطط والدعوات'],health:['🩺','Здоров’я та лікар','Health and the doctor','Santé et médecin','الصحة والطبيب'],food:['🥗','Їжа та корисні звички','Food and healthy habits','Alimentation et habitudes','الغذاء والعادات الصحية'],shopping:['🛒','Покупки та продукти','Shopping and groceries','Courses et produits','التسوق والمنتجات'],past:['⏪','Розповідаємо про минуле','Talking about the past','Parler du passé','الحديث عن الماضي'],holiday:['🧳','Сім’я та відпустка','Family and holidays','Famille et vacances','العائلة والعطلة'],travel:['🚆','Подорожі','Travel','Voyages','السفر'],service:['🛍️','Магазини й покупки','Shops and purchases','Magasins et achats','المتاجر والمشتريات'],wonen:['🏡','Житло','Housing','Logement','السكن'],contact:['✉️','Повідомлення й зустрічі','Messages and appointments','Messages et rendez-vous','الرسائل والمواعيد'],reading:['📰','Читання і відповіді','Reading and responding','Lire et répondre','القراءة والرد'],grammar2:['📘','Граматика в житті','Grammar in everyday life','Grammaire au quotidien','القواعد في الحياة اليومية'],daily:['🧺','Побут і повсякденне життя','Home life and daily tasks','Vie quotidienne et ménage','الحياة اليومية والأعمال المنزلية'],work:['💼','Робота й професії','Work and jobs','Travail et métiers','العمل والمهن'],zorg:['💊','Аптека й лікар','Pharmacy and GP','Pharmacie et généraliste','الصيدلية والطبيب'],stad:['🗺️','Місто й орієнтування','Finding your way in town','S’orienter en ville','التنقل في المدينة'],school:['🎒','Школа й навчання','School and learning','École et formation','المدرسة والتعلم'],vrijetijd:['⚽','Дозвілля','Free time','Loisirs','أوقات الفراغ'],sociaal:['🤝','Спілкування з людьми','Getting along with people','Les contacts avec les gens','التواصل مع الناس'],future:['🔜','Плани на майбутнє','Plans for the future','Projets d’avenir','خطط للمستقبل']
 };
 function mount(root,bridge){
  const course=LerenLearningPath.catalog(bridge.data,bridge.curriculum),model=LerenLearningPath.create(course,{getItem:k=>localStorage.getItem(k),setItem:(k,v)=>localStorage.setItem(k,v)},{repair:()=>bridge.repairAllowed?.()!==false});
  // Guided three-turn conversation after a lesson (offline, no AI); saved only on this device.
  const talkOk=!!globalThis.LerenLessonConversation?.createView;
  const conversation=talkOk?LerenLessonConversation.create(course,{getItem:k=>localStorage.getItem(k),setItem:(k,v)=>localStorage.setItem(k,v)}):null;
  const talkText=key=>talkOk?LerenLessonConversation.tr(key,lang):'';
  const talkView=talkOk?LerenLessonConversation.createView(conversation,{...bridge,render:()=>render(),exit:()=>go('home'),lessonWords:id=>(model.lesson(id)?.ids||[]).map(id=>course.cards.get(id).nl),nextLesson(){if(guidedPracticeDone())return;const s=model.state.session;if(s&&s.kind==='lesson'&&(s.phase<2||s.index<s.ids.length)){go('lesson');return}const l=model.continueRoute();go(l?'intro':'home')}}):{cancel(){},clear(){},render(){}};
  // TEST-050 RC: a conversation is offered only when the learner already knows most of its words (A1.1 beginners must not get
  // phrases far above their level). Known = Dutch words of the cards in finished lessons plus the lesson just played; offline.
  const TALK_READY=0.7,talkWords=s=>String(s||'').toLowerCase().replace(/[^a-zà-ÿ' ]/g,' ').split(/\s+/).filter(w=>w.length>1);
  // LerenBe 273 (Codex P2-02): «known» = words of lessons passed with at least 80% (model.mastered), minus the words now on the
  // mistakes list. A lesson finished with 0/5 used to count, and the lesson asked about counted before it was played.
  // forecast=true only while drafting today's plan: the next lesson counts as if passed; the practice step checks again when
  // it comes and is skipped if the words are not known by then.
  function talkCoverage(id,forecast=false){const l=model.lesson(id),C=LerenLessonConversation,words=l&&talkOk?(C.dialogWords?C.dialogWords(l):[...new Set((C.SCENARIOS?.[l.chapter]||[]).flatMap(t=>talkWords(t.q+' '+t.sample)))]):[];if(!words.length)return 0;
   const known=new Set(),wrong=new Set(model.state.mistakes),add=lid=>{for(const c of model.lesson(lid)?.ids||[])if(!wrong.has(c))for(const w of talkWords(course.cards.get(c)?.nl))known.add(w)};
   let passed=0;for(const lid of Object.keys(model.state.completed))if(model.mastered(lid)){add(lid);passed++}if(forecast&&!passed)return 0;if(forecast)add(id); // TEST-050: the very first session stays one lesson
   return words.filter(w=>known.has(w)).length/words.length} // release 292: the lesson's own dialogue when it has one, names excluded
  // Release 292 (video report: the same «Hallo / Hoe heet je» dialogue after every lesson): a lesson without its own dialogue
  // gets its chapter's dialogue once — labelled as a topic review in the conversation — never again after another lesson.
  const chapterTalkDone=l=>{const C=LerenLessonConversation;if(!C.dialogFor||C.dialogFor(l)?.own)return false;return conversation.state.completed.some(x=>{const o=model.lesson(x);return o&&o.chapter===l.chapter&&!C.dialogFor(o)?.own})};
  const talkReady=(id,forecast=false)=>{const l=model.lesson(id);if(talkOk&&l&&chapterTalkDone(l))return false;return talkCoverage(id,forecast)>=TALK_READY};
  function beginTalk(id){if(!talkOk||!model.lesson(id))return;if(conversation.state.lesson===id&&conversation.unfinished())conversation.resume();else conversation.begin(id);talkView.clear();go('talk')}
  // A started but unfinished conversation (left for another screen or closed the app) is offered on the home screen.
  const talkOpen=()=>talkOk&&!!model.lesson(conversation.state.lesson)&&conversation.unfinished(); // release 292: 5–8 turns, not 3
  const languages=['uk','en','fr','ar'];let lang=bridge.language(),screen='home',feedback=null,mapLevel='A1.1',mapChapter=null,autoSaid=null,autoNext=null;
  const t=k=>copy[lang][k],word=id=>course.cards.get(id),xl=()=>{const e=bridge.explain?.();return languages.includes(e)?e:lang},translation=w=>w[xl()]||w.uk, // TEST-055B (QA-054-005): translations in the explanation language
  title=ch=>(names[ch.id]||['📖',ch.nl,ch.nl,ch.nl,ch.nl])[languages.indexOf(lang)+1],icon=ch=>(names[ch.id]||['📖'])[0];
  const node=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
  const button=(label,fn,primary=false)=>{const b=node('button',primary?'lp-button lp-primary':'lp-button',label);b.type='button';b.onclick=fn;return b};
  // TEST-050: a random LIFE call must not interrupt an active lesson. The module stays loaded (its own tests, later Smart
  // Calls after the dependency audit), but while the focus mode is on it is never active.
  const CALLS_IN_LESSON=!globalThis.LerenFocusLesson;
  const midLessonCall=globalThis.LerenMidLessonCall?.create({
   active:()=>CALLS_IN_LESSON&&screen==='lesson'&&model.state.session?.kind==='lesson',
   eligible:()=>Object.keys(model.state.completed).some(id=>model.state.completed[id]>0),
   boundary:()=>{const s=model.state.session;return screen==='lesson'&&!feedback&&s?.kind==='lesson'&&s.index>0&&s.index<s.ids.length},
   level:()=>model.course,language:()=>lang,speak:text=>bridge.speak(text)
  });
  const lessonTitle=l=>(bridge.lessonLabel(l.tab,lang)||l.tab)+(l.parts>1?' · '+t('part')+' '+l.part+'/'+l.parts:'');
  const chapter=l=>course.chapters.find(c=>c.id===l.chapter);
  function go(next){talkView.cancel();if(screen==='talk'&&next!=='talk')conversation?.pause();bridge.stop();feedback=null;screen=next;render();root.ownerDocument?.defaultView?.scrollTo({top:0,behavior:'instant'});const heading=root.querySelector?.('h2');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}}
  // The selected course is shared with the rest of the app (free practice, games, tests, AI tutor).
  // TEST-055B (QA-054-004): the level tabs of the classic lessons and tests (bridge.level) are for viewing; they no longer move the
  // learner's route (on 298 a look at the A2 tab made «Today» offer A2 lessons). The route changes only with askMain() → setMain().
  // pickCourse() opens a level to practise a lesson there: the main level stays, «Today» returns to it.
  function pickCourse(level){if(level===model.course)return true;if(bridge.setLevel&&bridge.setLevel(level)===false)return false;model.setCourse(level);mapLevel=level;return true}
  // Changing the main level is a separate, confirmed step (owner decision, TEST-055B round 2).
  let pendingMain=null,beforeConfirm='home';
  function askMain(level){if(!model.levels.includes(level))return;if(level===model.main){if(level!==model.course)pickCourse(level);render();return}pendingMain=level;beforeConfirm=screen==='confirmLevel'?beforeConfirm:screen;go('confirmLevel')}
  function confirmMain(){const level=pendingMain;pendingMain=null;if(level&&(!bridge.setLevel||bridge.setLevel(level)!==false))model.setMain(level);mapLevel=model.main;go(['map','home'].includes(beforeConfirm)?beforeConfirm:'home')}
  function confirmLevel(){const C=LEVEL_T[lang]||LEVEL_T.uk,box=node('div','lp-card lp-level-confirm');box.dataset.confirmLevel=pendingMain||'';
   if(!pendingMain){screen='home';hero();return}
   box.append(node('h2','',C.ask(pendingMain)),node('p','',C.askText(pendingMain,model.main)));
   const row=node('div','lp-actions');row.append(button(C.yes,()=>confirmMain(),true),button(C.no,()=>{pendingMain=null;go(beforeConfirm==='confirmLevel'?'home':beforeConfirm)}));box.appendChild(row);root.appendChild(box)}
  const LEVEL_T={
   uk:{view:(l,m)=>'Ти переглядаєш '+l+'. Основний рівень — '+m+': «Сьогодні» пропонує його уроки. Уроки '+l+' можна проходити для практики — прогрес кожного рівня зберігається окремо.',make:l=>'Зробити '+l+' основним рівнем',ask:l=>'Змінити основний рівень на '+l+'?',askText:(l,m)=>'«Сьогодні» почне пропонувати уроки '+l+'. Прогрес '+m+' не зникне — до нього можна повернутися будь-коли.',yes:'Так, змінити',no:'Скасувати',practice:'Практика'},
   en:{view:(l,m)=>'You are viewing '+l+'. Your main level is '+m+': Today keeps offering its lessons. You can do '+l+' lessons for practice — each level keeps its own progress.',make:l=>'Make '+l+' my main level',ask:l=>'Change your main level to '+l+'?',askText:(l,m)=>'Today will offer '+l+' lessons. Your '+m+' progress stays — you can come back any time.',yes:'Yes, change',no:'Cancel',practice:'Practice'},
   fr:{view:(l,m)=>'Tu regardes '+l+'. Ton niveau principal est '+m+' : « Aujourd’hui » continue de proposer ses leçons. Tu peux faire des leçons '+l+' pour t’entraîner — chaque niveau garde sa progression.',make:l=>'Faire de '+l+' mon niveau principal',ask:l=>'Changer ton niveau principal pour '+l+' ?',askText:(l,m)=>'« Aujourd’hui » proposera des leçons '+l+'. Ta progression '+m+' reste — tu peux y revenir à tout moment.',yes:'Oui, changer',no:'Annuler',practice:'Entraînement'},
   ar:{view:(l,m)=>'أنت تتصفح '+l+'. مستواك الأساسي '+m+': يواصل «اليوم» اقتراح دروسه. يمكنك أداء دروس '+l+' للتدريب — لكل مستوى تقدّمه الخاص.',make:l=>'اجعل '+l+' مستواي الأساسي',ask:l=>'تغيير مستواك الأساسي إلى '+l+'؟',askText:(l,m)=>'سيقترح «اليوم» دروس '+l+'. يبقى تقدّمك في '+m+' — يمكنك العودة في أي وقت.',yes:'نعم، غيّر',no:'إلغاء',practice:'تدريب'}};
  // «Today» and the home always show the main route: a level opened for practice is put back (its paused lesson is kept).
  let mounting=false;
  function backToMain(){if(model.course!==model.main)model.setCourse(model.main);
   // TEST-055B: on the very first drawing at start-up a reload keeps the classic topic / level the learner had open, if the host
   // restored it; a level the host could not restore (locked, missing) follows the main route as before.
   if(mounting&&bridge.levelRestored?.())return;
   // The host level (classic lessons, games, tests) follows the main route when the learner SEES «Today» — not on a redraw in the
   // background while they look at another level's tests. After this render: switchCourse may redraw this view.
   if(bridge.level?.()===model.main||!root.isConnected||root.offsetParent===null)return;
   setTimeout(()=>{if(model.course===model.main&&root.offsetParent!==null&&bridge.level?.()!==model.main)bridge.setLevel?.(model.main)},0)}
  function begin(l,direct=false){if(chapter(l).level!==model.course&&!pickCourse(chapter(l).level))return;const s=model.state.session;if(s?.kind==='lesson'&&s.lesson===l.id&&(s.phase<2||s.index<s.ids.length)){go('lesson');return}model.begin(l.id);go(direct?'lesson':'intro')} // direct: the home's main button opens the lesson itself (TEST-019)
  // ---- TEST-050 «Фокус»: on these screens the header, the dock and the footer are hidden (modules/focus-lesson).
  const FL=globalThis.LerenFocusLesson,FOCUS_SCREENS=new Set(['lesson','intro','talk','placement','guided','vragen']);
  const focusOn=()=>!!FL&&FOCUS_SCREENS.has(screen);
  // Optional A1.1 practice. Keep the active curriculum session and XP intact.
  const vragen=(()=>{
   const pairs=[
    ['Noor werkt |in de keuken|.','Waar werkt Noor?','In de keuken werkt Noor.'],
    ['|Amir| wacht buiten.','Wie wacht buiten?'],
    ['Ik woon |in Mechelen|.','Waar woon je?','In Mechelen woon ik.'],
    ['Dat is |een fiets|.','Wat is dat?'],
    ['Ik heet |Lina|.','Hoe heet je?'],
    ['|Omar| zit beneden.','Wie zit beneden?'],
    ['Ik vertrek |op vrijdag|.','Wanneer vertrek je?','Op vrijdag vertrek ik.'],
    ['Sara staat |bij de halte|.','Waar staat Sara?','Bij de halte staat Sara.'],
    ['Hij koopt |een brood|.','Wat koopt hij?'],
    ['We verhuizen |in juni|.','Wanneer verhuizen jullie?','In juni verhuizen we.'],
    ['Wij leren |Frans|.','Welke taal leren jullie?'],
    ['|Emma| woont in Leuven.','Wie woont in Leuven?'],
    ['De buren drinken |koffie|.','Wat drinken de buren?'],
    ['Ze is |in mei| jarig.','Wanneer is ze jarig?','In mei is ze jarig.'],
    ['Ik reis |met de trein|.','Hoe reis je?','Met de trein reis ik.']
   ];
   const copy={
    uk:['Питання й відповіді','Заміни підкреслену частину питальним словом. Далі постав дієслово, потім підмет.','Wie вже означає «хто». Коли питаєш, хто виконує дію, після wie одразу став дієслово.','У відповіді почни з того, хто виконує дію, потім постав дієслово. Коли відповідаєш за себе, je стає ik, а jullie — we або wij.','Скласти запитання','Скласти відповідь','Обери потрібні слова по черзі. Щоб прибрати слово, натисни його ще раз.','Правильно!','Далі','З першої спроби','До навчання','де','хто','що','як','коли','яку мову','Ім’я запитуємо так','Перед je відкидай додане -t (je werkt → werk je). У heet літера t належить до основи й залишається.'],
    en:['Questions and answers','Replace the underlined part with a question word, then put the verb before the subject.','When wie asks who performs the action, it is the subject. Put the verb right after it.','Start with the subject, then the verb. Answer for yourself with ik instead of je, or we or wij for jullie.','Build a question','Build an answer','Tap words in order. Tap a chosen word to remove it.','Correct!','Next','On the first try','Back to learning','where','who','what','how','when','which language','To ask a name, say','Drop the added -t before je. Keep the t in heet because it belongs to the stem.'],
    fr:['Questions et réponses','Remplace la partie soulignée par un mot interrogatif, puis place le verbe avant le sujet.','Quand wie demande qui fait l’action, il est le sujet. Le verbe vient juste après.','Commence par le sujet, puis le verbe. Pour répondre, je devient ik et jullie devient we ou wij.','Former une question','Former une réponse','Touche les mots dans l’ordre. Retouche un mot choisi pour le retirer.','Bravo !','Suite','Du premier coup','Retour au cours','où','qui','quoi','comment','quand','quelle langue','Pour demander le prénom','Devant je, retire le -t ajouté. Le t de heet fait partie du radical et reste.'],
    ar:['أسئلة وأجوبة','استبدل الجزء المسطر بأداة استفهام، ثم ضع الفعل قبل الفاعل.','إذا كان السؤال عن الفاعل فإن wie هي الفاعل ويأتي الفعل بعدها مباشرة.','ابدأ بالفاعل ثم الفعل. عند الإجابة عن نفسك استبدل je بـ ik وjullie بـ we أو wij.','كوّن سؤالاً','كوّن جواباً','اختر الكلمات بالترتيب. اضغط على كلمة مختارة لإزالتها.','صحيح!','التالي','من المحاولة الأولى','العودة إلى الدروس','أين','من','ماذا','كيف','متى','أي لغة','للسؤال عن الاسم','احذف حرف t المضاف إذا جاءت je بعد الفعل. يبقى حرف t في heet لأنه جزء من الجذر.']
   };
   const words=['Waar','Wie','Wat','Hoe','Wanneer','Welke taal'];
   const nl=(text,cls='')=>{
    const el=node('div','vq-nl '+cls);el.dir='ltr';el.lang='nl';
    text.split('|').forEach((part,i)=>el.append(node(i===1?'u':'span','',part)));
    return el;
   };
   let index,answer,score,tiles,needed,chosen,errors,solved;
   const tr=()=>copy[lang]||copy.uk;
   const normalize=s=>s.replace(/[.?!|]/g,'').toLowerCase();
   function step(i,reverse=answer){
    index=i;answer=reverse;errors=0;chosen=[];solved=false;
    if(i===0)score=0;
    if(i>=0&&i<pairs.length){
     const target=pairs[i][reverse?0:1].replace(/[.?!|]/g,'');
     tiles=target.split(' ');
     if(!['Noor','Amir','Omar','Sara','Emma'].includes(tiles[0]))tiles[0]=tiles[0].toLowerCase();
     if(!reverse&&tiles[0]==='welke')tiles.splice(0,2,'welke taal');
     needed=tiles.length;
     if(!reverse){
      const n=words.findIndex(w=>w.toLowerCase()===tiles[0]);
      for(const offset of [1,3])tiles.push(words[(n+offset)%words.length].toLowerCase());
     }
     for(let j=tiles.length-1;j>0;j--){
      const k=Math.floor(Math.random()*(j+1));[tiles[j],tiles[k]]=[tiles[k],tiles[j]];
     }
     if(normalize(tiles.slice(0,needed).join(' '))===normalize(target))tiles.push(tiles.shift());
    }
    go('vragen');
   }
   function draw(){
    const c=tr(),box=node('section','vq'),title=node('h2','',c[index<0||index===pairs.length?0:answer?5:4]);
    root.appendChild(box);box.append(title);
    const modes=()=>box.append(button(c[4],()=>step(0,false),true),button(c[5],()=>step(0,true)));
    if(index<0){
     const tags=node('div','vq-tags');
     words.forEach((w,i)=>{const chip=node('span');chip.append(node('bdi','',w),' · '+c[11+i]);tags.append(chip)});
     box.append(node('p','',c[1]),tags,nl('Je werkt |in Brugge|. → Waar werk je?'),node('p','',c[18]),nl('Ik heet |Lou|. → Hoe heet je?'),
      node('p','',c[2]),nl('|Sam| kookt. → Wie kookt?'),node('p','',c[3]),nl('Waar werk je? → Ik werk in Brugge.'));
     modes();return;
    }
    if(index===pairs.length){
     box.append(node('p','',c[9]+' · '+score+' / '+pairs.length),button(c[10],exitFocus,true),button(c[answer?4:5],()=>step(0,!answer)),button(t('retry'),()=>step(0,answer)));return;
    }
    const [a,q,alt]=pairs[index],prompt=answer?q:a,expected=answer?a:q;
    const line=nl('','vq-line'),bank=nl('','vq-bank'),status=node('div','vq-feedback');
    status.setAttribute('role','status');
    const check=button(t('check'),verify,true);
    box.append(nl(prompt,'vq-prompt'),node('p','lp-caption',c[6]),line,bank,status,check);
    function paint(){
     line.replaceChildren();bank.replaceChildren();
     const tile=i=>button(tiles[i],()=>{
      if(solved)return;
      if(chosen.includes(i))chosen=chosen.filter(j=>j!==i);else chosen.push(i);
      status.replaceChildren();paint();
      (chosen.length===needed?check:bank.querySelector('button:enabled'))?.focus({preventScroll:true});
     });
     chosen.forEach(i=>line.append(tile(i)));
     tiles.forEach((_,i)=>{
      const b=tile(i);b.disabled=chosen.includes(i)||chosen.length===needed;
      if(chosen.includes(i))b.style.visibility='hidden';
      bank.append(b);
     });
     line.append(node('span','',answer?'.':'?'));check.disabled=chosen.length!==needed;check.textContent=t('check')+' · '+chosen.length+' / '+needed;
    }
    function verify(){
     if(solved||chosen.length!==needed)return;
     const built=chosen.map(i=>tiles[i]).join(' ');
     const correct=[expected,...(answer&&alt?[alt]:[])].find(s=>normalize(s)===normalize(built));
     if(!correct){
      errors++;chosen=[];paint();
      const w=words.findIndex(word=>q.startsWith(word+' '));
      const hint=answer?c[3]:q.startsWith('Hoe heet')?c[17]:w===1?c[2]:c[1];
      status.replaceChildren(node('strong','',t('retry')),node('p','',hint));
      if(!answer)status.append(nl(q.startsWith('Hoe heet')?'Hoe heet …?':words[w]+' …?'));
      if(errors>=2)status.append(nl(expected.replaceAll('|','')));
      bank.firstElementChild.focus({preventScroll:true});return;
     }
     solved=true;if(!errors)score++;
     const text=correct.replaceAll('|','');
     line.replaceChildren(node('strong','',text));bank.remove();
     status.replaceChildren(node('strong','',c[7]),listenButton(text));
     check.textContent=c[8];check.onclick=()=>step(index+1);check.focus();
    }
    paint();
   }
   return {draw,entry:()=>{const b=button(tr()[0],()=>step(-1,false));b.classList.add('vq-entry');return b},
    bar:()=>({label:tr()[0],index:Math.max(0,index),total:index<0?0:pairs.length})};
  })();
  function exitFocus(){if(screen==='vragen')return openMap(mapChapter);stepView?.cancel?.();stepView=null;go('home')}
  function focusBar(){
   const s=model.state.session,base={lang,xp:bridge.xp?.(),onExit:exitFocus};
   if(screen==='vragen')return FL.bar({...base,...vragen.bar()});
   if(screen==='talk')return FL.bar({...base,kind:'talk',index:Math.min(conversation?.state.index||0,conversation?.turns().length||3),total:conversation?.turns().length||3}) // release 292: the dialogue's real length;
   if(screen==='placement'){const p=model.state.placement;return FL.bar({...base,kind:'placement',index:p?.index||0,total:p?.ids?.length||12})}
   if(screen==='guided'){const st=G&&todayState();return FL.bar({...base,kind:'session',index:st?st.steps.filter(x=>x.done).length:0,total:st?st.steps.length:1})}
   if(!s)return FL.bar({...base,kind:'session',index:0,total:1});
   if(s.kind==='lesson')return FL.bar({...base,kind:'lesson',phase:screen==='intro'?0:s.phase,index:screen==='intro'?0:s.index,total:s.ids.length});
   return FL.bar({...base,kind:'review',index:s.index,total:s.ids.length});
  }
  function shell(){
   root.replaceChildren();root.lang=lang;root.dir=lang==='ar'?'rtl':'ltr';root.dataset.screen=screen;
   FL?.enter(focusOn());if(focusOn()){root.appendChild(focusBar());saveWarning();return}
   root.appendChild(LerenFocus.tools({lang,backLabel:screen==='map'&&mapChapter?LerenFocus.tr(lang).all:null,back:screen==='home'||screen==='map'&&!mapChapter&&guidedOn()?null:()=>{if(screen==='map'&&mapChapter){mapChapter=null;render()}else go('home')}}));
   saveWarning();
  }
  // LerenBe 273 (Codex P2-03): when the browser refuses to save the route or today's plan, every screen says so (the Focus
  // mode hides the old .lp-caption note). Inline style: no new CSS on the render-blocking budget.
  function saveWarning(){if(model.persistent&&G?.saveOk!==false)return;const p=node('p','lp-save-warning',t('memory'));p.setAttribute('role','alert');p.dataset.save='failed';Object.assign(p.style,{margin:'8px 0',padding:'8px 12px',borderRadius:'10px',background:'#fdecea',color:'#7a1d12',fontSize:'14px',lineHeight:'1.4'});root.appendChild(p)}
  function note(){root.appendChild(node('p','lp-caption',t(model.persistent?'saved':'memory')))}
  // ---- TEST-050 Guided Learning («Today with Lexi»). On when the host says so (bridge.guided) and both modules are loaded;
  // otherwise this file behaves exactly as before. The plan only chooses WHICH existing step comes next: the lessons, the
  // warm-up review, the offline conversation and the XP rules (personal best per lesson, no XP for review) are unchanged.
  const G=globalThis.LerenGuided,TD=globalThis.LerenToday,store={getItem:k=>localStorage.getItem(k),setItem:(k,v)=>localStorage.setItem(k,v),removeItem:k=>localStorage.removeItem(k)};
  const guidedOn=()=>!!(G&&TD&&bridge.guided?.());
  let stepView=null;
  const pausedLesson=()=>{const s=model.state.session;return s?.kind==='lesson'&&(s.phase<2||s.index<s.ids.length)&&chapter(model.lesson(s.lesson)).level===model.course?model.lesson(s.lesson):null};
  const todayState=()=>{const st=G.today(store);return st&&st.course===model.course?st:null};
  const earnedBadges=()=>{try{const raw=JSON.parse(localStorage.getItem('leren_achievements_v1')||'{}');return Object.keys(raw&&raw.earned||{})}catch{return []}};
  function draftPlan(){const prof=G.profile(store),stats=bridge.stats?.()||{},due=bridge.due?bridge.due():[],paused=pausedLesson();
   const upcoming=paused||model.recommended();
   return G.plan({review:!paused&&model.warmupDue(due)?model.warmupIds(due).length:0,paused:paused?.id||null,goal:stats.goal,pace:prof.pace,practice:talkOk&&!!upcoming&&talkReady(upcoming.id,true)})} // practice only when its words are mostly known
  function stepLabel(step,first){const tt=TD.tr(lang);if(step.kind==='review')return tt.review(step.words||3);if(step.kind==='practice')return tt.practice;const l=step.lesson?model.lesson(step.lesson):first?pausedLesson()||model.recommended():null;return l?tt.lesson(lessonTitle(l)):tt.lessonNext}
  function guidedScreen(){stepView?.cancel();stepView=null;talkView.cancel();bridge.stop();feedback=null;screen='guided';shell()}
  // TEST-050: a learner who chose English or French at the first run gets the same Today screen for that course;
  // «Start learning» opens the course player straight in the next lesson. The Dutch route is not touched.
  function otherCourse(){try{const c=globalThis.LerenCourses?.current?.(localStorage);return c&&c!=='nl'&&globalThis.LerenCoursePlayer?.status?c:null}catch{return null}}
  function otherTodayHome(id){
   const P=globalThis.LerenCoursePlayer,info=P.status(id,lang);if(!info){return false}
   const stats=bridge.stats?.()||{},nm=G.name(store),mode=info.allDone?'allDone':info.resume?'resume':'start';
   const steps=info.allDone?[]:[{kind:'lesson',label:info.label,min:6,done:false,current:mode==='resume'}];
   TD.home(root,{lang,name:nm.name,topic:info.topic,steps,minutes:steps.length?6:0,mode,position:mode==='resume'?{index:0,total:1}:null,review:0,lessonLabel:info.label,
    stats:{streak:stats.streak,min:stats.min,goal:stats.goal,pct:info.total?Math.round(info.done/info.total*100):0,course:info.name+' '+info.level},
    lexi:{available:bridge.lexiAvailable?.()!==false,onOpen:()=>bridge.chat?.()},ask:null,note:info.beta?TD.tr(lang).betaNote(info.total,info.levels):'',
    onStart:()=>{P.open(id,lang,{start:true,onClose:()=>render()})},onLearn:()=>{P.open(id,lang,{onClose:()=>render()})}});
   return true;
  }
  function todayHome(){
   {const oc=otherCourse();
    // Release 283: English and French lessons load on demand (LerenCourses.load, started early for their learners). Until
    // they are there this home stays empty for a moment rather than showing the Dutch route, then it is drawn again.
    if(oc&&!globalThis.LerenCourseData?.[oc]&&globalThis.LerenCourses?.FILES?.[oc]&&LerenCourses.load){root.setAttribute('aria-busy','true');LerenCourses.load(oc).then(ok=>{root.removeAttribute('aria-busy');if(ok)render()});return}
    if(oc&&otherTodayHome(oc))return}
   const st=todayState(),placing=!!model.state.placement,next=pausedLesson()||model.recommended();let mode,steps=[],position=null;
   if(placing)mode='placing';else if(st&&!G.finished(st)){mode='resume';steps=st.steps;position=G.position(st)}else if(!next)mode='allDone';else{mode=st?'done':'start';steps=draftPlan()}
   let first=true;const items=steps.map((s,i)=>{const done=mode==='resume'&&s.done,label=s.kind==='lesson'?stepLabel(s,first&&!done):stepLabel(s);if(s.kind==='lesson'&&!done)first=false;return {kind:s.kind,label,min:s.min,done,current:mode==='resume'&&i===position.index}});
   const stats=bridge.stats?.()||{},cs=model.courseStats(model.course),nm=G.name(store),ch=next&&chapter(next);
   TD.home(root,{lang,name:nm.name,topic:ch?title(ch):'',art:ch&&steps.length===1&&steps[0].kind==='lesson'?globalThis.LerenCurriculum?.topicInfo?.(ch.id,lang)?.image:null,steps:items,minutes:steps.filter(s=>!(mode==='resume'&&s.done)).reduce((a,s)=>a+s.min,0),mode,position,
    review:steps.find(s=>s.kind==='review')?.words||0,lessonLabel:next?lessonTitle(next):'',paused:mode==='start'&&!!pausedLesson(),advice:mode!=='placing'&&bridge.advice?bridge.advice():null, // TEST-050: priority 1 — an unfinished lesson is offered as «Продовжити урок»
    
    stats:{week:stats.week,streak:stats.streak,min:stats.min,goal:stats.goal,pct:cs.total?Math.round(cs.done/cs.total*100):0,course:model.course},
    lexi:{available:bridge.lexiAvailable?.()!==false,onOpen:()=>bridge.chat?.()},
    ask:G.askName(store,bridge.existing?.())?{onSave:(n,ai)=>{G.setName(store,n,ai);G.saveProfile(store,{namePrompt:'done'});render()},onLater:()=>{G.saveProfile(store,{namePrompt:'later'});render()}}:null,
    onStart:()=>{if(placing){go('placement');return}guidedStart()},onLearn:()=>bridge.learn?bridge.learn():openMap()});tradeCard();if(!placing)bridge.invite?.(root,Object.keys(model.state.completed).length);
  }
  // «Start learning»: resume today's unfinished session, or plan a new one (a finished one is extended the same day).
  function guidedStart(){
   let st=todayState();
   if(!st||G.finished(st)){const steps=draftPlan();st=st?G.extend(store,st,steps):G.start(store,{steps,course:model.course,badges:earnedBadges()})}
   if(!model.state.started)model.start();
   runStep(st);
  }
  function runStep(st){
   const step=G.current(st);if(!step){if(G.finished(st))guidedResult(st);else go('home');return} // all done (e.g. the lesson was finished before the app closed): the summary, never a silent home
   const skip=()=>{if(G.complete(store,st,step.id,{}))runStep(st);else stepSaveFailed(()=>runStep(todayState()||st))};
   if(step.kind==='review'){if(model.state.session?.kind==='review'){go('lesson');return}if(model.beginWarmup(bridge.due?bridge.due():[])){go('lesson');return}skip();return}
   if(step.kind==='lesson'){
    let l=step.lesson?model.lesson(step.lesson):null;const s=model.state.session;
    if(l&&Object.hasOwn(model.state.completed,l.id)&&!(s?.kind==='lesson'&&s.lesson===l.id)){skip();return} // finished, but the app closed before the step was marked
    if(!l){l=pausedLesson()||model.recommended();if(!l){skip();return}G.bind(store,st,step.id,l.id)}
    begin(l,true);return;
   }
   const last=[...st.steps].reverse().find(x=>x.kind==='lesson'&&x.done&&x.lesson)?.lesson;
   if(!talkOk||!last||!model.lesson(last)||!talkReady(last)){skip();return} // not ready yet: the step is skipped, never forced
   beginTalk(last);
  }
  // After a finished lesson or review: true when it was the current step of today's session (then the session screens take over).
  // LerenBe 276: marking today's step is part of the lesson's commit (finishCommit); the screens come after it succeeded.
  function guidedMark(result,gain){
   if(!guidedOn())return null;const st=todayState(),step=G.current(st);if(!step)return null;
   const match=step.kind==='review'?result.kind==='review':step.kind==='lesson'&&result.kind==='lesson'&&(!step.lesson||step.lesson===result.id);if(!match)return null;
   if(step.kind==='lesson'&&!step.lesson)G.bind(store,st,step.id,result.id);
   G.complete(store,st,step.id,{correct:result.correct,total:result.total,gain});return st;
  }
  function guidedFinished(st,result,gain,topic){if(!st)return false;guidedScreen();guidedAfter(st,{correct:result.correct,all:result.total,gain,topic});return true}
  // LerenBe 276 (Codex NO-GO of 275): the finished lesson (route), its points and today's step are saved together or not
  // at all. On a refused write everything stored is put back (bridge.transaction), the lesson is taken out of memory again
  // (model.undoFinish) and today's plan is read from storage again (G.forget): the page shows what a reload would show,
  // never «+25 XP» or a finished step that was not saved. The session stays on its last card, so «Try again» retries.
  function finishCommit(){
   const tx=bridge.transaction?.()||null,f0=model.fails,g0=G?.fails??0;let result,gain,st;
   try{
    result=model.finish();if(!result){tx?.abort();return null}
    gain=result.kind==='lesson'?bridge.complete(result.id,result.correct,result.total):0;
    st=result.passed===false?null:guidedMark(result,gain);
   }catch(e){tx?.abort();model.undoFinish();G?.forget?.();throw e} // never leave a commit open or half applied
   const ok=model.fails===f0&&(G?.fails??0)===g0;
   if(tx?tx.commit(ok):ok)return {result,gain,st};
   model.undoFinish();G?.forget?.();return {failed:true,result};
  }
  const SAVE_T={uk:['Результат не збережено','Браузер не зміг записати урок. Бали й крок дня не нараховано, щоб нічого не загубилося. Звільни місце в браузері й спробуй ще раз.','Спробувати ще раз'],
   en:['Result not saved','The browser could not save the lesson. No points or daily step were counted, so nothing gets lost. Free some browser storage and try again.','Try again'],
   fr:['Résultat non enregistré','Le navigateur n’a pas pu enregistrer la leçon. Aucun point ni étape du jour n’ont été comptés, pour ne rien perdre. Libère de l’espace dans le navigateur et réessaie.','Réessayer'],
   ar:['لم تُحفظ النتيجة','تعذّر على المتصفح حفظ الدرس. لم تُحتسب النقاط ولا خطوة اليوم حتى لا يضيع شيء. حرّر مساحة في المتصفح وحاول مجدداً.','حاول مجدداً']};
  // A daily step that could not be saved: no success screen, the step stays open, «Try again» repeats it.
  function stepSaveFailed(again){G.forget?.();guidedScreen();saveFailed(node('div','lp-exercise'),again)}
  function saveFailed(box,again=()=>render()){
   const tt=SAVE_T[lang]||SAVE_T.uk,alert=node('div','lp-save-failed');alert.setAttribute('role','alert');alert.dataset.save='failed';alert.dataset.commit='failed';
   Object.assign(alert.style,{margin:'8px 0',padding:'12px',borderRadius:'12px',background:'#fdecea',color:'#7a1d12',lineHeight:'1.4'});
   alert.append(node('strong','',tt[0]),node('p','',tt[1]));box.appendChild(alert);
   const retry=button(tt[2],again,true);retry.dataset.action='retry-save';
   if(focusOn()){root.append(box,FL.actions(retry));FL.toTask();return}
   box.append(retry,button(t('home'),()=>go('home')));root.appendChild(box);
  }
  const FAIL_T={uk:{title:'Урок ще не зараховано',text:(n,t)=>'Щоб пройти урок, потрібно щонайменше '+n+' з '+t+' правильних відповідей. Повтори слова — і спробуй ще раз.',again:'Пройти урок ще раз',lexi:'Нічого страшного — ще одна спроба, і все вийде!'},
   en:{title:'Lesson not passed yet',text:(n,t)=>'To pass the lesson you need at least '+n+' of '+t+' correct answers. Review the words and try again.',again:'Take the lesson again',lexi:'No problem — one more try and you will get it!'},
   fr:{title:'Leçon pas encore validée',text:(n,t)=>'Pour valider la leçon, il faut au moins '+n+' bonnes réponses sur '+t+'. Révise les mots et réessaie.',again:'Refaire la leçon',lexi:'Pas grave — encore un essai et ça ira !'},
   ar:{title:'لم يُحتسب الدرس بعد',text:(n,t)=>'لاجتياز الدرس تحتاج إلى '+n+' إجابات صحيحة على الأقل من '+t+'. راجع الكلمات وحاول مجدداً.',again:'أعد الدرس',lexi:'لا بأس — محاولة أخرى وستنجح!'}};
  function failedLesson(box,result,ids,gain){
   const T=FAIL_T[lang]||FAIL_T.uk,need=model.passMark(result.total);box.dataset.lessonResult='failed';
   if(focusOn())box.prepend(FL.lexi(T.lexi,{live:true,tone:'wrong'}));
   box.append(node('h3','',T.title),node('p','lp-result',result.correct+' / '+result.total),node('p','',T.text(need,result.total)));
   if(gain)box.appendChild(node('p','lp-points','+'+gain+' '+t('points')));
   const list=node('ul');ids.forEach(id=>list.appendChild(node('li','',word(id).nl+' — '+translation(word(id)))));box.appendChild(list);
   const again=button(T.again,()=>begin(model.lesson(result.id)),true);again.dataset.action='retry-lesson';box.appendChild(again);
   if(model.mistakes().length)box.appendChild(button(t('reviewBtn'),()=>{model.beginReview();go('lesson')}));
   box.appendChild(button(t('home'),()=>go('home')));
   root.appendChild(box);note();
  }
  function guidedPracticeDone(){
   if(!guidedOn())return false;const st=todayState(),step=G.current(st);if(step?.kind!=='practice')return false;
   conversation.pause();if(!G.complete(store,st,step.id,{})){stepSaveFailed(()=>{if(!guidedPracticeDone())go('home')});return true}
   guidedScreen();guidedAfter(st,{correct:0,all:0,gain:0});return true;
  }
  function guidedAfter(st,r){
   if(G.finished(st)){guidedResult(st);return}
   const done=st.steps.filter(s=>s.done).length;
   stepView=TD.stepDone(root,{lang,index:done,total:st.steps.length,...r,nextLabel:stepLabel(G.current(st),true),onNext:()=>{stepView?.cancel();const fresh=todayState();if(fresh)runStep(fresh);else go('home')},onStop:()=>go('home'),autoMs:bridge.autoNextMs?.()??3000});
  }
  function guidedResult(st){
   const sum=G.summary(st),stats=bridge.stats?.()||{},before=new Set(st.badges),fresh=earnedBadges().filter(id=>!before.has(id)),nxt=pausedLesson()||model.recommended();
   const names=fresh.map(id=>{try{return globalThis.LerenRewards?.name?LerenRewards.name({id},lang):''}catch{return ''}}).filter(Boolean);
   const last=st.steps.slice().reverse().find(x=>x.done&&x.kind==='lesson'&&model.lesson(x.lesson));
   TD.result(root,{lang,summary:FL?.summary?.(lang,sum.correct,sum.total,sum.gain,stats),repeat:last&&FL?{label:FL.labels[lang][8],run:()=>begin(model.lesson(last.lesson))}:null,name:G.name(store).name,correct:sum.correct,all:sum.total,gain:sum.gain,min:stats.min||0,goal:stats.goal||10,badges:names,nextLabel:nxt?lessonTitle(nxt):'',onMore:()=>guidedStart(),onHome:()=>go('home')});
  }
  // TEST-022 language + level choice («Я вчу …»); in the guided mode it lives at the top of the «Learn» tab.
  function levelChoices(){return [['A1.1','a11'],['A1.2','a12'],['A2','a21']].map(([level])=>({level,active:level===model.main,soon:!model.levels.includes(level),...(model.levels.includes(level)?model.courseStats(level):{done:0,total:0}),pick:()=>askMain(level)}))}
  function learnHub(){
   if(globalThis.LerenHomeV2?.picker)root.appendChild(LerenHomeV2.picker({lang,levels:levelChoices()}));
   const L=TD.tr(lang).learn,row=node('div','td-learn-row');
   const b=(label,fn,id)=>{const x=button(label,fn);x.dataset.learn=id;row.appendChild(x)};
   if(bridge.tests)b(L.tests,()=>bridge.tests(),'tests');b(L.free,()=>{bridge.stop();bridge.free()},'free');
   if(model.mistakes().length)b(L.mistakes,()=>{model.beginReview();go('lesson')},'mistakes');
   root.appendChild(row);
   if(bridge.grammar){ // EDU-001: the learning centre (grammar, sentences, verbs) right after the learn actions
    const G={uk:['Граматика й речення','13 уроків, конструктор речень, 23 дієслова'],en:['Grammar and sentences','13 lessons, a sentence builder, 23 verbs'],fr:['Grammaire et phrases','13 leçons, construction de phrases, 23 verbes'],ar:['القواعد والجمل','13 درسًا، تكوين الجمل، 23 فعلًا']}[lang],c=button('',()=>{bridge.stop();bridge.grammar()}),x=node('span');
    c.className='lp-grammar';c.dataset.learn='grammar';const i=node('span','lp-grammar-ic','🧩');i.setAttribute('aria-hidden','true');x.append(node('strong','',G[0]),node('small','',G[1]));c.append(i,x);root.appendChild(c);tradeCard()}
  }
  // EDU-003 «Nederlands voor je werk»: «Професії» on Today and Learn for everyone: the learner’s own trade, or the list to choose from
  function tradeCard(){const m=bridge.trade?.();if(!bridge.grammar)return;
   const G={uk:['Професії','Слова й фрази для твоєї роботи','слова й фрази'],en:['Professions','Words and phrases for your job','words and phrases'],fr:['Métiers','Mots et phrases pour ton travail','mots et phrases'],ar:['المهن','كلمات وعبارات لعملك','كلمات وعبارات']}[lang],c=button('',()=>{bridge.stop();bridge.grammar(m?{job:m.id}:{screen:'jobs'})}),x=node('span'),i=node('span','lp-grammar-ic',m?m.icon:'💼');
   c.className='lp-grammar';c.dataset.learn='trade';i.setAttribute('aria-hidden','true');x.append(node('strong','',G[0]),node('small','',m?m.name+': '+G[2]:G[1]));c.append(i,x);const today=root.querySelector('.td-today');if(today)today.after(c);else root.appendChild(c)}
  function openMap(ch=null){mapChapter=ch;if(ch)mapLevel=course.chapters.find(c=>c.id===ch)?.level||mapLevel;go('map')}
  function topicTile(ch){const stats=model.stats(ch.id);return LerenFocus.topic({chapter:ch,title:title(ch),lang,...stats,done:stats.done,total:stats.total,current:model.recommended()?.chapter===ch.id,onOpen:()=>openMap(ch.id)})}
  function courseSwitch(detail){
   const items=[['A1.1','a11'],['A1.2','a12'],['A2','a21']].map(([level,key])=>({level,key,soon:!model.levels.includes(level),...(model.levels.includes(level)?model.courseStats(level):{done:0,total:0})}));
   root.appendChild(LerenFocus.courses({lang,active:model.main,items,detail,onPick(level){askMain(level)}}));
  }
  function hero(){
   backToMain();
   if(guidedOn()){todayHome();return}
   const session=model.state.session,paused=session?.kind==='lesson'&&(session.phase<2||session.index<session.ids.length)&&chapter(model.lesson(session.lesson)).level===model.course?model.lesson(session.lesson):null,next=paused||model.recommended(),placing=!!model.state.placement,stats=model.stats(),started=placing||!!paused||stats.done>0||model.state.started&&model.course===model.levels[0],f=LerenFocus.tr(lang),ch=next&&chapter(next);
   const beginNext=()=>{if(placing){go('placement');return}if(warm&&model.beginWarmup(due)){go('lesson');return}if(next){if(!model.state.started)model.start();begin(next,true)}};
   function panelContent(){
    const key={'A1.1':'a11','A1.2':'a12',A2:'a21'}[model.course]||'a11',cs=model.courseStats(model.course),st2=ch?model.stats(ch.id):{done:0,total:0},legacy2=LerenCompanion.tr(lang);
    const seen=new Set(),canDo=[];for(const id of Object.keys(model.state.completed).reverse()){const l=model.lesson(id);if(!l||chapter(l).level!==model.course)continue;const label=bridge.lessonLabel(l.tab,lang)||'';if(!label||seen.has(label))continue;seen.add(label);canDo.push(label);if(canDo.length>=3)break}
    return LerenFocus.progressPanel({lang,level:model.course,name:LerenFocus.courseName(lang,key),pct:cs.total?Math.round(cs.done/cs.total*100):0,chapter:ch?title(ch):'',done:st2.done,total:st2.total,canDo,allDone:!next&&!placing,startLabel:started?legacy2.resume:legacy2.start,onContinue:beginNext});
   }
   // Guided route: words that need review come first, as a short warm-up before the next lesson (once a day).
   const due=bridge.due?bridge.due():[],warm=!placing&&!paused&&next&&model.warmupDue(due)?model.warmupIds(due).length:0;
   const showcase=globalThis.LerenShowcase?.create({lang,level:model.course,gameCards:()=>bridge.gameCards?.()||[],onGames:()=>bridge.games?.(),onGame:id=>bridge.game?.(id),onClock:()=>bridge.clock?.(),onChat:id=>bridge.chat?.(id),onRoute:()=>root.querySelector('.fh-hero')?.scrollIntoView({behavior:'smooth',block:'start'})});
   // TEST-016 home v2 (modules/home-v2): HERO, interface language, course cards, LIFE, progress — built from this route's
   // own levels and actions. Without the module the original banner and preview card stay.
   // TEST-019: «Your next lesson» is the first and most visible block for everyone (new: «Start learning», with
   // progress: «Continue learning»); the HERO, courses and levels, games and AI follow below — nothing is hidden.
   const labels=START[lang]||START.uk;
   // TEST-022: the language and level choice is one button at the very top of the home («Я вчу …»).
   const levelList=levelChoices();
   const hasPicker=!!globalThis.LerenHomeV2?.picker;
   if(hasPicker)root.appendChild(LerenHomeV2.picker({lang,levels:levelList}));
   root.appendChild(LerenFocus.hero({lang,started,lesson:next?(bridge.lessonLabel(next.tab,lang)||next.tab):'',chapter:ch?title(ch):'',chapterId:ch?.id,part:next?.part,totalParts:next?.parts,placing,allDone:!next&&!placing,level:ch?.level||model.course,done:stats.done,total:stats.total,plan:warm?warmPlan(warm):'',planBy:bridge.person?.().name,goal:goalLine(),startLabel:labels[0],resumeLabel:labels[1],onBegin:beginNext,onPlacement:model.course===model.levels[0]?()=>{model.place();go('placement')}:null,onMap:()=>openMap(),onFree(){bridge.stop();bridge.free()},freeLabel:t('free')}));
   // TEST-022 calm home: until three lessons are done (or the learner asks for everything) the long blocks stay folded.
   const doneLessons=Object.keys(model.state.completed).length,wantAll=(()=>{try{return localStorage.getItem('leren_home_all_v1')==='1'}catch{return false}})();
   // TEST-020 Learning: the topics of the active course with the engine's own counts (read-only); a stop opens its chapter map.
   const route=course.chapters.filter(c=>c.level===model.course).map(c=>({id:c.id,title:title(c),...model.stats(c.id),current:next?.chapter===c.id,open:()=>openMap(c.id)}));
   const homeTop=globalThis.LerenHomeV2?.top?.({lang,started,secondary:true,picker:hasPicker,onContinue:beginNext,route,routeOpen:placing||doneLessons>=3||wantAll,stats:bridge.stats?.(),rewards:()=>bridge.rewards(),levels:levelList});
   if(homeTop)root.appendChild(homeTop);
   else{if(LerenFocus.banner)root.appendChild(LerenFocus.banner());
   // New languages, preview only (lerenbe.com/?multilang=1): English, French, German open in their own player.
   {const pc=globalThis.LerenCoursePlayer?.previewCard?.(lang);if(pc)root.appendChild(pc)}}
   // Below the next lesson: course and level choice, then the showcase (games, AI) — for new and returning learners alike.
   const put=el=>root.appendChild(el);
   if(!homeTop)courseSwitch(()=>panelContent()); // home v2 has its own course cards
   if(bridge.stats&&LerenFocus.progressCard&&!placing&&!homeTop){const ps=bridge.stats();put(LerenFocus.progressCard({lang,streak:ps.streak,min:ps.min,goal:ps.goal,points:ps.points,done:stats.done,total:stats.total,started,onMore:()=>bridge.rewards(),onBegin:beginNext}))}
   // TEST-022: a calm home for beginners. Until three lessons are done (or the learner asks for everything), the long
   // showcase (games gallery, clock, characters, reviews, FAQ, topic preview) is folded into one short «More» block;
   // every part stays one tap away. Duplicates of the next-lesson button and of the LIFE entrance are dropped.
   const simple=!!homeTop&&!placing&&doneLessons<3&&!wantAll;
   const setAll=on=>{try{if(on)localStorage.setItem('leren_home_all_v1','1');else localStorage.removeItem('leren_home_all_v1')}catch{}render()};
   if(homeTop&&showcase){showcase.intro.querySelector('.hs-text-link')?.remove();showcase.features.querySelector('.hs-life')?.remove()}
   root.dataset.home=simple?'simple':'full';
   if(showcase&&!simple){globalThis.LerenLazy?.gate(showcase.intro,'home-showcase');root.appendChild(showcase.intro)} // release 283: its stylesheet loads only when it is shown
   if(talkOpen()&&!paused){const card=node('div','fh-talk-resume');card.append(node('span','',talkText('resume')+' · '+(bridge.lessonLabel(model.lesson(conversation.state.lesson).tab,lang)||'')),LerenFocus.button('💬 '+talkText('resume')+' →',()=>beginTalk(conversation.state.lesson),'fh-talk-btn'));root.appendChild(card)}
   // Lexi's advice (from the learner's own results) right under the next step; it opens the exercise itself.
   const advice=!warm&&!placing&&bridge.advice?bridge.advice():null;
   if(advice){const card=node('div','fh-advice'),face=node('img','fh-advice-face');face.src=bridge.person?.().image||'./img/lexi/lexi.webp';face.alt=bridge.person?.().name||'Lexi';face.width=44;face.height=44;const text=node('div','fh-advice-text');text.append(node('strong','',(bridge.person?.().name||'Lexi')+':'),node('p','',advice.text));card.append(face,text,LerenFocus.button(advice.label,advice.run,'fh-advice-btn'));root.appendChild(card)}
   if(simple){const m=MORE[lang]||MORE.uk,box=node('section','fh-more'),grid=node('div','fh-more-grid');box.setAttribute('aria-label',m.title);
    const tile=(icon,label,hint,fn,id)=>{const b=LerenFocus.button('',fn,'fh-more-tile');b.dataset.more=id;const ic=node('span','fh-more-icon',icon);ic.setAttribute('aria-hidden','true');const tx=node('span','fh-more-text');tx.append(node('strong','',label),node('small','',hint));b.append(ic,tx);return b};
    grid.append(tile('🎮',m.games,m.gamesHint,()=>bridge.games?.(),'games'),tile('💬',m.chat,m.chatHint,()=>bridge.chat?.('peter'),'chat'),tile('🕒',m.clock,m.clockHint,()=>bridge.clock?.(),'clock'),tile('🗺️',m.topics,m.topicsHint,()=>openMap(),'topics'));
    box.append(node('h2','',m.title),node('p','lp-caption',m.hint),grid,LerenFocus.button(m.all+' ↓',()=>setAll(true),'fh-more-all'));root.appendChild(box)}
   if(showcase&&!simple){globalThis.LerenLazy?.gate(showcase.features,'home-showcase');root.appendChild(showcase.features)}
   const overview=node('section','fh-overview'),heading=node('div','fh-section-heading');heading.append(node('h2','',f.topics),LerenFocus.button(f.all+' →',()=>openMap()));overview.append(heading);
   const tiles=node('div','fh-topic-grid fh-preview-grid'),own=course.chapters.filter(c=>c.level===model.course),start=Math.max(0,own.findIndex(c=>c.id===ch?.id)),others=own.filter(c=>c.id!==ch?.id),preview=[...own.slice(start+1),...own.slice(0,start)].filter(c=>c.id!==ch?.id).slice(0,2);for(const c of preview.length?preview:others.slice(0,2))tiles.appendChild(topicTile(c));overview.appendChild(tiles);if(!simple)root.appendChild(overview);
   const extras=node('div','fh-extras');extras.append(LerenFocus.button('✦ '+f.gifts,()=>bridge.rewards(),'fh-extra-link'),LerenFocus.button(f.about,()=>LerenFocus.about(lang),'fh-extra-link'));if(homeTop&&wantAll&&doneLessons<3)extras.append(LerenFocus.button((MORE[lang]||MORE.uk).less,()=>setAll(false),'fh-extra-link fh-less'));root.appendChild(extras);note();
  }
  // Daily goal (5/10/20 min from the first run or settings): suggests how much to do today; lessons keep their length.
  const GOAL={uk:{plan:g=>g<=5?'Ціль на сьогодні — '+g+' хв: одна частина уроку.':g<=15?'Ціль на сьогодні — '+g+' хв: урок і коротке повторення слів.':'Ціль на сьогодні — '+g+' хв: урок, повторення й гра або розмова.',now:(m,g)=>'Сьогодні: '+m+' з '+g+' хв.',met:(m,g)=>'Ціль на сьогодні виконано ✓ ('+m+' з '+g+' хв). Можна продовжити.'},
   en:{plan:g=>g<=5?'Today’s goal — '+g+' min: one part of a lesson.':g<=15?'Today’s goal — '+g+' min: a lesson and a short word review.':'Today’s goal — '+g+' min: a lesson, a review and a game or a chat.',now:(m,g)=>'Today: '+m+' of '+g+' min.',met:(m,g)=>'Today’s goal reached ✓ ('+m+' of '+g+' min). You can keep going.'},
   fr:{plan:g=>g<=5?'Objectif du jour — '+g+' min : une partie de leçon.':g<=15?'Objectif du jour — '+g+' min : une leçon et une courte révision.':'Objectif du jour — '+g+' min : une leçon, une révision et un jeu ou une discussion.',now:(m,g)=>'Aujourd’hui : '+m+' sur '+g+' min.',met:(m,g)=>'Objectif du jour atteint ✓ ('+m+' sur '+g+' min). Tu peux continuer.'},
   ar:{plan:g=>g<=5?'هدف اليوم — '+g+' دقائق: جزء من درس.':g<=15?'هدف اليوم — '+g+' دقيقة: درس ومراجعة قصيرة للكلمات.':'هدف اليوم — '+g+' دقيقة: درس ومراجعة ولعبة أو محادثة.',now:(m,g)=>'اليوم: '+m+' من '+g+' دقيقة.',met:(m,g)=>'تحقق هدف اليوم ✓ ('+m+' من '+g+' دقيقة). يمكنك المتابعة.'}};
  function goalLine(){const st=bridge.stats?.();if(!st||!st.goal)return '';const G=GOAL[lang]||GOAL.uk;return st.min>=st.goal?G.met(st.min,st.goal):G.plan(st.goal)+(st.min>0?' '+G.now(st.min,st.goal):'')}
  const MORE={uk:{title:'Ще в LerenBe',hint:'Спершу пройди кілька уроків. Решта чекає тут і відкриється на головній після третього уроку.',games:'Ігри',gamesHint:'Слова й фрази у грі',chat:'Поговорити з AI',chatHint:'Lexi відповість на питання',clock:'Годинник',clockHint:'Котра година?',topics:'Усі теми',topicsHint:'Карта курсу',all:'Показати все на головній',less:'Показувати менше'},
   en:{title:'More in LerenBe',hint:'Do a few lessons first. The rest waits here and opens on the home after your third lesson.',games:'Games',gamesHint:'Words and phrases in play',chat:'Talk to AI',chatHint:'Lexi answers your questions',clock:'Clock',clockHint:'What time is it?',topics:'All topics',topicsHint:'Course map',all:'Show everything on the home',less:'Show less'},
   fr:{title:'Plus dans LerenBe',hint:'Fais d’abord quelques leçons. Le reste attend ici et s’ouvrira sur l’accueil après ta troisième leçon.',games:'Jeux',gamesHint:'Mots et phrases en jouant',chat:'Parler à l’IA',chatHint:'Lexi répond à tes questions',clock:'Horloge',clockHint:'Quelle heure est-il ?',topics:'Tous les thèmes',topicsHint:'Plan du cours',all:'Tout afficher sur l’accueil',less:'Afficher moins'},
   ar:{title:'المزيد في LerenBe',hint:'أنجز بضعة دروس أولاً. الباقي ينتظر هنا ويظهر في الصفحة الرئيسية بعد درسك الثالث.',games:'الألعاب',gamesHint:'كلمات وعبارات باللعب',chat:'تحدّث مع الذكاء الاصطناعي',chatHint:'Lexi يجيب عن أسئلتك',clock:'الساعة',clockHint:'كم الساعة؟',topics:'كل المواضيع',topicsHint:'خريطة الدورة',all:'اعرض كل شيء في الرئيسية',less:'اعرض أقل'}};
  const START={uk:['Почати навчання','Продовжити навчання'],en:['Start learning','Continue learning'],fr:['Commencer à apprendre','Continuer à apprendre'],ar:['ابدأ التعلّم','تابع التعلّم']};
  const WARM={uk:n=>'Спершу повторимо '+n+' '+(n<5?'слова':'слів')+', які ти починаєш забувати, потім — новий урок.',en:n=>'First we review '+n+' words you are starting to forget, then a new lesson.',fr:n=>'D’abord on révise '+n+' mots que tu commences à oublier, puis une nouvelle leçon.',ar:n=>'أولاً نراجع '+n+' كلمات بدأت تنساها، ثم درس جديد.'};
  const warmPlan=n=>(WARM[lang]||WARM.uk)(n);
  function courseMap(){
   if(guidedOn()&&!mapChapter)learnHub();
   const f=LerenFocus.tr(lang),head=node('div','fh-map-heading');
   if(!mapChapter)head.classList.add('lp-map-overview');
   head.append(node('p','fh-eyebrow',f.course+' '+((mapChapter?course.chapters.find(c=>c.id===mapChapter)?.level:mapLevel)==='A2'?'A2.1':'A1')),node('h2','',mapChapter?title(course.chapters.find(c=>c.id===mapChapter)):f.map),node('p','lp-caption',f.mapHint));root.appendChild(head);
   if(!mapChapter){const levels=node('div','fh-levels');levels.setAttribute('aria-label',f.levelHint);for(const level of model.levels){const b=LerenFocus.button(level,()=>{mapLevel=level;render()},'fh-level');b.setAttribute('aria-pressed',String(mapLevel===level));b.dataset.level=level;levels.appendChild(b)}root.appendChild(levels);
    const count=model.courseStats(mapLevel);
    const summary=node('div','lp-level-progress');
    const pct=count.total?Math.round(count.done/count.total*100):0;
    const label=mapLevel+' · '+count.done+' / '+count.total+' '+f.lessons;
    summary.append(node('span','',label),node('strong','',pct+'%'),LerenFocus.meter(count.done,count.total,mapLevel));
    levels.after(summary);
    if(mapLevel!==model.main){const C=LEVEL_T[lang]||LEVEL_T.uk,note=node('div','lp-level-note');note.dataset.viewLevel=mapLevel;note.append(node('p','lp-caption',C.view(mapLevel,model.main)));const mk=button(C.make(mapLevel),()=>askMain(mapLevel));mk.dataset.makeMain=mapLevel;note.appendChild(mk);root.appendChild(note)}if(mapLevel==='A1.1')root.appendChild(vragen.entry());const grid=node('div','fh-topic-grid');for(const ch of course.chapters.filter(c=>c.level===mapLevel))grid.appendChild(topicTile(ch));root.appendChild(grid);root.appendChild(LerenFocus.button(f.newPlace,()=>{model.place();go('placement')}));return}
   const ch=course.chapters.find(c=>c.id===mapChapter),st=model.stats(ch.id),summary=node('div','fh-chapter-summary');summary.append(LerenFocus.meter(st.done,st.total,title(ch)),node('span','lp-caption',st.done+' / '+st.total+' '+f.lessons));root.appendChild(summary);if(ch.id==='comm')root.appendChild(vragen.entry());
   const list=node('ol','fh-lesson-list');for(const l of ch.lessons){const done=Object.hasOwn(model.state.completed,l.id),active=model.recommended()?.id===l.id,state=done?'done':active?'current':'ahead',li=node('li','is-'+state),b=button('',()=>begin(l));b.className='fh-lesson-row';const label=node('span','fh-lesson-copy');label.append(node('strong','',lessonTitle(l)),node('small','',done&&!model.mastered(l.id)?t('review'):f[state]));b.append(node('span','fh-lesson-marker',done?'✓':String(ch.lessons.indexOf(l)+1)),label,node('span','fh-lesson-end',done?'✓':active?'→':f.time));if(active)b.setAttribute('aria-current','step');li.appendChild(b);list.appendChild(li)}root.appendChild(list);
   if(talkOk&&st.done){const last=[...ch.lessons].reverse().find(l=>Object.hasOwn(model.state.completed,l.id));if(last&&talkReady(last.id))root.appendChild(button('💬 '+talkText('talk'),()=>beginTalk(last.id)))}
   writeBlock(ch.id);
   if(st.done===st.total)root.appendChild(button(t('openTest'),()=>bridge.assess(ch.id),true));
  }
  // Writing practice (A1.2 topics): one or two short messages or forms per topic, checked with a checklist.
  const WRITE_T={uk:['✍️ Письмо','Напиши коротке повідомлення на тему уроку. Застосунок перевірить його за списком.','Написати'],en:['✍️ Writing','Write a short message on the topic. The app checks it with a checklist.','Write'],fr:['✍️ Écrit','Écris un court message sur le thème. L’application le vérifie avec une liste.','Écrire'],ar:['✍️ الكتابة','اكتب رسالة قصيرة عن موضوع الدرس. يتحقق التطبيق منها بقائمة.','اكتب']};
  const writeTasks=chId=>bridge.writeTasks?bridge.writeTasks(chId,lang):[];
  function writeBlock(chId){const tasks=writeTasks(chId);if(!tasks.length)return;const w=WRITE_T[lang]||WRITE_T.uk,box=node('section','fh-write');box.append(node('h3','',w[0]),node('p','lp-caption',w[1]));
   for(const task of tasks){const b=button((task.best>=100?'✓ ':'')+task.title+(task.best!=null?' · ★ '+task.best+'%':''),()=>bridge.openWrite(task.id,chId));b.classList.add('fh-write-task');b.dataset.write=task.id;box.appendChild(b)}root.appendChild(box)}
  // TEST-055B (QA-054-003): after a level change the session can be gone (or belong to another course) while the intro is open.
  function intro(){const s=model.state.session,l=s&&s.lesson&&model.lesson(s.lesson);if(!l){screen='home';hero();return}const ch=chapter(l),box=node('div','lp-card');
   const pr=ch.level!==model.main?(LEVEL_T[lang]||LEVEL_T.uk).practice+' · ':'';if(pr)box.dataset.practice=ch.level;
   if(focusOn()){const L=FL.tr(lang);box.append(node('span','lp-eyebrow',pr+ch.level+' · '+title(ch)),node('h2','',lessonTitle(l)),FL.lexi(L.plan(l.ids.length)));
    const list=node('ul','lp-preview-list fl-chips');l.ids.forEach(id=>{const w=word(id),li=node('li','',w.nl+' — '+translation(w));list.appendChild(li)});box.appendChild(list);root.append(box,FL.actions(button(t('begin'),()=>go('lesson'),true)));return}
   box.append(node('span','lp-eyebrow',pr+ch.level+' · '+title(ch)),node('h2','',lessonTitle(l)),node('p','',t('goalText')));
   const list=node('ul','lp-preview-list');l.ids.forEach(id=>{const w=word(id);list.appendChild(node('li','',w.nl+' — '+translation(w)))});box.append(list,node('p','lp-caption',t('minutes')),button(t('begin'),()=>go('lesson'),true));root.appendChild(box);note()}
  function listenButton(text){const b=button('▶ '+t('sound'),()=>bridge.speak(text,b));b.classList.add('listen','fh-sound');b.setAttribute('aria-label',t('sound')+' · '+text);return b}
  // TEST-051: pictures from the image catalog (data/image-catalog.json, one entry per meaning, shared by every course).
  // The catalog is fetched only when a lesson opens (not on the first screen); each picture loads with its word (AVIF / WebP,
  // 360 / 720 px) and the Service Worker keeps it for offline. A word without a ready picture keeps its drawing / emoji.
  let pics=null,picsAsked=false;
  function loadPics(){if(picsAsked||typeof fetch!=='function')return;picsAsked=true;
   fetch('./data/image-catalog.json').then(r=>r.ok?r.json():null).then(c=>{if(!c||!Array.isArray(c.concepts))return;const m=new Map();
    for(const x of c.concepts)if(x.status==='ready')for(const id of (x.words&&x.words[course.lang||'nl'])||x.words?.nl||[])m.set(id,x);
    pics=m;
    // swap the drawings already on screen in place: a full render would stop the word that is being said
    for(const f of root.querySelectorAll('figure.lp-word-art[data-word]')){const w=word(f.dataset.word),ph=w&&photo(w);if(ph){ph.className=f.className.replace(/\blp-drawn\b/,'')+' lp-photo';ph.removeAttribute('aria-label');f.replaceWith(ph)}}
   }).catch(()=>{picsAsked=false})}
  // TEST-055B (QA-054-010): a catalog picture that does not load (missing file, offline without cache) is replaced by the word's drawing,
  // never shown as a broken image; that picture is not tried again in this session.
  const picFailed=new Set();
  function photo(w){const x=pics&&pics.get(w.id);if(!x||picFailed.has(x.id))return null;
   const figure=node('figure','lp-word-art lp-photo'),pic=node('picture'),base='./img/catalog/'+x.id+'-';
   for(const [type,ext] of [['image/avif','avif'],['image/webp','webp']]){const src=node('source');src.type=type;src.srcset=base+'360.'+ext+' 360w, '+base+'720.'+ext+' 720w';src.sizes='(min-width:700px) 420px, 92vw';pic.appendChild(src)}
   const img=node('img');img.src=base+'720.webp';img.alt=(x.alt&&(x.alt[lang]||x.alt.uk))||w.nl;img.width=720;img.height=540;img.decoding='async';img.addEventListener('error',()=>{picFailed.add(x.id);if(figure.isConnected)figure.replaceWith(illustration(w))},{once:true});pic.appendChild(img);figure.appendChild(pic);return figure}
  function illustration(w){
   const ph=photo(w);if(ph)return ph;
   const figure=node('figure','lp-word-art');figure.dataset.word=w.id;
   const src=globalThis.LerenPictureCheck?.studySrc?.(w.id);
   if(src){
    const img=node('img');img.alt=w.nl;img.style.objectFit='contain';
    img.addEventListener('error',()=>{img.remove();figure.classList.add('lp-neutral');figure.setAttribute('aria-hidden','true')},{once:true});
    img.src=src;figure.appendChild(img);return figure;
   }
   if(w.id==='b_wakker'||w.nl==='wakker worden'){
    const img=node('img');img.src='./img/learning-path/wake-cat-v1-656.webp';img.alt='Кіт прокидається і потягується біля будильника';figure.appendChild(img);
   }else if(!w.icon){
    // TEST-052: no verified picture (or a wrong one was hidden): a neutral card, not a stand-in book icon.
    figure.classList.add('lp-neutral');figure.setAttribute('aria-hidden','true');
   }else{
    const icon=String(w.icon),svg=icon.startsWith('<')?icon:(globalThis.LerenCardArt?.A?.[icon]||'');figure.setAttribute('aria-label',w.nl);
    if(svg){figure.classList.add('lp-drawn');figure.innerHTML=svg}
    else if(globalThis.LerenEmoji){const img=globalThis.LerenEmoji.make(icon,'lp-emoji-art');img.alt=w.nl;img.removeAttribute('aria-hidden');figure.appendChild(img)}
    else figure.textContent=icon;
   }
   return figure;
  }
  // TEST-055B (QA-054-032): Fisher–Yates. A comparator-random sort left the right answer first or last in about two questions of three.
  const mix=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
  // The same exercise keeps its order when the screen is drawn again (language change, focus, resize).
  let optMemo={key:'',ids:null};
  const textIdx=new Map();let textN=0; // per shown-text key: bare text → cards (rebuilt when the course grows)
  function options(w,listen){
   const key=listen?xl():'nl',value=w[key]||w.uk,session=screen==='placement'?null:model.state.session,lesson=session?.lesson&&model.lesson(session.lesson),chapterWords=lesson?chapter(lesson).lessons.flatMap(l=>l.ids):[],nearby=[...new Set([...(session?.ids||[]),...chapterWords])].map(word),pool=[...mix(nearby.filter(Boolean)),...mix([...course.cards.values()])],seen=new Set([value]),opts=[{text:value,ok:true,id:w.id}];
   const optKey=w.id+'|'+(listen?1:0)+'|'+(session?.index??'')+'|'+(session?.phase??'')+'|'+screen;if(optKey===optMemo.key&&optMemo.ids){const again=optMemo.ids.map(id=>{const x=id===w.id?w:word(id);return {text:(x&&(x[key]||x.uk))||'',ok:id===w.id}});if(again.every(o=>o.text))return again}
   // Distinct text prevents two visually identical valid answers.
   // 285: distractors of the same kind, lesson words first, no near-synonyms
   const shape=v=>{const x=String(v).trim(),n=x.split(/\s+/).length;return /[.?!]$/.test(x)||n>3?'s':n>1?'p':'w'},want=shape(value);
   const stems=v=>new Set(String(v||'').toLowerCase().split(/[^\p{L}]+/u).filter(z=>z.length>=5).map(z=>z.slice(0,5)));
   const own=[stems(value),stems(w.nl)],close=x=>[stems(x[key]||x.uk),stems(x.nl)].some((S,i)=>[...S].some(z=>own[i].has(z)));
   const learned=new Set(session?.ids||[]);
   // TEST-052: a synonym or Belgian/Netherlands variant (de vestiaire = de garderobe) is a correct answer too: never a distractor.
   // TEST-055B (QA-054-002): a word that shares a whole meaning with the asked one («сміття, відходи» / «сміття») is right too; brackets stay part of a meaning.
   const whole=v=>String(v||'').toLowerCase().replace(/\([^)]*\)/g,m=>m.replace(/[\/,;]/g,' ')).split(/[\/,;]|\s[–-]\s/).map(z=>z.replace(/\s+/g,' ').trim()).filter(Boolean);
   const xe=xl(),mineUk=new Set(whole(w.uk)),mineL=new Set(whole(w[xe])),shares=x=>whole(x.uk).some(z=>mineUk.has(z))||xe!=='uk'&&whole(x[xe]).some(z=>mineL.has(z));
   const bare=v=>String(v||'').toLowerCase().replace(/\([^)]*\)/g,'').replace(/\s+/g,' ').trim(),same=x=>x.pair===w.id||w.pair===x.id||(w.pair&&x.pair===w.pair)||bare(x.uk)===bare(w.uk)||bare(x[lang])===bare(w[lang])&&!!bare(w[lang])||bare(x.nl)===bare(w.nl)||shares(x);
   // T060: a homonym is a right answer too — «de bank» is «банк» (cit_10) and «диван» (bw_bank): asked «диван», it must not be
   // offered as wrong. A shown text is excluded when any card with that same text shares the asked meaning.
   if(textN!==course.cards.size){textIdx.clear();textN=course.cards.size}
   if(!textIdx.has(key)){const m=new Map();for(const y of course.cards.values()){const k=bare(y[key]||y.uk);m.has(k)?m.get(k).push(y):m.set(k,[y])}textIdx.set(key,m)}
   const twin=x=>(textIdx.get(key).get(bare(x[key]||x.uk))||[]).some(y=>y!==x&&y!==w&&same(y));
   const tiers=[x=>learned.has(x.id)&&shape(x[key]||x.uk)===want,x=>shape(x[key]||x.uk)===want,x=>shape(x[key]||x.uk)!=='s'||want==='s',()=>true];
   for(const fit of tiers){for(const x of pool){if(opts.length===4)break;const text=x[key]||x.uk;if(!seen.has(text)&&x.id!==w.id&&!same(x)&&!close(x)&&fit(x)&&!twin(x)){seen.add(text);opts.push({text,ok:false,id:x.id})}}if(opts.length===4)break}
   for(const x of pool){if(opts.length===4)break;const text=x[key]||x.uk;if(!seen.has(text)&&x.id!==w.id&&!same(x)&&!twin(x)){seen.add(text);opts.push({text,ok:false,id:x.id})}}
   const out=mix(opts);optMemo={key:optKey,ids:out.map(o=>o.id)};return out.map(({text,ok})=>({text,ok}));
  }
  function audioTools(host,play){
   const audio=bridge.audio?.();if(!audio?.prefs||!FL?.soundTools||!play)return;
   host.appendChild(FL.soundTools(lang,audio,play));
  }
  function exercises(){
   const s=model.state.session;if(!s){go('home');return}
   const box=node('div','lp-card lp-exercise');if(s.phase===2)box.classList.add('lp-check-phase');
   // The topic name is left out of the small line above when the lesson title already starts with it.
   if(s.kind==='lesson'){const l=model.lesson(s.lesson),ch=chapter(l),lt=lessonTitle(l),words=x=>new Set(x.toLowerCase().split(/[^\p{L}]+/u).filter(w=>w.length>=3)),a=words(lt),b=words(title(ch)),same=b.size>0&&[...b].filter(w=>a.has(w)).length/b.size>=.6;box.append(node('span','lp-eyebrow',ch.level+(same?'':' · '+title(ch))),node('h2','',lt))}else box.appendChild(node('h2','',t('review')));
   const steps=node('ol','lp-steps');['study','listen','check'].forEach((key,i)=>{const li=node('li',i===s.phase?'lp-active':'',(i<s.phase?'✓ ':i+1+'. ')+t(key));if(i===s.phase)li.setAttribute('aria-current','step');steps.appendChild(li)});box.appendChild(steps);
   if(feedback){
    const fb=node('div','lp-feedback '+(feedback.ok?'lp-correct':'lp-wrong'));fb.setAttribute('role','status');const w=word(feedback.id);
    // TEST-055B (UX-054-04): a mistake in «Почуй» shows the right word and its meaning, says it again (voice setting, audio
    // manager), keeps 🔊 for listening again and waits for «Далі» (no auto-advance after a mistake). «Спробувати ще раз» is a
    // real listening retry: the answer is hidden, the word is played again and the learner picks its meaning. The retry gives
    // no XP and does not change the result (the first answer counted once).
    const relisten=!feedback.ok&&feedback.practice&&!feedback.practiceDone&&s.phase===1;
    if(focusOn()){
     // Lexi: praise after a right answer, the answer and a reason to keep going after a mistake (local texts, offline).
     const L=FL.tr(lang);if(!relisten&&!feedback.ok)fb.appendChild(FL.lexi(L.wrong(w.nl),{tone:'wrong'}));
     if(!relisten){const row=node('div','fl-answer'),txt=node('div','fl-answer-text'),nlw=node('p','lp-word',w.nl);nlw.lang='nl';nlw.dir='ltr';txt.append(node('strong','',t(feedback.ok?'right':'wrong')),nlw,node('p','',translation(w)));row.append(illustration(w),txt,listenButton(w.nl));fb.appendChild(row)}
    }else{fb.appendChild(LerenCompanion.feedback(feedback.ok,lang,s.index));if(!relisten){fb.append(node('strong','',t(feedback.ok?'right':'wrong')),illustration(w));fb.append(node('p','lp-word',w.nl),node('p','',translation(w)),listenButton(w.nl))}}
    if(!feedback.ok){
     if(!feedback.practice)fb.appendChild(button(LerenCompanion.tr(lang).retry,()=>{feedback.practice=true;render()}));
     else{const practice=node('div','comp-practice');practice.appendChild(node('p','',relisten?t('phaseHint')[1]:LerenCompanion.tr(lang).practice));
      if(feedback.practiceDone)practice.append(LerenCompanion.feedback(true,lang),node('strong','',LerenCompanion.tr(lang).retryDone));
      else{const heard=s.phase===1;if(heard){const play=listenButton(w.nl);play.textContent='🎧 '+t('sound');play.classList.add('lp-relisten');practice.appendChild(play);
        if(!feedback.retrySaid&&typeof setTimeout==='function'){feedback.retrySaid=true;setTimeout(()=>{if(play.isConnected)bridge.speak(w.nl,play)},300)}}
       const choices=node('div','lp-options');for(const o of options(w,heard)){const choice=button(o.text,()=>{if(o.ok){feedback.practiceDone=true;render()}else{choice.disabled=true;choice.classList.add('lp-wrong')}});if(!heard){choice.lang='nl';choice.dir='ltr'}choices.appendChild(choice)}practice.appendChild(choices)}fb.appendChild(practice);
     }
    }
    // TEST-051: a short right / wrong tone once; the right answer is said aloud by itself (TEST-053: after a right answer too,
    // so the learner hears the word they just recognised).
    if(!feedback.voiced){feedback.voiced=true;bridge.audio?.()?.tone(feedback.ok);
     if(bridge.autoSpeak&&typeof setTimeout==='function'){const shown=feedback;setTimeout(()=>{const b=root.querySelector('.fl-answer .listen, .lp-card .fh-sound');if(feedback===shown)bridge.autoSpeak(w.nl,b,'answer')},450)}}
    const next=button(t('nextQ'),()=>{autoNext?.cancel();autoNext=null;feedback=null;render()},true);
    // A right answer: the answer stays, then the next question opens by itself (no extra tap, no scrolling down to «Далі» on a
    // phone). TEST-053: planned by the audio manager — at least 2 / 3 / 5 s (Fast / Normal / Slow, more for long words),
    // never while the word is still loading or playing, with reading time after it; Manual = only «Далі». Not while Lexi's
    // window is open or the tab is hidden. A wrong answer always waits for «Далі».
    const A=bridge.audio?.();
    if(feedback.ok&&A?.advance&&typeof setTimeout==='function'){const shown=feedback;autoNext?.cancel();
     autoNext=A.advance({text:w.nl,valid:()=>{const d=root.ownerDocument;return feedback===shown&&next.isConnected&&screen==='lesson'&&!d?.querySelector('.lexi-host')},go:()=>{autoNext=null;feedback=null;render()}});
     // The learner taps something in the answer (🔊 the word again, Lexi): they stay here, «Далі» goes on (the sound is not cut).
     const stay=()=>{autoNext?.cancel();autoNext=null};fb.addEventListener('pointerdown',stay,{capture:true});fb.addEventListener('keydown',stay,{capture:true})}
    if(focusOn()){if(!feedback.practice)audioTools(fb,fb.querySelector('.listen'));box.appendChild(fb);root.append(box,FL.actions(next));FL.toTask();next.focus({preventScroll:true});return}
    box.append(fb,next);root.appendChild(box);next.focus({preventScroll:true});
    // A mistake: the right answer and «Далі» in view without swiping the screen.
    if(!feedback.ok)try{next.scrollIntoView({block:'nearest',behavior:'instant'})}catch{try{next.scrollIntoView(false)}catch{}}
    return;
   }
   if(s.index===s.ids.length){
    if(s.phase<2){const nx=button(t('nextStep')+' → '+t(['study','listen','check'][s.phase+1]),()=>{model.nextPhase();render()},true);
     if(focusOn()){box.append(FL.lexi(FL.tr(lang).phaseDone[s.phase],{live:true,tone:'right'}),node('h3','',t('stepDone')),node('p','',t('phaseHint')[s.phase+1]));root.append(box,FL.actions(nx));FL.toTask();return}
     box.append(node('h3','',t('stepDone')),node('p','',t('phaseHint')[s.phase+1]),nx);root.appendChild(box);return}
    // Was the lesson's topic already complete before this finish? Then the "topic complete" card is not shown again (repeat, page reload).
    const ch0=s.kind==='lesson'?chapter(model.lesson(s.lesson)):null,st0=ch0?model.stats(ch0.id):null,wasDone=!!st0&&st0.done===st0.total;
    const fin=finishCommit();if(!fin){go('home');return}if(fin.failed){saveFailed(box);return}
    const {result,gain}=fin;
    // The focus bar was rendered before finishCommit. Read the committed total once.
    if(focusOn())FL.updateXP(root,bridge.xp?.(),lang);
    if(guidedFinished(fin.st,result,gain,result.kind==='lesson'&&ch0&&!wasDone&&model.stats(ch0.id).done===model.stats(ch0.id).total?title(ch0):''))return;
    if(result.kind==='lesson'&&result.passed===false){failedLesson(box,result,s.ids,gain);return}
    // Topic complete: a celebration card on top with the next topic and one clear next step. Last topic of a level = block complete.
    let topicCard=false;
    if(result.kind==='lesson'&&ch0&&!wasDone){const st1=model.stats(ch0.id);if(st1.done===st1.total){topicCard=true;
     const nextL=model.recommended(),nextCh=nextL?chapter(nextL):null,sameBlock=!!nextCh&&nextCh.level===ch0.level;
     const card=node('div','lp-topic-done');card.setAttribute('role','status');card.dataset.topic=ch0.id;
     if(sameBlock){card.append(node('div','lp-td-icon',icon(ch0)),node('h3','lp-td-title',t('topicDone')),node('p','lp-td-name',title(ch0)),node('p','lp-td-well',t('topicWell')));
      const nx=node('p','lp-td-next');nx.append(node('span','',t('nextTopic')),node('strong','',icon(nextCh)+' '+title(nextCh)));card.appendChild(nx);
      const go1=button(t('startTopic'),()=>{const l=model.continueRoute();go(l?'intro':'home')},true);go1.dataset.next=nextCh.id;card.appendChild(go1)}
     else{card.classList.add('lp-block-done');card.append(node('div','lp-td-icon','🏆'),node('h3','lp-td-title',t('blockDone')),node('p','lp-td-well',t('blockText')+' '+t('blockGood')));
      card.appendChild(button(nextL?t('nextBlock'):t('home'),()=>{const l=nextL?model.continueRoute():null;go(l?'intro':'home')},true))}
     box.appendChild(card)}}
    if(focusOn()&&result.kind==='lesson'&&FL.summary){
     const g=bridge.goal?.()||{},stats={...bridge.stats?.(),...g},labels=FL.labels[lang];
     const summary=FL.summary(lang,result.correct,result.total,gain,stats,result.correct/result.total>=.8);
     summary.classList.add('lp-done');summary.setAttribute('role','status');
     box.classList.add('fl-finish');box.dataset.lessonResult='passed';box.appendChild(summary);
     if(!topicCard)box.appendChild(button(labels[7],()=>{const l=model.continueRoute();go(l?'intro':'home')},true));
     const links=node('div','fl-links');
     links.append(button(labels[8],()=>begin(model.lesson(result.id))),button(labels[9],exitFocus));box.appendChild(links);
     const extra=node('details','fl-extra');extra.appendChild(node('summary','',labels[10]));
     if(model.mistakes().length)extra.appendChild(button(t('reviewBtn'),()=>{model.beginReview();go('lesson')}));
     if(model.stats(ch0.id).done===model.stats(ch0.id).total)extra.appendChild(button(t('openTest'),()=>bridge.assess(ch0.id)));
     if(talkOk&&talkReady(result.id))extra.appendChild(button(talkText('talk'),()=>beginTalk(result.id)));
     const task=writeTasks(ch0.id)[0];if(task){const b=button(task.title,()=>bridge.openWrite(task.id,ch0.id));b.dataset.write=task.id;extra.appendChild(b)}
     const list=node('ul');s.ids.forEach(id=>list.appendChild(node('li','',word(id).nl+' — '+translation(word(id)))));extra.appendChild(list);box.appendChild(extra);
     root.appendChild(box);note();return
    }
    // A finished lesson is a success on its own; the daily goal (minutes) is only shown as information.
    if(result.kind==='lesson'&&bridge.goal){const g=bridge.goal(),c=bridge.goalText(g),ok=node('div','lp-done');ok.setAttribute('role','status');ok.append(node('strong','',c.done),node('span','lp-goal-note',c.goal));box.appendChild(ok)}
    // With the topic card on top, «Урок пройдено!» would be a third heading: keep only the score.
    if(focusOn()){const L=FL.tr(lang);box.prepend(FL.lexi(L.result(result.correct,result.total)+' '+(model.mistakes().length?L.nextReview:L.nextLesson),{live:true,tone:'right'}))}
    if(!topicCard)box.appendChild(node('h3','',t(result.kind==='lesson'?'result':'resultReview')));
    box.append(node('p','lp-result',result.correct+' / '+result.total),node('p','',t(result.correct/result.total>=.8?'good':'help')));
    if(gain)box.appendChild(node('p','lp-points','+'+gain+' '+t('points')));
    box.appendChild(node('p','',t('learned')));const list=node('ul');s.ids.forEach(id=>list.appendChild(node('li','',word(id).nl+' — '+translation(word(id)))));box.appendChild(list);
    if(model.mistakes().length)box.appendChild(button(t('reviewBtn'),()=>{model.beginReview();go('lesson')}));
    if(result.kind==='lesson'){const ch=chapter(model.lesson(result.id)),stats=model.stats(ch.id);if(stats.done===stats.total){box.append(node('h3','',t('assess')),node('p','',t('assessHint')),button(t('openTest'),()=>bridge.assess(ch.id)))}}
    if(result.kind==='lesson'&&talkOk&&talkReady(result.id))box.appendChild(button('💬 '+talkText('talk'),()=>beginTalk(result.id),true));
    if(result.kind==='lesson'){const chId=chapter(model.lesson(result.id)).id,task=writeTasks(chId)[0];if(task){const b=button((WRITE_T[lang]||WRITE_T.uk)[2]+': '+task.title,()=>bridge.openWrite(task.id,chId));b.dataset.write=task.id;box.appendChild(b)}}
    if(!topicCard)box.appendChild(button(t('nextLesson'),()=>{const l=model.continueRoute();go(l?'intro':'home')},result.kind!=='lesson'));
    if(result.kind==='lesson')box.appendChild(button(t('repeat'),()=>begin(model.lesson(result.id))));
    root.appendChild(box);note();return;
   }
   loadPics();
   const w=model.current(),listen=s.phase===1;
   // Listening: the counter and the task on one line, then the picture and the yellow "Listen" button side by side,
   // so all four answers fit on a phone screen without scrolling (no big headphones icon above the button).
   // Checking: the same compact row with the small picture and the word to translate.
   const F=focusOn(),L=F?FL.tr(lang):null;
   if(F){
    if(s.phase>0)box.classList.add('fl-question');
    if(s.index===0)box.appendChild(FL.lexi(s.phase===0?L.study:s.phase===1?L.listen:L.check));
    else if(s.phase>0){const hint=node('span','fl-sr',listen?L.listen:L.check);box.appendChild(hint)}
   }
   if(s.phase>0){const head=node('p','lp-caption lp-listen-head');head.append(node('strong','',(s.index+1)+' / '+s.ids.length),' · '+t('phaseHint')[s.phase]);const row=node('div','lp-listen-row'+(listen?'':' lp-check-row')),art=node('img','lp-lexi-pic');art.src='./img/lexi/states/thinking.webp';art.alt='';art.width=186;art.height=240;art.decoding='async';art.classList.add('lp-listen-pic'); // TEST-051: no picture of the word in a question (it gave the answer away): Lexi listens / thinks
    if(listen){const play=listenButton(w.nl);play.textContent='🎧 '+t('sound');row.append(art,play);
     // TEST-051: a listening task starts with the sound (it was silent until «Почути» was tapped).
     const heard='listen:'+(s.lesson||'review')+':'+s.index;if(autoSaid!==heard&&bridge.autoSpeak&&typeof setTimeout==='function'){setTimeout(()=>{if(play.isConnected&&autoSaid!==heard){autoSaid=heard;bridge.autoSpeak(w.nl,play,'listen')}},300)}}else row.append(art,node('p','lp-word',translation(w)));box.append(head,row);if(F&&listen)audioTools(box,row.querySelector(".listen"))}
   else if(F){}else box.append(node('p','lp-caption',(s.index+1)+' / '+s.ids.length),node('p','',t('phaseHint')[s.phase]),illustration(w));
   if(s.phase===0){const text=node(F?'span':'p','lp-word',w.nl);text.lang='nl';text.dir='ltr';const row=node('div','fh-word-row'),say=button('🔊',()=>bridge.speak(w.nl,say));say.classList.add('listen','fh-say');say.setAttribute('aria-label',t('sound')+' · '+w.nl);if(F){
     // One native audio control for the word and its speaker, including keyboard activation.
     const icon=node('span','fl-speaker','🔊');icon.setAttribute('aria-hidden','true');
     say.replaceChildren(text,icon);row.appendChild(say);
    }else row.append(text,say);
    const task=F?node('div','fl-task'):box;if(F){task.appendChild(illustration(w));box.appendChild(task)}task.append(row,node('p','lp-meaning',translation(w)));
    // Say each new word once by itself; the learner already tapped to get here, and the voice setting decides.
    // TEST-053: «said» is marked when the word is really said: a second render within 250 ms used to leave the card silent.
    const said=(s.lesson||'review')+':'+s.index;if(autoSaid!==said&&bridge.autoSpeak&&typeof setTimeout==='function'){setTimeout(()=>{if(say.isConnected&&autoSaid!==said){autoSaid=said;bridge.autoSpeak(w.nl,say)}},250)}
    if(w.ex_nl){const examples=node('details','fh-example'),heading=node('summary','',LerenFocus.tr(lang).example),example=node('p','lp-example',w.ex_nl);example.lang='nl';example.dir='ltr';examples.append(heading,example);if(w['ex_'+xl()])examples.appendChild(node('p','',w['ex_'+xl()]));task.appendChild(examples)}
    const actions=node('div','fh-study-actions');actions.append(button(t('remember'),()=>{model.advance(w.id,true);render()},true));
    if(F){audioTools(task,say);root.append(box,FL.actions(actions));FL.toTask();return}box.appendChild(actions);
   }else{
    const choices=node('div','lp-options');for(const o of options(w,listen)){const b=button(o.text,()=>{if(model.advance(w.id,o.ok)){feedback={id:w.id,ok:o.ok};bridge.answer(w.id,o.ok,s.phase===2,listen);render()}});if(!listen){b.lang='nl';b.dir='ltr'}choices.appendChild(b)}box.appendChild(choices);
   }
   root.appendChild(box);if(F){FL.toTask();return}note();
  }
  function placement(){
   const box=node('div','lp-card lp-placement'),p=model.state.placement;if(!p){go('home');return}
   box.appendChild(node('h2','',t('place')));
   const help=node('details','lp-placement-help');help.append(node('summary','',({uk:'Як це працює?',en:'How does it work?',fr:'Comment ça marche ?',ar:'كيف يعمل؟'})[lang]),node('p','',t('placeHint')));box.appendChild(help);
   if(p.answers.length===12){const first=p.answers.indexOf(false),ch=course.chapters[first<0?12:first];box.append(node('h3','',t('placeDone')),node('p','lp-meaning',ch.level+' · '+title(ch)),node('p','',t('placeNote')),button(t('accept'),()=>{model.acceptPlacement();bridge.setLevel?.(model.course);mapLevel=model.course;begin(model.recommended())},true));}
   else{
    const w=model.placementCard(),progress=node('div','lp-placement-progress'),meter=node('progress');meter.max=12;meter.value=p.answers.length;meter.setAttribute('aria-label',t('place'));progress.append(node('span','lp-caption',(p.answers.length+1)+' / 12'),meter);const prompt=node('p','lp-word',w.nl);prompt.lang='nl';prompt.dir='ltr';box.append(progress,prompt);
    const opts=node('div','lp-options');options(w,true).forEach(o=>opts.appendChild(button(o.text,()=>{if(model.placementAnswer(w.id,o.ok))render()})));box.appendChild(opts);
   }
   const skip=button(t('skip'),()=>{model.start();begin(course.lessons[0])});skip.classList.add('lp-skip');box.appendChild(skip);root.appendChild(box);
  }
  // TEST-051: the browser refused a sound before the first tap (Chrome, Samsung Internet, Safari, PWA): one clear button
  // plays it inside the tap; it disappears as soon as sound works.
  const GATE={uk:['🔊 Увімкнути звук','Браузер вимкнув автоматичний звук. Торкнися, щоб чути слова.'],en:['🔊 Turn on sound','The browser blocked automatic sound. Tap to hear the words.'],fr:['🔊 Activer le son','Le navigateur a bloqué le son automatique. Touche pour entendre les mots.'],ar:['🔊 تشغيل الصوت','أوقف المتصفح الصوت التلقائي. المس لسماع الكلمات.']};
  function soundGate(st){const old=root.querySelector('.lp-sound-gate');if(!st||!st.blocked||screen!=='lesson'){old?.remove();return}if(old)return;
   const g=node('div','lp-sound-gate'),[label,hint]=GATE[lang]||GATE.uk,b=button(label,()=>{bridge.audio?.()?.unlock();g.remove()},true);g.setAttribute('role','status');g.append(node('p','',hint),b);root.prepend(g)}
  bridge.audio?.()?.subscribe?.(soundGate);
  function render(){talkView.cancel();bridge.stop();lang=languages.includes(lang)?lang:'uk';if(screen!=='map'&&screen!=='vragen')mapLevel=model.main;shell();if(screen==='vragen')vragen.draw();else if(screen==='home')hero();else if(screen==='confirmLevel')confirmLevel();else if(screen==='guided'){screen='home';shell();hero()}else if(screen==='intro')intro();else if(screen==='placement')placement();else if(screen==='map')courseMap();else if(screen==='talk'&&talkOk){if(focusOn()&&conversation.state.stage==='question'&&!conversation.state.hint)root.appendChild(FL.lexi(conversation.state.index===0?FL.tr(lang).talkIntro:FL.tr(lang).talkNext));talkView.render(root,lang);if(focusOn())FL.toTask()}else exercises();globalThis.LerenEmoji?.enhance(root)}
  // TEST-019: first run → the real first lesson (no detour through the home screen), or the optional starting check.
  function startFirst(){if(!pickCourse('A1.1'))return false;if(!model.state.started)model.start();const l=model.recommended();if(!l)return false;model.begin(l.id);go('lesson');return true}
  function startPlacement(){if(!pickCourse('A1.1'))return false;model.place();go('placement');return true}
  // LerenBe 273 (Codex P1-01): another tab finished a lesson or changed the route → take it in (model.sync never drops this
  // tab's progress); the home and the map show it at once, a running lesson is not interrupted.
  root.ownerDocument?.defaultView?.addEventListener('storage',e=>{if(e.key!==null&&e.key!==model.key)return;const busy=focusOn()||screen==='talk';if(model.sync(!busy)&&!busy)render()});
  mounting=true;try{render()}finally{mounting=false}return {talk(id){if(!talkOk||!model.lesson(id))return false;beginTalk(id);return true},talkCoverage,talkReady,startFirst,startPlacement,refresh(){lang=bridge.language();render()},home(){go('home')},chapter(id){if(course.chapters.some(c=>c.id===id))openMap(id)},open(){go(talkOpen()&&screen==='talk'?'talk':'home')},review(ids){if(!model.reviewWords(ids))return false;go('lesson');return true},pauseSpeech(){talkView.cancel();bridge.stop()},model,conversation,
   // TEST-055B: read-only, for tests — the answer options of a course word (a fresh draw each call).
   optionsFor(id,listen){const w=word(id);if(!w)return [];optMemo.key='';const o=options(w,!!listen);optMemo.key='';return o},courseCards(){return [...course.cards.values()]},
   // TEST-050: the bottom navigation opens «Today» or «Learn» (the course map), and can start today's session.
   today(){go('home')},map(){openMap()},start(){if(guidedOn())guidedStart()},get screen(){return screen}};
 }
 globalThis.LerenLearningPath.mount=mount;
})();
