/* Conversation Engine 2.0 (release 291): dialogues written for single lessons. A lesson listed here gets its own 5–6 turn
   dialogue built on that lesson's words (e.g. comm:phrases:20 practises «geen probleem», «mag ik…?», «ik weet het niet»,
   «spreekt u Engels?», «een moment, alstublieft»). Every other lesson keeps its chapter dialogue from content.js.
   Turn fields: q (coach line), sample (one possible answer, never stored as the learner's answer), stem (sentence starter),
   accept (pattern on the normalised answer), translations {uk,en,fr,ar:{q,sample}}, and optionally:
   short ('name' | 'spelling' | 'yesno' — a one-word answer is complete), intent (what the answer is about, so it is not
   called off topic), negation (true when «niet/geen» belongs to a correct answer), notes ([{re, kind:'context', better}] —
   a real phrase in the wrong situation: accepted with a tip), scene {uk,en,fr,ar} (the situation for this line).
   Every dialogue: level, topic, scene (4 languages), names (proper names in the lines, not counted as vocabulary). */
(() => {
 'use strict';
 const api = globalThis.LerenLessonConversation;
 const L = ['uk', 'en', 'fr', 'ar'];
 const four = a => Object.fromEntries(L.map((l, i) => [l, a[i]]));
 const turn = (q, sample, stem, accept, prompts, answers, extra = {}) => ({q, sample, stem, accept, translations: Object.fromEntries(L.map((l, i) => [l, {q: prompts[i], sample: answers[i]}])), ...extra, ...(extra.scene ? {scene: four(extra.scene)} : {})});
 const GREET = 'hallo|hoi|dag|goedendag|goedemorgen|goedemiddag|goedenavond|goedenacht';
 const DIALOGS = {
  'comm:phrases:0': {level: 'A1.1', topic: 'greetings', names: [],
   scene: ['Один день у Бельгії: вітайся з людьми в різний час доби.', 'One day in Belgium: greet people at different times of day.', 'Une journée en Belgique : salue les gens à différents moments.', 'يوم في بلجيكا: حيِّ الناس في أوقات مختلفة من اليوم.'],
   turns: [
    turn('Goedemorgen!', 'Goedemorgen!', 'Goede…', '\\b(goedemorgen|hallo|hoi|goedendag|dag)\\b', ['Доброго ранку!', 'Good morning!', 'Bonjour ! (le matin)', 'صباح الخير!'], ['Доброго ранку!', 'Good morning!', 'Bonjour !', 'صباح الخير!'],
     {intent: 'greeting', scene: ['08:00 — сусідка біля дверей.', '08:00 — your neighbour at the door.', '08 h 00 — ta voisine devant la porte.', '08:00 — جارتك عند الباب.'], notes: [{re: '\\b(goedemiddag|goedenavond|goedenacht)\\b', kind: 'context', better: 'Goedemorgen!'}]}),
    turn('Goedemiddag!', 'Goedemiddag!', 'Goede…', '\\b(goedemiddag|hallo|hoi|goedendag|dag)\\b', ['Добрий день!', 'Good afternoon!', 'Bonjour ! (l’après-midi)', 'مساء الخير! (بعد الظهر)'], ['Добрий день!', 'Good afternoon!', 'Bonjour !', 'مساء الخير!'],
     {intent: 'greeting', scene: ['14:00 — продавчиня в магазині.', '14:00 — the shop assistant.', '14 h 00 — la vendeuse du magasin.', '14:00 — البائعة في المتجر.'], notes: [{re: '\\b(goedemorgen|goedenavond|goedenacht)\\b', kind: 'context', better: 'Goedemiddag!'}]}),
    turn('Goedenavond!', 'Goedenavond!', 'Goede…', '\\b(goedenavond|hallo|hoi|goedendag|dag)\\b', ['Добрий вечір!', 'Good evening!', 'Bonsoir !', 'مساء الخير!'], ['Добрий вечір!', 'Good evening!', 'Bonsoir !', 'مساء الخير!'],
     {intent: 'greeting', scene: ['19:00 — викладач на вечірньому курсі.', '19:00 — the teacher at the evening class.', '19 h 00 — le professeur du cours du soir.', '19:00 — المعلّم في الدرس المسائي.'], notes: [{re: '\\b(goedemorgen|goedemiddag|goedenacht)\\b', kind: 'context', better: 'Goedenavond!'}]}),
    turn('Goedenacht!', 'Goedenacht!', 'Goede…', '\\b(goedenacht|slaap lekker|tot morgen|dag)\\b', ['На добраніч!', 'Good night!', 'Bonne nuit !', 'تصبح على خير!'], ['На добраніч!', 'Good night!', 'Bonne nuit !', 'وأنت من أهله!'],
     {intent: 'greeting', scene: ['23:00 — твій сусід по кімнаті йде спати.', '23:00 — your housemate goes to bed.', '23 h 00 — ton colocataire va se coucher.', '23:00 — زميلك في السكن يذهب إلى النوم.'], notes: [{re: '\\b(goedemorgen|goedemiddag|goedenavond|hallo|hoi)\\b', kind: 'context', better: 'Goedenacht!'}]}),
    turn('Hallo!', 'Hallo!', 'Ha…', '\\b(' + GREET + ')\\b', ['Привіт!', 'Hello!', 'Salut !', 'مرحباً!'], ['Привіт!', 'Hello!', 'Salut !', 'مرحباً!'],
     {intent: 'greeting', scene: ['Будь-коли — друг на вулиці.', 'Any time — a friend in the street.', 'N’importe quand — un ami dans la rue.', 'في أي وقت — صديق في الشارع.']})]},
  'comm:phrases:5': {level: 'A1.1', topic: 'politeness', names: [],
   scene: ['У пекарні: купи хліб і будь ввічливим.', 'At the bakery: buy bread and be polite.', 'À la boulangerie : achète du pain poliment.', 'في المخبز: اشترِ الخبز بأدب.'],
   turns: [
    turn('Goedemiddag!', 'Goedemiddag!', 'Goede…', '\\b(' + GREET + ')\\b', ['Добрий день!', 'Good afternoon!', 'Bonjour !', 'مساء الخير!'], ['Добрий день!', 'Good afternoon!', 'Bonjour !', 'مساء الخير!'], {intent: 'greeting'}),
    turn('Alsjeblieft, uw brood.', 'Dank u wel!', 'Dank …', '\\b(dank u|dank je|bedankt)\\b', ['Будь ласка, ваш хліб.', 'Here you are, your bread.', 'Voilà votre pain.', 'تفضّل، خبزك.'], ['Дуже дякую!', 'Thank you very much!', 'Merci beaucoup !', 'شكراً جزيلاً!'], {intent: 'thanks'}),
    turn('Oei!', 'Sorry!', 'So…', '\\b(sorry|pardon|excuseer|excuses)\\b', ['Ой!', 'Oops!', 'Oups !', 'أوه!'], ['Вибачте!', 'Sorry!', 'Pardon !', 'آسف!'],
     {intent: 'sorry', scene: ['Ти випадково штовхнув людину в черзі.', 'You bumped into someone in the queue.', 'Tu as bousculé quelqu’un dans la file.', 'اصطدمت بشخص في الطابور.']}),
    turn('Dank u wel voor de deur!', 'Graag gedaan.', 'Graag …', '\\b(graag gedaan|geen probleem|alsjeblieft|alstublieft|graag)\\b', ['Дякую, що притримали двері!', 'Thank you for the door!', 'Merci pour la porte !', 'شكراً على الباب!'], ['Будь ласка.', 'You’re welcome.', 'Je vous en prie.', 'عفواً.'],
     {intent: 'welcome', negation: true, scene: ['Ти притримав двері для пані.', 'You held the door for a woman.', 'Tu as tenu la porte à une dame.', 'أمسكت الباب لسيدة.'], notes: [{re: '\\b(dank u|dank je|bedankt)\\b', kind: 'context', better: 'Graag gedaan.'}]}),
    turn('Tot ziens!', 'Tot ziens!', 'Tot …', '\\b(tot ziens|tot morgen|tot straks|dag|doei|daag)\\b', ['До побачення!', 'Goodbye!', 'Au revoir !', 'إلى اللقاء!'], ['До побачення!', 'Goodbye!', 'Au revoir !', 'إلى اللقاء!'], {intent: 'bye'})]},
  'comm:phrases:10': {level: 'A1.1', topic: 'first day', names: [],
   scene: ['Перший день на курсі нідерландської.', 'Your first day at the Dutch course.', 'Ton premier jour au cours de néerlandais.', 'يومك الأول في دورة اللغة الهولندية.'],
   turns: [
    turn('Welkom!', 'Dank je!', 'Dank …', '\\b(dank je|dank u|bedankt|' + GREET + ')\\b', ['Ласкаво просимо!', 'Welcome!', 'Bienvenue !', 'أهلاً وسهلاً!'], ['Дякую!', 'Thanks!', 'Merci !', 'شكراً!'], {intent: 'thanks'}),
    turn('Ben je nieuw?', 'Ja.', 'Ja / Nee', '\\b(ja|nee|neen|jawel)\\b', ['Ти новенький?', 'Are you new?', 'Tu es nouveau ?', 'هل أنت جديد؟'], ['Так.', 'Yes.', 'Oui.', 'نعم.'], {short: 'yesno', negation: true}),
    turn('Het lokaal is op de tweede verdieping, naast de lift.', 'Pardon? Ik begrijp het niet.', 'Pardon? …', '\\b(pardon|sorry|begrijp|herhalen|nog een keer|wat)\\b', ['Клас на другому поверсі, біля ліфта.', 'The classroom is on the second floor, next to the lift.', 'La salle est au deuxième étage, à côté de l’ascenseur.', 'الصف في الطابق الثاني بجانب المصعد.'], ['Перепрошую? Я не розумію.', 'Pardon? I don’t understand.', 'Pardon ? Je ne comprends pas.', 'عفواً؟ لا أفهم.'],
     {intent: 'understand', negation: true, scene: ['Секретарка говорить дуже швидко.', 'The secretary speaks very fast.', 'La secrétaire parle très vite.', 'السكرتيرة تتكلم بسرعة كبيرة.']}),
    turn('Spreek je Nederlands?', 'Ja, een beetje.', 'Ja / Nee …', '\\b(ja|nee|neen|een beetje|beetje)\\b', ['Ти говориш нідерландською?', 'Do you speak Dutch?', 'Tu parles néerlandais ?', 'هل تتكلم الهولندية؟'], ['Так, трохи.', 'Yes, a little.', 'Oui, un peu.', 'نعم، قليلاً.'], {short: 'yesno', negation: true}),
    turn('Welkom in de les!', 'Dank je wel!', 'Dank …', '\\b(dank je|dank u|bedankt)\\b', ['Ласкаво просимо на заняття!', 'Welcome to the class!', 'Bienvenue au cours !', 'أهلاً بك في الدرس!'], ['Дуже дякую!', 'Thank you!', 'Merci beaucoup !', 'شكراً جزيلاً!'], {intent: 'thanks'})]},
  'comm:phrases:15': {level: 'A1.1', topic: 'meeting someone', names: ['anna', 'sara'],
   scene: ['Ти знайомишся з новою сусідкою Сарою.', 'You meet Sara, your new neighbour.', 'Tu rencontres Sara, ta nouvelle voisine.', 'تتعرّف على سارة، جارتك الجديدة.'],
   turns: [
    turn('Hallo!', 'Hallo!', 'Ha…', '\\b(' + GREET + ')\\b', ['Привіт!', 'Hello!', 'Salut !', 'مرحباً!'], ['Привіт!', 'Hello!', 'Salut !', 'مرحباً!'], {intent: 'greeting'}),
    turn('Hoe heet je?', 'Ik heet Anna.', 'Ik heet …', '(^|\\b(hallo|hoi|dag|goedemorgen|goedemiddag|goedenavond) )(ik heet|ik ben|mijn naam is|ik noem me) \\p{L}', ['Як тебе звати?', 'What is your name?', 'Comment t’appelles-tu ?', 'ما اسمك؟'], ['Мене звати Анна.', 'My name is Anna.', 'Je m’appelle Anna.', 'اسمي آنا.'], {short: 'name', intent: 'name'}),
    turn('Leuk je te ontmoeten!', 'Leuk je te ontmoeten!', 'Leuk …', '\\b(leuk|aangenaam|insgelijks|ook)\\b', ['Приємно познайомитися!', 'Nice to meet you!', 'Enchantée !', 'تشرّفت بلقائك!'], ['Приємно познайомитися!', 'Nice to meet you!', 'Enchanté !', 'تشرّفت بلقائك!']),
    turn('Hoe gaat het?', 'Goed, dank je.', 'Goed, …', '\\b(goed|prima|slecht|moe|gaat|ok|oké)\\b', ['Як справи?', 'How are you?', 'Comment ça va ?', 'كيف حالك؟'], ['Добре, дякую.', 'Fine, thank you.', 'Bien, merci.', 'بخير، شكراً.'], {intent: 'feeling'}),
    turn('Ik woon op nummer zeventien, naast de bakker.', 'Kunt u dat herhalen?', 'Kunt u …', '\\b(herhalen|pardon|nog een keer|begrijp|sorry)\\b', ['Я живу в будинку номер сімнадцять, біля пекарні.', 'I live at number seventeen, next to the bakery.', 'J’habite au numéro dix-sept, à côté de la boulangerie.', 'أسكن في الرقم سبعة عشر بجانب المخبز.'], ['Можете повторити?', 'Could you repeat that?', 'Pouvez-vous répéter ?', 'هل يمكنك أن تكرّر؟'],
     {negation: true, scene: ['Сара говорить швидко — попроси повторити.', 'Sara speaks fast — ask her to repeat.', 'Sara parle vite — demande-lui de répéter.', 'سارة تتكلم بسرعة — اطلب منها أن تكرّر.']}),
    turn('Tot morgen!', 'Tot morgen!', 'Tot …', '\\b(tot morgen|tot ziens|tot straks|dag|doei|daag)\\b', ['До завтра!', 'See you tomorrow!', 'À demain !', 'إلى الغد!'], ['До завтра!', 'See you tomorrow!', 'À demain !', 'إلى الغد!'], {intent: 'bye'})]},
  'comm:phrases:20': {level: 'A1.1', topic: 'at the counter', names: [],
   scene: ['Біля віконця в комуні (gemeente).', 'At the counter of the town hall (gemeente).', 'Au guichet de la commune (gemeente).', 'عند شبّاك البلدية (gemeente).'],
   turns: [
    turn('Goedemorgen! Wat kan ik voor u doen?', 'Goedemorgen! Spreekt u Engels?', 'Spreekt u …?', '\\b(spreekt u|engels|frans|' + GREET + ')\\b', ['Доброго ранку! Чим можу допомогти?', 'Good morning! How can I help you?', 'Bonjour ! Que puis-je faire pour vous ?', 'صباح الخير! كيف أستطيع مساعدتك؟'], ['Доброго ранку! Ви говорите англійською?', 'Good morning! Do you speak English?', 'Bonjour ! Vous parlez anglais ?', 'صباح الخير! هل تتكلم الإنجليزية؟']),
    turn('Een beetje. Maar we spreken Nederlands, oké?', 'Oké, geen probleem.', 'Geen …', '\\b(geen probleem|oké|ok|goed|ja|prima)\\b', ['Трохи. Але ми говоримо нідерландською, добре?', 'A little. But we speak Dutch, okay?', 'Un peu. Mais on parle néerlandais, d’accord ?', 'قليلاً. لكن نتكلم الهولندية، حسناً؟'], ['Добре, без проблем.', 'Okay, no problem.', 'D’accord, pas de problème.', 'حسناً، لا مشكلة.'], {negation: true}),
    turn('Wat is uw adres?', 'Een moment, alstublieft.', 'Een moment …', '\\b(een moment|moment|ik woon|straat|laan|plein|nummer)\\b', ['Яка ваша адреса?', 'What is your address?', 'Quelle est votre adresse ?', 'ما عنوانك؟'], ['Хвилинку, будь ласка.', 'One moment, please.', 'Un instant, s’il vous plaît.', 'لحظة من فضلك.'],
     {intent: 'home', scene: ['Адреса записана в телефоні — попроси хвилинку.', 'The address is on your phone — ask for a moment.', 'L’adresse est dans ton téléphone — demande un instant.', 'العنوان في هاتفك — اطلب لحظة.']}),
    turn('Wanneer bent u naar België gekomen?', 'Ik weet het niet.', 'Ik weet …', '\\b(weet het niet|weet niet|in \\d{4}|\\d{4}|jaar|maand|vorig)\\b', ['Коли ви приїхали до Бельгії?', 'When did you come to Belgium?', 'Quand êtes-vous arrivé en Belgique ?', 'متى جئت إلى بلجيكا؟'], ['Я не знаю.', 'I don’t know.', 'Je ne sais pas.', 'لا أعرف.'],
     {negation: true, scene: ['Ти не пам’ятаєш точну дату.', 'You don’t remember the exact date.', 'Tu ne te souviens pas de la date exacte.', 'لا تتذكّر التاريخ بالضبط.']}),
    turn('Hier is het formulier.', 'Mag ik een pen, alstublieft?', 'Mag ik …?', '\\b(mag ik|pen|alstublieft|dank)\\b', ['Ось формуляр.', 'Here is the form.', 'Voici le formulaire.', 'هذا هو النموذج.'], ['Можна ручку, будь ласка?', 'May I have a pen, please?', 'Puis-je avoir un stylo, s’il vous plaît ?', 'هل يمكنني الحصول على قلم من فضلك؟'],
     {scene: ['У тебе немає ручки.', 'You have no pen.', 'Tu n’as pas de stylo.', 'ليس معك قلم.']})]},
  'comm:questions:0': {level: 'A1.1', topic: 'neighbours', names: ['tom', 'gent', 'amsterdam'],
   scene: ['На сходах у будинку: розпитай про сусідів.', 'On the stairs of your building: ask about the neighbours.', 'Dans l’escalier : pose des questions sur les voisins.', 'على درج العمارة: اسأل عن الجيران.'],
   turns: [
    turn('Kijk, daar is een man.', 'Wie is dat?', 'Wie …?', '\\bwie\\b', ['Дивись, он чоловік.', 'Look, there is a man.', 'Regarde, il y a un homme.', 'انظر، هناك رجل.'], ['Хто це?', 'Who is that?', 'Qui est-ce ?', 'من هذا؟'], {scene: ['Запитай, хто це.', 'Ask who it is.', 'Demande qui c’est.', 'اسأل من هو.']}),
    turn('Dat is Tom, mijn buurman.', 'Waar woont hij?', 'Waar …?', '\\b(waar|welk nummer|welke verdieping)\\b', ['Це Том, мій сусід.', 'That is Tom, my neighbour.', 'C’est Tom, mon voisin.', 'هذا توم، جاري.'], ['Де він живе?', 'Where does he live?', 'Où habite-t-il ?', 'أين يسكن؟']),
    turn('Hier, op nummer vijf.', 'Waar werkt hij?', 'Waar …?', '\\b(waar|wat|wanneer)\\b', ['Тут, у п’ятому номері.', 'Here, at number five.', 'Ici, au numéro cinq.', 'هنا، في الرقم خمسة.'], ['Де він працює?', 'Where does he work?', 'Où travaille-t-il ?', 'أين يعمل؟']),
    turn('In Amsterdam. En wie woont hier?', 'Ik woon hier.', 'Ik woon …', '\\b(ik woon|woon|ik)\\b', ['В Амстердамі. А хто живе тут?', 'In Amsterdam. And who lives here?', 'À Amsterdam. Et qui habite ici ?', 'في أمستردام. ومن يسكن هنا؟'], ['Я тут живу.', 'I live here.', 'J’habite ici.', 'أنا أسكن هنا.'], {intent: 'home'}),
    turn('Wie werkt in Amsterdam?', 'Tom werkt in Amsterdam.', 'Tom werkt …', '\\b(tom|hij|werkt|amsterdam)\\b', ['Хто працює в Амстердамі?', 'Who works in Amsterdam?', 'Qui travaille à Amsterdam ?', 'من يعمل في أمستردام؟'], ['Том працює в Амстердамі.', 'Tom works in Amsterdam.', 'Tom travaille à Amsterdam.', 'توم يعمل في أمستردام.'], {intent: 'job', negation: true})]},
  'comm:questions:5': {level: 'A1.1', topic: 'a trip', names: ['brussel'],
   scene: ['Подруга розповідає про поїздку — став короткі запитання.', 'A friend tells you about a trip — ask short questions.', 'Une amie parle d’un voyage — pose des questions courtes.', 'صديقة تحكي عن رحلة — اطرح أسئلة قصيرة.'],
   turns: [
    turn('Ik ga naar Brussel.', 'Wanneer?', 'Wanneer …?', '\\b(wanneer|hoe laat|welke dag)\\b', ['Я їду до Брюсселя.', 'I am going to Brussels.', 'Je vais à Bruxelles.', 'سأذهب إلى بروكسل.'], ['Коли?', 'When?', 'Quand ?', 'متى؟']),
    turn('Morgen, met de trein.', 'Hoe laat?', 'Hoe laat …?', '\\b(hoe laat|wanneer|welk uur)\\b', ['Завтра, поїздом.', 'Tomorrow, by train.', 'Demain, en train.', 'غداً، بالقطار.'], ['О котрій?', 'At what time?', 'À quelle heure ?', 'في أي ساعة؟']),
    turn('Om acht uur. Het ticket is niet goedkoop.', 'Hoeveel is het?', 'Hoeveel …?', '\\b(hoeveel|wat kost|prijs)\\b', ['О восьмій. Квиток недешевий.', 'At eight. The ticket is not cheap.', 'À huit heures. Le billet n’est pas bon marché.', 'في الثامنة. التذكرة ليست رخيصة.'], ['Скільки це?', 'How much is it?', 'C’est combien ?', 'كم ثمنها؟']),
    turn('Twintig euro. Ik ga graag naar Brussel.', 'Waarom?', 'Waarom …?', '\\b(waarom|wat ga je doen)\\b', ['Двадцять євро. Я люблю їздити до Брюсселя.', 'Twenty euros. I like going to Brussels.', 'Vingt euros. J’aime aller à Bruxelles.', 'عشرون يورو. أحب الذهاب إلى بروكسل.'], ['Чому?', 'Why?', 'Pourquoi ?', 'لماذا؟']),
    turn('Mijn zus woont daar. En hoe gaat het met jou?', 'Goed, dank je.', 'Goed, …', '\\b(goed|prima|slecht|moe|gaat|ok|oké)\\b', ['Там живе моя сестра. А як у тебе справи?', 'My sister lives there. And how are you?', 'Ma sœur habite là-bas. Et toi, ça va ?', 'أختي تسكن هناك. وكيف حالك أنت؟'], ['Добре, дякую.', 'Fine, thanks.', 'Bien, merci.', 'بخير، شكراً.'], {intent: 'feeling'})]},
  'comm:questions:10': {level: 'A1.1', topic: 'choices', names: [],
   scene: ['Розмова з одногрупником після заняття.', 'Talking with a classmate after class.', 'Discussion avec un camarade après le cours.', 'حديث مع زميل بعد الدرس.'],
   turns: [
    turn('Ik heb twee boeken voor de les.', 'Welk boek is goed?', 'Welk …?', '\\bwelke?\\b', ['У мене дві книжки для заняття.', 'I have two books for the class.', 'J’ai deux livres pour le cours.', 'لدي كتابان للدرس.'], ['Яка книжка хороша?', 'Which book is good?', 'Quel livre est bon ?', 'أي كتاب جيد؟'], {scene: ['Запитай «welk / welke».', 'Ask with «welk / welke».', 'Pose la question avec « welk / welke ».', 'اسأل باستخدام welk / welke.']}),
    turn('Dit boek. Welke dag heb je les?', 'Op maandag.', 'Op …', '\\b(maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag|elke dag|weekend)\\b', ['Ця книжка. У який день у тебе заняття?', 'This book. Which day do you have class?', 'Ce livre. Quel jour as-tu cours ?', 'هذا الكتاب. في أي يوم لديك درس؟'], ['У понеділок.', 'On Monday.', 'Le lundi.', 'يوم الاثنين.']),
    turn('Welke taal spreek je thuis?', 'Ik spreek Oekraïens.', 'Ik spreek …', '\\b(spreek|oekraïens|oekraiens|russisch|arabisch|engels|frans|nederlands|duits|spaans|pools|turks|italiaans|perzisch|dari|pasjtoe|tigrinya|somalisch)\\b', ['Якою мовою ти говориш удома?', 'Which language do you speak at home?', 'Quelle langue parles-tu à la maison ?', 'بأي لغة تتكلم في البيت؟'], ['Я говорю українською.', 'I speak Ukrainian.', 'Je parle ukrainien.', 'أتكلم الأوكرانية.']),
    turn('Welke bus neem je naar huis?', 'Ik neem bus twaalf.', 'Ik neem …', '\\b(bus|tram|trein|metro|fiets|te voet|nummer|\\d+|één|een|twee|drie|vier|vijf|zes|zeven|acht|negen|tien|elf|twaalf)\\b', ['Яким автобусом ти їдеш додому?', 'Which bus do you take home?', 'Quel bus prends-tu pour rentrer ?', 'أي حافلة تأخذ إلى البيت؟'], ['Я їду автобусом номер дванадцять.', 'I take bus twelve.', 'Je prends le bus douze.', 'آخذ الحافلة رقم اثني عشر.']),
    turn('Welke kleur heeft je fiets?', 'Mijn fiets is blauw.', 'Mijn fiets is …', '\\b(rood|blauw|groen|geel|zwart|wit|grijs|oranje|roze|bruin|paars|geen fiets)\\b', ['Якого кольору твій велосипед?', 'What colour is your bike?', 'De quelle couleur est ton vélo ?', 'ما لون دراجتك؟'], ['Мій велосипед синій.', 'My bike is blue.', 'Mon vélo est bleu.', 'دراجتي زرقاء.'], {negation: true})]},
  'comm:alphabet:0': {level: 'A1.1', topic: 'spelling your name', names: ['anna', 'petrenko'],
   scene: ['Реєстрація в лікаря: назви й продиктуй своє ім’я.', 'Registering at the doctor’s: say and spell your name.', 'Inscription chez le médecin : dis et épelle ton nom.', 'التسجيل عند الطبيب: قل اسمك وتهجّاه.'],
   turns: [
    turn('Goedemorgen! Hoe heet je?', 'Ik heet Anna.', 'Ik heet …', '(^|\\b(hallo|hoi|dag|goedemorgen|goedemiddag|goedenavond) )(ik heet|ik ben|mijn naam is|ik noem me) \\p{L}', ['Доброго ранку! Як тебе звати?', 'Good morning! What is your name?', 'Bonjour ! Comment t’appelles-tu ?', 'صباح الخير! ما اسمك؟'], ['Мене звати Анна.', 'My name is Anna.', 'Je m’appelle Anna.', 'اسمي آنا.'], {short: 'name', intent: 'name'}),
    turn('Hoe spel je je naam?', 'A-N-N-A.', 'A-…', '^(\\p{L}[ -]+){1,}\\p{L}$|\\bbegint met\\b', ['Як пишеться твоє ім’я (по літерах)?', 'How do you spell your name?', 'Comment épelles-tu ton nom ?', 'كيف تتهجّى اسمك؟'], ['А-Н-Н-А.', 'A-N-N-A.', 'A-N-N-A.', 'A-N-N-A.'], {short: 'spelling', intent: 'name'}),
    turn('Begint je naam met een A?', 'Ja, mijn naam begint met een A.', 'Ja, mijn naam begint met …', '\\b(ja|nee|neen|begint met)\\b', ['Твоє ім’я починається на A?', 'Does your name start with an A?', 'Ton nom commence par un A ?', 'هل يبدأ اسمك بحرف A؟'], ['Так, моє ім’я починається на A.', 'Yes, my name starts with an A.', 'Oui, mon nom commence par un A.', 'نعم، يبدأ اسمي بحرف A.'], {short: 'yesno', negation: true, intent: 'name'}),
    turn('Is dat een hoofdletter?', 'Ja, dat is een hoofdletter.', 'Ja, dat is …', '\\b(ja|nee|neen|hoofdletter|kleine letter)\\b', ['Це велика літера?', 'Is that a capital letter?', 'C’est une majuscule ?', 'هل هذا حرف كبير؟'], ['Так, це велика літера.', 'Yes, that is a capital letter.', 'Oui, c’est une majuscule.', 'نعم، هذا حرف كبير.'], {short: 'yesno', negation: true}),
    turn('Schrijf je naam op, alstublieft.', 'Oké. Kunt u dat herhalen?', 'Oké …', '\\b(oké|ok|ja|goed|herhalen|pardon|alstublieft|hier)\\b', ['Запиши своє ім’я, будь ласка.', 'Write down your name, please.', 'Écris ton nom, s’il te plaît.', 'اكتب اسمك من فضلك.'], ['Добре. Можете повторити?', 'Okay. Could you repeat that?', 'D’accord. Pouvez-vous répéter ?', 'حسناً. هل يمكنك أن تكرّر؟'], {negation: true})]}
 };
 for (const d of Object.values(DIALOGS)) d.scene = four(d.scene);
 // The dialogue of a lesson: its own when written, otherwise its chapter's (content.js).
 function dialogFor(lesson) {
  if (!lesson) return null;
  const own = DIALOGS[lesson.id];
  if (own) return {id: lesson.id, own: true, ...own};
  const turns = api.SCENARIOS?.[lesson.chapter];
  return turns ? {id: lesson.chapter, own: false, turns, names: []} : null;
 }
 const words = s => String(s || '').toLowerCase().replace(/[^a-zà-ÿ' ]/g, ' ').split(/\s+/).filter(w => w.length > 1);
 // Words the talk gate checks. Chapter dialogues: coach lines + samples, as before release 291. Lesson dialogues: the words
 // the learner has to SAY (the samples), without proper names and the core function words every A1.1 lesson uses; coach lines
 // come with listen and translation help, so they do not keep a learner out of the conversation.
 const CORE = new Set(['de', 'het', 'een', 'ik', 'je', 'jij', 'is', 'op', 'in', 'en', 'naar', 'met', 'voor', 'van', 'dat', 'dit', 'er', 'hij', 'zij', 'we', 'uw', 'mijn', 'ben', 'bent', 'heb', 'heeft', 'wat', 'hoe', 'waar', 'wie', 'ja', 'nee', 'niet', 'geen', 'oké', 'ok']);
 function dialogWords(lesson) {
  const d = dialogFor(lesson); if (!d) return [];
  if (!d.own) return [...new Set(d.turns.flatMap(t => words(t.q + ' ' + t.sample)))];
  const names = new Set(d.names || []);
  return [...new Set(d.turns.flatMap(t => words(t.sample)))].filter(w => !names.has(w) && !CORE.has(w));
 }
 Object.assign(api, {LESSON_DIALOGS: DIALOGS, dialogFor, dialogWords});
})();
