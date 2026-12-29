/* EDU-001 · Learning centre «Leercentrum»: grammar lessons, sentence builder, verb trainer, listening, mistakes, day plan.
   Opens over the app (like the course player), loads only when opened. Everything outside grammar goes through `bridge`
   (app.js grammarOpen): speech, microphone, XP, mistakes list, word cards, other screens. No network, no AI here. */
(()=>{'use strict';
 const C=globalThis.LerenGrammarCore,L=globalThis.LerenGrammarLessons,VERBS=globalThis.LerenGrammarVerbs,TALK=globalThis.LerenGrammarTalk,VLAAMS=globalThis.LerenGrammarVlaams,JOBS=globalThis.LerenGrammarJobs,THEMES=globalThis.LerenGrammarThemes,NOTES=globalThis.LerenGrammarNotes,KEY='leren_grammar_v1',LANGS=['uk','en','fr','ar'];
 const COPY={
  title:['Навчальний центр','Learning centre','Centre d’apprentissage','مركز التعلّم'],close:['Закрити','Close','Fermer','إغلاق'],back:['Назад','Back','Retour','رجوع'],
  today:['Сьогодні','Today','Aujourd’hui','اليوم'],howLong:['Скільки маєш часу?','How much time do you have?','Combien de temps as-tu ?','كم عندك من الوقت؟'],min:['{0} хв','{0} min','{0} min','{0} د'],start:['Почати','Start','Commencer','ابدأ'],
  pLesson:['Новий урок: {0}','New lesson: {0}','Nouvelle leçon : {0}','درس جديد: {0}'],pReview:['Повторення граматики: {0}','Grammar review: {0}','Révision de grammaire : {0}','مراجعة القواعد: {0}'],pDue:['з них твоїх помилок і забутого: {0}','of which your mistakes and forgotten items: {0}','dont tes erreurs et oublis : {0}','منها أخطاؤك وما نسيته: {0}'],pWords:['Слова на повторення: {0}','Words to review: {0}','Mots à réviser : {0}','كلمات للمراجعة: {0}'],pSpeak:['Сказати вголос: 3 завдання','Say it aloud: 3 tasks','À dire à voix haute : 3 tâches','تكلّم بصوت عالٍ: 3 مهام'],
  grammar:['Граматика','Grammar','Grammaire','القواعد'],practice:['Тренування','Practice','Entraînement','تمرين'],sections:['Усі розділи','All sections','Toutes les sections','كل الأقسام'],
  build:['Збери речення','Build the sentence','Construis la phrase','كوّن الجملة'],buildS:['Порядок слів із поясненням помилок','Word order with explained mistakes','L’ordre des mots, erreurs expliquées','ترتيب الكلمات مع شرح الأخطاء'],
  verbs:['Дієслова','Verbs','Verbes','الأفعال'],verbsS:['23 найпотрібніші: форми, речення, запитання','The 23 you need most: forms, sentences, questions','Les 23 plus utiles : formes, phrases, questions','أهم 23 فعلًا: الصيغ والجمل والأسئلة'],
  listen:['На слух','Listening','Écoute','الاستماع'],listenS:['Почуй, обери або допиши','Hear it, choose or type','Écoute, choisis ou écris','استمع واختر أو اكتب'],
  mistakes:['Мої помилки','My mistakes','Mes erreurs','أخطائي'],mistakesS:['Граматика на повторення: {0}','Grammar to review: {0}','Grammaire à réviser : {0}','قواعد للمراجعة: {0}'],mistakesNone:['Поки нічого повторювати','Nothing to review yet','Rien à réviser pour l’instant','لا شيء للمراجعة الآن'],
  words:['Слова','Vocabulary','Vocabulaire','المفردات'],speak:['Говоріння','Speaking','Expression orale','التحدث'],read:['Читання','Reading','Lecture','القراءة'],write:['Письмо','Writing','Écriture','الكتابة'],games:['Ігри й вправи','Games and exercises','Jeux et exercices','ألعاب وتمارين'],exams:['Іспити','Exams','Examens','الامتحانات'],progress:['Мій прогрес','My progress','Mes progrès','تقدّمي'],
  rule:['Правило','The rule','La règle','القاعدة'],tip:['Зверни увагу','Watch out','Attention','انتبه'],examples:['Приклади','Examples','Exemples','أمثلة'],common:['Типові помилки','Common mistakes','Erreurs fréquentes','أخطاء شائعة'],inBe:['У Бельгії','In Belgium','En Belgique','في بلجيكا'],
  standard:['стандартна мова','standard Dutch','néerlandais standard','لغة فصيحة'],spoken:['розмовне','informal','familier','عامي'],regional:['регіональне','regional','régional','محلي'],
  exercises:['Вправи: {0}','Exercises: {0}','Exercices : {0}','تمارين: {0}'],check:['Перевірити','Check','Vérifier','تحقّق'],next:['Далі','Next','Suivant','التالي'],right:['Правильно!','Correct!','Correct !','صحيح!'],almost:['Майже: є описка','Almost: a typo','Presque : une faute de frappe','تقريبًا: خطأ إملائي'],wrong:['Ще ні','Not yet','Pas encore','ليس بعد'],answer:['Правильно так:','The right answer:','La bonne réponse :','الجواب الصحيح:'],orAlso:['Можна й так:','Also possible:','Aussi possible :','يمكن أيضًا:'],
  hint:['Підказка','Hint','Indice','تلميح'],hintNext:['Далі йде: {0}','Next comes: {0}','Ensuite vient : {0}','التالي: {0}'],hintStart:['Починається з «{0}»','It starts with “{0}”','Ça commence par « {0} »','تبدأ بـ «{0}»'],hintFix:['Прибери останнє слово: з ним не складеться.','Take the last word away: it cannot continue like this.','Enlève le dernier mot : la suite est impossible.','احذف آخر كلمة: لا يمكن المتابعة هكذا.'],
  play:['Послухати','Listen','Écouter','استمع'],slow:['Повільно','Slowly','Lentement','ببطء'],cant:['Не можу слухати зараз','I can’t listen now','Je ne peux pas écouter','لا أستطيع الاستماع الآن'],
  tC:['Обери правильне слово','Choose the right word','Choisis le bon mot','اختر الكلمة الصحيحة'],tG:['Впиши слово','Type the word','Écris le mot','اكتب الكلمة'],tB:['Склади речення','Build the sentence','Construis la phrase','كوّن الجملة'],tQ:['Склади запитання','Build the question','Construis la question','كوّن السؤال'],tW:['Яке речення правильне?','Which sentence is right?','Quelle phrase est correcte ?','أي جملة صحيحة؟'],tH:['Що ти чуєш?','What do you hear?','Qu’entends-tu ?','ماذا تسمع؟'],tL:['Послухай і впиши слово','Listen and type the word','Écoute et écris le mot','استمع واكتب الكلمة'],tA:['Обери відповідь','Choose the answer','Choisis la réponse','اختر الجواب'],tS:['Скажи вголос','Say it aloud','Dis-le à voix haute','قلها بصوت عالٍ'],tD:['Послухай розмову й дай відповідь','Listen to the conversation and answer','Écoute la conversation et réponds','استمع إلى المحادثة وأجب'],talkIntro:['Спершу послухай розмову. Потім говори за другу людину.','First listen to the conversation. Then speak for the second person.','Écoute d’abord la conversation. Ensuite, parle à la place de la deuxième personne.','استمع أولًا إلى المحادثة. ثم تكلّم مكان الشخص الثاني.'],text:['Показати текст','Show the text','Afficher le texte','أظهر النص'],flemish:['Як кажуть у Бельгії','How people say it in Belgium','Comment on dit en Belgique','كيف يقولون في بلجيكا'],flemishS:['Вчися стандартної мови, а ці слова впізнавай на слух.','Learn standard Dutch, and recognise these words when you hear them.','Apprends le néerlandais standard et reconnais ces mots à l’oral.','تعلّم الهولندية الفصيحة، وتعرّف على هذه الكلمات عند سماعها.'],std:['стандартно','standard','standard','فصيح'],
  tX:['Диктант: напиши, що чуєш','Dictation: write what you hear','Dictée : écris ce que tu entends','إملاء: اكتب ما تسمعه'],
  jobs:['Професії','Professions','Métiers','المهن'],goWords:['Вчити слова','Learn the words','Apprendre les mots','تعلّم الكلمات'],goPhrases:['Вчити фрази','Learn the phrases','Apprendre les phrases','تعلّم العبارات'],goAgain:['Повторити найслабші','Repeat the weakest','Revoir les plus faibles','راجع الأضعف'],jobsS:['Обери професію: слова, фрази й розмови саме для неї','Choose your trade: its own words, phrases and conversations','Choisis ton métier : ses mots, ses phrases, ses conversations','اختر مهنتك: كلماتها وعباراتها ومحادثاتها'],
  auto:['Автомобіль','The car','La voiture','السيارة'],autoS:['Слова, фрази й розмова в автосервісі','Words, phrases and a talk at the garage','Mots, phrases et une conversation au garage','كلمات وعبارات ومحادثة في ورشة السيارات'],thPart5:['Розмова','A conversation','Une conversation','محادثة'],thPart6:['Усе разом','All together','Tout ensemble','الكل معًا'],
  myJob:['Моя професія','My trade','Mon métier','مهنتي'],setJob:['Це моя професія','This is my trade','C’est mon métier','هذه مهنتي'],pJob:['Для роботи: {0}','For work: {0}','Pour le travail : {0}','للعمل: {0}'],
  part1:['Слова: перші десять','Words: the first ten','Mots : les dix premiers','الكلمات: العشر الأولى'],part2:['Слова: ще десять','Words: ten more','Mots : dix de plus','الكلمات: عشر أخرى'],part3:['Фрази: зрозумій і скажи','Phrases: understand and say','Phrases : comprendre et dire','العبارات: افهم وقل'],part4:['Що відповісти?','What do you answer?','Que réponds-tu ?','بماذا تجيب؟'],part5:['Розмова на роботі','A conversation at work','Une conversation au travail','محادثة في العمل'],part6:['Робочий день: усе разом','A working day: all together','Une journée de travail : tout ensemble','يوم عمل: كل شيء معًا'],
  allWords:['Усі слова','All words','Tous les mots','كل الكلمات'],youHear:['Тобі скажуть','You will hear','On te dira','سيقال لك'],youSay:['Ти скажеш','You will say','Tu diras','ستقول'],
  tJ:['Як це нідерландською?','How do you say it in Dutch?','Comment dit-on en néerlandais ?','كيف تقولها بالهولندية؟'],tK:['Послухай. Що тобі кажуть?','Listen. What are they telling you?','Écoute. Que te dit-on ?','استمع. ماذا يقال لك؟'],
  part10:['Ще фрази','More phrases','Encore des phrases','عبارات أخرى'],part11:['Фрази на щодень','Everyday phrases','Phrases de tous les jours','عبارات يومية'],part12:['Інструкції на слух','Listening to instructions','Consignes à l’écoute','تعليمات بالاستماع'],part13:['Граматика на роботі','Grammar at work','La grammaire au travail','القواعد في العمل'],part14:['Гра: що на малюнку?','Game: what is in the picture?','Jeu : que montre le dessin ?','لعبة: ماذا في الرسم؟'],part15:['Гра: знайди пари','Game: find the pairs','Jeu : trouve les paires','لعبة: اعثر على الأزواج'],part25:['Підсумковий тест','Final test','Test final','الاختبار النهائي'],
  jg1:['Перші кроки','First steps','Premiers pas','الخطوات الأولى'],jg2:['Більше слів та ігри','More words and games','Plus de mots et des jeux','كلمات أكثر وألعاب'],jg3:['Фрази, інструкції, граматика','Phrases, instructions, grammar','Phrases, consignes, grammaire','عبارات وتعليمات وقواعد'],jg4:['Робочий день із Lexi','A working day with Lexi','Une journée de travail avec Lexi','يوم عمل مع Lexi'],jg4S:['Дев’ять розмов від ранку до вечора. Послухай, а потім відповідай сам.','Nine conversations from morning to evening. Listen, then answer yourself.','Neuf conversations du matin au soir. Écoute, puis réponds toi-même.','تسع محادثات من الصباح إلى المساء. استمع ثم أجب بنفسك.'],jg5:['Перевір себе','Test yourself','Teste-toi','اختبر نفسك'],
  examS:['20 завдань, потрібно {0} правильних','20 tasks, {0} right to pass','20 exercices, {0} justes pour réussir','20 سؤالًا، يلزم {0} إجابة صحيحة'],examOk:['Тест складено! Ти знаєш основні слова й фрази цієї професії.','Test passed! You know the basic words and phrases of this trade.','Test réussi ! Tu connais les mots et phrases de base de ce métier.','نجحت في الاختبار! أنت تعرف الكلمات والعبارات الأساسية لهذه المهنة.'],examNo:['Ще трохи. Для складання потрібно {0} з {1}: повтори слова, фрази й граматику.','Nearly there. You need {0} of {1}: go over the words, phrases and grammar.','Encore un effort. Il faut {0} sur {1} : revois les mots, les phrases et la grammaire.','اقتربت. تحتاج إلى {0} من {1}: راجع الكلمات والعبارات والقواعد.'],
  jobWait:['Завантажуємо другий рівень…','Loading the second level…','Chargement du deuxième niveau…','يجري تحميل المستوى الثاني…'],jobOff:['Другий рівень потребує інтернету лише першого разу. Під’єднайся і відкрий професію знову.','The second level needs the internet only the first time. Connect and open the trade again.','Le deuxième niveau demande internet seulement la première fois. Connecte-toi et rouvre le métier.','يحتاج المستوى الثاني إلى الإنترنت في المرة الأولى فقط. اتصل وافتح المهنة من جديد.'],
  tP:['Що на малюнку?','What is in the picture?','Que montre le dessin ?','ماذا في الرسم؟'],tM:['Знайди пари: торкнися слова, а потім перекладу','Find the pairs: tap a word, then its translation','Trouve les paires : touche un mot, puis sa traduction','اعثر على الأزواج: المس الكلمة ثم ترجمتها'],pairsN:['Пари: {0} з {1}. Промахів: {2}','Pairs: {0} of {1}. Misses: {2}','Paires : {0} sur {1}. Erreurs : {2}','الأزواج: {0} من {1}. الأخطاء: {2}'],
  tWord:['Що означає слово?','What does the word mean?','Que veut dire ce mot ?','ماذا تعني الكلمة؟'],
  buildHelp:['Натискай слова по черзі або перетягуй. З клавіатури: Enter додає, стрілки пересувають, Backspace прибирає.','Tap the words in order or drag them. Keyboard: Enter adds, arrows move, Backspace removes.','Touche les mots dans l’ordre ou glisse-les. Clavier : Entrée ajoute, flèches déplacent, Retour arrière enlève.','اضغط الكلمات بالترتيب أو اسحبها. لوحة المفاتيح: Enter يضيف، الأسهم تحرّك، Backspace يحذف.'],yourLine:['Твоє речення','Your sentence','Ta phrase','جملتك'],pool:['Слова','Words','Mots','الكلمات'],emptyLine:['Тут буде речення','Your sentence goes here','Ta phrase ici','جملتك هنا'],oddNote:['Одне слово зайве','One word is extra','Un mot est en trop','هناك كلمة زائدة'],
  mic:['Говорити','Speak','Parler','تكلّم'],micStop:['Слухаю… натисни, щоб закінчити','Listening… tap to finish','J’écoute… touche pour finir','أستمع… اضغط للإنهاء'],heard:['Телефон почув:','The phone heard:','Le téléphone a entendu :','سمع الهاتف:'],micNote:['Перевіряються слова, а не вимова.','This checks the words, not your pronunciation.','On vérifie les mots, pas la prononciation.','يتم التحقق من الكلمات لا من النطق.'],micFail:['Не вдалося розпізнати. Спробуй ще раз або склади речення зі слів.','Not recognised. Try again or build the sentence from words.','Non reconnu. Réessaie ou construis la phrase avec les mots.','لم يتم التعرف. حاول مرة أخرى أو كوّن الجملة من الكلمات.'],noMic:['Мікрофон недоступний, тому склади речення зі слів.','The microphone is not available, so build the sentence from words.','Le micro n’est pas disponible : construis la phrase avec les mots.','الميكروفون غير متاح، لذلك كوّن الجملة من الكلمات.'],useTiles:['Скласти зі слів','Build it from words','Construire avec les mots','كوّنها من الكلمات'],model:['Приклад відповіді','Sample answer','Exemple de réponse','مثال للإجابة'],otherOk:['Зрозуміло! Порівняй зі зразком.','Understood! Compare with the sample.','Compris ! Compare avec l’exemple.','مفهوم! قارن بالمثال.'],iSaid:['Моя відповідь теж підходить','My answer fits too','Ma réponse convient aussi','إجابتي مناسبة أيضًا'],
  greatP:['Чудово! Майже все з першої спроби.','Great! Nearly everything right first time.','Bravo ! Presque tout juste du premier coup.','رائع! كل شيء تقريبًا صحيح من أول مرة.'],rereadP:['Ще не запам’яталося. Пройди цю частину ще раз.','Not learned yet. Do this part once more.','Pas encore acquis. Refais cette partie.','لم تُحفظ بعد. أعد هذا الجزء مرة أخرى.'],
  again:['Повторимо помилки','Let’s go over the mistakes','Revoyons les erreurs','لنراجع الأخطاء'],result:['{0} з {1} з першої спроби','{0} of {1} right first time','{0} sur {1} du premier coup','{0} من {1} من أول محاولة'],xp:['+{0} балів','+{0} points','+{0} points','+{0} نقطة'],best:['найкраще {0}/{1}','best {0}/{1}','record {0}/{1}','الأفضل {0}/{1}'],great:['Чудово! Правило тримається.','Great! You have the rule.','Bravo ! Tu tiens la règle.','رائع! أتقنت القاعدة.'],good:['Добре. Помилки повернуться на повторення.','Good. The mistakes will come back for review.','Bien. Les erreurs reviendront en révision.','جيد. ستعود الأخطاء للمراجعة.'],reread:['Варто ще раз глянути на правило.','It is worth reading the rule once more.','Relis la règle encore une fois.','من المفيد قراءة القاعدة مرة أخرى.'],
  missing:['Чогось бракує? Напиши нам','Something missing? Tell us','Il manque quelque chose ? Écris-nous','هل ينقص شيء؟ اكتب لنا'],
  nextLesson:['Наступний урок: {0}','Next lesson: {0}','Leçon suivante : {0}','الدرس التالي: {0}'],continuePlan:['Далі за планом','Continue the plan','Continuer le plan','تابع الخطة'],redo:['Пройти ще раз','Do it again','Recommencer','أعد التمرين'],toRule:['До правила','Back to the rule','Revoir la règle','إلى القاعدة'],home:['До навчального центру','To the learning centre','Au centre d’apprentissage','إلى مركز التعلّم'],planDone:['План на сьогодні виконано.','Today’s plan is done.','Le plan du jour est terminé.','اكتملت خطة اليوم.'],
  askLexi:['Запитати Lexi','Ask Lexi','Demander à Lexi','اسأل Lexi'],saveFail:['Не вдалося зберегти результат на цьому пристрої.','The result could not be saved on this device.','Impossible d’enregistrer le résultat sur cet appareil.','تعذّر حفظ النتيجة على هذا الجهاز.'],
  forms:['Форми','Forms','Formes','الصيغ'],present:['Теперішній час','Present','Présent','المضارع'],past:['Минулий (imperfectum)','Past (imperfectum)','Imparfait (imperfectum)','الماضي (imperfectum)'],perf:['Минулий (perfectum)','Perfect (perfectum)','Passé composé (perfectum)','الماضي التام (perfectum)'],inQuestion:['у запитанні','in a question','dans une question','في السؤال'],statement:['Речення','Sentence','Phrase','جملة'],negation:['Заперечення','Negation','Négation','نفي'],question:['Запитання','Question','Question','سؤال'],train:['Тренувати «{0}»','Practise “{0}”','S’entraîner : « {0} »','تدرّب على «{0}»'],trainAll:['Тренувати важчі для мене','Practise my harder ones','Mes verbes difficiles','تدرّب على الأصعب لي'],
  level:['Складність {0}','Difficulty {0}','Difficulté {0}','الصعوبة {0}'],
  areas:[['Слова','Words','Mots','الكلمات'],['Граматика','Grammar','Grammaire','القواعد'],['Порядок слів','Word order','Ordre des mots','ترتيب الكلمات'],['Дієслова','Verbs','Verbes','الأفعال'],['На слух','Listening','Écoute','الاستماع'],['Письмо','Writing','Écriture','الكتابة'],['Говоріння','Speaking','Oral','التحدث']],
  few:['ще мало відповідей','not enough answers yet','pas encore assez de réponses','إجابات قليلة بعد'],weakest:['Найслабше зараз: {0}. Тренування почнеться з цього.','Weakest now: {0}. Practice starts with it.','Point faible : {0}. L’entraînement commence par là.','الأضعف الآن: {0}. يبدأ التمرين به.'],dueWords:['слів на повторення: {0}','words to review: {0}','mots à réviser : {0}','كلمات للمراجعة: {0}'],lessonsDone:['Уроків граматики: {0} з {1}','Grammar lessons: {0} of {1}','Leçons de grammaire : {0} sur {1}','دروس القواعد: {0} من {1}'],fullProgress:['Увесь прогрес','Full progress','Tous mes progrès','كل التقدّم'],
  lexi:['Lexi — викладач','Lexi, your teacher','Lexi, ton professeur','Lexi معلّمك'],lexiNote:['Розмова з Lexi працює через інтернет. «Щоденна практика» — без інтернету й без AI.','Talking to Lexi needs the internet. “Daily practice” works offline, without AI.','Parler avec Lexi demande internet. « Pratique du jour » marche hors ligne, sans IA.','المحادثة مع Lexi تحتاج إلى الإنترنت. «التمرين اليومي» يعمل بلا إنترنت وبلا ذكاء اصطناعي.'],
  lx:[['Lexi Teacher',['Поясни мені урок','Explain a lesson to me','Explique-moi une leçon','اشرح لي درسًا']],['Lexi Conversation',['Поговорімо нідерландською','Let’s talk in Dutch','Parlons néerlandais','لنتحدث بالهولندية']],['Lexi Grammar',['Запитання про граматику','Questions about grammar','Questions de grammaire','أسئلة عن القواعد']],['Lexi Exam',['Підготовка до усного іспиту','Prepare for the speaking exam','Préparer l’examen oral','التحضير للامتحان الشفهي']],['Lexi Daily Practice',['План на сьогодні','Today’s plan','Le plan du jour','خطة اليوم']]],
  empty:['Спершу пройди перший урок, і тут з’являться вправи.','Do the first lesson, then exercises appear here.','Fais d’abord la première leçon ; les exercices apparaîtront ici.','أكمل الدرس الأول أولًا وستظهر التمارين هنا.'],leave:['Вийти з вправ? Відповіді вже збережено.','Leave the exercises? Your answers are already saved.','Quitter les exercices ? Tes réponses sont enregistrées.','هل تريد الخروج؟ تم حفظ إجاباتك.'],stay:['Лишитися','Stay','Rester','ابقَ'],exit:['Вийти','Leave','Quitter','اخرج']
 };
 const TASK={c:'tC',g:'tG',b:'tB',w:'tW',h:'tH',l:'tL',a:'tA',s:'tS',word:'tWord',d:'tD',x:'tX',j:'tWord',k:'tK',i:'tK',p:'tP',m:'tM'};
 const node=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
 const nl=(t,c,x)=>{const e=node(t,c,x);e.lang='nl';e.dir='ltr';return e};
 // Prose with Dutch in it: inside Arabic every Dutch run (also «A → B») is its own left-to-right island.
 const LATIN=/([A-Za-zÀ-ÿ’'-][A-Za-zÀ-ÿ’' \u00a0,→…/-]*[A-Za-zÀ-ÿ’…][?!]?|[A-Za-zÀ-ÿ])/;
 const prose=(t,c,x,rtl)=>{x=String(x).replace(/ → /g,'\u00a0→\u00a0');const e=node(t,c);if(!rtl)e.textContent=x;else String(x).split(LATIN).forEach((t,i)=>t&&e.append(i%2?nl('bdi','',t):t.replace(/→/g,'←')));return e};
 const shuffle=a=>globalThis.LerenSmart.shuffle(a);
 let stage=null,live=null;

 // ---------- the exercise list: lessons (position = id) and verbs (generated)
 const INDEX=new Map();
 for(const l of L)l.q.forEach((q,i)=>{const id=l.id+'.'+(i+1);INDEX.set(id,{id,lesson:l.id,t:q[0],q,area:C.areaOf({t:q[0]},l.id)})});
 // Dictation: short examples of a finished lesson (no names inside), id = lesson.d + position of the example.
 for(const l of L)l.ex.forEach((e,i)=>{if(e[0].split(' ').length<=6&&!/[.?!–]\s|\s\p{Lu}/u.test(e[0]))INDEX.set(l.id+'.d'+(i+1),{id:l.id+'.d'+(i+1),lesson:l.id,t:'x',q:['x',e[0],'',e.slice(1)],area:'listening',extra:true})});
 for(const v of VERBS){const add=(k,q,lv=1)=>{const id='v:'+v.inf+'.'+k;INDEX.set(id,{id,lesson:'v:'+v.inf,t:q[0],q,area:q[0]==='b'?'order':'verbs',verb:v,lv})};
  const forms=[...new Set(v.f.flatMap(f=>f.split('/')))],who=['ik','jij','hij','wij'];
  who.forEach((p,i)=>{const r=v.f[i].split('/');add('f'+i,['f',p+' ___',r.join('|'),['conj',p,r[0],v.inf],v.tr,v.inf,forms.filter(f=>!r.includes(f))])});
  if(v.f[4]!==v.f[1])add('f4',['f','___ jij …?',v.f[4].split('/').join('|'),['jijinv',v.f[4].split('/')[0]],v.tr,v.inf,forms.filter(f=>!v.f[4].split('/').includes(f))]);
  add('s',['b',v.s[0],'',v.s[1]]);add('n',['b',v.n[0],'',v.n[1]]);add('q',['b',v.q[0],'',v.q[1]]);
  const [,aux,part]=v.d.split(' ');add('d',['f','ik ___ (perfectum)',aux+' '+part,['perf',v.d,v.inf],v.tr,v.inf,[(aux==='ben'?'heb ':'ben ')+part,aux+' '+v.inf]],2);
  add('p',['f','ik ___ (imperfectum)',v.p[0].split('/').join('|'),['past',v.p[0],v.inf],v.tr,v.inf,[...new Set([v.p[1],v.f[0],v.f[3]])].filter(x=>!v.p[0].split('/').includes(x))],3)}

 // Situations: two questions about the dialogue, then the learner plays the second person.
 for(const s of TALK){s.q.forEach((q,i)=>INDEX.set('t:'+s.id+'.q'+(i+1),{id:'t:'+s.id+'.q'+(i+1),lesson:'t:'+s.id,t:'d',q:['d',q[0],q[2],q[1]],area:'listening',talk:s}));
  s.turns.forEach((x,i)=>INDEX.set('t:'+s.id+'.'+(i+1),{id:'t:'+s.id+'.'+(i+1),lesson:'t:'+s.id,t:'s',q:['s',x[3],x[2],x[0],x[1]],area:'speaking',talk:s}))}

 // Trades: five parts with their own exercises, the sixth mixes them. id = j:<trade>.<kind><position>.
 for(const j of [...JOBS,...THEMES]){const add=(k,part,q,area,more)=>{const id='j:'+j.id+'.'+k;INDEX.set(id,{id,lesson:'j:'+j.id+'-'+part,t:q[0],q,area,job:j,...more})};
  j.words.forEach((w,i)=>add('w'+(i+1),i<10?1:2,['j',w.nl,w.tr],'words'));j.hear.forEach((w,i)=>add('h'+(i+1),3,['k',w.nl,w.tr],'listening'));j.say.forEach((w,i)=>add('s'+(i+1),3,['s',w.tr,w.nl],'speaking'));
  j.react.forEach((r,i)=>add('r'+(i+1),4,['a',r[0],r[1],['key',r[2]],r[3]],'words'));j.build.forEach((b,i)=>add('b'+(i+1),4,['b',b[0],b[1],b[2]],'order'));
  j.q.forEach((q,i)=>add('q'+(i+1),5,['d',q[0],q[2],q[1]],'listening',{talk:j}));j.turns.forEach((x,i)=>add('t'+(i+1),5,['s',x[3],x[2],x[0],x[1]],'speaking',{talk:j}))}
 // EDU-003 · the second level of a trade (its own file): parts 7–25. 7–9 words, 10–11 phrases, 12 instructions, 13 grammar,
 // 14 pictures, 15 pairs, 16–24 the conversations of the working day, 25 the test (drawn from everything).
 const ORDER=[1,2,3,4,5,6,7,14,10,8,15,11,9,12,13,16,17,18,19,20,21,22,23,24,25],PASS=.8,AGAIN=.6;
 function attach(j){const m=(globalThis.LerenGrammarJobsMore||{})[j.id];if(!m||j.big)return !!j.big;j.big=m;const lw=j.words.length,lh=j.hear.length;
  const add=(k,part,q,area,more)=>{const id='j:'+j.id+'.'+k;INDEX.set(id,{id,lesson:'j:'+j.id+'-'+part,t:q[0],q,area,job:j,...more})};
  j.words=[...j.words,...m.words];j.hear=[...j.hear,...m.hear];j.say=[...j.say,...m.say];
  m.words.forEach((w,i)=>add('w'+(lw+i+1),7+Math.min(2,Math.floor(i/10)),['j',w.nl,w.tr],'words'));
  m.hear.forEach((w,i)=>add('h'+(lh+i+1),i<5?10:11,['k',w.nl,w.tr],'listening'));m.say.forEach((w,i)=>add('s'+(lh+i+1),i<5?10:11,['s',w.tr,w.nl],'speaking'));
  m.instr.forEach((x,i)=>add('i'+(i+1),12,['i',...x],'listening'));m.dict.forEach((x,i)=>add('l'+(i+1),12,['l',...x],'listening'));
  m.gram.forEach((q,i)=>add('g'+(i+1),13,q,C.areaOf({t:q[0]},'')));
  j.words.forEach((w,i)=>{if(m.pic[w.nl])add('p'+(i+1),14,['p',w.nl,w.tr],'words')});for(let i=1;i<=4;i++)add('m'+i,15,['m'],'words');
  m.day.forEach((d,i)=>{d.q.forEach((q,n)=>add('d'+(i+1)+'q'+(n+1),16+i,['d',q[0],q[2],q[1]],'listening',{talk:d}));d.turns.forEach((x,n)=>add('d'+(i+1)+'t'+(n+1),16+i,['s',x[3],x[2],x[0],x[1]],'speaking',{talk:d}))});
  return true}
 const partsOf=j=>j.big?ORDER:[1,2,3,4,5,6];
 const partItems=(j,n)=>[...INDEX.values()].filter(e=>e.lesson==='j:'+j.id+'-'+n);

 function open(bridge,opts){
  opts=opts||{};
  if(stage)close(true);
  const ui=Math.max(0,LANGS.indexOf(bridge.ui())),ex=Math.max(0,LANGS.indexOf(bridge.explain()));
  const fill=(s,a)=>s.replace(/\{(\d)\}/g,(m,i)=>a[i]??'');
  const t=(k,...a)=>fill(COPY[k][ui],a),tr=a=>Array.isArray(a)?a[ex]||a[1]:String(a||'');
  const P=(t0,c,x)=>prose(t0,c,x,ex===3);
  // A reason, with the Dutch words isolated (Arabic text around them stays in order).
  const why=(n,c='gc-why')=>{const p=node('p',c);if(!n||!NOTES[n[0]])return p;NOTES[n[0]][ex].split(/(\{\d\})/).forEach(s=>{const m=/^\{(\d)\}$/.exec(s);if(m)p.append(nl('bdi','',n[+m[1]+1]));else if(s)p.append(...(ex===3?[...prose('p','',s,true).childNodes]:[s]))});return p};
  const load=()=>{try{return C.clean(JSON.parse(bridge.storage.getItem(KEY)||'null'))}catch{return C.clean(null)}};
  const save=s=>{try{bridge.storage.setItem(KEY,JSON.stringify(s));bridge.saved?.();return true}catch{return false}};
  // Written after every answer, on top of what another tab may have stored.
  const record=(id,ok,o)=>{const s=load();C.observe(s,id,ok,o);return save(s)};
  const finish=(id,b,n)=>{const s=load(),p=s.l[id];s.l[id]={b:p&&p.n===n?Math.max(p.b,b):b,n,t:Date.now()};return save(s)};
  const lesson=id=>L.find(l=>l.id===id),nextLesson=(s=load())=>L.find(l=>!s.l[l.id])||null;
  JOBS.forEach(attach);
  const myJob=()=>JOBS.find(j=>j.id===bridge.job?.())||null,jobNext=j=>{const s=load();return partsOf(j).find(n=>!partDone(s,j,n))||6};
  const partDone=(s,j,n)=>{const r=s.l['j:'+j.id+'-'+n];return !!r&&(n!==25||r.b/r.n>=PASS)};
  const partName=(j,n)=>n>=7&&n<=9?tr(j.big.packs[n-7]):n>=16&&n<=24?j.big.day[n-16].nl:t((j.theme&&(n===5||n===6)?'thPart':'part')+n);
  // exercises of a trade turn up in general practice only for the learner’s own trade or once met
  const lvOk=e=>e.t==='m'?false:e.job&&!e.job.theme?e.job===myJob()||!!load().x[e.id]:!e.lv||e.lv<=({a11:1,a12:2,a21:3})[bridge.level()]||!!load().x[e.id];

  stage=node('section','gc-stage');stage.setAttribute('role','dialog');stage.setAttribute('aria-modal','true');stage.lang=LANGS[ui];stage.dir=ui===3?'rtl':'ltr';
  const head=node('div','gc-head'),bBack=node('button','gc-ic'),h=node('h1','gc-title'),bX=node('button','gc-ic','✕');bBack.type=bX.type='button';bBack.append(node('span','gc-arrow','‹'));bBack.setAttribute('aria-label',t('back'));bX.setAttribute('aria-label',t('close'));h.tabIndex=-1;h.id='gcTitle';stage.setAttribute('aria-labelledby','gcTitle');
  head.append(bBack,h,bX);const body=node('div','gc-body');stage.append(head,body);
  const opener=document.activeElement,inert=[...document.body.children].filter(n=>!n.inert&&!/^(SCRIPT|STYLE|LINK)$/.test(n.tagName));
  document.body.appendChild(stage);inert.forEach(n=>{n.inert=true});document.documentElement.classList.add('gc-open');
  globalThis.LerenLazy?.gate(stage,'grammar');
  const me=live={stage,inert,opener,pushed:false,closing:false,then:null,bridge,back:null,pop:null};
  // five entries {gram:1}…{gram:5}, filled up at every tap: Chrome skips entries that are added without one, so none can be added after a Back
  const at=()=>{try{return history.state?.gram||0}catch{return 0}},stock=()=>{if(live===me&&!me.closing)try{for(let i=at()+1;i<=5;i++)history.pushState({gram:i},'');me.pushed=true}catch{}};
  stock();stage.addEventListener('click',e=>{if(e.isTrusted)setTimeout(stock,0)},true);
  const goBack=()=>{if(me.back)me.back();else close()};
  me.pop=()=>{const n=at();if(me.closing||!me.back){shut(me);if(n&&!me.closing)history.go(-n);return}goBack()};
  addEventListener('popstate',me.pop);
  me.esc=e=>{if(e.key==='Escape'&&!e.defaultPrevented){e.stopPropagation();goBack()}};addEventListener('keydown',me.esc,true);
  bBack.onclick=goBack;bX.onclick=()=>me.guard?me.guard(()=>close()):close();
  function screen(title,back,cls=''){bridge.stop();bridge.stopListening?.();me.guard=null;me.back=back;bBack.hidden=!back;h.textContent=title;h.lang='';h.removeAttribute('dir');body.className='gc-body '+cls;body.replaceChildren();stage.scrollTop=0;try{h.focus({preventScroll:true})}catch{}}
  const btn=(x,run,c='gc-btn')=>{const b=node('button',c,x);b.type='button';b.onclick=run;return b};
  const sayBtn=(text,label)=>{const b=btn('',()=>bridge.say(text,b,1),'gc-say');b.append(node('span','','🔊'));b.setAttribute('aria-label',(label||t('play'))+': '+text);return b};
  const leaveTo=run=>{me.then=run;close()};

  // ---------- home
  function home(){
   screen(t('title'),null,'gc-home');const s=load(),D=C.due(s,INDEX),next=nextLesson(s),started=Object.keys(s.x).length>0;
   const box=node('section','gc-today');box.append(node('h2','',t('today')),node('p','gc-muted',t('howLong')));
   const times=node('div','gc-times');times.setAttribute('role','group');times.setAttribute('aria-label',t('howLong'));const list=node('ul','gc-plan'),go=btn(t('start'),()=>runPlan(blocks()),'gc-btn gc-primary');go.dataset.act='plan';
   let min=[5,10,15,20,30].includes(bridge.minutes())?bridge.minutes():10;
   const blocks=()=>C.plan({min,due:D.length,words:bridge.dueWords(),next:next&&next.id,started,job:!!myJob()});
   const draw=()=>{[...times.children].forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.min===min)));list.replaceChildren(...blocks().map(p=>{const li=node('li','');li.dataset.k=p.k;
     li.append(node('span','',p.k==='lesson'?t('pLesson',lesson(p.id).nl):p.k==='review'?t('pReview',p.n):p.k==='words'?t('pWords',p.n):p.k==='job'?t('pJob',tr(myJob().tr)):t('pSpeak')),node('span','gc-min',t('min',p.min)));if(p.k==='review'&&p.due)li.append(node('small','',t('pDue',p.due)));return li}))};
   [5,10,15,20,30].forEach(m=>{const b=btn(t('min',m),()=>{min=m;bridge.setMinutes?.(m);draw()},'gc-chip');b.dataset.min=m;times.append(b)});draw();box.append(times,list,go);body.append(box);
   const mine=myJob(),jb=btn('',()=>mine?job(mine):jobs(),'gc-tile gc-jobtile');jb.dataset.act='jobs';const ji=node('span','gc-tic',mine?mine.icon:'💼');ji.setAttribute('aria-hidden','true');jb.append(ji,node('strong','',mine?t('myJob')+': '+tr(mine.tr):t('jobs')),node('small','',mine?partName(mine,jobNext(mine)):t('jobsS')));body.append(jb);
   const g=node('section');g.append(node('h2','',t('grammar')));const ol=node('ol','gc-lessons');
   L.forEach((l,i)=>{const li=node('li'),r=s.l[l.id],b=btn('',()=>intro(l.id),'gc-lesson'+(r?' is-done':next&&next.id===l.id?' is-next':''));b.dataset.lesson=l.id;const m=node('span','gc-lx');m.append(nl('strong','',l.nl),P('small','',tr(l.sub)));
    b.append(node('span','gc-num',r?'✓':String(i+1)),m);if(r)b.append(node('span','gc-best',r.b+'/'+r.n));li.append(b);ol.append(li)});g.append(ol);body.append(g);
   const p=node('section');p.append(node('h2','',t('practice')));const tiles=node('div','gc-tiles');
   const tile=(act,ic,a,b,run,off)=>{const x=btn('',run,'gc-tile');x.dataset.act=act;const i=node('span','gc-tic',ic);i.setAttribute('aria-hidden','true');x.append(i,node('strong','',a),node('small','',b));x.disabled=!!off;tiles.append(x)};
   tile('build','🧩',t('build'),t('buildS'),builder);THEMES.forEach(j=>tile(j.id,j.icon,t(j.id),t(j.id+'S'),()=>job(j)));tile('verbs','🔁',t('verbs'),t('verbsS'),verbs);
   tile('listen','🎧',t('listen'),t('listenS'),()=>practice('listening'));tile('mistakes','🎯',t('mistakes'),D.length?t('mistakesS',D.length):t('mistakesNone'),()=>mistakes(),!D.length);p.append(tiles);body.append(p);
   const o=node('section');o.append(node('h2','',t('sections')));const nav=node('div','gc-links');
   const link=(id,k,run)=>{const b=btn('',run,'gc-link');b.dataset.link=id;b.append(nl('strong','',({words:'Woordenschat',speak:'Spreken',read:'Lezen',write:'Schrijven',games:'Oefenen',lexi:'Lexi',exams:'Examens',progress:'Mijn voortgang',vlaams:'In Vlaanderen'})[id]),node('small','',t(k)));nav.append(b)};
   link('words','words',()=>leaveTo(bridge.go.words));link('speak','speak',talks);link('read','read',()=>leaveTo(bridge.go.read));link('write','write',()=>leaveTo(bridge.go.write));link('games','games',()=>leaveTo(bridge.go.games));link('lexi','lexi',lexi);link('exams','exams',()=>leaveTo(bridge.go.exams));link('progress','progress',progress);link('vlaams','flemish',vlaams);
   o.append(nav);body.append(o);
  }
  const talkItems=s=>[...INDEX.values()].filter(e=>e.talk===s);
  function talks(){screen(t('speak'),home);const s=load();body.append(P('p','gc-muted',t('talkIntro')));const nav=node('div','gc-links');
   TALK.forEach(x=>{const r=s.l['t:'+x.id],b=btn('',()=>play(talkItems(x),{title:x.nl,dutch:true,talk:x}),'gc-link'+(r?' is-done':''));b.dataset.talk=x.id;const i=node('span','gc-tic',x.icon);i.setAttribute('aria-hidden','true');b.append(i,nl('strong','',x.nl),node('small','',tr(x.tr)));if(r)b.append(node('span','gc-best',r.b+'/'+r.n));nav.append(b)});body.append(nav)}
  // ---------- Dutch for a trade
  function jobs(){screen(t('jobs'),home);const s=load();body.append(node('p','gc-muted',t('jobsS')));const nav=node('div','gc-links'),m=myJob();
   JOBS.forEach(j=>{const n=ORDER.filter(k=>partDone(s,j,k)).length,all=j.parts||6,b=btn('',()=>job(j),'gc-link'+(n===all?' is-done':'')+(j===m?' is-mine':''));b.dataset.job=j.id;const i=node('span','gc-tic',j.icon);i.setAttribute('aria-hidden','true');b.append(i,node('strong','',tr(j.tr)),nl('small','',j.nl));if(n)b.append(node('span','gc-best',n+'/'+all));nav.append(b)});body.append(nav)}
  function job(j){screen(tr(j.tr),j.theme?home:jobs);const s=load(),lead=node('div','gc-row gc-jobhead'),ic=node('span','gc-tic',j.icon);ic.setAttribute('aria-hidden','true');lead.append(ic,nl('p','gc-lead',j.nl));body.append(lead);
   const own=btn(t('setJob'),()=>{const on=myJob()!==j;bridge.setJob?.(on?j.id:'');own.setAttribute('aria-pressed',String(on))},'gc-chip gc-own');own.dataset.act='own';own.setAttribute('aria-pressed',String(myJob()===j));body.append(own);own.hidden=!!j.theme;
   attach(j);
   // straight to work for who already knows some Dutch: the first unfinished part of words or phrases, later the ten least known
   const fast=node('div','gc-links gc-fast');[['goWords','🔤',[1,2,7,8,9],['j']],['goPhrases','💬',[3,10,11],['k','s']]].forEach(([k,icon,parts,kinds])=>{const list=parts.filter(n=>partItems(j,n).length),n=list.find(x=>!partDone(s,j,x)),
     run=()=>{const w=e=>{const x=load().x[e.id];return x?x.streak-x.wrong:-.5};play(shuffle(list.flatMap(x=>partItems(j,x)).filter(e=>kinds.includes(e.t))).sort((a,b)=>w(a)-w(b)).slice(0,10),{title:tr(j.tr),back:()=>job(j),redo:run})},
     b=btn('',()=>n?jobPart(j,n,null,list):run(),'gc-link'),i=node('span','gc-tic',icon);i.setAttribute('aria-hidden','true');b.dataset.act=k;b.append(i,node('strong','',t(k)),node('small','',n?partName(j,n):t('goAgain')));fast.append(b)});own.before(fast);
   const nx=jobNext(j),groups=j.big?[['jg1',[1,2,3,4,5,6]],['jg2',[7,14,8,15,9]],['jg3',[10,11,12,13]],['jg4',[16,17,18,19,20,21,22,23,24]],['jg5',[25]]]:[['',[1,2,3,4,5,6]]];let count=0;
   groups.forEach(([g,list])=>{if(g)body.append(node('h2','gc-jg',t(g)));
    if(g==='jg4'){const r=node('div','gc-row'),im=node('img','gc-lexi');im.src='./img/lexi/states/greeting.webp';im.alt='';im.width=im.height=56;im.onerror=()=>im.remove();r.append(im,node('p','gc-muted',t('jg4S')));body.append(r)}
    const ol=node('ol','gc-lessons');list.forEach(n=>{count++;const li=node('li'),r=s.l['j:'+j.id+'-'+n],ok=partDone(s,j,n),b=btn('',()=>jobPart(j,n),'gc-lesson'+(ok?' is-done':n===nx?' is-next':''));b.dataset.part=n;const m=node('span','gc-lx'),d=n>=16&&n<=24&&j.big.day[n-16];m.append(d?nl('strong','',d.nl):node('strong','',partName(j,n)));if(d)m.append(node('small','',tr(d.tr)));if(n===25)m.append(node('small','',t('examS',20*PASS)));
     const num=node('span','gc-num'+(d&&!ok?' is-time':''),ok?'✓':d?d.time:String(count));b.append(num,m);if(r)b.append(node('span','gc-best',r.b+'/'+r.n));li.append(b);ol.append(li)});body.append(ol)});
   if(j.file&&!j.big){const w=node('p','gc-muted',t('jobWait'));w.setAttribute('role','status');w.dataset.more='wait';body.append(w);
    Promise.resolve(bridge.loadMore?.(j.file)).then(()=>{if(live!==me||!w.isConnected)return;if(attach(j)){const y=stage.scrollTop;job(j);stage.scrollTop=y}else{w.textContent=t('jobOff');w.dataset.more='off'}})}
   const rows=(k,list)=>{const c=node(j.big?'details':'section','gc-card gc-jl');if(j.big)c.append(node('summary','',t(k)+' ('+list.length+')'));else c.append(node('h2','',t(k)));list.forEach(w=>{const r=node('div','gc-row'),x=node('div');x.append(nl('p','gc-nl',w.nl),node('p','gc-tr',tr(w.tr)));r.append(sayBtn(w.nl),x);if(j.big?.pic[w.nl])r.append(picture(j.big.pic[w.nl]));c.append(r)});body.append(c)};
   rows('youHear',j.hear);rows('youSay',j.say);rows('allWords',j.words);
   const be=node('section','gc-card gc-be');be.append(node('h2','',t('inBe')),nl('p','gc-nl',j.be[0]),node('span','gc-tag is-'+j.be[1],t(j.be[1])),P('p','',tr(j.be[2])));body.append(be,btn(t('askLexi'),()=>leaveTo(()=>bridge.lexi('lesson',{topic:j.nl})),'gc-btn'))}
  // the working day: twelve from everything, what was wrong or never met first
  const dayItems=j=>{const s=load(),all=shuffle([1,2,3,4,5].flatMap(n=>partItems(j,n)).filter(e=>e.t!=='d')),w=e=>{const x=s.x[e.id];return x?x.streak-x.wrong:-.5},take=(f,n)=>all.filter(f).sort((a,b)=>w(a)-w(b)).slice(0,n);
   return [...take(e=>e.t==='j',5),...take(e=>e.t==='k',2),...take(e=>e.t==='a',2),...take(e=>e.t==='b',1),...take(e=>e.t==='s'&&!e.talk,2)]};
  // a picture that cannot be loaded (offline, never seen before) gives way to the meaning, so the task can still be solved
  const picture=(src,label)=>{const s=node('span','gc-pic'),im=node('img');im.alt='';im.width=im.height=192;im.decoding='async';if(!label)im.loading='lazy';im.onerror=()=>{if(label){s.textContent=label;s.classList.add('is-text')}else s.remove()};im.src=src;s.append(im);if(label){s.setAttribute('role','img');s.setAttribute('aria-label',label)}else s.setAttribute('aria-hidden','true');return s};
  // ten pictures, least known first; the test: twenty from everything, each once
  const picItems=j=>{const s=load();return shuffle(partItems(j,14)).sort((a,b)=>(s.x[a.id]?.streak||0)-(s.x[b.id]?.streak||0)).slice(0,10)};
  const examItems=j=>{const all=shuffle([...INDEX.values()].filter(e=>e.job===j)),take=(f,n)=>all.filter(f).slice(0,n);return shuffle([...take(e=>e.t==='j',8),...take(e=>e.t==='k',3),...take(e=>e.t==='i',2),...take(e=>e.lesson.endsWith('-13'),4),...take(e=>e.t==='a',2),...take(e=>e.t==='b'&&e.lesson.endsWith('-4'),1)])};
  function jobPart(j,n,plan,list){const pics=n===14?picItems(j):null;pics?.forEach(e=>{new Image().src=j.big.pic[e.q[1]]});play(n===6?dayItems(j):pics?pics:n===25?examItems(j):partItems(j,n),{exam:n===25,title:tr(j.tr),part:{j,n,list},plan,back:plan?null:()=>job(j)})}
  function vlaams(){screen(t('flemish'),home);body.append(node('p','gc-lead',t('flemishS')));VLAAMS.forEach(([a,k,b,n])=>{const c=node('section','gc-card gc-vl'),r=node('div','gc-row');r.append(sayBtn(a),nl('p','gc-nl',a));c.append(r,node('span','gc-tag is-'+k,t(k)));if(k!=='standard'){const q=node('p','gc-tr',t('std')+': ');q.append(nl('bdi','',b));c.append(q)}c.append(P('p','',tr(n)));body.append(c)})}
  function lexi(){screen('Lexi',home);body.append(node('p','gc-muted',t('lexiNote')));const nav=node('div','gc-links');const l=nextLesson()||L[L.length-1];
   const run=[()=>leaveTo(()=>bridge.lexi('lesson',{topic:l.nl})),()=>leaveTo(()=>bridge.lexi('free',{})),()=>leaveTo(()=>bridge.lexi('grammar',{topic:l.nl})),()=>leaveTo(()=>bridge.lexi('speaking',{})),home];
   COPY.lx.forEach(([a,b],i)=>{const x=btn('',run[i],'gc-link');x.dataset.lexi=i;x.append(nl('strong','',a),node('small','',b[ui]));nav.append(x)});body.append(nav)}
  function progress(){
   screen(t('progress'),home);const s=load(),A=C.areas(s,INDEX);body.append(node('p','gc-lead',t('lessonsDone',L.filter(l=>s.l[l.id]).length,L.length)));
   const known=C.AREAS.filter(k=>A[k].pct!==null).sort((a,b)=>A[a].pct-A[b].pct),box=node('div','gc-areas');
   C.AREAS.forEach((k,i)=>{const r=node('div','gc-area'),a=A[k];r.dataset.area=k;r.append(node('strong','',COPY.areas[i][ui]));if(k==='words'){r.append(node('span','',t('dueWords',bridge.dueWords())))}else if(a.pct===null)r.append(node('span','gc-muted',t('few')));else{const m=node('progress');m.max=100;m.value=a.pct;m.setAttribute('aria-label',COPY.areas[i][ui]);r.append(node('span','',a.pct+'%'),m)}box.append(r)});body.append(box);
   if(known.length&&A[known[0]].pct<90){body.append(node('p','',t('weakest',COPY.areas[C.AREAS.indexOf(known[0])][ui])),btn(t('practice'),()=>practice(known[0]),'gc-btn gc-primary'))}
   body.append(btn(t('fullProgress'),()=>leaveTo(bridge.go.progress)));
  }

  // ---------- a lesson: the rule, then the exercises
  function intro(id,plan){
   const l=lesson(id);screen(l.nl,home,'gc-intro');h.lang='nl';h.dir='ltr';
   body.append(P('p','gc-lead',tr(l.sub)));
   const r=node('section','gc-card');r.append(node('h2','',t('rule')),P('p','',tr(l.rule)));const wrap=node('div','gc-scroll'),tb=node('table','gc-table');if(l.table[0][0]==='1')tb.dir='ltr';
   l.table.forEach((row,i)=>{const e=node('tr');row.forEach(x=>{const four=x.split(' · ');const c=four.length===4?node('td','',tr(four)):nl(l.table[0][0]==='1'&&!i?'th':'td','',x);if(c.tagName==='TH')c.scope='col';e.append(c)});tb.append(e)});wrap.append(tb);r.append(wrap);
   const tip=node('p','gc-tip');tip.append(node('strong','',t('tip')+': '),P('span','',tr(l.tip)));r.append(tip);body.append(r);
   const start=()=>{const i=l.q.map((q,n)=>INDEX.get(id+'.'+(n+1)));play(i,{title:l.nl,dutch:true,lesson:id,plan})};
   const top=btn(t('exercises',l.q.length),start,'gc-btn gc-primary');top.dataset.act='start';
   const x=node('section');x.append(node('h2','',t('examples')));const ul=node('ul','gc-ex');l.ex.forEach(e=>{const li=node('li'),w=node('div');w.append(nl('p','gc-nl',e[0]),node('p','gc-tr',e[ex+1]));li.append(sayBtn(e[0]),w);ul.append(li)});x.append(ul);
   const m=node('section');m.append(node('h2','',t('common')));l.bad.forEach(([a,b,...n])=>{const d=node('div','gc-bad'),del=nl('del','',a),ins=nl('strong','',b);d.append(del,ins,why(n));m.append(d)});
   const be=node('section','gc-card gc-be');be.append(node('h2','',t('inBe')));const p=nl('p','gc-nl',l.be[0]);be.append(p,node('span','gc-tag is-'+l.be[1],t(l.be[1])),P('p','',tr(l.be[2])));
   body.append(top,x,m,be,btn(t('exercises',l.q.length),start,'gc-btn gc-primary'));
   body.append(btn(t('askLexi'),()=>leaveTo(()=>bridge.lexi('grammar',{topic:l.nl})),'gc-btn'));
  }

  // ---------- day plan and free practice
  const pick=(area,n,f=()=>true)=>C.practice(load(),INDEX,{n,area,ok:e=>lvOk(e)&&f(e)});
  const wordItems=n=>bridge.words(n).map(w=>({id:'word:'+w.id,t:'word',w,area:'words'}));
  function runPlan(bl){const [b,...rest]=bl;if(!b){home();return}
   if(b.k==='lesson'){intro(b.id,rest);return}
   if(b.k==='job'){const j=myJob();if(j)jobPart(j,jobNext(j),rest);else runPlan(rest);return}
   const items=b.k==='review'?pick(null,b.n,e=>e.t!=='s'):b.k==='words'?wordItems(b.n):speakItems();
   if(!items.length){rest.length?runPlan(rest):home();return}
   play(items,{title:t(b.k==='words'?'words':b.k==='speak'?'speak':'practice'),plan:rest})}
  const speakItems=()=>{const s=load(),open=[...INDEX.values()].filter(e=>e.t==='s'&&s.l[e.lesson]),any=open.length?open:[INDEX.get(L[0].id+'.'+L[0].q.length)];return shuffle(any).slice(0,3)};
  function practice(area){const items=pick(area,10);if(!items.length){screen(t('practice'),home);body.append(node('p','gc-lead',t('empty')),btn(t('nextLesson',(nextLesson()||L[0]).nl),()=>intro((nextLesson()||L[0]).id),'gc-btn gc-primary'));return}play(items,{title:t(area==='listening'?'listen':'practice'),redo:()=>practice(area)})}
  function mistakes(){const s=load(),ids=C.due(s,INDEX).slice(0,12);if(!ids.length){home();return}play(ids.map(id=>INDEX.get(id)),{title:t('mistakes')})}
  function builder(){
   // Everyone starts with whole word groups; three right in a row without a hint → harder, two wrong → easier.
   const s=load(),pool=[...INDEX.values()].filter(e=>e.t==='b'&&lvOk(e)),L1=e=>C.parse(e.q[1]).parts.length,seen=e=>s.x[e.id]?1:0;
   const items=shuffle(pool).sort((a,b)=>seen(a)-seen(b)||L1(a)-L1(b)).slice(0,24);const due=new Set(C.due(s,INDEX));
   const deck=[...pool.filter(e=>due.has(e.id)).slice(0,4),...shuffle(items)].filter((e,i,a)=>a.indexOf(e)===i).slice(0,10).sort((a,b)=>L1(a)-L1(b));
   let lv=[1,2,3].includes(bridge.buildLevel())?bridge.buildLevel():1,up=0,down=0;
   play(deck,{title:t('build'),level:()=>lv,after:(ok,hint)=>{if(ok&&!hint){up++;down=0}else if(!ok){down++;up=0}if(up>=3&&lv<3){lv++;up=0}if(down>=2&&lv>1){lv--;down=0}bridge.setBuildLevel?.(lv)},redo:builder});
  }

  // ---------- verbs
  function verbs(){
   screen(t('verbs'),home);const s=load();
   const known=VERBS.filter(v=>s.l['v:'+v.inf]).length;
   body.append(btn(known?t('trainAll'):t('train',VERBS[0].inf),()=>{const items=known?pick(null,12,e=>!!e.verb):verbItems(VERBS[0]);play(items.length?items:verbItems(VERBS[0]),{title:t('verbs'),redo:verbs})},'gc-btn gc-primary'));
   const list=node('div','gc-verbs');VERBS.forEach(v=>{const r=s.l['v:'+v.inf],b=btn('',()=>verb(v),'gc-verb'+(r?' is-done':''));b.dataset.verb=v.inf;b.append(nl('strong','',v.inf),node('small','',tr(v.tr)));if(r)b.append(node('span','gc-best',r.b+'/'+r.n));list.append(b)});body.append(list)}
  const verbItems=v=>[...INDEX.values()].filter(e=>e.verb===v&&lvOk(e));
  function verb(v){
   screen(v.inf,verbs);h.lang='nl';h.dir='ltr';const lead=node('p','gc-lead',tr(v.tr));body.append(lead);
   const card=(k,rows)=>{const c=node('section','gc-card');c.append(node('h2','',t(k)));const w=node('div','gc-scroll'),tb=node('table','gc-table');rows.forEach(([a,b,say])=>{const r=node('tr'),z=node('td');z.append(sayBtn(say||a+' '+b));r.append(nl('td','',a),nl('td','',b),z);tb.append(r)});w.append(tb);c.append(w);body.append(c);return c};
   const one=x=>x.split('/')[0];
   card('present',[['ik',v.f[0]],['jij / je',v.f[1],'jij '+one(v.f[1])],['u',v.inf==='hebben'?'hebt / heeft':v.inf==='zijn'?'bent':v.f[1],'u '+one(v.f[1]).replace(/^kan$/,'kunt')],['hij / zij / het',v.f[2],'hij '+v.f[2]],['wij / jullie / zij',v.f[3],'wij '+v.f[3]],['… jij?',v.f[4],one(v.f[4])+' jij?']]);
   const sn=node('section');[['statement',v.s],['negation',v.n],['question',v.q]].forEach(([k,x])=>{const text=C.orders(x[0])[0].text,d=node('div','gc-row'),w=node('div');w.append(node('small','gc-muted',t(k)),nl('p','gc-nl',text),node('p','gc-tr',tr(x[1])));d.append(sayBtn(text),w);sn.append(d)});body.append(sn);
   card('perf',[[v.d.split(' ').slice(0,2).join(' '),v.d.split(' ')[2],v.d]]);card('past',[['ik / hij',v.p[0],'ik '+one(v.p[0])],['wij / zij',v.p[1],'wij '+v.p[1]]]);
   const go=btn(t('train',v.inf),()=>play(verbItems(v),{title:v.inf,dutch:true,verb:v}),'gc-btn gc-primary');go.dataset.act='start';body.insertBefore(go,lead.nextSibling)}

  // ---------- the player: every exercise once; the wrong ones come back once more at the end
  function play(list,o){
   screen(o.title,()=>guard(o.back||home),'gc-play');if(o.dutch){h.lang='nl';h.dir='ltr'}
   const total=list.length,queue=list.map(e=>({e,again:false})),wrong=[];let i=0,good=0,unsaved=false;
   const bar=node('progress','gc-bar');bar.max=total;bar.value=0;bar.setAttribute('aria-label',o.title);const area=node('div','gc-q');body.append(bar,area);
   const guard=run=>{if(area.querySelector('.gc-leave'))return;if(!i&&!area.dataset.done){run();return}const d=node('div','gc-leave');d.setAttribute('role','alertdialog');d.setAttribute('aria-label',t('leave'));d.append(node('p','',t('leave')),btn(t('stay'),()=>d.remove(),'gc-btn gc-primary'),btn(t('exit'),run));area.prepend(d);d.querySelector('button').focus()};
   me.guard=guard;let builds=0;
   function step(){
    bridge.stop();bridge.stopListening?.();
    if(i>=queue.length){end();return}
    const {e,again}=queue[i];delete area.dataset.done;area.replaceChildren();area.dataset.ex=e.id;area.dataset.t=e.t;bar.value=Math.min(i,total);stage.scrollTop=0;
    if(again&&!queue[i-1]?.again)area.append(node('p','gc-tip',t('again')));
    const t0=Date.now();let hinted=false,done=false;
    const ctx={again,level:o.level?o.level():Math.min(3,1+Math.floor((e.t==='b'?builds++:0)/2)),hint(){hinted=true},
     // text: the full right sentence; note: the reason; also: another accepted sentence
     result(ok,{text,note,tier2,said,close,trans}={}){
      if(done)return;done=true;area.dataset.done='1';area.dataset.ok=ok?'1':'0';
      if(!again){if(ok)good++;else{wrong.push(e);if(!o.exam)queue.push({e,again:true})}
       if(e.t==='word')bridge.answerWord(e.w.id,ok);else{if(!record(e.id,ok,{ms:Date.now()-t0,hint:hinted}))unsaved=true;bridge.log(e,ok,ok?null:{nl:text,why:trans||''})}
       o.after?.(ok,hinted)}
      const f=node('div','gc-fb '+(ok?'is-ok':'is-no'));f.setAttribute('role','status');f.append(node('strong','',ok?close?t('almost'):t('right'):t('wrong')));
      if(!ok&&text||close)f.append(node('p','gc-muted',t('answer')));
      if(text){const r=node('div','gc-row');r.append(sayBtn(text),nl('p','gc-nl',tier2&&said?said:text));f.append(r)}
      if(tier2&&said)f.append(node('p','gc-muted',t('answer').replace(/.*/,NOTES.tier2[ex])),nl('p','gc-nl',text));
      if(!ok&&note)f.append(why(note));if(trans)f.append(node('p','gc-tr',trans));
      if(unsaved)f.append(node('p','gc-warn',t('saveFail')));
      const nx=btn(t('next'),()=>{i++;step()},'gc-btn gc-primary gc-next');nx.dataset.act='next';f.append(nx);area.append(f);
      try{nx.focus({preventScroll:true});f.scrollIntoView({block:'nearest'})}catch{}
      if(text)bridge.sayAuto(text)}};
    const isQ=e.t==='b'&&/\?$/.test(e.q[1]);area.append(node('h2','gc-task',t(e.t==='f'?((load().x[e.id]?.streak||0)>0?'tG':'tC'):e.t==='j'&&(load().x[e.id]?.streak||0)>0?'tJ':isQ?'tQ':TASK[e.t])));
    draw[e.t](e,ctx);
   }
   function end(){
    bridge.stop();area.remove();bar.value=total;me.guard=null;me.back=o.back||home;
    const id=o.lesson||(o.verb?'v:'+o.verb.inf:o.talk?'t:'+o.talk.id:o.part?'j:'+o.part.j.id+'-'+o.part.n:null);let gain=id&&!unsaved?bridge.finish(id,good,()=>finish(id,good,total)):0;if(gain<0){unsaved=true;gain=0}
    const r=node('section','gc-result'),pct=good/total;r.dataset.good=good;r.dataset.total=total;r.append(node('p','gc-big',good+' / '+total),node('p','gc-lead',t('result',good,total)),node('p','',o.exam?(pct>=PASS?t('examOk'):t('examNo',Math.ceil(total*PASS),total)):t(o.lesson||o.verb||!o.part?pct>=.85?'great':pct>=AGAIN?'good':'reread':pct>=.85?'greatP':pct>=AGAIN?'good':'rereadP')));if(o.exam)r.dataset.pass=pct>=PASS?'1':'0';if(gain)r.append(node('p','gc-xp',t('xp',gain)));if(unsaved)r.append(node('p','gc-warn',t('saveFail')));
    const plan=o.plan,next=nextLesson();
    if(plan&&plan.length){const b=btn(t('continuePlan'),()=>runPlan(plan),'gc-btn gc-primary');b.dataset.act='plan-next';r.append(b)}
    else{if(plan)r.append(node('p','gc-lead',t('planDone')));if(o.lesson&&next){const b=btn(t('nextLesson',next.nl),()=>intro(next.id),'gc-btn gc-primary');b.dataset.act='next-lesson';r.append(b)}}
    if(o.lesson)r.append(btn(t('toRule'),()=>intro(o.lesson)));if(o.redo||o.verb||o.talk)r.append(btn(t('redo'),o.redo||(()=>play(o.talk?talkItems(o.talk):verbItems(o.verb),o))));
    if(o.talk)r.append(btn(t('speak'),talks,'gc-btn'));
    if(o.part){const {j,n,list}=o.part,seq=list||partsOf(j),nx=seq[seq.indexOf(n)+1];if(nx&&!(plan&&plan.length)){const b=btn(partName(j,nx),()=>jobPart(j,nx,null,list),'gc-btn'+(pct<AGAIN?'':' gc-primary'));b.dataset.act='next-part';r.append(b)}const re=btn(t('redo'),()=>jobPart(j,n,null,list),'gc-btn'+(pct<AGAIN&&!(plan&&plan.length)?' gc-primary':''));re.dataset.act='redo-part';if(pct<AGAIN&&!(plan&&plan.length))r.querySelector('[data-act="next-part"]')?.before(re);r.contains(re)||r.append(re);r.append(btn(tr(j.tr),()=>job(j)))}
    r.append(btn(t('home'),home));if(bridge.feedback&&(o.part||o.lesson)){const f=btn(t('missing'),()=>leaveTo(bridge.feedback),'gc-btn');f.dataset.act='missing';r.append(f)}body.append(r);try{r.querySelector('button').focus({preventScroll:true})}catch{}
   }
   // ---- how each kind of exercise looks and is checked
   const gap=(q,x)=>{const p=nl('p','gc-sent');q.split('___').forEach((s,n)=>{if(n)p.append(x&&n===1?x:node('span','gc-gap','…'));p.append(s)});return p};
   const full=(q,w)=>{const s=q.replace('___',w);return /^\s*___/.test(q)?s.charAt(0).toUpperCase()+s.slice(1):s.replace(/([.?!]\s+)(\p{L})/gu,(m,a,b)=>a+b.toUpperCase())};
   const options=(opts,onPick)=>{const box=node('div','gc-opts');opts.forEach(x=>{const b=(x.nl===false?node:nl)('button','gc-opt',x.text);b.type='button';b.dataset.ok=x.ok?'1':'0';b.onclick=()=>{[...box.children].forEach(c=>{c.disabled=true;if(c.dataset.ok==='1')c.classList.add('is-ok')});if(!x.ok)b.classList.add('is-no');onPick(x)};box.append(b)});return box};
   const mix=s=>{const [r,...w]=s.split('|');return shuffle([{text:r,ok:true},...w.map(text=>({text,ok:false}))])};
   const audio=(text,ctx,trans)=>{const r=node('div','gc-audio'),b=btn('🔊 '+t('play'),()=>bridge.say(text,b,1),'gc-btn gc-primary'),s=btn('🐢 '+t('slow'),()=>bridge.say(text,s,.7)),c=btn(t('cant'),()=>{ctx.hint();const p=node('p','gc-tr');p.append(trans);c.replaceWith(p)},'gc-text');b.dataset.act='play';c.dataset.act='cant';r.append(b,s,c);bridge.sayAuto(text);return r};
   const input=(lab)=>{const n=nl('input','gc-input');n.type='text';n.name='answer';n.autocomplete='off';n.setAttribute('autocapitalize','off');n.spellcheck=false;n.setAttribute('aria-label',lab);return n};
   const form=(n,onSend)=>{const f=node('form','gc-form'),b=node('button','gc-btn gc-primary',t('check'));b.type='submit';f.append(n,b);f.onsubmit=ev=>{ev.preventDefault();const v=n.value.trim();if(!v){n.focus();return}n.readOnly=true;b.disabled=true;onSend(v)};setTimeout(()=>{try{n.focus({preventScroll:true})}catch{}},30);return f};
   const typedResult=(v,right,forms,ctx,text,note,trans)=>{const k=C.typed(v,right,forms);ctx.result(k!=='no',{text,note,trans,close:k==='close'})};
   const draw={
    c(e,ctx){const [,q,o2,note,trans]=e.q,r=o2.split('|')[0];area.append(gap(q),node('p','gc-tr',tr(trans)),options(mix(o2),x=>ctx.result(x.ok,{text:full(q,r),note,trans:tr(trans)})))},
    g(e,ctx){const [,q,r,note,trans,base,wrong]=e.q,n=input(t('tG'));area.append(gap(q),node('p','gc-tr',tr(trans)));if(base&&(base!==r||note[0]==='conj'))area.append(nl('p','gc-base','('+base+')'));area.append(form(n,v=>typedResult(v,r,[base,...(wrong||'').split('|')].filter(Boolean),ctx,full(q,r.split('|')[0]),note,tr(trans))))},
    // a verb form: chosen the first time, typed after it was right once
    f(e,ctx){const [,q,r,note,trans,base,wrongs]=e.q,first=r.split('|')[0],text=q.includes('perfectum')&&!q.includes('imper')?'ik '+first:q.includes('imperfectum')?'ik '+first:q.replace('___',first).replace(' …','');
     area.append(gap(q),nl('p','gc-base',base),node('p','gc-tr',tr(trans)));
     if((load().x[e.id]?.streak||0)>0)area.append(form(input(t('tG')),v=>typedResult(v,r,[...wrongs,base].filter(x=>!r.split('|').includes(x)),ctx,text,note)));
     else area.append(options(mix([first,...shuffle(wrongs).slice(0,3)].join('|')),x=>ctx.result(x.ok,{text,note})))},
    w(e,ctx){const [,r,bad,note,trans]=e.q;area.append(node('p','gc-tr',tr(trans)),options(mix(r+'|'+bad),x=>ctx.result(x.ok,{text:r,note,trans:tr(trans)})))},
    a(e,ctx){const [,q,o2,note,trans]=e.q,row=node('div','gc-row gc-bubble');row.append(sayBtn(q),nl('p','gc-nl',q));area.append(row,node('p','gc-tr',tr(trans)),options(mix(o2),x=>ctx.result(x.ok,{text:o2.split('|')[0],note})))},
    h(e,ctx){const [,said,bad,word,trans]=e.q;area.append(audio(said,ctx,tr(trans)),options(mix(said+'|'+bad),x=>ctx.result(x.ok,{text:said,note:['hear',word],trans:tr(trans)})))},
    l(e,ctx){const [,said,word,trans]=e.q,q=said.replace(new RegExp('(^|\\s)'+word+'(?=[\\s.,?!]|$)','i'),'$1___');area.append(audio(said,ctx,tr(trans)),gap(q),form(input(t('tL')),v=>typedResult(v,word,[],ctx,said,['hear',word],tr(trans))))},
    x(e,ctx){const [,said,,trans]=e.q;area.append(audio(said,ctx,tr(trans)),form(input(t('tX')),v=>{const a=C.norm(v).split(' '),b=C.norm(said).split(' '),k=b.map((w,i)=>a[i]===undefined?'no':C.typed(a[i],w,[])),bad=k.indexOf('no'),ok=a.length===b.length&&bad<0;
     ctx.result(ok,{text:said,close:ok&&k.includes('close'),note:ok?null:['hear',b[bad<0?b.length-1:bad]],trans:tr(trans)})}))},
    b(e,ctx){const [,src,odd,trans]=e.q,P=C.parse(src),V=P.parts.find(p=>p.k==='V').t,S=P.parts.find(p=>p.k==='S')?.t,odds=ctx.level>=3&&odd?[odd]:[];
     area.append(node('p','gc-prompt',tr(trans)));const extra=odd?{[C.norm(odd)]:odd.slice(0,2).toLowerCase()===V.slice(0,2).toLowerCase()&&S?['fit',S,V]:['odd',odd]}:{};
     tilesBox(C.tiles(src,ctx.level,odds),{end:P.end,odd:odds.length,ctx,best:pre=>C.orders(src).filter(x=>x.tier===1).map(x=>C.norm(x.text)).find(x=>(x+' ').startsWith(pre)),done:v=>{const r=C.check(src,v,extra);ctx.result(r.ok,{text:r.best,note:r.why,tier2:r.tier===2,said:r.said,trans:tr(trans)});return r.ok}})},
    // a word of the trade: what it means → later which Dutch word it is → later typed
    j(e,ctx){const [,w,m]=e.q,k=load().x[e.id]?.streak||0,art=/^(de|het) /,same=e.job.words.filter(x=>x.nl!==w),near=[...shuffle(same.filter(x=>art.test(x.nl)===art.test(w))),...shuffle(same.filter(x=>art.test(x.nl)!==art.test(w)))].slice(0,3);
     const done=(ok,close)=>ctx.result(ok,{text:w,close,trans:tr(m)});
     if(!k){const r=node('div','gc-row');r.append(sayBtn(w),nl('p','gc-sent',w));area.append(r,options(shuffle([{text:tr(m),ok:true,nl:false},...near.map(x=>({text:tr(x.tr),ok:false,nl:false}))]),x=>done(x.ok)));bridge.sayAuto(w);return}
     area.append(node('p','gc-prompt',tr(m)));if(k<3)area.append(options(shuffle([{text:w,ok:true},...near.map(x=>({text:x.nl,ok:false}))]),x=>done(x.ok)));
     else area.append(form(input(t('tJ')),v=>{const r=C.typed(v,w+'|'+w.replace(art,''));done(r!=='no',r==='close')}))},
    k(e,ctx){const [,said,m]=e.q,o3=shuffle(e.job.hear.filter(x=>x.nl!==said)).slice(0,2);area.append(audio(said,ctx,nl('span','',said)),options(shuffle([{text:tr(m),ok:true,nl:false},...o3.map(x=>({text:tr(x.tr),ok:false,nl:false}))]),x=>ctx.result(x.ok,{text:said,trans:tr(m)})))},
    // a longer instruction: which of three close meanings is it
    i(e,ctx){const [,said,...m]=e.q;area.append(audio(said,ctx,nl('span','',said)),options(shuffle(m.map((x,n)=>({text:tr(x),ok:!n,nl:false}))),x=>ctx.result(x.ok,{text:said,trans:tr(m[0])})))},
    // the picture is the question: which Dutch word is it
    p(e,ctx){const [,w,m]=e.q,B=e.job.big,no=B.alike.filter(x=>x.split('|').includes(w)).flatMap(x=>x.split('|')),near=shuffle(e.job.words.filter(x=>B.pic[x.nl]&&x.nl!==w&&!no.includes(x.nl))).slice(0,3);
     const pic=picture(B.pic[w],tr(m));pic.classList.add('is-big');area.append(pic,options(shuffle([{text:w,ok:true},...near.map(x=>({text:x.nl,ok:false}))]),x=>ctx.result(x.ok,{text:w,trans:tr(m)})))},
    // five pairs, the least known words first; one miss is allowed
    m(e,ctx){const s=load(),k=w=>{const i=e.job.words.indexOf(w)+1,x=s.x['j:'+e.job.id+'.w'+i];return x?x.streak:0},five=shuffle(e.job.words).sort((a,b)=>k(a)-k(b)).slice(0,15),set=shuffle(five).slice(0,5);let pick=null,found=0,miss=0;const mixed=new Set();
     const st=node('p','gc-muted',t('pairsN',0,5,0));st.setAttribute('role','status');const box=node('div','gc-pairs'),L1=node('div'),R1=node('div');
     const tap=(b,w,side)=>{if(pick&&pick.side===side){pick.b.setAttribute('aria-pressed','false');if(pick.b===b){pick=null;return}pick=null}if(!pick){pick={b,w,side};b.setAttribute('aria-pressed','true');if(side==='nl')bridge.sayAuto(w.nl);return}
      const a=pick;pick=null;a.b.setAttribute('aria-pressed','false');if(a.w===w){[a.b,b].forEach(x=>{x.disabled=true;x.classList.add('is-ok')});found++}else{miss++;mixed.add(a.w).add(w);[a.b,b].forEach(x=>{x.classList.add('is-no');setTimeout(()=>x.classList.remove('is-no'),500)})}
      st.textContent=t('pairsN',found,5,miss);if(found===5)ctx.result(miss<=1,{trans:[st.textContent,...[...mixed].map(x=>x.nl+' — '+tr(x.tr))].join(' · ')})};
     const mk=(w,side)=>{const b=(side==='nl'?nl:node)('button','gc-opt',side==='nl'?w.nl:tr(w.tr));b.type='button';b.dataset.w=e.job.words.indexOf(w);b.dataset.side=side;b.setAttribute('aria-pressed','false');b.onclick=()=>tap(b,w,side);return b};
     L1.append(...shuffle(set).map(w=>mk(w,'nl')));R1.append(...shuffle(set).map(w=>mk(w,'tr')));box.append(L1,R1);area.append(box,st)},
    // the whole conversation, line by line in two voices; the text opens on request and counts as a hint
    d(e,ctx){const [,q,o2,trans]=e.q,lines=e.talk.turns.flatMap(x=>[[x[0],'A'],[x[2],'B']]),r=node('div','gc-audio');let run=0;
     const all=(b,rate)=>{const my=++run;let k=0;const go=()=>{if(my!==run||k>=lines.length||!b.isConnected||area.dataset.done)return;const [x,who]=lines[k++];bridge.line(x,b,rate,who,go)};go()};
     const a=btn('🔊 '+t('play'),()=>all(a,1),'gc-btn gc-primary'),s=btn('🐢 '+t('slow'),()=>all(s,.7)),c=btn(t('text'),()=>{ctx.hint();const box=node('div','gc-lines');lines.forEach(([x,who])=>{const p=nl('p','gc-nl'+(who==='B'?' is-b':''),x);box.append(p)});r.after(box);c.remove()},'gc-text');a.dataset.act='play';c.dataset.act='cant';r.append(a,s,c);
     const show=()=>{const box=node('div','gc-lines');e.talk.turns.forEach(x=>[0,2].forEach(k=>{const p=nl('p','gc-nl'+(k?' is-b':''),x[k]),m=node('small','gc-tr',tr(x[k+1]));m.style.display='block';m.style.fontWeight='400';m.lang=LANGS[ex];m.dir=ex===3?'rtl':'ltr';p.append(m);box.append(p)}));r.parentNode.querySelector('.gc-lines')?.remove();c.remove();area.append(box)};
     area.append(r,nl('p','gc-sent',q),node('p','gc-tr',tr(trans)),options(mix(o2),x=>{ctx.result(x.ok,{text:o2.split('|')[0]});if(!x.ok)show()}))},
    s(e,ctx){const [,task,model,partner,meaning]=e.q;if(partner){const row=node('div','gc-row gc-bubble'),w=node('div');w.append(nl('p','gc-nl',partner),node('p','gc-tr',tr(meaning)));row.append(sayBtn(partner),w);area.append(row);bridge.sayAuto(partner)}
     area.append(node('p','gc-prompt',tr(task)));const box=node('div','gc-speak');area.append(box);
     // the example first, then its other correct orders (LerenGrammarOrders: the same words)
     const bag=x=>C.norm(x).split(' ').sort().join(' '),all=[model,...LerenGrammarOrders.filter(x=>bag(x)===bag(model))].map(C.norm);
     const byTiles=msg=>{box.replaceChildren();if(msg)box.append(node('p','gc-muted',msg));tilesBox(model.replace(/[.?!,]/g,'').split(' ').map((w,n)=>n&&!/^[A-ZÀ-Þ]/.test(w)||n?w:w.toLowerCase()),{end:/\?$/.test(model)?'?':'.',ctx,host:box,best:pre=>all.find(m=>(m+' ').startsWith(pre)),done:v=>{const ok=all.includes(C.norm(v));ctx.result(ok,{text:model,note:ok?null:[/\?$/.test(model)?'orderq':/^(ik|je|jij|u|hij|ze|zij|we|wij|het|de|mijn) [^.?!,]*[.!]?$/i.test(model)?'order':'model']});return ok}})};
     if(!bridge.canListen()){byTiles(t('noMic'));return}
     const st=node('p','gc-muted',t('micNote'));st.setAttribute('role','status');let on=false;
     const mic=btn('🎤 '+t('mic'),()=>{if(on){bridge.stopListening('finish');return}on=true;mic.textContent='⏹ '+t('micStop');bridge.listen(alts=>{on=false;if(!mic.isConnected)return;mic.textContent='🎤 '+t('mic');const want=C.norm(model).split(' '),best=alts.map(a=>({a,n:want.filter(w=>C.norm(a).split(' ').includes(w)).length/want.length})).sort((x,y)=>y.n-x.n)[0];
       st.replaceChildren(t('heard')+' ',nl('bdi','',best.a));if(best.n>=.7){ctx.result(true,{text:model});return}
       box.querySelector('.gc-self')?.remove();const s=node('div','gc-self');const row=node('div','gc-row');row.append(sayBtn(model),nl('p','gc-nl',model));s.append(node('p','',t('otherOk')),row,btn(t('iSaid'),()=>ctx.result(true,{text:model}),'gc-btn gc-primary'));box.append(s)},()=>{on=false;if(!mic.isConnected)return;mic.textContent='🎤 '+t('mic');st.textContent=t('micFail')})},'gc-btn gc-primary');mic.dataset.act='mic';
     const m=btn(t('model'),()=>{ctx.hint();const r=node('div','gc-row');r.append(sayBtn(model),nl('p','gc-nl',model));m.replaceWith(r)}),b=btn(t('useTiles'),()=>{bridge.stopListening?.();byTiles()});b.dataset.act='tiles';box.append(mic,st,m,b)},
    word(e,ctx){const row=node('div','gc-row gc-bubble');row.append(sayBtn(e.w.nl),nl('p','gc-nl',e.w.nl));bridge.sayAuto(e.w.nl);area.append(row,options(shuffle(e.w.opts).map(x=>({...x,nl:false})),x=>ctx.result(x.ok,{text:e.w.nl,trans:e.w.tr})))}
   };
   // ---- tiles: tap, drag or keyboard. Tiles are read left to right in every interface language.
   function tilesBox(words,{end,odd,ctx,best,done,host=area}){
    const items=shuffle(words.map((w,n)=>({w,n})));if(items.length>2&&items.every((x,n)=>x.n===n))items.push(items.shift());
    let line=[],locked=false;const box=node('div','gc-build'),help=node('p','gc-help',t('buildHelp'));help.id='gcHelp';const lineEl=nl('div','gc-line'),pool=nl('div','gc-pool'),liveEl=node('p','gc-sr');liveEl.setAttribute('aria-live','polite');
    lineEl.setAttribute('role','group');lineEl.setAttribute('aria-label',t('yourLine'));lineEl.setAttribute('aria-describedby','gcHelp');pool.setAttribute('role','group');pool.setAttribute('aria-label',t('pool'));
    const ok=btn(t('check'),()=>{if(!line.length||locked)return;locked=true;const right=done(line.map(x=>x.w).join(' '));box.classList.add(right?'is-ok':'is-no');draw2()},'gc-btn gc-primary');ok.dataset.act='check';
    const hintP=node('p','gc-tip');hintP.hidden=true;hintP.setAttribute('role','status');
    const hint=btn('💡 '+t('hint'),()=>{ctx.hint();hintP.hidden=false;const pre=line.length?C.norm(line.map(x=>x.w).join(' '))+' ':'',b=best(pre);if(!b){hintP.textContent=t('hintFix');return}const rest=b.slice(pre.length).trim(),it=items.filter(x=>!line.includes(x)).filter(x=>(rest+' ').startsWith(C.norm(x.w)+' ')).sort((a,c)=>c.w.length-a.w.length)[0];hintP.textContent=!rest||!it?t('check'):t(line.length?'hintNext':'hintStart',it.w)});hint.dataset.act='hint';
    const say=()=>{liveEl.textContent=line.length?line.map(x=>x.w).join(' '):t('emptyLine')};
    const focusTile=x=>{try{box.querySelector('[data-n="'+x.n+'"]').focus({preventScroll:true})}catch{}};
    const add=(x,at=line.length)=>{line=line.filter(y=>y!==x);line.splice(at,0,x);draw2();say()},drop=x=>{line=line.filter(y=>y!==x);draw2();say()};
    function tile(x,placed){
     const b=nl('button','gc-tilew',x.w);b.type='button';b.dataset.n=x.n;b.dataset.w=x.w;b.disabled=locked;let moved=false;
     b.onclick=()=>{if(moved){moved=false;return}const was=document.activeElement===b;if(placed){drop(x);if(was)focusTile(x)}else{const left=items.filter(y=>!line.includes(y)&&y!==x);add(x);if(was){left[0]?focusTile(left[0]):ok.focus()}}};
     if(placed)b.onkeydown=ev=>{const at=line.indexOf(x);if(ev.key==='ArrowLeft'&&at>0){ev.preventDefault();add(x,at-1);focusTile(x)}else if(ev.key==='ArrowRight'&&at<line.length-1){ev.preventDefault();add(x,at+1);focusTile(x)}else if(ev.key==='Backspace'||ev.key==='Delete'){ev.preventDefault();drop(x);const p=line[Math.max(0,at-1)];p?focusTile(p):focusTile(x)}};
     b.onpointerdown=ev=>{if(locked||ev.button)return;moved=false;const x0=ev.clientX,y0=ev.clientY;let ghost=null;
      const mv=m=>{const dx=m.clientX-x0,dy=m.clientY-y0;if(!ghost){if(Math.hypot(dx,dy)<8)return;moved=true;const r=b.getBoundingClientRect();ghost=b.cloneNode(true);ghost.classList.add('gc-ghost');ghost.style.cssText='left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px';stage.append(ghost);b.classList.add('is-drag')}ghost.style.transform='translate('+dx+'px,'+dy+'px)';lineEl.classList.toggle('is-over',inside(m))};
      const inside=m=>{const r=lineEl.getBoundingClientRect();return m.clientX>=r.left-12&&m.clientX<=r.right+12&&m.clientY>=r.top-24&&m.clientY<=r.bottom+24};
      const up=m=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);if(!ghost)return;ghost.remove();b.classList.remove('is-drag');lineEl.classList.remove('is-over');setTimeout(()=>{moved=false},0);
       if(m.type==='pointercancel')return;if(!inside(m)){if(placed)drop(x);return}
       const at=[...lineEl.querySelectorAll('[data-n]')].filter(c=>c!==b).findIndex(c=>{const r=c.getBoundingClientRect();return m.clientY<r.top||m.clientY<=r.bottom&&m.clientX<r.left+r.width/2});add(x,at<0?line.filter(y=>y!==x).length:at)};
      addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)};
     return b}
    function draw2(){lineEl.replaceChildren(...(line.length?line.map(x=>tile(x,true)):[(()=>{const p=node('span','gc-empty',t('emptyLine'));p.lang=LANGS[ui];p.dir='auto';return p})()]));if(line.length)lineEl.append(node('span','gc-end',end));pool.replaceChildren(...items.filter(x=>!line.includes(x)).map(x=>tile(x,false)));ok.disabled=locked||!line.length;hint.disabled=locked}
    box.append(lineEl,pool);if(odd)box.append(node('p','gc-muted',t('oddNote')));const row=node('div','gc-actions');row.append(ok,hint);box.append(row,hintP,help,liveEl);host.append(box);draw2()}
   step();
  }
  if(opts.lesson&&lesson(opts.lesson))intro(opts.lesson);else if(opts.screen==='build')builder();else if(opts.screen==='verbs')verbs();else if(opts.screen==='jobs')jobs();else if(opts.theme){const j=THEMES.find(x=>x.id===opts.theme);j?job(j):home()}else if(opts.job){const j=JOBS.find(x=>x.id===opts.job);j?job(j):jobs()}else home();
  return stage;
 }
 function shut(me){if(!me.stage.isConnected)return;removeEventListener('popstate',me.pop);removeEventListener('keydown',me.esc,true);try{me.bridge.stop();me.bridge.stopListening?.()}catch{}
  me.stage.remove();me.inert.forEach(n=>{n.inert=false});document.documentElement.classList.remove('gc-open');stage=null;live=null;try{me.opener?.isConnected&&me.opener.focus({preventScroll:true})}catch{}
  me.bridge.closed?.();if(me.then)setTimeout(me.then,0)}
 function close(now){const me=live;if(!me||me.closing)return;me.closing=true;
  if(!now&&me.pushed&&history.state&&history.state.gram){history.go(-history.state.gram);setTimeout(()=>shut(me),400)}else shut(me)}
 globalThis.LerenGrammar={open,close,INDEX,KEY};
})();
