/* EDU-002 · Dutch for a job: 21 trades (docs/edu-001/EDU-002-BEROEPEN.md). Data only; written for Leren.be.
   A line = «Dutch|uk|en|fr|ar». words: 20 a trade. hear / say: what a colleague or client says, what the learner says.
   react: [said to you, 'fitting answer|odd|odd', key word, translation] · build: [sentence parts, odd word, translation]
   turns / q: like a situation in talk.js · be: [said in Belgium, label, note]. Order = exercise id: add at the END only.
   file / parts: this trade has a second level in its own file, loaded when the trade is opened (EDU-003).
   People and amounts are invented. This is language practice, not safety or medical training. */
(()=>{'use strict';
 const T=(...a)=>a,X=s=>{const [nl,...t]=s.split('|');return {nl,tr:t}},W=s=>s.trim().split('\n').map(x=>X(x.trim())),D=s=>s.trim().split('\n').map(x=>{const a=x.trim().split('|');return [a[0],a.slice(1,5),a[5],a.slice(6)]});
 globalThis.LerenGrammarJobs=[
 {id:'bouw',icon:'👷',file:'./modules/grammar/jobs/bouw.js?v=311',parts:25,nl:'In de bouw',tr:T('Будівельник','Builder','Ouvrier du bâtiment','عامل بناء'),
  words:W(`de werf|будмайданчик|building site|chantier|ورشة البناء
   de ploegbaas|бригадир|foreman|chef d’équipe|رئيس الفريق
   de helm|каска|helmet|casque|خوذة
   de veiligheidsschoenen|захисне взуття|safety shoes|chaussures de sécurité|حذاء السلامة
   de handschoenen|рукавиці|gloves|gants|قفازات
   de ladder|драбина|ladder|échelle|سلّم
   de stelling|риштування|scaffolding|échafaudage|سقالة
   de hamer|молоток|hammer|marteau|مطرقة
   de boormachine|дриль|drill|perceuse|مثقاب
   de schroef|шуруп|screw|vis|برغي
   de spijker|цвях|nail|clou|مسمار
   de waterpas|рівень (інструмент)|spirit level|niveau à bulle|ميزان الماء
   de rolmeter|рулетка|tape measure|mètre ruban|شريط القياس
   de baksteen|цегла|brick|brique|طوبة
   de mortel|будівельний розчин|mortar|mortier|ملاط
   de tegel|плитка|tile|carreau|بلاطة
   de muur|стіна|wall|mur|جدار
   de kruiwagen|тачка|wheelbarrow|brouette|عربة يد
   metselen|мурувати|to lay bricks|maçonner|يبني بالطوب
   meten|міряти|to measure|mesurer|يقيس`),
  hear:W(`Zet je helm op!|Надягни каску!|Put your helmet on!|Mets ton casque !|ضع خوذتك!
   Loop niet onder de last!|Не ходи під вантажем!|Don’t walk under the load!|Ne passe pas sous la charge !|لا تمشِ تحت الحمولة!
   Breng de tegels naar boven.|Занеси плитку нагору.|Take the tiles upstairs.|Monte les carreaux à l’étage.|احمل البلاط إلى الأعلى.
   De muur moet twee meter hoog zijn.|Стіна має бути заввишки два метри.|The wall has to be two metres high.|Le mur doit faire deux mètres de haut.|يجب أن يكون ارتفاع الجدار مترين.`),
  say:W(`Kunt u het tonen?|Можете показати?|Can you show me?|Pouvez-vous me montrer ?|هل يمكنك أن تريني؟
   Ik heb meer mortel nodig.|Мені потрібно більше розчину.|I need more mortar.|J’ai besoin de plus de mortier.|أحتاج إلى مزيد من الملاط.
   De ladder is kapot.|Драбина зламана.|The ladder is broken.|L’échelle est cassée.|السلّم مكسور.
   Het werk is klaar.|Роботу закінчено.|The work is finished.|Le travail est terminé.|انتهى العمل.`),
  react:[['Waarom draag je geen helm?','Sorry, ik zet hem meteen op.|Ja, ik heb honger.|Omdat de muur wit is.','helm',T('Чому ти без каски?','Why aren’t you wearing a helmet?','Pourquoi ne portes-tu pas de casque ?','لماذا لا تلبس الخوذة؟')],
   ['Is de muur recht?','Ik controleer het met de waterpas.|Ja, ik ga rechtdoor.|Nee, de muur is thuis.','recht',T('Стіна рівна?','Is the wall straight?','Le mur est droit ?','هل الجدار مستقيم؟')],
   ['Hoeveel stenen heb je nodig?','Ongeveer honderd.|Om tien uur.|Van beton.','hoeveel',T('Скільки цегли тобі потрібно?','How many bricks do you need?','De combien de briques as-tu besoin ?','كم طوبة تحتاج؟')]],
  build:[['S:ik|V:draag|T:altijd|O:een helm.','draagt',T('Я завжди ношу каску.','I always wear a helmet.','Je porte toujours un casque.','ألبس الخوذة دائمًا.')],
   ['S:wij|V:moeten|T:vandaag|O:de muur|E:metselen.','moet',T('Ми маємо сьогодні змурувати стіну.','We have to build the wall today.','Nous devons maçonner le mur aujourd’hui.','يجب أن نبني الجدار اليوم.')],
   ['V:ligt|S:de boormachine|P:in de container?','liggen',T('Дриль лежить у контейнері?','Is the drill in the container?','La perceuse est dans le conteneur ?','هل المثقاب في الحاوية؟')]],
  turns:D(`Goedemorgen! Ben jij de nieuwe metselaar?|Доброго ранку! Ти новий муляр?|Good morning! Are you the new bricklayer?|Bonjour ! Tu es le nouveau maçon ?|صباح الخير! هل أنت البنّاء الجديد؟|Ja, ik begin vandaag.|Так, я починаю сьогодні.|Yes, I start today.|Oui, je commence aujourd’hui.|نعم، أبدأ اليوم.
   Heb je je veiligheidsschoenen bij je?|Захисне взуття з тобою?|Do you have your safety shoes with you?|Tu as tes chaussures de sécurité ?|هل معك حذاء السلامة؟|Ja, maar ik heb geen helm.|Так, але я не маю каски.|Yes, but I have no helmet.|Oui, mais je n’ai pas de casque.|نعم، لكن ليس عندي خوذة.
   Geen probleem, in de container liggen helmen.|Не біда, каски лежать у контейнері.|No problem, there are helmets in the container.|Pas de problème, il y a des casques dans le conteneur.|لا مشكلة، توجد خوذات في الحاوية.|Dank je. Waar moet ik beginnen?|Дякую. З чого мені почати?|Thanks. Where should I start?|Merci. Par où dois-je commencer ?|شكرًا. من أين أبدأ؟
   Begin met deze muur. Mark helpt je.|Почни із цієї стіни. Марк тобі допоможе.|Start with this wall. Mark will help you.|Commence par ce mur. Mark va t’aider.|ابدأ بهذا الجدار. مارك سيساعدك.|Hoe hoog moet de muur zijn?|Якої висоти має бути стіна?|How high should the wall be?|Quelle hauteur doit avoir le mur ?|كم يجب أن يكون ارتفاع الجدار؟
   Twee meter. De pauze is om tien uur.|Два метри. Перерва о десятій.|Two metres. The break is at ten.|Deux mètres. La pause est à dix heures.|متران. الاستراحة في العاشرة.|Goed, ik begin meteen.|Добре, починаю одразу.|Good, I’ll start right away.|D’accord, je commence tout de suite.|حسنًا، أبدأ فورًا.`),
  q:[['Wat heeft de metselaar niet?',T('Чого муляр не має?','What does the bricklayer not have?','Qu’est-ce que le maçon n’a pas ?','ما الذي ليس عند البنّاء؟'),'Een helm.|Veiligheidsschoenen.|Werk.'],['Hoe laat is de pauze?',T('О котрій перерва?','What time is the break?','À quelle heure est la pause ?','متى الاستراحة؟'),'Om tien uur.|Om twee uur.|Om twaalf uur.']],
  be:['Tot morgen op de werf!','standard',T('У Бельгії будмайданчик — «de werf», а начальник групи — «de ploegbaas». У Нідерландах частіше почуєш «de bouwplaats» і «de voorman».','In Belgium a building site is “de werf” and the head of the team “de ploegbaas”. In the Netherlands you will more often hear “de bouwplaats” and “de voorman”.','En Belgique, le chantier s’appelle « de werf » et le chef d’équipe « de ploegbaas ». Aux Pays-Bas, on entend plutôt « de bouwplaats » et « de voorman ».','في بلجيكا ورشة البناء هي «de werf» ورئيس الفريق «de ploegbaas». في هولندا تسمع أكثر «de bouwplaats» و«de voorman».')]},

 {id:'kapper',icon:'💇',file:'./modules/grammar/jobs/kapper.js?v=311',parts:25,nl:'Bij de kapper',tr:T('Перукар','Hairdresser','Coiffeur, coiffeuse','حلاق'),
  words:W(`het haar|волосся|hair|cheveux|شعر
   de schaar|ножиці|scissors|ciseaux|مقص
   de kam|гребінець|comb|peigne|مشط
   de borstel|щітка|brush|brosse|فرشاة
   de haardroger|фен|hairdryer|sèche-cheveux|مجفف الشعر
   de tondeuse|машинка для стрижки|clippers|tondeuse|ماكينة الحلاقة
   de spiegel|дзеркало|mirror|miroir|مرآة
   de wasbak|мийка|washbasin|lavabo|حوض الغسل
   de handdoek|рушник|towel|serviette|منشفة
   de klant|клієнт|customer|client|زبون
   de afspraak|запис на візит|appointment|rendez-vous|موعد
   de pony|чубчик|fringe|frange|غرّة
   de baard|борода|beard|barbe|لحية
   de kleur|колір|colour|couleur|لون
   de krullen|кучері|curls|boucles|تجاعيد الشعر
   de punten|кінчики|ends|pointes|أطراف الشعر
   knippen|стригти|to cut|couper|يقصّ
   wassen|мити|to wash|laver|يغسل
   verven|фарбувати|to dye|teindre|يصبغ
   föhnen|сушити феном|to blow-dry|sécher|يجفف`),
  hear:W(`Alleen de punten, alstublieft.|Лише кінчики, будь ласка.|Just the ends, please.|Juste les pointes, s’il vous plaît.|الأطراف فقط من فضلك.
   Niet te kort, alstublieft.|Не надто коротко, будь ласка.|Not too short, please.|Pas trop court, s’il vous plaît.|ليس قصيرًا جدًا من فضلك.
   Kan ik morgen langskomen?|Чи можна мені прийти завтра?|Can I come by tomorrow?|Je peux passer demain ?|هل يمكنني المجيء غدًا؟
   Hoeveel kost knippen en verven?|Скільки коштує стрижка з фарбуванням?|How much is a cut and colour?|Combien coûtent la coupe et la couleur ?|كم ثمن القص والصبغ؟`),
  say:W(`Hebt u een afspraak?|Ви записані?|Do you have an appointment?|Avez-vous rendez-vous ?|هل عندك موعد؟
   Hoe kort mag het zijn?|Наскільки коротко стригти?|How short would you like it?|Quelle longueur souhaitez-vous ?|كم تريده قصيرًا؟
   Is het water te warm?|Вода не надто гаряча?|Is the water too hot?|L’eau est trop chaude ?|هل الماء ساخن جدًا؟
   Neemt u even plaats.|Сідайте, будь ласка.|Please take a seat.|Installez-vous, je vous en prie.|تفضل بالجلوس.`),
  react:[['Kunt u mijn pony knippen?','Natuurlijk, hoe kort mag het zijn?|Nee, hij is in de tuin.|Ja, hij eet graag gras.','pony',T('Можете підстригти мені чубчик? (Pony — це ще й поні!)','Can you cut my fringe? (A pony is also a small horse!)','Pouvez-vous couper ma frange ? (Un pony, c’est aussi un poney !)','هل يمكنك قص غرّتي؟ (‏pony تعني أيضًا حصانًا صغيرًا!)')],
   ['Het water is te heet!','Sorry, ik maak het kouder.|Graag gedaan!|Dank u, u ook.','te heet',T('Вода надто гаряча!','The water is too hot!','L’eau est trop chaude !','الماء ساخن جدًا!')],
   ['Kan ik met de kaart betalen?','Ja, met Bancontact.|Ja, het haar is kort.|Nee, morgen is het maandag.','betalen',T('Можна заплатити карткою?','Can I pay by card?','Je peux payer par carte ?','هل يمكنني الدفع بالبطاقة؟')]],
  build:[['T:eerst|V:was|S:ik|O:uw haar.','wast',T('Спочатку я помию Вам волосся.','First I’ll wash your hair.','D’abord, je vous lave les cheveux.','أولًا أغسل شعرك.')],
   ['S:wij|V:kunnen|T:morgen|O:uw haar|E:verven.','kan',T('Ми можемо пофарбувати Вам волосся завтра.','We can dye your hair tomorrow.','Nous pouvons teindre vos cheveux demain.','يمكننا صبغ شعرك غدًا.')],
   ['V:hebt|S:u|T:vandaag|O:een afspraak?','heb',T('Ви записані на сьогодні?','Do you have an appointment today?','Avez-vous rendez-vous aujourd’hui ?','هل عندك موعد اليوم؟')]],
  turns:D(`Dag, ik heb een afspraak om twee uur.|Вітаю, я записана на другу годину.|Hello, I have an appointment at two.|Bonjour, j’ai rendez-vous à deux heures.|مرحبًا، عندي موعد في الثانية.|Dag mevrouw, neemt u even plaats.|Вітаю, пані, сідайте, будь ласка.|Hello madam, please take a seat.|Bonjour madame, installez-vous.|مرحبًا سيدتي، تفضلي بالجلوس.
   Dank u. Mijn haar is te lang.|Дякую. Моє волосся задовге.|Thank you. My hair is too long.|Merci. Mes cheveux sont trop longs.|شكرًا. شعري طويل جدًا.|Hoe kort mag het zijn?|Наскільки коротко стригти?|How short would you like it?|Quelle longueur souhaitez-vous ?|كم تريدينه قصيرًا؟
   Tot op mijn schouders, alstublieft.|До плечей, будь ласка.|Down to my shoulders, please.|Jusqu’aux épaules, s’il vous plaît.|حتى كتفيّ من فضلك.|Goed. Ik was eerst uw haar.|Добре. Спершу я помию Вам волосся.|Good. I’ll wash your hair first.|D’accord. Je vous lave d’abord les cheveux.|حسنًا. أغسل شعرك أولًا.
   Het water is een beetje te warm.|Вода трохи загаряча.|The water is a little too hot.|L’eau est un peu trop chaude.|الماء ساخن قليلًا.|Sorry! Is het zo beter?|Перепрошую! Так краще?|Sorry! Is this better?|Pardon ! C’est mieux comme ça ?|آسف! هل هذا أفضل؟
   Ja, perfect. Hoeveel kost het?|Так, чудово. Скільки це коштує?|Yes, perfect. How much is it?|Oui, parfait. Ça coûte combien ?|نعم، ممتاز. كم الثمن؟|Dat is dertig euro, alstublieft.|З Вас тридцять євро, будь ласка.|That’s thirty euros, please.|Ça fait trente euros, s’il vous plaît.|ثلاثون يورو من فضلك.`),
  q:[['Hoe lang wordt het haar?',T('Якої довжини буде волосся?','How long will the hair be?','Quelle sera la longueur des cheveux ?','كم سيكون طول الشعر؟'),'Tot op de schouders.|Heel kort.|Tot op de rug.'],['Hoeveel betaalt de klant?',T('Скільки платить клієнтка?','How much does the customer pay?','Combien paie la cliente ?','كم تدفع الزبونة؟'),'Dertig euro.|Dertien euro.|Twee euro.']],
  be:['Ik ga naar de coiffeur.','spoken',T('У Фландрії часто кажуть «de coiffeur». Стандартно: «de kapper», а жінка — «de kapster».','In Flanders people often say “de coiffeur”. Standard: “de kapper”, or “de kapster” for a woman.','En Flandre, on dit souvent « de coiffeur ». Standard : « de kapper », ou « de kapster » pour une femme.','في فلاندرز يقولون كثيرًا «de coiffeur». الفصيح: «de kapper» وللمرأة «de kapster».')]},

 {id:'kok',icon:'🧑‍🍳',file:'./modules/grammar/jobs/kok.js?v=311',parts:25,nl:'In de keuken',tr:T('Кухар','Cook','Cuisinier, cuisinière','طبّاخ'),
  words:W(`het mes|ніж|knife|couteau|سكين
   de snijplank|дошка для нарізання|chopping board|planche à découper|لوح التقطيع
   de pan|сковорода|pan|poêle|مقلاة
   de pot|каструля|pot|casserole|قدر
   de oven|духовка|oven|four|فرن
   het fornuis|плита|cooker|cuisinière|موقد
   de koelkast|холодильник|fridge|frigo|ثلاجة
   de diepvries|морозильник|freezer|congélateur|مجمّد
   de afwas|брудний посуд|washing-up|vaisselle|غسل الصحون
   het bord|тарілка|plate|assiette|صحن
   de bestelling|замовлення|order|commande|طلب
   het zout|сіль|salt|sel|ملح
   de olie|олія|oil|huile|زيت
   de ui|цибуля|onion|oignon|بصلة
   de aardappel|картопля|potato|pomme de terre|بطاطا
   het vlees|м’ясо|meat|viande|لحم
   snijden|різати|to cut|couper|يقطّع
   bakken|смажити, пекти|to fry, to bake|frire, cuire au four|يقلي، يخبز
   koken|варити|to boil, to cook|cuire|يطبخ
   proeven|куштувати|to taste|goûter|يتذوق`),
  hear:W(`Achter je, heet!|Позаду тебе, гаряче!|Behind you, hot!|Derrière toi, c’est chaud !|خلفك، ساخن!
   Twee keer de dagsoep!|Два супи дня!|Two soups of the day!|Deux soupes du jour !|طبقان من حساء اليوم!
   Snijd de uien fijn.|Наріж цибулю дрібно.|Chop the onions finely.|Coupe les oignons finement.|قطّع البصل ناعمًا.
   Is tafel vijf klaar?|П’ятий столик готовий?|Is table five ready?|La table cinq est prête ?|هل طلب الطاولة خمسة جاهز؟`),
  say:W(`Nog twee minuten!|Ще дві хвилини!|Two more minutes!|Encore deux minutes !|دقيقتان بعد!
   De bestelling is klaar.|Замовлення готове.|The order is ready.|La commande est prête.|الطلب جاهز.
   Zitten er noten in?|Там є горіхи?|Are there nuts in it?|Il y a des noix dedans ?|هل فيه مكسرات؟
   Wij hebben geen vis meer.|Риби більше немає.|We have no more fish.|Nous n’avons plus de poisson.|لم يعد عندنا سمك.`),
  react:[['Hoelang duurt het nog?','Nog vijf minuten.|Twee kilo.|Aan tafel drie.','hoelang',T('Скільки ще чекати?','How much longer will it take?','Ça prend encore combien de temps ?','كم من الوقت بعد؟')],
   ['De gast is allergisch voor melk.','Dan gebruik ik geen boter.|Dan neem ik extra room.|Dan is hij te laat.','allergisch',T('У гостя алергія на молоко.','The guest is allergic to milk.','Le client est allergique au lait.','الضيف عنده حساسية من الحليب.')],
   ['Waar ligt het mes?','Naast de snijplank.|Om zes uur.|Met olie.','waar',T('Де лежить ніж?','Where is the knife?','Où est le couteau ?','أين السكين؟')]],
  build:[['S:ik|V:snijd|T:eerst|O:de uien.','snijdt',T('Спершу я наріжу цибулю.','First I’ll chop the onions.','Je coupe d’abord les oignons.','أقطّع البصل أولًا.')],
   ['S:jij|V:moet|O:het vlees|P:in de koelkast|E:zetten.','moeten',T('Ти маєш поставити м’ясо в холодильник.','You have to put the meat in the fridge.','Tu dois mettre la viande au frigo.','يجب أن تضع اللحم في الثلاجة.')],
   ['V:zijn|S:de borden|A:schoon?','is',T('Тарілки чисті?','Are the plates clean?','Les assiettes sont propres ?','هل الصحون نظيفة؟')]],
  turns:D(`We hebben vanavond veertig gasten.|Сьогодні ввечері в нас сорок гостей.|We have forty guests this evening.|Nous avons quarante clients ce soir.|عندنا أربعون ضيفًا الليلة.|Oké, waar moet ik beginnen?|Гаразд, з чого мені почати?|Okay, where should I start?|D’accord, par où dois-je commencer ?|حسنًا، من أين أبدأ؟
   Snijd eerst de groenten.|Спершу наріж овочі.|Chop the vegetables first.|Coupe d’abord les légumes.|قطّع الخضار أولًا.|Goed. En daarna?|Добре. А потім?|Good. And then?|Bien. Et ensuite ?|حسنًا. وبعد ذلك؟
   Daarna maak je de soep.|Потім готуєш суп.|Then you make the soup.|Ensuite, tu fais la soupe.|بعد ذلك تحضّر الحساء.|Hoeveel liter heb je nodig?|Скільки літрів тобі потрібно?|How many litres do you need?|Il te faut combien de litres ?|كم لترًا تحتاج؟
   Tien liter. En zonder noten!|Десять літрів. І без горіхів!|Ten litres. And no nuts!|Dix litres. Et sans noix !|عشرة لترات. وبدون مكسرات!|Heeft er iemand een allergie?|У когось алергія?|Does someone have an allergy?|Quelqu’un a une allergie ?|هل عند أحد حساسية؟
   Ja, een gast aan tafel drie.|Так, у гостя за третім столиком.|Yes, a guest at table three.|Oui, un client à la table trois.|نعم، ضيف على الطاولة ثلاثة.|Goed, ik let op.|Добре, я буду уважним.|Good, I’ll be careful.|D’accord, je fais attention.|حسنًا، سأنتبه.`),
  q:[['Hoeveel gasten komen er?',T('Скільки прийде гостей?','How many guests are coming?','Combien de clients viennent ?','كم ضيفًا سيأتي؟'),'Veertig.|Veertien.|Vier.'],['Wat mag niet in de soep?',T('Чого не можна класти в суп?','What must not go in the soup?','Qu’est-ce qu’on ne peut pas mettre dans la soupe ?','ما الذي لا يجوز وضعه في الحساء؟'),'Noten.|Groenten.|Water.']],
  be:['Zet het in de frigo.','spoken',T('У Бельгії холодильник усі називають «de frigo». Стандартно: «de koelkast».','In Belgium everyone calls the fridge “de frigo”. Standard: “de koelkast”.','En Belgique, tout le monde dit « de frigo ». Standard : « de koelkast ».','في بلجيكا يسمي الجميع الثلاجة «de frigo». الفصيح: «de koelkast».')]},

 {id:'poets',icon:'🧽',file:'./modules/grammar/jobs/poets.js?v=311',parts:25,nl:'Schoonmaken',tr:T('Прибирання','Cleaner','Nettoyage','عامل تنظيف'),
  words:W(`de emmer|відро|bucket|seau|دلو
   de dweil|ганчірка для підлоги|floor cloth|serpillière|ممسحة
   de stofzuiger|пилосос|vacuum cleaner|aspirateur|مكنسة كهربائية
   de spons|губка|sponge|éponge|إسفنجة
   het doekje|серветка для прибирання|cloth|chiffon|قطعة قماش
   het schoonmaakmiddel|мийний засіб|cleaning product|produit de nettoyage|مادة التنظيف
   het raam|вікно|window|fenêtre|نافذة
   de vloer|підлога|floor|sol|أرضية
   het toilet|туалет|toilet|toilettes|مرحاض
   de badkamer|ванна кімната|bathroom|salle de bains|حمّام
   de vuilniszak|мішок для сміття|bin bag|sac-poubelle|كيس القمامة
   het stof|пил|dust|poussière|غبار
   de vlek|пляма|stain|tache|بقعة
   de was|прання|laundry|lessive|غسيل
   het strijkijzer|праска|iron|fer à repasser|مكواة
   de sleutel|ключ|key|clé|مفتاح
   poetsen|прибирати, чистити|to clean|nettoyer|ينظّف
   dweilen|мити підлогу|to mop|passer la serpillière|يمسح الأرض
   strijken|прасувати|to iron|repasser|يكوي
   stofzuigen|пилососити|to vacuum|passer l’aspirateur|ينظّف بالمكنسة الكهربائية`),
  hear:W(`Kunt u vandaag de ramen doen?|Можете сьогодні помити вікна?|Can you do the windows today?|Pouvez-vous faire les fenêtres aujourd’hui ?|هل يمكنك تنظيف النوافذ اليوم؟
   Gebruik dit product niet op hout.|Не використовуйте цей засіб на дереві.|Don’t use this product on wood.|N’utilisez pas ce produit sur le bois.|لا تستعمل هذا المنتج على الخشب.
   De stofzuiger staat in de kast.|Пилосос стоїть у шафі.|The vacuum cleaner is in the cupboard.|L’aspirateur est dans le placard.|المكنسة الكهربائية في الخزانة.
   Vergeet het toilet niet.|Не забудьте про туалет.|Don’t forget the toilet.|N’oubliez pas les toilettes.|لا تنسَ المرحاض.`),
  say:W(`Waar staat het schoonmaakmiddel?|Де стоїть мийний засіб?|Where is the cleaning product?|Où est le produit de nettoyage ?|أين مادة التنظيف؟
   Pas op, de vloer is nat.|Обережно, підлога мокра.|Careful, the floor is wet.|Attention, le sol est mouillé.|انتبه، الأرض مبللة.
   Ik heb nieuwe vuilniszakken nodig.|Мені потрібні нові мішки для сміття.|I need new bin bags.|J’ai besoin de nouveaux sacs-poubelle.|أحتاج إلى أكياس قمامة جديدة.
   De badkamer is klaar.|Ванна кімната готова.|The bathroom is done.|La salle de bains est terminée.|الحمّام جاهز.`),
  react:[['Kunt u ook strijken?','Ja, waar staat het strijkijzer?|Ja, de vloer is nat.|Nee, het is maandag.','strijken',T('Ви можете ще й попрасувати?','Can you iron as well?','Vous pouvez aussi repasser ?','هل يمكنك الكي أيضًا؟')],
   ['Er zit een vlek op het tapijt.','Ik maak het meteen schoon.|Ik neem de trein.|Dat smaakt lekker.','vlek',T('На килимі пляма.','There is a stain on the carpet.','Il y a une tache sur le tapis.','توجد بقعة على السجادة.')],
   ['Hoe laat komt u volgende week?','Om negen uur, zoals altijd.|Negen euro per uur.|Met de emmer.','hoe laat',T('О котрій Ви прийдете наступного тижня?','What time will you come next week?','À quelle heure venez-vous la semaine prochaine ?','في أي ساعة تأتي الأسبوع القادم؟')]],
  build:[['S:ik|V:poets|T:eerst|O:de keuken.','poetst',T('Спершу я приберу кухню.','First I’ll clean the kitchen.','Je nettoie d’abord la cuisine.','أنظّف المطبخ أولًا.')],
   ['S:ik|V:kom|T:volgende week|E:terug.','komt',T('Я повернуся наступного тижня.','I’ll come back next week.','Je reviens la semaine prochaine.','أعود الأسبوع القادم.')],
   ['V:mag|S:ik|O:dit product|E:gebruiken?','mogen',T('Чи можна мені використати цей засіб?','May I use this product?','Je peux utiliser ce produit ?','هل يمكنني استعمال هذا المنتج؟')]],
  turns:D(`Welkom! Dit is uw eerste keer hier, hè?|Вітаю! Ви тут уперше, так?|Welcome! It’s your first time here, isn’t it?|Bienvenue ! C’est votre première fois ici, non ?|أهلًا! هذه أول مرة لك هنا، أليس كذلك؟|Ja. Waar mag ik beginnen?|Так. З чого мені почати?|Yes. Where may I start?|Oui. Par où puis-je commencer ?|نعم. من أين أبدأ؟
   Begin maar in de keuken.|Почніть із кухні.|You can start in the kitchen.|Commencez par la cuisine.|ابدأ بالمطبخ.|Goed. Waar staat de emmer?|Добре. Де стоїть відро?|Good. Where is the bucket?|Bien. Où est le seau ?|حسنًا. أين الدلو؟
   In de gang, naast de stofzuiger.|У коридорі, біля пилососа.|In the hall, next to the vacuum cleaner.|Dans le couloir, à côté de l’aspirateur.|في الممر، بجانب المكنسة الكهربائية.|Moet ik ook de ramen doen?|Вікна теж мити?|Should I do the windows too?|Je dois aussi faire les fenêtres ?|هل أنظّف النوافذ أيضًا؟
   Nee, vandaag niet. Wel de badkamer.|Ні, сьогодні не треба. А ванну — так.|No, not today. But the bathroom, yes.|Non, pas aujourd’hui. Mais la salle de bains, oui.|لا، ليس اليوم. لكن الحمّام نعم.|Goed. Ik werk tot twaalf uur.|Добре. Я працюю до дванадцятої.|Good. I work until twelve.|Bien. Je travaille jusqu’à midi.|حسنًا. أعمل حتى الثانية عشرة.
   Prima! Wilt u eerst een koffie?|Чудово! Може, спершу кави?|Great! Would you like a coffee first?|Parfait ! Vous voulez d’abord un café ?|ممتاز! هل تريد قهوة أولًا؟|Ja, graag. Dank u wel.|Так, із задоволенням. Дякую.|Yes, please. Thank you.|Oui, volontiers. Merci.|نعم، بكل سرور. شكرًا.`),
  q:[['Waar staat de emmer?',T('Де стоїть відро?','Where is the bucket?','Où est le seau ?','أين الدلو؟'),'Naast de stofzuiger.|In de badkamer.|Naast het raam.'],['Wat is vandaag niet nodig?',T('Чого сьогодні робити не треба?','What is not needed today?','Qu’est-ce qui n’est pas nécessaire aujourd’hui ?','ما الذي لا يلزم اليوم؟'),'De ramen doen.|De badkamer poetsen.|De keuken poetsen.']],
  be:['Ik kuis de keuken.','spoken',T('У Фландрії прибирати — часто «kuisen». Стандартно: «poetsen» або «schoonmaken». Чимало хто працює через систему «dienstencheques».','In Flanders cleaning is often “kuisen”. Standard: “poetsen” or “schoonmaken”. Many people work through the “dienstencheques” (service voucher) system.','En Flandre, nettoyer se dit souvent « kuisen ». Standard : « poetsen » ou « schoonmaken ». Beaucoup travaillent avec les « dienstencheques » (titres-services).','في فلاندرز يقولون كثيرًا «kuisen» للتنظيف. الفصيح: «poetsen» أو «schoonmaken». ويعمل كثيرون بنظام «dienstencheques» (شيكات الخدمات).')]},

 {id:'magazijn',icon:'📦',file:'./modules/grammar/jobs/magazijn.js?v=311',parts:25,nl:'In het magazijn',tr:T('Працівник складу','Warehouse worker','Magasinier','عامل مستودع'),
  words:W(`het magazijn|склад|warehouse|entrepôt|مستودع
   de heftruck|вилковий навантажувач|forklift|chariot élévateur|رافعة شوكية
   de pallet|палета|pallet|palette|منصة نقالة
   de transpallet|візок для палет|pallet truck|transpalette|عربة المنصات
   de doos|коробка|box|carton|صندوق
   het rek|стелаж|rack|rayonnage|رف
   de levering|поставка|delivery|livraison|توريد
   de bestelling|замовлення|order|commande|طلبية
   het etiket|етикетка|label|étiquette|ملصق
   de barcode|штрихкод|barcode|code-barres|رمز شريطي
   de scanner|сканер|scanner|scanner|ماسح ضوئي
   het plakband|клейка стрічка|sticky tape|ruban adhésif|شريط لاصق
   de vrachtwagen|вантажівка|lorry|camion|شاحنة
   de laadkade|вантажна рампа|loading dock|quai de chargement|رصيف التحميل
   het fluohesje|світловідбивний жилет|hi-vis vest|gilet fluo|سترة عاكسة
   de shift|зміна|shift|poste, équipe|نوبة عمل
   laden|завантажувати|to load|charger|يحمّل
   lossen|розвантажувати|to unload|décharger|يفرّغ
   inpakken|пакувати|to pack|emballer|يغلّف
   tellen|рахувати|to count|compter|يعدّ`),
  hear:W(`Pas op voor de heftruck!|Обережно, навантажувач!|Watch out for the forklift!|Attention au chariot élévateur !|انتبه للرافعة!
   Zet deze doos op het rek.|Постав цю коробку на стелаж.|Put this box on the rack.|Mets ce carton sur le rayonnage.|ضع هذا الصندوق على الرف.
   Er ontbreken twee dozen.|Бракує двох коробок.|Two boxes are missing.|Il manque deux cartons.|ينقص صندوقان.
   De vrachtwagen komt om zes uur.|Вантажівка приїде о шостій.|The lorry is coming at six.|Le camion arrive à six heures.|تصل الشاحنة في السادسة.`),
  say:W(`Waar moet deze pallet naartoe?|Куди везти цю палету?|Where does this pallet go?|Où va cette palette ?|إلى أين تذهب هذه المنصة؟
   De scanner werkt niet.|Сканер не працює.|The scanner isn’t working.|Le scanner ne marche pas.|الماسح لا يعمل.
   Deze doos is te zwaar voor mij.|Ця коробка для мене заважка.|This box is too heavy for me.|Ce carton est trop lourd pour moi.|هذا الصندوق ثقيل جدًا عليّ.
   Ik heb deze week de vroege shift.|Цього тижня в мене рання зміна.|I have the early shift this week.|Je suis du matin cette semaine.|عندي النوبة الصباحية هذا الأسبوع.`),
  react:[['Hoeveel dozen tel je?','Vierentwintig.|Om vier uur.|Aan de linkerkant.','hoeveel',T('Скільки коробок ти нарахував?','How many boxes do you count?','Tu comptes combien de cartons ?','كم صندوقًا تعدّ؟')],
   ['Is de vrachtwagen al leeg?','Nee, we zijn nog bezig.|Ja, hij is rood.|Nee, ik neem de bus.','leeg',T('Вантажівка вже порожня?','Is the lorry empty yet?','Le camion est déjà vide ?','هل الشاحنة فارغة؟')],
   ['Kan jij zaterdag werken?','Ja, tot hoe laat?|Ja, het was zaterdag.|Nee, het rek is vol.','zaterdag',T('Ти можеш працювати в суботу?','Can you work on Saturday?','Tu peux travailler samedi ?','هل يمكنك العمل يوم السبت؟')]],
  build:[['S:de vrachtwagen|V:staat|T:nu|P:aan de laadkade.','staan',T('Вантажівка зараз стоїть біля рампи.','The lorry is at the loading dock now.','Le camion est maintenant au quai de chargement.','الشاحنة الآن عند رصيف التحميل.')],
   ['S:wij|V:moeten|T:vandaag|O:veertig dozen|E:inpakken.','moet',T('Ми маємо сьогодні спакувати сорок коробок.','We have to pack forty boxes today.','Nous devons emballer quarante cartons aujourd’hui.','يجب أن نغلّف أربعين صندوقًا اليوم.')],
   ['P:naast het rek|V:ligt|S:een lege doos.','liggen',T('Біля стелажа лежить порожня коробка.','There is an empty box next to the rack.','Il y a un carton vide à côté du rayonnage.','يوجد صندوق فارغ بجانب الرف.')]],
  turns:D(`Dag! Is dit jouw eerste dag?|Привіт! Це твій перший день?|Hi! Is this your first day?|Salut ! C’est ton premier jour ?|مرحبًا! هل هذا يومك الأول؟|Ja, ik kom van het uitzendkantoor.|Так, я від агенції зайнятості.|Yes, I’m from the temp agency.|Oui, je viens de l’agence d’intérim.|نعم، أنا من مكتب العمل المؤقت.
   Welkom! Hier is je fluohesje.|Вітаю! Ось твій жилет.|Welcome! Here is your hi-vis vest.|Bienvenue ! Voici ton gilet fluo.|أهلًا! هذه سترتك العاكسة.|Dank je. Wat moet ik doen?|Дякую. Що мені робити?|Thanks. What should I do?|Merci. Qu’est-ce que je dois faire ?|شكرًا. ماذا أفعل؟
   Je scant de dozen en zet ze op de pallet.|Скануєш коробки й ставиш їх на палету.|You scan the boxes and put them on the pallet.|Tu scannes les cartons et tu les mets sur la palette.|تمسح الصناديق وتضعها على المنصة.|Hoeveel dozen per pallet?|Скільки коробок на палету?|How many boxes per pallet?|Combien de cartons par palette ?|كم صندوقًا على كل منصة؟
   Dertig. En til niet te zwaar!|Тридцять. І не піднімай заважкого!|Thirty. And don’t lift too much!|Trente. Et ne porte pas trop lourd !|ثلاثون. ولا ترفع أشياء ثقيلة جدًا!|Goed. Waar staat de transpallet?|Добре. Де стоїть візок для палет?|Good. Where is the pallet truck?|Bien. Où est le transpalette ?|حسنًا. أين عربة المنصات؟
   Daar, naast de deur.|Там, біля дверей.|Over there, next to the door.|Là-bas, à côté de la porte.|هناك، بجانب الباب.|Oké, ik begin meteen.|Гаразд, починаю одразу.|Okay, I’ll start right away.|D’accord, je commence tout de suite.|حسنًا، أبدأ فورًا.`),
  q:[['Hoeveel dozen passen op een pallet?',T('Скільки коробок уміщається на палеті?','How many boxes fit on a pallet?','Combien de cartons tiennent sur une palette ?','كم صندوقًا تتسع له المنصة؟'),'Dertig.|Dertien.|Drie.'],['Waar staat de transpallet?',T('Де стоїть візок для палет?','Where is the pallet truck?','Où est le transpalette ?','أين عربة المنصات؟'),'Naast de deur.|Naast het rek.|In de vrachtwagen.']],
  be:['Ik werk via interim.','spoken',T('У Бельгії про тимчасову роботу кажуть «interim» і «het interimkantoor». Стандартно: «uitzendwerk», «het uitzendkantoor».','In Belgium temporary work is called “interim”, the agency “het interimkantoor”. Standard: “uitzendwerk”, “het uitzendkantoor”.','En Belgique, on dit « interim » et « het interimkantoor ». Standard : « uitzendwerk », « het uitzendkantoor ».','في بلجيكا يقال للعمل المؤقت «interim» وللمكتب «het interimkantoor». الفصيح: «uitzendwerk» و«het uitzendkantoor».')]},

 {id:'zorg',icon:'🩺',file:'./modules/grammar/jobs/zorg.js?v=311',parts:25,nl:'In de zorg',tr:T('Догляд за людьми','Care worker','Aide-soignant(e)','عامل رعاية'),
  words:W(`de bewoner|мешканець|resident|résident|مقيم
   de patiënt|пацієнт|patient|patient|مريض
   de verpleegkundige|медсестра, медбрат|nurse|infirmier, infirmière|ممرض، ممرضة
   het bed|ліжко|bed|lit|سرير
   de rolstoel|інвалідний візок|wheelchair|fauteuil roulant|كرسي متحرك
   de rollator|ходунки на колесах|walker|déambulateur|مشّاية
   het kussen|подушка|pillow|oreiller|وسادة
   de deken|ковдра|blanket|couverture|بطانية
   de medicatie|ліки|medication|médicaments|أدوية
   de bloeddruk|тиск|blood pressure|tension|ضغط الدم
   de koorts|температура, гарячка|fever|fièvre|حمّى
   de pijn|біль|pain|douleur|ألم
   de wond|рана|wound|plaie|جرح
   het verband|пов’язка|bandage|bandage|ضمادة
   de maaltijd|прийом їжі|meal|repas|وجبة
   de bel|дзвінок|bell|sonnette|جرس
   wassen|мити|to wash|laver|يغسل
   aankleden|одягати|to dress|habiller|يُلبس
   helpen|допомагати|to help|aider|يساعد
   opstaan|вставати|to get up|se lever|ينهض`),
  hear:W(`Ik heb pijn aan mijn rug.|У мене болить спина.|My back hurts.|J’ai mal au dos.|ظهري يؤلمني.
   Kunt u mij helpen opstaan?|Допоможете мені встати?|Can you help me get up?|Pouvez-vous m’aider à me lever ?|هل يمكنك مساعدتي على النهوض؟
   Ik wil naar het toilet.|Я хочу в туалет.|I want to go to the toilet.|Je voudrais aller aux toilettes.|أريد الذهاب إلى المرحاض.
   Kamer twaalf heeft gebeld.|Дзвонили з дванадцятої кімнати.|Room twelve has rung.|La chambre douze a sonné.|الغرفة اثنتا عشرة اتصلت.`),
  say:W(`Hebt u goed geslapen?|Ви добре спали?|Did you sleep well?|Avez-vous bien dormi ?|هل نمت جيدًا؟
   Ik help u met aankleden.|Я допоможу Вам одягнутися.|I’ll help you get dressed.|Je vous aide à vous habiller.|أساعدك على ارتداء ملابسك.
   Waar doet het pijn?|Де болить?|Where does it hurt?|Où avez-vous mal ?|أين الألم؟
   Ik roep de verpleegkundige.|Я покличу медсестру.|I’ll call the nurse.|J’appelle l’infirmière.|سأنادي الممرضة.`),
  react:[['Ik voel me niet goed.','Ik roep meteen de verpleegkundige.|Goed zo!|Tot morgen!','niet goed',T('Мені недобре.','I don’t feel well.','Je ne me sens pas bien.','لست بخير.')],
   ['Ik heb het koud.','Wilt u een extra deken?|Wilt u een glas koud water?|Ik zet het raam open.','koud',T('Мені холодно.','I’m cold.','J’ai froid.','أشعر بالبرد.')],
   ['Waar is mijn bril?','Hij ligt naast uw bed.|Om acht uur.|Ja, heel lekker.','waar',T('Де мої окуляри?','Where are my glasses?','Où sont mes lunettes ?','أين نظارتي؟')]],
  build:[['S:mevrouw Peeters|V:heeft|T:vandaag|O:koorts.','heb',T('У пані Петерс сьогодні температура.','Mrs Peeters has a fever today.','Madame Peeters a de la fièvre aujourd’hui.','السيدة بيترس عندها حمّى اليوم.')],
   ['S:ik|V:breng|T:nu|O:het ontbijt.','brengt',T('Зараз я принесу сніданок.','I’ll bring breakfast now.','J’apporte le petit déjeuner maintenant.','أحضر الفطور الآن.')],
   ['V:wilt|S:u|T:nu|E:opstaan?','willen',T('Ви хочете зараз встати?','Would you like to get up now?','Voulez-vous vous lever maintenant ?','هل تريد النهوض الآن؟')]],
  turns:D(`Goedemorgen. Wie bent u?|Доброго ранку. Хто Ви?|Good morning. Who are you?|Bonjour. Qui êtes-vous ?|صباح الخير. من أنت؟|Goedemorgen! Ik ben Iryna, ik help u vandaag.|Доброго ранку! Я Ірина, сьогодні я Вам допомагаю.|Good morning! I’m Iryna, I’m helping you today.|Bonjour ! Je suis Iryna, je vous aide aujourd’hui.|صباح الخير! أنا إيرينا، أساعدك اليوم.
   Aangenaam. Ik heb slecht geslapen.|Приємно. Я погано спала.|Pleased to meet you. I slept badly.|Enchantée. J’ai mal dormi.|تشرفنا. نمت نومًا سيئًا.|Dat is vervelend. Hebt u pijn?|Прикро. У Вас щось болить?|I’m sorry to hear that. Are you in pain?|C’est embêtant. Avez-vous mal ?|هذا مزعج. هل عندك ألم؟
   Ja, aan mijn knie.|Так, коліно.|Yes, in my knee.|Oui, au genou.|نعم، في ركبتي.|Ik zeg het aan de verpleegkundige.|Я скажу медсестрі.|I’ll tell the nurse.|Je le dis à l’infirmière.|سأخبر الممرضة.
   Dank u. Ik wil nu graag opstaan.|Дякую. Я хотіла б зараз встати.|Thank you. I’d like to get up now.|Merci. Je voudrais me lever maintenant.|شكرًا. أودّ النهوض الآن.|Goed, ik breng de rollator.|Добре, я принесу ходунки.|Good, I’ll bring the walker.|Bien, j’apporte le déambulateur.|حسنًا، أحضر المشّاية.
   U bent heel vriendelijk.|Ви дуже люб’язні.|You are very kind.|Vous êtes très gentille.|أنت لطيفة جدًا.|Graag gedaan!|Прошу!|You’re welcome!|Avec plaisir !|على الرحب والسعة!`),
  q:[['Waar heeft mevrouw pijn?',T('Що болить у пані?','Where does the lady have pain?','Où la dame a-t-elle mal ?','أين الألم عند السيدة؟'),'Aan haar knie.|Aan haar rug.|Aan haar hand.'],['Wat brengt Iryna?',T('Що принесе Ірина?','What does Iryna bring?','Qu’apporte Iryna ?','ماذا تحضر إيرينا؟'),'De rollator.|De rolstoel.|Het ontbijt.']],
  be:['Zij werkt in een rusthuis.','spoken',T('У Фландрії кажуть «het rusthuis». Офіційна назва — «het woonzorgcentrum», скорочено WZC.','In Flanders people say “het rusthuis”. The official name is “het woonzorgcentrum”, WZC for short.','En Flandre, on dit « het rusthuis ». Le nom officiel est « het woonzorgcentrum », en abrégé WZC.','في فلاندرز يقولون «het rusthuis». الاسم الرسمي «het woonzorgcentrum» ومختصره WZC.')]},

 {id:'koerier',icon:'🚚',file:'./modules/grammar/jobs/koerier.js?v=311',parts:25,nl:'Pakjes leveren',tr:T('Кур’єр, доставка','Delivery driver','Livreur, livreuse','عامل توصيل'),
  words:W(`het pakje|посилка|parcel|colis|طرد
   de bestelwagen|фургон|van|camionnette|شاحنة صغيرة
   de fiets|велосипед|bike|vélo|دراجة
   het adres|адреса|address|adresse|عنوان
   het huisnummer|номер будинку|house number|numéro de maison|رقم البيت
   de brievenbus|поштова скринька|letterbox|boîte aux lettres|صندوق البريد
   de bel|дзвінок|doorbell|sonnette|جرس الباب
   de verdieping|поверх|floor|étage|طابق
   de lift|ліфт|lift|ascenseur|مصعد
   de handtekening|підпис|signature|signature|توقيع
   de klant|клієнт|customer|client|زبون
   de buren|сусіди|neighbours|voisins|جيران
   de route|маршрут|route|itinéraire|مسار
   de file|затор|traffic jam|embouteillage|ازدحام المرور
   de vertraging|запізнення|delay|retard|تأخير
   het rijbewijs|водійські права|driving licence|permis de conduire|رخصة القيادة
   leveren|доставляти|to deliver|livrer|يوصل
   parkeren|паркуватися|to park|se garer|يركن السيارة
   aanbellen|дзвонити у двері|to ring the bell|sonner à la porte|يقرع الجرس
   tekenen|підписувати|to sign|signer|يوقّع`),
  hear:W(`Wie is daar?|Хто там?|Who is there?|Qui est là ?|من هناك؟
   Zet het maar voor de deur.|Поставте під дверима.|Just put it by the door.|Laissez-le devant la porte.|ضعه أمام الباب.
   U mag het bij de buren afgeven.|Можете залишити в сусідів.|You can leave it with the neighbours.|Vous pouvez le laisser chez les voisins.|يمكنك تركه عند الجيران.
   Waar blijft mijn pakje?|Де ж моя посилка?|Where is my parcel?|Où est mon colis ?|أين طردي؟`),
  say:W(`Ik heb een pakje voor u.|У мене для Вас посилка.|I have a parcel for you.|J’ai un colis pour vous.|عندي طرد لك.
   Kunt u hier tekenen?|Можете тут підписати?|Can you sign here?|Pouvez-vous signer ici ?|هل يمكنك التوقيع هنا؟
   Ik sta voor de deur.|Я стою біля дверей.|I’m at the door.|Je suis devant la porte.|أنا أمام الباب.
   Op welke verdieping woont u?|На якому поверсі Ви живете?|Which floor do you live on?|À quel étage habitez-vous ?|في أي طابق تسكن؟`),
  react:[['Ik ben niet thuis.','Mag ik het bij de buren afgeven?|Eet smakelijk!|Ja, het huis is mooi.','niet thuis',T('Мене немає вдома.','I’m not at home.','Je ne suis pas à la maison.','لست في البيت.')],
   ['U bent te laat!','Sorry, er was veel file.|Dank u, u ook.|Ja, de lift is groot.','te laat',T('Ви запізнилися!','You’re late!','Vous êtes en retard !','تأخرت!')],
   ['Dit pakje is niet voor mij.','Sorry, ik controleer het adres.|Tot morgen op school!|Ja, hij is op de fiets.','niet voor mij',T('Ця посилка не для мене.','This parcel isn’t for me.','Ce colis n’est pas pour moi.','هذا الطرد ليس لي.')]],
  build:[['S:ik|V:lever|T:vandaag|O:tachtig pakjes.','levert',T('Сьогодні я доставляю вісімдесят посилок.','I’m delivering eighty parcels today.','Je livre quatre-vingts colis aujourd’hui.','أوصل اليوم ثمانين طردًا.')],
   ['T:om elf uur|V:ben|S:ik|P:in Leuven.','bent',T('Об одинадцятій я буду в Левені.','I’ll be in Leuven at eleven.','À onze heures, je suis à Louvain.','أكون في لوفن في الحادية عشرة.')],
   ['V:mag|S:ik|P:hier|E:parkeren?','mogen',T('Чи можна тут паркуватися?','May I park here?','Je peux me garer ici ?','هل يمكنني الركن هنا؟')]],
  turns:D(`Hallo, waar ben je nu?|Диспетчер: Привіт, де ти зараз?|Dispatcher: Hello, where are you now?|Le central : Salut, où es-tu maintenant ?|المكتب: مرحبًا، أين أنت الآن؟|Ik sta in de file in Leuven.|Я стою в заторі в Левені.|I’m in a traffic jam in Leuven.|Je suis dans un embouteillage à Louvain.|أنا في ازدحام مروري في لوفن.
   De klant in de Kerkstraat wacht al.|Диспетчер: Клієнтка на Керкстрат уже чекає.|Dispatcher: The customer in Kerkstraat is already waiting.|Le central : La cliente de la Kerkstraat attend déjà.|المكتب: الزبونة في شارع كيركسترات تنتظر.|Ik ben er over tien minuten.|Я буду там за десять хвилин.|I’ll be there in ten minutes.|J’y suis dans dix minutes.|سأكون هناك بعد عشر دقائق.
   Dag! Eindelijk, mijn pakje!|Клієнтка: Вітаю! Нарешті моя посилка!|Customer: Hello! My parcel at last!|La cliente : Bonjour ! Enfin, mon colis !|الزبونة: مرحبًا! أخيرًا طردي!|Dag mevrouw, sorry voor de vertraging.|Вітаю, пані, вибачте за запізнення.|Hello madam, sorry for the delay.|Bonjour madame, désolé pour le retard.|مرحبًا سيدتي، آسف على التأخير.
   Geen probleem. Moet ik iets tekenen?|Клієнтка: Нічого страшного. Треба щось підписати?|Customer: No problem. Do I have to sign something?|La cliente : Pas de problème. Je dois signer quelque chose ?|الزبونة: لا مشكلة. هل أوقّع شيئًا؟|Ja, hier alstublieft.|Так, ось тут, будь ласка.|Yes, here please.|Oui, ici, s’il vous plaît.|نعم، هنا من فضلك.
   Dank u. Nog een fijne dag!|Клієнтка: Дякую. Гарного Вам дня!|Customer: Thank you. Have a nice day!|La cliente : Merci. Bonne journée !|الزبونة: شكرًا. يومًا سعيدًا!|Dank u, voor u ook!|Дякую, Вам також!|Thank you, you too!|Merci, à vous aussi !|شكرًا، ولك أيضًا!`),
  q:[['Waarom is de koerier te laat?',T('Чому кур’єр запізнився?','Why is the delivery driver late?','Pourquoi le livreur est-il en retard ?','لماذا تأخر عامل التوصيل؟'),'Er is file.|Hij heeft geen adres.|De lift is kapot.'],['Wat doet de klant?',T('Що робить клієнтка?','What does the customer do?','Que fait la cliente ?','ماذا تفعل الزبونة؟'),'Zij tekent voor het pakje.|Zij betaalt het pakje.|Zij belt de politie.']],
  be:['Ik woon op het gelijkvloers.','standard',T('У Бельгії перший поверх (на рівні вулиці) — «het gelijkvloers», а «de eerste verdieping» — уже наш другий. У Нідерландах кажуть «de begane grond».','In Belgium the ground floor is “het gelijkvloers”; “de eerste verdieping” is one floor up. In the Netherlands people say “de begane grond”.','En Belgique, le rez-de-chaussée est « het gelijkvloers » ; « de eerste verdieping » est le premier étage. Aux Pays-Bas, on dit « de begane grond ».','في بلجيكا الطابق الأرضي هو «het gelijkvloers» و«de eerste verdieping» هو الطابق الأول فوقه. في هولندا يقولون «de begane grond».')]},

 {id:'elektricien',icon:'🔌',file:'./modules/grammar/jobs/elektricien.js?v=317',parts:25,nl:'Bij de elektricien',tr:T('Електрик','Electrician','Électricien','كهربائي'),
  words:W(`de kabel|кабель|cable|câble|كابل
   de draad|дріт|wire|fil|سلك
   de stekker|вилка (електрична)|plug|fiche|قابس
   het stopcontact|розетка|socket|prise|مقبس
   de schakelaar|вимикач|switch|interrupteur|مفتاح الكهرباء
   de lamp|лампа|lamp|lampe|مصباح
   de zekering|запобіжник|fuse|fusible|فيوز
   de zekeringkast|електрощиток|fuse box|tableau électrique|لوحة الكهرباء
   de stroom|струм|electric current|courant|التيار
   de spanning|напруга|voltage|tension|الجهد
   de meter|лічильник|meter|compteur|العدّاد
   de aarding|заземлення|earthing|mise à la terre|التأريض
   de kortsluiting|коротке замикання|short circuit|court-circuit|ماس كهربائي
   de schroevendraaier|викрутка|screwdriver|tournevis|مفك
   de tang|кліщі|pliers|pince|كماشة
   de boormachine|дриль|drill|perceuse|مثقاب
   het schema|схема|diagram|schéma|مخطط
   de keuring|перевірка установки|inspection|contrôle|الفحص
   aansluiten|під’єднувати|to connect|raccorder|يوصل
   uitschakelen|вимикати|to switch off|couper|يفصل`),
  hear:W(`Er is geen stroom in de keuken.|На кухні немає струму.|There is no power in the kitchen.|Il n’y a pas de courant dans la cuisine.|لا يوجد تيار في المطبخ.
   De zekering springt altijd.|Запобіжник постійно вибиває.|The fuse keeps blowing.|Le fusible saute toujours.|الفيوز ينقطع دائمًا.
   Kunt u hier een stopcontact plaatsen?|Можете поставити тут розетку?|Can you put a socket here?|Pouvez-vous installer une prise ici ?|هل يمكنك تركيب مقبس هنا؟
   Volg het schema.|Дотримуйся схеми.|Follow the diagram.|Suis le schéma.|اتبع المخطط.`),
  say:W(`Ik schakel eerst de stroom uit.|Спершу я вимкну струм.|First I’ll switch off the power.|Je coupe d’abord le courant.|أفصل التيار أولًا.
   Waar is de zekeringkast?|Де електрощиток?|Where is the fuse box?|Où est le tableau électrique ?|أين لوحة الكهرباء؟
   Deze kabel is kapot.|Цей кабель пошкоджений.|This cable is broken.|Ce câble est abîmé.|هذا الكابل تالف.
   Alles werkt weer.|Усе знову працює.|Everything works again.|Tout fonctionne de nouveau.|كل شيء يعمل من جديد.`),
  react:[['Is de stroom uit?','Ja, ik heb het gecontroleerd.|Ja, de lamp is mooi.|Nee, hij is blauw.','stroom',T('Струм вимкнено?','Is the power off?','Le courant est coupé ?','هل فُصل التيار؟')],
   ['Hoeveel stopcontacten wilt u?','Drie, naast het bureau.|Met de kaart.|Morgenvroeg.','hoeveel',T('Скільки розеток Вам потрібно?','How many sockets do you want?','Combien de prises voulez-vous ?','كم مقبسًا تريد؟')],
   ['Wanneer komt de keuring?','Volgende dinsdag.|Een rode draad.|In de zekeringkast.','wanneer',T('Коли буде перевірка?','When is the inspection?','Quand a lieu le contrôle ?','متى يأتي الفحص؟')]],
  build:[['S:ik|V:sluit|T:nu|O:de lamp|E:aan.','sluiten',T('Зараз я під’єдную лампу.','I’m connecting the lamp now.','Je raccorde la lampe maintenant.','أوصل المصباح الآن.')],
   ['T:eerst|V:schakelen|S:we|O:de stroom|E:uit.','schakelt',T('Спершу ми вимикаємо струм.','First we switch off the power.','D’abord, nous coupons le courant.','أولًا نفصل التيار.')],
   ['V:werkt|S:de schakelaar|T:nu?','werken',T('Вимикач тепер працює?','Does the switch work now?','L’interrupteur fonctionne maintenant ?','هل يعمل المفتاح الآن؟')]],
  turns:D(`Goedemorgen. Fijn dat u er bent.|Доброго ранку. Добре, що Ви прийшли.|Good morning. Good that you are here.|Bonjour. Contente que vous soyez là.|صباح الخير. جيد أنك هنا.|Goedemorgen. Wat is het probleem?|Доброго ранку. Яка проблема?|Good morning. What is the problem?|Bonjour. Quel est le problème ?|صباح الخير. ما المشكلة؟
   Het licht in de gang werkt niet.|У коридорі не працює світло.|The light in the hall doesn’t work.|La lumière du couloir ne fonctionne pas.|الضوء في الممر لا يعمل.|Sinds wanneer?|Відколи?|Since when?|Depuis quand ?|منذ متى؟
   Sinds gisteravond.|Від учорашнього вечора.|Since last night.|Depuis hier soir.|منذ مساء أمس.|Ik schakel eerst de stroom uit.|Спершу я вимкну струм.|First I’ll switch off the power.|Je coupe d’abord le courant.|أفصل التيار أولًا.
   En? Ziet u iets?|Ну що? Щось видно?|And? Do you see anything?|Alors ? Vous voyez quelque chose ?|حسنًا؟ هل ترى شيئًا؟|Ja, er zit een draad los.|Так, від’єднався дріт.|Yes, a wire is loose.|Oui, un fil est détaché.|نعم، يوجد سلك مفكوك.
   Kunt u dat vandaag herstellen?|Ви можете полагодити це сьогодні?|Can you repair that today?|Pouvez-vous réparer ça aujourd’hui ?|هل يمكنك إصلاح ذلك اليوم؟|Ja, over tien minuten is het klaar.|Так, за десять хвилин буде готово.|Yes, it will be ready in ten minutes.|Oui, c’est prêt dans dix minutes.|نعم، سيكون جاهزًا بعد عشر دقائق.`),
  q:[['Waar is er geen licht?',T('Де немає світла?','Where is there no light?','Où n’y a-t-il pas de lumière ?','أين لا يوجد ضوء؟'),'In de gang.|In de keuken.|In de tuin.'],['Wat is het probleem?',T('Яка проблема?','What is the problem?','Quel est le problème ?','ما المشكلة؟'),'Een draad zit los.|De lamp is te duur.|De meter is weg.']],
  be:['Den elektriek is uitgevallen.','regional',T('У Фландрії електрику часто називають «den elektriek». Стандартно: «de elektriciteit» або «de stroom».','In Flanders people often say “den elektriek”. Standard: “de elektriciteit” or “de stroom”.','En Flandre, on dit souvent « den elektriek ». Standard : « de elektriciteit » ou « de stroom ».','في فلاندرز يقولون كثيرًا «den elektriek». الفصيح: «de elektriciteit» أو «de stroom».')]},

 {id:'loodgieter',icon:'🚰',file:'./modules/grammar/jobs/loodgieter.js?v=317',parts:25,nl:'Bij de loodgieter',tr:T('Сантехнік','Plumber','Plombier','سبّاك'),
  words:W(`de kraan|кран|tap|robinet|صنبور
   de buis|труба|pipe|tuyau|أنبوب
   het lek|протікання|leak|fuite|تسرّب
   de wasbak|раковина|washbasin|lavabo|مغسلة
   de afvoer|злив|drain|évacuation|المصرف
   het toilet|туалет|toilet|toilettes|مرحاض
   de douche|душ|shower|douche|دُش
   het bad|ванна|bath|baignoire|حوض الاستحمام
   de boiler|бойлер|water heater|chauffe-eau|سخان الماء
   de ketel|котел|boiler (heating)|chaudière|غلاية التدفئة
   de verwarming|опалення|heating|chauffage|التدفئة
   de radiator|радіатор|radiator|radiateur|المشعاع
   de thermostaat|термостат|thermostat|thermostat|منظم الحرارة
   de hoofdkraan|головний кран|main valve|robinet principal|الصمام الرئيسي
   de emmer|відро|bucket|seau|دلو
   de slang|шланг|hose|flexible|خرطوم
   de sleutel|ключ|spanner|clé|مفتاح ربط
   de dichting|прокладка|seal|joint|حلقة إحكام
   herstellen|ремонтувати|to repair|réparer|يصلح
   vervangen|замінювати|to replace|remplacer|يستبدل`),
  hear:W(`De kraan lekt.|Кран протікає.|The tap is leaking.|Le robinet fuit.|الصنبور يسرّب.
   Het toilet is verstopt.|Туалет забився.|The toilet is blocked.|Les toilettes sont bouchées.|المرحاض مسدود.
   We hebben geen warm water.|У нас немає гарячої води.|We have no hot water.|Nous n’avons pas d’eau chaude.|ليس عندنا ماء ساخن.
   Hoelang gaat het duren?|Як довго це триватиме?|How long is it going to take?|Combien de temps ça va prendre ?|كم سيستغرق ذلك؟`),
  say:W(`Ik draai de hoofdkraan dicht.|Я перекрию головний кран.|I’ll turn off the main valve.|Je ferme le robinet principal.|أغلق الصمام الرئيسي.
   Ik moet een nieuw stuk bestellen.|Мені треба замовити нову деталь.|I have to order a new part.|Je dois commander une nouvelle pièce.|يجب أن أطلب قطعة جديدة.
   Hebt u een emmer voor mij?|У Вас є для мене відро?|Do you have a bucket for me?|Avez-vous un seau pour moi ?|هل عندك دلو لي؟
   De afvoer is weer vrij.|Злив знову чистий.|The drain is clear again.|L’évacuation est de nouveau libre.|المصرف سالك من جديد.`),
  react:[['Waar is het lek?','Onder de wasbak.|Om half negen.|Een nieuwe douche.','waar',T('Де протікає?','Where is the leak?','Où est la fuite ?','أين التسرّب؟')],
   ['Kunt u vandaag nog komen?','Ja, ik ben er om vier uur.|Nee, de buis is lang.|Ja, het is warm.','vandaag',T('Ви можете приїхати ще сьогодні?','Can you still come today?','Pouvez-vous encore venir aujourd’hui ?','هل ما زال بإمكانك المجيء اليوم؟')],
   ['Mag ik de kraan weer gebruiken?','Ja, alles is klaar.|Ja, dat is mijn sleutel.|Nee, hij is blauw.','kraan',T('Можна знову користуватися краном?','May I use the tap again?','Je peux de nouveau utiliser le robinet ?','هل يمكنني استعمال الصنبور من جديد؟')]],
  build:[['S:ik|V:vervang|T:vandaag|O:de oude kraan.','vervangt',T('Сьогодні я замінюю старий кран.','I’m replacing the old tap today.','Je remplace le vieux robinet aujourd’hui.','أستبدل الصنبور القديم اليوم.')],
   ['V:is|S:de verwarming|A:weer warm?','zijn',T('Опалення знову тепле?','Is the heating warm again?','Le chauffage est de nouveau chaud ?','هل التدفئة دافئة من جديد؟')],
   ['T:morgen|V:plaatsen|S:we|O:een nieuwe douche.','plaatst',T('Завтра ми встановлюємо новий душ.','Tomorrow we are installing a new shower.','Demain, nous installons une nouvelle douche.','غدًا نركّب دُشًا جديدًا.')]],
  turns:D(`Goedemiddag. Er staat water op de vloer.|Добрий день. На підлозі вода.|Good afternoon. There is water on the floor.|Bonjour. Il y a de l’eau par terre.|مساء الخير. يوجد ماء على الأرض.|Waar komt het water vandaan?|Звідки тече вода?|Where is the water coming from?|D’où vient l’eau ?|من أين يأتي الماء؟
   Van onder de wasbak, denk ik.|Думаю, з-під раковини.|From under the washbasin, I think.|De sous le lavabo, je pense.|من تحت المغسلة، على ما أظن.|Dan draai ik eerst het water dicht.|Тоді спершу перекрию воду.|Then I’ll turn off the water first.|Alors je ferme d’abord l’eau.|إذن أغلق الماء أولًا.
   Is het een groot probleem?|Це велика проблема?|Is it a big problem?|C’est un gros problème ?|هل هي مشكلة كبيرة؟|Nee, de dichting is versleten.|Ні, зносилася прокладка.|No, the seal is worn.|Non, le joint est usé.|لا، حلقة الإحكام مستهلكة.
   Hebt u een nieuwe bij u?|У Вас є з собою нова?|Do you have a new one with you?|Vous en avez un neuf avec vous ?|هل معك واحدة جديدة؟|Ja, in mijn bestelwagen.|Так, у моєму фургоні.|Yes, in my van.|Oui, dans ma camionnette.|نعم، في شاحنتي الصغيرة.
   Super! Krijg ik een factuur?|Чудово! Я отримаю рахунок?|Great! Will I get an invoice?|Super ! Je reçois une facture ?|رائع! هل أحصل على فاتورة؟|Ja, ik stuur ze per mail.|Так, я надішлю його електронною поштою.|Yes, I’ll send it by e-mail.|Oui, je l’envoie par mail.|نعم، أرسلها بالبريد الإلكتروني.`),
  q:[['Wat is er versleten?',T('Що зносилося?','What is worn?','Qu’est-ce qui est usé ?','ما الذي استُهلك؟'),'De dichting.|De radiator.|De boiler.'],['Hoe krijgt de klant de factuur?',T('Як клієнт отримає рахунок?','How does the customer get the invoice?','Comment le client reçoit-il la facture ?','كيف يحصل الزبون على الفاتورة؟'),'Per mail.|Per post.|Aan de deur.']],
  be:['De chauffage werkt niet.','spoken',T('У Фландрії опалення часто називають «de chauffage». Стандартно: «de verwarming».','In Flanders people often call the heating “de chauffage”. Standard: “de verwarming”.','En Flandre, on dit souvent « de chauffage ». Standard : « de verwarming ».','في فلاندرز يسمّون التدفئة كثيرًا «de chauffage». الفصيح: «de verwarming».')]},

 {id:'schilder',icon:'🎨',file:'./modules/grammar/jobs/schilder.js?v=317',parts:25,nl:'Bij de schilder',tr:T('Маляр','Painter','Peintre en bâtiment','دهّان'),
  words:W(`de verf|фарба|paint|peinture|دهان
   de borstel|щітка, пензель|brush|pinceau|فرشاة
   de verfrol|валик|paint roller|rouleau|رولة الدهان
   de ladder|драбина|ladder|échelle|سلّم
   de muur|стіна|wall|mur|جدار
   het plafond|стеля|ceiling|plafond|سقف
   de deur|двері|door|porte|باب
   het raam|вікно|window|fenêtre|نافذة
   het behang|шпалери|wallpaper|papier peint|ورق الجدران
   de lijm|клей|glue|colle|غراء
   het plakband|клейка стрічка|adhesive tape|ruban adhésif|شريط لاصق
   het schuurpapier|наждачний папір|sandpaper|papier de verre|ورق الصنفرة
   de laag|шар|coat, layer|couche|طبقة
   de kleur|колір|colour|couleur|لون
   de pot|банка|tin|pot|علبة
   de folie|плівка|plastic sheet|film plastique|غطاء بلاستيكي
   het masker|маска|mask|masque|قناع
   de vlek|пляма|stain|tache|بقعة
   schilderen|фарбувати|to paint|peindre|يدهن
   drogen|сохнути|to dry|sécher|يجف`),
  hear:W(`Welke kleur wordt de muur?|Якого кольору буде стіна?|What colour will the wall be?|De quelle couleur sera le mur ?|بأي لون سيكون الجدار؟
   De verf is nog nat.|Фарба ще мокра.|The paint is still wet.|La peinture est encore fraîche.|الدهان ما زال رطبًا.
   Dek de vloer goed af.|Добре накрий підлогу.|Cover the floor well.|Couvre bien le sol.|غطِّ الأرض جيدًا.
   Er is nog een laag nodig.|Потрібен ще один шар.|Another coat is needed.|Il faut encore une couche.|نحتاج إلى طبقة أخرى.`),
  say:W(`Ik schuur eerst de deur.|Спершу я шліфую двері.|First I’ll sand the door.|Je ponce d’abord la porte.|أصنفر الباب أولًا.
   De verf moet twee uur drogen.|Фарба має сохнути дві години.|The paint has to dry for two hours.|La peinture doit sécher deux heures.|يجب أن يجف الدهان ساعتين.
   Ik heb een grotere ladder nodig.|Мені потрібна більша драбина.|I need a bigger ladder.|J’ai besoin d’une plus grande échelle.|أحتاج إلى سلّم أكبر.
   De verf is op.|Фарба закінчилася.|The paint has run out.|Il n’y a plus de peinture.|نفد الدهان.`),
  react:[['Is de muur al droog?','Nee, nog een uur wachten.|Ja, hij is lekker.|Nee, ik heet Tom.','droog',T('Стіна вже суха?','Is the wall dry yet?','Le mur est déjà sec ?','هل جف الجدار؟')],
   ['Hoeveel potten verf heb je nodig?','Vier, voor twee kamers.|Naast de deur.|Om vier uur.','hoeveel',T('Скільки банок фарби тобі потрібно?','How many tins of paint do you need?','De combien de pots de peinture as-tu besoin ?','كم علبة دهان تحتاج؟')],
   ['Welke kleur wilt u voor het plafond?','Gewoon wit, alstublieft.|Een lange ladder.|Morgen om negen uur.','kleur',T('Який колір Ви хочете для стелі?','What colour do you want for the ceiling?','Quelle couleur voulez-vous pour le plafond ?','أي لون تريد للسقف؟')]],
  build:[['S:wij|V:schilderen|T:vandaag|O:de slaapkamer.','schildert',T('Сьогодні ми фарбуємо спальню.','We are painting the bedroom today.','Nous peignons la chambre aujourd’hui.','ندهن غرفة النوم اليوم.')],
   ['S:de verf|V:moet|T:nu|E:drogen.','droogt',T('Тепер фарба має висохнути.','The paint has to dry now.','La peinture doit sécher maintenant.','يجب أن يجف الدهان الآن.')],
   ['V:heb|S:je|O:een kleine borstel?','hebt',T('У тебе є маленький пензель?','Do you have a small brush?','Tu as un petit pinceau ?','هل عندك فرشاة صغيرة؟')]],
  turns:D(`Hallo! Begin je vandaag met de woonkamer?|Привіт! Ти сьогодні починаєш з вітальні?|Hi! Are you starting with the living room today?|Salut ! Tu commences par le salon aujourd’hui ?|مرحبًا! هل تبدأ بغرفة الجلوس اليوم؟|Ja. Welke kleur komt op de muren?|Так. Який колір буде на стінах?|Yes. What colour goes on the walls?|Oui. Quelle couleur sur les murs ?|نعم. ما لون الجدران؟
   Lichtgrijs. En het plafond wordt wit.|Світло-сірий. А стеля буде біла.|Light grey. And the ceiling will be white.|Gris clair. Et le plafond sera blanc.|رمادي فاتح. والسقف سيكون أبيض.|Goed, dan begin ik met het plafond.|Добре, тоді почну зі стелі.|Good, then I’ll start with the ceiling.|Bien, alors je commence par le plafond.|حسنًا، إذن أبدأ بالسقف.
   Zit er nog behang op de muur?|На стіні ще є шпалери?|Is there still wallpaper on the wall?|Il y a encore du papier peint sur le mur ?|هل ما زال ورق الجدران موجودًا؟|Nee, dat is er al af.|Ні, їх уже знято.|No, that is already off.|Non, il est déjà enlevé.|لا، لقد أُزيل.
   Hoeveel lagen heb je nodig?|Скільки шарів тобі треба?|How many coats do you need?|Combien de couches te faut-il ?|كم طبقة تحتاج؟|Twee, denk ik.|Думаю, два.|Two, I think.|Deux, je pense.|اثنتان، على ما أظن.
   Is alles vrijdag klaar?|У п’ятницю все буде готово?|Will everything be ready on Friday?|Tout sera prêt vendredi ?|هل سيكون كل شيء جاهزًا يوم الجمعة؟|Ja, vrijdagmiddag ben ik klaar.|Так, у п’ятницю пообіді закінчу.|Yes, I’ll be finished on Friday afternoon.|Oui, vendredi après-midi, j’ai fini.|نعم، سأنتهي بعد ظهر الجمعة.`),
  q:[['Welke kleur krijgen de muren?',T('Якого кольору будуть стіни?','What colour will the walls be?','De quelle couleur seront les murs ?','بأي لون ستكون الجدران؟'),'Lichtgrijs.|Wit.|Donkerblauw.'],['Waarmee begint de schilder?',T('З чого починає маляр?','What does the painter start with?','Par quoi le peintre commence-t-il ?','بماذا يبدأ الدهّان؟'),'Met het plafond.|Met de deur.|Met de vloer.']],
  be:['Opgelet, natte verf!','standard',T('«Opgelet» у Бельгії часто пишуть на попередженнях. Те саме: «Pas op» або «Let op».','In Belgium warnings often start with “Opgelet”. The same: “Pas op” or “Let op”.','En Belgique, les avertissements commencent souvent par « Opgelet ». Même sens : « Pas op » ou « Let op ».','في بلجيكا تبدأ التحذيرات كثيرًا بكلمة «Opgelet». وبالمعنى نفسه: «Pas op» أو «Let op».')]},

 {id:'schrijnwerker',icon:'🪚',file:'./modules/grammar/jobs/schrijnwerker.js?v=317',parts:25,nl:'Bij de schrijnwerker',tr:T('Столяр','Joiner','Menuisier','نجّار'),
  words:W(`het hout|деревина|wood|bois|خشب
   de plank|дошка|board|planche|لوح
   de zaag|пила|saw|scie|منشار
   de hamer|молоток|hammer|marteau|مطرقة
   de beitel|стамеска|chisel|ciseau à bois|إزميل
   de schaaf|рубанок|plane|rabot|مسحاج
   de schroef|шуруп|screw|vis|برغي
   de spijker|цвях|nail|clou|مسمار
   de lijm|клей|glue|colle|غراء
   de werkbank|верстак|workbench|établi|طاولة العمل
   de rolmeter|рулетка|tape measure|mètre ruban|شريط القياس
   de kast|шафа|cupboard|armoire|خزانة
   de lade|шухляда|drawer|tiroir|درج
   het scharnier|завіса|hinge|charnière|مفصلة
   de trap|сходи|stairs|escalier|سلالم
   de deur|двері|door|porte|باب
   het kozijn|рама, коробка|frame|châssis|إطار الباب أو النافذة
   het parket|паркет|parquet|parquet|باركيه
   zagen|пиляти|to saw|scier|ينشر
   meten|міряти|to measure|mesurer|يقيس`),
  hear:W(`De deur sluit niet goed.|Двері погано зачиняються.|The door doesn’t close properly.|La porte ferme mal.|الباب لا يُغلق جيدًا.
   De plank is twee centimeter te lang.|Дошка на два сантиметри задовга.|The board is two centimetres too long.|La planche est trop longue de deux centimètres.|اللوح أطول من اللازم بسنتيمترين.
   Draag altijd een veiligheidsbril.|Завжди вдягай захисні окуляри.|Always wear safety glasses.|Porte toujours des lunettes de sécurité.|البس دائمًا نظارة السلامة.
   We willen een kast op maat.|Ми хочемо шафу на замовлення.|We want a made-to-measure cupboard.|Nous voulons une armoire sur mesure.|نريد خزانة حسب القياس.`),
  say:W(`Ik neem eerst de maten.|Спершу я зніму розміри.|First I’ll take the measurements.|Je prends d’abord les mesures.|آخذ القياسات أولًا.
   De lijm moet nog drogen.|Клей ще має висохнути.|The glue still has to dry.|La colle doit encore sécher.|ما زال الغراء يحتاج إلى وقت ليجف.
   Welk hout kiest u?|Яку деревину Ви обираєте?|Which wood do you choose?|Quel bois choisissez-vous ?|أي خشب تختار؟
   De kast hangt recht.|Шафа висить рівно.|The cupboard is hanging straight.|L’armoire est accrochée bien droit.|الخزانة معلّقة باستقامة.`),
  react:[['Hoe breed is de deur?','Tachtig centimeter.|Ja, heel mooi.|Met de hamer.','breed',T('Яка ширина дверей?','How wide is the door?','Quelle est la largeur de la porte ?','كم عرض الباب؟')],
   ['Waar moet de kast komen?','In de slaapkamer, links.|Om drie uur.|Twintig schroeven.','waar',T('Де має стояти шафа?','Where should the cupboard go?','Où faut-il mettre l’armoire ?','أين توضع الخزانة؟')],
   ['Kan je deze plank korter maken?','Ja, hoeveel centimeter?|Ja, hij is op reis.|Nee, ik heb dorst.','korter',T('Можеш укоротити цю дошку?','Can you make this board shorter?','Tu peux raccourcir cette planche ?','هل يمكنك تقصير هذا اللوح؟')]],
  build:[['S:ik|V:meet|T:eerst|O:de muur.','meten',T('Спершу я міряю стіну.','I’ll measure the wall first.','Je mesure d’abord le mur.','أقيس الجدار أولًا.')],
   ['S:de klant|V:wil|O:een houten trap.','willen',T('Клієнт хоче дерев’яні сходи.','The customer wants wooden stairs.','Le client veut un escalier en bois.','الزبون يريد سلالم خشبية.')],
   ['T:vanmiddag|V:hang|S:ik|O:de nieuwe deur|E:op.','hangt',T('Пообіді я навішую нові двері.','This afternoon I’m hanging the new door.','Cet après-midi, je pose la nouvelle porte.','بعد الظهر أركّب الباب الجديد.')]],
  turns:D(`Dag, ik wil graag een boekenkast.|Добрий день, я хочу книжкову шафу.|Hello, I would like a bookcase.|Bonjour, je voudrais une bibliothèque.|مرحبًا، أريد خزانة كتب.|Dat kan. Hoe hoog moet ze zijn?|Можна. Якої висоти вона має бути?|That is possible. How high should it be?|C’est possible. De quelle hauteur ?|ممكن. كم يجب أن يكون ارتفاعها؟
   Twee meter vijftig, tot aan het plafond.|Два метри п’ятдесят, до стелі.|Two metres fifty, up to the ceiling.|Deux mètres cinquante, jusqu’au plafond.|متران ونصف، حتى السقف.|En hoe breed is de muur?|А яка ширина стіни?|And how wide is the wall?|Et quelle est la largeur du mur ?|وكم عرض الجدار؟
   Anderhalve meter. Hoeveel gaat dat kosten?|Півтора метра. Скільки це коштуватиме?|One and a half metres. How much will that cost?|Un mètre et demi. Combien ça va coûter ?|متر ونصف. كم سيكلف ذلك؟|Ik maak eerst een offerte.|Спершу я підготую кошторис.|I’ll make a quote first.|Je fais d’abord un devis.|أُعدّ عرض سعر أولًا.
   Goed. En wanneer is de kast klaar?|Добре. А коли шафа буде готова?|Good. And when will the bookcase be ready?|Bien. Et quand sera-t-elle prête ?|جيد. ومتى تكون الخزانة جاهزة؟|Over drie weken ongeveer.|Приблизно за три тижні.|In about three weeks.|Dans trois semaines environ.|بعد ثلاثة أسابيع تقريبًا.
   Prima, dan wacht ik op uw offerte.|Чудово, чекаю на Ваш кошторис.|Fine, I’ll wait for your quote.|Parfait, j’attends votre devis.|ممتاز، أنتظر عرض السعر.|U krijgt ze morgen.|Ви отримаєте його завтра.|You’ll get it tomorrow.|Vous le recevez demain.|ستحصل عليه غدًا.`),
  q:[['Wat wil de klant?',T('Чого хоче клієнт?','What does the customer want?','Que veut le client ?','ماذا يريد الزبون؟'),'Een boekenkast.|Een trap.|Een tafel.'],['Wanneer krijgt de klant de offerte?',T('Коли клієнт отримає кошторис?','When does the customer get the quote?','Quand le client reçoit-il le devis ?','متى يحصل الزبون على عرض السعر؟'),'Morgen.|Over drie weken.|Vandaag.']],
  be:['Hij is schrijnwerker.','standard',T('У Бельгії столяра називають «schrijnwerker». У Нідерландах кажуть «timmerman» або «meubelmaker».','In Belgium a joiner is called “schrijnwerker”. In the Netherlands people say “timmerman” or “meubelmaker”.','En Belgique, le menuisier s’appelle « schrijnwerker ». Aux Pays-Bas, on dit « timmerman » ou « meubelmaker ».','في بلجيكا يسمى النجّار «schrijnwerker». وفي هولندا يقولون «timmerman» أو «meubelmaker».')]},

 {id:'automecanicien',icon:'🔧',file:'./modules/grammar/jobs/automecanicien.js?v=317',parts:25,nl:'In de garage',tr:T('Автомеханік','Car mechanic','Mécanicien auto','ميكانيكي سيارات'),
  words:W(`de motor|двигун|engine|moteur|المحرّك
   de band|шина|tyre|pneu|إطار
   het wiel|колесо|wheel|roue|عجلة
   de rem|гальмо|brake|frein|مكبح
   de remblokken|гальмівні колодки|brake pads|plaquettes de frein|فحمات المكابح
   de olie|олива|oil|huile|زيت
   de filter|фільтр|filter|filtre|مصفاة
   de batterij|акумулятор|battery|batterie|بطارية
   de koplamp|фара|headlight|phare|مصباح أمامي
   de uitlaat|вихлопна труба|exhaust|échappement|العادم
   de motorkap|капот|bonnet|capot|غطاء المحرك
   de voorruit|вітрове скло|windscreen|pare-brise|الزجاج الأمامي
   de brug|підйомник|car lift|pont élévateur|رافعة السيارات
   de krik|домкрат|jack|cric|رافعة يدوية
   de sleutel|гайковий ключ|spanner|clé plate|مفتاح ربط
   het onderdeel|запчастина|part|pièce|قطعة غيار
   het onderhoud|техобслуговування|servicing|entretien|صيانة
   de factuur|рахунок|invoice|facture|فاتورة
   controleren|перевіряти|to check|contrôler|يفحص
   vervangen|замінювати|to replace|remplacer|يستبدل`),
  hear:W(`Mijn auto wil niet starten.|Моє авто не хоче заводитися.|My car won’t start.|Ma voiture ne veut pas démarrer.|سيارتي لا تشتغل.
   Zet de auto op de brug.|Постав авто на підйомник.|Put the car on the lift.|Mets la voiture sur le pont.|ضع السيارة على الرافعة.
   Er brandt een rood lampje.|Горить червона лампочка.|A red light is on.|Un voyant rouge est allumé.|يوجد ضوء أحمر مشتعل.
   De auto moet om vijf uur klaar zijn.|Авто має бути готове о п’ятій.|The car has to be ready at five.|La voiture doit être prête à cinq heures.|يجب أن تكون السيارة جاهزة في الخامسة.`),
  say:W(`De batterij is leeg.|Акумулятор розряджений.|The battery is flat.|La batterie est à plat.|البطارية فارغة.
   Ik ververs de olie.|Я міняю оливу.|I’m changing the oil.|Je fais la vidange.|أغيّر الزيت.
   We moeten de banden vervangen.|Треба замінити шини.|We have to replace the tyres.|Il faut remplacer les pneus.|يجب تغيير الإطارات.
   Het onderdeel komt morgen binnen.|Запчастина надійде завтра.|The part is coming in tomorrow.|La pièce arrive demain.|تصل القطعة غدًا.`),
  react:[['Hoeveel kilometer heeft de auto?','Negentigduizend ongeveer.|Blauw met grijs.|Vijf deuren.','kilometer',T('Який пробіг у авто?','What is the mileage of the car?','Combien de kilomètres a la voiture ?','كم كيلومترًا قطعت السيارة؟')],
   ['Kan ik erop wachten?','Ja, het duurt een halfuur.|Ja, met melk.|Nee, het regent.','wachten',T('Я можу зачекати тут?','Can I wait for it?','Je peux attendre ?','هل يمكنني الانتظار؟')],
   ['Wat is er mis met de remmen?','De blokken zijn versleten.|Ze zijn heel vriendelijk.|Morgen om tien uur.','remmen',T('Що не так із гальмами?','What is wrong with the brakes?','Quel est le problème avec les freins ?','ما المشكلة في المكابح؟')]],
  build:[['S:ik|V:controleer|T:nu|O:de remmen.','controleert',T('Зараз я перевіряю гальма.','I’m checking the brakes now.','Je contrôle les freins maintenant.','أفحص المكابح الآن.')],
   ['V:ligt|S:de sleutel|P:naast de motor?','liggen',T('Ключ лежить біля двигуна?','Is the spanner next to the engine?','La clé est à côté du moteur ?','هل المفتاح بجانب المحرك؟')],
   ['T:morgen|V:kunt|S:u|O:de auto|E:ophalen.','haalt',T('Завтра Ви можете забрати авто.','You can collect the car tomorrow.','Vous pouvez venir chercher la voiture demain.','يمكنك استلام السيارة غدًا.')]],
  turns:D(`Goedemorgen, mijn auto trekt naar rechts.|Доброго ранку, моє авто тягне вправо.|Good morning, my car pulls to the right.|Bonjour, ma voiture tire à droite.|صباح الخير، سيارتي تنحرف إلى اليمين.|Ook als u remt?|І коли гальмуєте?|Also when you brake?|Aussi quand vous freinez ?|حتى عندما تكبح؟
   Ja, dan is het nog erger.|Так, тоді ще гірше.|Yes, then it is even worse.|Oui, c’est encore pire.|نعم، حينها يكون الأمر أسوأ.|Ik kijk naar de banden en de remmen.|Я подивлюся шини й гальма.|I’ll look at the tyres and the brakes.|Je regarde les pneus et les freins.|سأنظر إلى الإطارات والمكابح.
   Hoelang hebt u nodig?|Скільки часу Вам потрібно?|How long do you need?|Combien de temps vous faut-il ?|كم من الوقت تحتاج؟|Een uurtje, denk ik.|Думаю, годинку.|About an hour, I think.|Une petite heure, je pense.|ساعة تقريبًا، على ما أظن.
   Kunt u mij bellen als u iets vindt?|Зателефонуєте, якщо щось знайдете?|Can you call me if you find something?|Pouvez-vous m’appeler si vous trouvez quelque chose ?|هل تتصل بي إذا وجدت شيئًا؟|Natuurlijk. Wat is uw nummer?|Звичайно. Який у Вас номер?|Of course. What is your number?|Bien sûr. Quel est votre numéro ?|بالطبع. ما رقمك؟
   Het staat op het papier.|Він на папері.|It is on the paper.|Il est sur le papier.|هو على الورقة.|Oké, tot straks!|Гаразд, до зустрічі!|OK, see you later!|D’accord, à tout à l’heure !|حسنًا، إلى اللقاء!`),
  q:[['Wat doet de auto?',T('Що робить авто?','What does the car do?','Que fait la voiture ?','ماذا تفعل السيارة؟'),'Hij trekt naar rechts.|Hij start niet.|Hij verliest olie.'],['Hoelang duurt de controle?',T('Скільки триватиме перевірка?','How long does the check take?','Combien de temps dure le contrôle ?','كم يستغرق الفحص؟'),'Ongeveer een uur.|Een hele dag.|Vijf minuten.']],
  be:['Mijn auto staat in panne.','spoken',T('У Бельгії про поломку часто кажуть «in panne». Стандартно також: «Ik heb pech met de auto».','In Belgium people often say “in panne” for a breakdown. Also standard: “Ik heb pech met de auto”.','En Belgique, on dit souvent « in panne ». Aussi standard : « Ik heb pech met de auto ».','في بلجيكا يقولون كثيرًا «in panne» عند العطل. والفصيح أيضًا: «Ik heb pech met de auto».')]},

 {id:'tuinier',icon:'🌳',file:'./modules/grammar/jobs/tuinier.js?v=317',parts:25,nl:'In de tuin',tr:T('Садівник','Gardener','Jardinier','بستاني'),
  words:W(`het gras|трава|grass|herbe|عشب
   de boom|дерево|tree|arbre|شجرة
   de struik|кущ|bush|buisson|شجيرة
   de haag|живопліт|hedge|haie|سياج نباتي
   de plant|рослина|plant|plante|نبتة
   de bloem|квітка|flower|fleur|زهرة
   het onkruid|бур’ян|weeds|mauvaises herbes|أعشاب ضارة
   de grond|земля|soil|terre|تربة
   de schop|лопата|spade|bêche|مجرفة
   de hark|граблі|rake|râteau|مشط الحديقة
   de kruiwagen|тачка|wheelbarrow|brouette|عربة يد
   de grasmaaier|газонокосарка|lawnmower|tondeuse|جزازة العشب
   de snoeischaar|секатор|secateurs|sécateur|مقص التقليم
   de gieter|лійка|watering can|arrosoir|إبريق السقي
   de tuinslang|садовий шланг|garden hose|tuyau d’arrosage|خرطوم الحديقة
   het zaad|насіння|seed|graine|بذور
   de bladeren|листя|leaves|feuilles|أوراق الشجر
   het terras|тераса|patio|terrasse|تراس
   maaien|косити|to mow|tondre|يجز
   snoeien|обрізати|to prune|tailler|يقلّم`),
  hear:W(`Het gras is te lang.|Трава зависока.|The grass is too long.|L’herbe est trop haute.|العشب طويل جدًا.
   Zet de planten in de schaduw.|Постав рослини в тінь.|Put the plants in the shade.|Mets les plantes à l’ombre.|ضع النباتات في الظل.
   Kunt u de haag snoeien?|Можете підстригти живопліт?|Can you trim the hedge?|Pouvez-vous tailler la haie ?|هل يمكنك تقليم السياج؟
   Leg het afval in de kruiwagen.|Поклади відходи в тачку.|Put the waste in the wheelbarrow.|Mets les déchets dans la brouette.|ضع النفايات في العربة.`),
  say:W(`Ik maai eerst het gras.|Спершу я кошу траву.|First I’ll mow the grass.|Je tonds d’abord la pelouse.|أجز العشب أولًا.
   De planten hebben water nodig.|Рослинам потрібна вода.|The plants need water.|Les plantes ont besoin d’eau.|النباتات تحتاج إلى الماء.
   Waar mag ik het afval leggen?|Куди можна скласти відходи?|Where may I put the waste?|Où puis-je mettre les déchets ?|أين يمكنني وضع النفايات؟
   De grond is te nat.|Земля надто мокра.|The soil is too wet.|La terre est trop mouillée.|التربة رطبة جدًا.`),
  react:[['Welke boom moet weg?','De oude boom achteraan.|Met de schop.|Elke maandag.','boom',T('Яке дерево треба прибрати?','Which tree has to go?','Quel arbre faut-il enlever ?','أي شجرة يجب إزالتها؟')],
   ['Hoe vaak komt u maaien?','Om de twee weken.|Twee meter hoog.|In de garage.','vaak',T('Як часто Ви приходите косити?','How often do you come to mow?','Vous venez tondre tous les combien ?','كم مرة تأتي لجز العشب؟')],
   ['Het regent hard. Wat doen we?','We wachten even in de wagen.|We geven de planten water.|Het zaad is duur.','regent',T('Сильно дощить. Що робимо?','It is raining hard. What do we do?','Il pleut fort. Que faisons-nous ?','المطر غزير. ماذا نفعل؟')]],
  build:[['S:ik|V:geef|O:de bloemen|T:elke dag|O:water.','geeft',T('Щодня я поливаю квіти.','I water the flowers every day.','J’arrose les fleurs tous les jours.','أسقي الأزهار كل يوم.')],
   ['T:in de herfst|V:vallen|S:de bladeren.','valt',T('Восени опадає листя.','The leaves fall in autumn.','En automne, les feuilles tombent.','في الخريف تسقط الأوراق.')],
   ['V:staat|S:de kruiwagen|P:achter het huis?','staan',T('Тачка стоїть за будинком?','Is the wheelbarrow behind the house?','La brouette est derrière la maison ?','هل العربة خلف البيت؟')]],
  turns:D(`Dag! Dit is dus de tuin.|Добрий день! Отже, це сад.|Hello! So this is the garden.|Bonjour ! Voici donc le jardin.|مرحبًا! هذه هي الحديقة إذن.|Mooi. Wat moet er gebeuren?|Гарно. Що треба зробити?|Nice. What has to be done?|C’est beau. Que faut-il faire ?|جميلة. ما المطلوب؟
   Het gras maaien en de haag snoeien.|Скосити траву й підстригти живопліт.|Mow the grass and trim the hedge.|Tondre la pelouse et tailler la haie.|جز العشب وتقليم السياج.|Hoe hoog mag de haag zijn?|Якої висоти може бути живопліт?|How high may the hedge be?|Quelle hauteur pour la haie ?|كم يكون ارتفاع السياج؟
   Anderhalve meter, alstublieft.|Півтора метра, будь ласка.|One and a half metres, please.|Un mètre et demi, s’il vous plaît.|متر ونصف من فضلك.|Goed. En het onkruid?|Добре. А бур’ян?|Good. And the weeds?|Bien. Et les mauvaises herbes ?|حسنًا. والأعشاب الضارة؟
   Dat doe ik zelf in het weekend.|Це я зроблю сам на вихідних.|I’ll do that myself at the weekend.|Je le fais moi-même ce week-end.|سأفعل ذلك بنفسي في نهاية الأسبوع.|Oké. Mag ik uw kraan gebruiken?|Гаразд. Можна скористатися Вашим краном?|OK. May I use your tap?|D’accord. Puis-je utiliser votre robinet ?|حسنًا. هل يمكنني استعمال صنبورك؟
   Ja, de kraan is naast de garage.|Так, кран біля гаража.|Yes, the tap is next to the garage.|Oui, le robinet est à côté du garage.|نعم، الصنبور بجانب المرأب.|Dank u, dan begin ik.|Дякую, тоді починаю.|Thank you, then I’ll start.|Merci, alors je commence.|شكرًا، إذن أبدأ.`),
  q:[['Hoe hoog moet de haag zijn?',T('Якої висоти має бути живопліт?','How high should the hedge be?','Quelle doit être la hauteur de la haie ?','كم يجب أن يكون ارتفاع السياج؟'),'Anderhalve meter.|Een meter.|Twee meter.'],['Wie doet het onkruid?',T('Хто прибере бур’ян?','Who does the weeds?','Qui s’occupe des mauvaises herbes ?','من يزيل الأعشاب الضارة؟'),'De klant zelf.|De tuinier.|Niemand.']],
  be:['Ik rij het gras af.','regional',T('У Фландрії замість «maaien» часто кажуть «het gras afrijden». Стандартно: «het gras maaien».','In Flanders people often say “het gras afrijden” for “maaien”. Standard: “het gras maaien”.','En Flandre, on dit souvent « het gras afrijden » pour « maaien ». Standard : « het gras maaien ».','في فلاندرز يقولون كثيرًا «het gras afrijden» بدل «maaien». الفصيح: «het gras maaien».')]},

 {id:'kelner',icon:'☕',file:'./modules/grammar/jobs/kelner.js?v=317',parts:25,nl:'In het café en restaurant',tr:T('Офіціант','Waiter','Serveur','نادل'),
  words:W(`het menu|меню|menu|menu|قائمة الطعام
   de tafel|стіл|table|table|طاولة
   de gast|гість|guest|client|ضيف
   de bestelling|замовлення|order|commande|الطلب
   de rekening|рахунок|bill|addition|الحساب
   het dienblad|таця|tray|plateau|صينية
   het glas|склянка|glass|verre|كأس
   het bord|тарілка|plate|assiette|صحن
   het bestek|прибори|cutlery|couverts|أدوات المائدة
   het servet|серветка|napkin|serviette|منديل
   de fles|пляшка|bottle|bouteille|زجاجة
   het voorgerecht|закуска|starter|entrée|المقبلات
   het hoofdgerecht|основна страва|main course|plat principal|الطبق الرئيسي
   het nagerecht|десерт|dessert|dessert|الحلوى
   de koffie|кава|coffee|café|قهوة
   het bier|пиво|beer|bière|بيرة
   de fooi|чайові|tip|pourboire|بقشيش
   de reservatie|бронювання|reservation|réservation|حجز
   bestellen|замовляти|to order|commander|يطلب
   afruimen|прибирати зі столу|to clear the table|débarrasser|يرفع الأطباق`),
  hear:W(`Mogen wij bestellen?|Можна зробити замовлення?|May we order?|Pouvons-nous commander ?|هل يمكننا أن نطلب؟
   Hebt u een tafel voor vier?|У Вас є стіл на чотирьох?|Do you have a table for four?|Avez-vous une table pour quatre ?|هل عندكم طاولة لأربعة؟
   De rekening, alstublieft.|Рахунок, будь ласка.|The bill, please.|L’addition, s’il vous plaît.|الحساب من فضلك.
   Tafel zes wacht al lang.|Стіл шість уже довго чекає.|Table six has been waiting a long time.|La table six attend depuis longtemps.|الطاولة ستة تنتظر منذ وقت طويل.`),
  say:W(`Hebt u al gekozen?|Ви вже вибрали?|Have you chosen yet?|Avez-vous choisi ?|هل اخترتم؟
   Wilt u nog iets drinken?|Бажаєте ще щось випити?|Would you like something else to drink?|Voulez-vous encore boire quelque chose ?|هل تريدون شيئًا آخر للشرب؟
   Ik breng het menu meteen.|Я зараз же принесу меню.|I’ll bring the menu right away.|J’apporte le menu tout de suite.|أحضر القائمة حالًا.
   Smakelijk!|Смачного!|Enjoy your meal!|Bon appétit !|شهية طيبة!`),
  react:[['Ik ben allergisch voor noten.','Ik vraag het aan de kok.|Dat is negen euro.|Hier is uw jas.','allergisch',T('У мене алергія на горіхи.','I am allergic to nuts.','Je suis allergique aux noix.','عندي حساسية من المكسرات.')],
   ['Is er hier nog plaats?','Ja, deze tafel is vrij.|Ja, met suiker.|Nee, zonder ijs.','plaats',T('Тут ще є місце?','Is there still room here?','Il y a encore de la place ici ?','هل يوجد مكان هنا؟')],
   ['Kunnen we apart betalen?','Natuurlijk. Wie begint?|Ja, het is vers.|Nee, het is een voorgerecht.','apart',T('Можна заплатити окремо?','Can we pay separately?','Pouvons-nous payer séparément ?','هل يمكننا الدفع كل على حدة؟')]],
  build:[['S:de gast|V:bestelt|T:nu|O:een koffie.','bestellen',T('Гість зараз замовляє каву.','The guest is ordering a coffee now.','Le client commande un café maintenant.','الضيف يطلب قهوة الآن.')],
   ['S:ik|V:ruim|T:nu|O:de tafel|E:af.','ruimt',T('Зараз я прибираю зі столу.','I’m clearing the table now.','Je débarrasse la table maintenant.','أرفع الأطباق عن الطاولة الآن.')],
   ['V:wilt|S:u|T:nu|E:betalen?','betaalt',T('Бажаєте зараз розрахуватися?','Would you like to pay now?','Voulez-vous payer maintenant ?','هل تريد أن تدفع الآن؟')]],
  turns:D(`Goedenavond, wij hebben gereserveerd.|Добрий вечір, ми бронювали.|Good evening, we have a reservation.|Bonsoir, nous avons réservé.|مساء الخير، لدينا حجز.|Goedenavond! Op welke naam?|Добрий вечір! На яке ім’я?|Good evening! Under what name?|Bonsoir ! À quel nom ?|مساء الخير! بأي اسم؟
   Op naam van Janssens, voor twee.|На ім’я Янссенс, на двох.|Under the name Janssens, for two.|Au nom de Janssens, pour deux.|باسم يانسنس، لشخصين.|Welkom! Uw tafel is bij het raam.|Вітаємо! Ваш стіл біля вікна.|Welcome! Your table is by the window.|Bienvenue ! Votre table est près de la fenêtre.|أهلًا! طاولتكما قرب النافذة.
   Dank u. Wat is de soep van de dag?|Дякую. Який суп дня?|Thank you. What is the soup of the day?|Merci. Quelle est la soupe du jour ?|شكرًا. ما حساء اليوم؟|Vandaag is het tomatensoep.|Сьогодні томатний суп.|Today it is tomato soup.|Aujourd’hui, c’est de la soupe à la tomate.|اليوم حساء الطماطم.
   Lekker! Twee keer, alstublieft.|Чудово! Дві порції, будь ласка.|Nice! Two of those, please.|Super ! Deux, s’il vous plaît.|لذيذ! اثنان من فضلك.|En wat wilt u drinken?|А що питимете?|And what would you like to drink?|Et que voulez-vous boire ?|وماذا تريدان أن تشربا؟
   Een fles water met twee glazen.|Пляшку води і дві склянки.|A bottle of water with two glasses.|Une bouteille d’eau avec deux verres.|زجاجة ماء مع كأسين.|Komt eraan!|Зараз принесу!|Coming right up!|Ça arrive tout de suite !|حالًا!`),
  q:[['Voor hoeveel personen is de tafel?',T('На скількох осіб стіл?','How many people is the table for?','Pour combien de personnes est la table ?','لكم شخصًا الطاولة؟'),'Voor twee.|Voor vier.|Voor zes.'],['Wat drinken de gasten?',T('Що п’ють гості?','What are the guests drinking?','Que boivent les clients ?','ماذا يشرب الضيوف؟'),'Water.|Koffie.|Bier.']],
  be:['Een pintje, alstublieft.','spoken',T('У Бельгії «een pintje» — склянка світлого пива. Кажуть і «een pint».','In Belgium “een pintje” is a glass of lager. People also say “een pint”.','En Belgique, « een pintje » est un verre de bière blonde. On dit aussi « een pint ».','في بلجيكا «een pintje» كأس من البيرة الفاتحة. ويقولون أيضًا «een pint».')]},

 {id:'winkel',icon:'🛍️',file:'./modules/grammar/jobs/winkel.js?v=317',parts:25,nl:'In de winkel',tr:T('Продавець','Shop assistant','Vendeur','بائع'),
  words:W(`de klant|клієнт, покупець|customer|client|زبون
   de kassa|каса|till|caisse|صندوق الدفع
   het product|товар|product|produit|منتج
   het rek|полиця, стелаж|shelf|rayon|رف
   de prijs|ціна|price|prix|سعر
   de korting|знижка|discount|réduction|خصم
   de solden|розпродаж|sales|soldes|موسم التخفيضات
   het kasticket|чек|receipt|ticket de caisse|إيصال
   de maat|розмір|size|taille|مقاس
   de paskamer|примірочна|fitting room|cabine d’essayage|غرفة القياس
   de voorraad|запас товару|stock|stock|المخزون
   het magazijn|склад|stockroom|réserve|المستودع
   de winkelkar|візок|shopping trolley|caddie|عربة التسوق
   de tas|сумка|bag|sac|حقيبة
   de bon|талон|voucher|bon|قسيمة
   het wisselgeld|решта|change|monnaie|الباقي
   de barcode|штрихкод|barcode|code-barres|الباركود
   de etalage|вітрина|shop window|vitrine|واجهة المتجر
   ruilen|обмінювати|to exchange|échanger|يبدّل
   aanvullen|поповнювати|to restock|réassortir|يعيد التعبئة`),
  hear:W(`Hebt u dit in een andere maat?|У Вас є це в іншому розмірі?|Do you have this in another size?|Avez-vous ceci dans une autre taille ?|هل عندكم هذا بمقاس آخر؟
   Waar vind ik de melk?|Де мені знайти молоко?|Where can I find the milk?|Où est le lait ?|أين أجد الحليب؟
   Kan ik dit ruilen?|Можу я це обміняти?|Can I exchange this?|Je peux échanger ceci ?|هل يمكنني تبديل هذا؟
   Vul de rekken aan, alsjeblieft.|Поповни полиці, будь ласка.|Restock the shelves, please.|Remplis les rayons, s’il te plaît.|أعد تعبئة الرفوف من فضلك.`),
  say:W(`Kan ik u helpen?|Чим можу допомогти?|Can I help you?|Je peux vous aider ?|هل يمكنني مساعدتك؟
   Hebt u een klantenkaart?|У Вас є картка клієнта?|Do you have a loyalty card?|Avez-vous une carte de fidélité ?|هل عندك بطاقة زبون؟
   Ik kijk even in het magazijn.|Я гляну на складі.|I’ll have a look in the stockroom.|Je regarde dans la réserve.|سأنظر في المستودع.
   Dat is samen twaalf euro.|Разом дванадцять євро.|That is twelve euros altogether.|Ça fait douze euros en tout.|المجموع اثنا عشر يورو.`),
  react:[['Ik wil dit terugbrengen.','Hebt u het kasticket nog?|Dat is een mooie dag.|De paskamer is links.','terugbrengen',T('Я хочу це повернути.','I want to return this.','Je voudrais rapporter ceci.','أريد إرجاع هذا.')],
   ['Hoeveel kost deze jas?','Vijftig euro, met korting.|Maat veertig.|Aan de kassa.','kost',T('Скільки коштує ця куртка?','How much is this coat?','Combien coûte cette veste ?','كم ثمن هذا المعطف؟')],
   ['Tot hoe laat zijn jullie open?','Tot zes uur vanavond.|Drie euro per stuk.|Op het rek.','laat',T('До котрої ви працюєте?','What time are you open until?','Jusqu’à quelle heure êtes-vous ouverts ?','حتى أي ساعة يفتح المتجر؟')]],
  build:[['S:de klant|V:betaalt|T:nu|P:aan de kassa.','betalen',T('Клієнт зараз платить на касі.','The customer is paying at the till now.','Le client paie à la caisse maintenant.','الزبون يدفع الآن عند الصندوق.')],
   ['S:ik|V:vul|T:vanochtend|O:de rekken|E:aan.','vult',T('Сьогодні вранці я поповнюю полиці.','I’m restocking the shelves this morning.','Ce matin, je remplis les rayons.','أعيد تعبئة الرفوف هذا الصباح.')],
   ['V:zoekt|S:u|O:een andere kleur?','zoeken',T('Ви шукаєте інший колір?','Are you looking for another colour?','Vous cherchez une autre couleur ?','هل تبحث عن لون آخر؟')]],
  turns:D(`Goedemiddag, ik zoek een zwarte broek.|Добрий день, я шукаю чорні штани.|Good afternoon, I’m looking for black trousers.|Bonjour, je cherche un pantalon noir.|مساء الخير، أبحث عن بنطال أسود.|Welke maat hebt u?|Який у Вас розмір?|What size are you?|Quelle taille faites-vous ?|ما مقاسك؟
   Ik denk maat achtendertig.|Думаю, тридцять восьмий.|I think size thirty-eight.|Je pense que je fais du trente-huit.|أظن مقاس ثمانية وثلاثين.|Deze broeken hangen hier links.|Ці штани висять тут ліворуч.|These trousers are here on the left.|Ces pantalons sont ici à gauche.|هذه البنطلونات هنا على اليسار.
   Mag ik deze passen?|Можна приміряти ці?|May I try these on?|Je peux essayer celui-ci ?|هل يمكنني قياس هذا؟|Zeker, de paskamer is achteraan.|Звичайно, примірочна в кінці.|Of course, the fitting room is at the back.|Bien sûr, la cabine est au fond.|طبعًا، غرفة القياس في الخلف.
   Hij is een beetje te klein.|Вони трохи замалі.|They are a bit too small.|Il est un peu trop petit.|إنه صغير قليلًا.|Ik breng een maat groter.|Я принесу на розмір більші.|I’ll bring one size bigger.|J’apporte une taille au-dessus.|سأحضر مقاسًا أكبر.
   Ja, deze past perfect.|Так, ці сидять ідеально.|Yes, these fit perfectly.|Oui, celui-ci va parfaitement.|نعم، هذا مناسب تمامًا.|Mooi! U kunt aan de kassa betalen.|Чудово! Оплатити можна на касі.|Great! You can pay at the till.|Parfait ! Vous pouvez payer à la caisse.|رائع! يمكنك الدفع عند الصندوق.`),
  q:[['Wat zoekt de klant?',T('Що шукає клієнт?','What is the customer looking for?','Que cherche le client ?','عمّ يبحث الزبون؟'),'Een zwarte broek.|Een blauwe broek.|Een zwarte jas.'],['Waarom past de eerste broek niet?',T('Чому перші штани не підходять?','Why don’t the first trousers fit?','Pourquoi le premier pantalon ne va-t-il pas ?','لماذا لا يناسب البنطال الأول؟'),'Hij is te klein.|Hij is te groot.|Hij is te duur.']],
  be:['De solden beginnen in januari.','standard',T('У Бельгії сезонні знижки називають «de solden». У Нідерландах кажуть «de uitverkoop».','In Belgium the seasonal sales are called “de solden”. In the Netherlands people say “de uitverkoop”.','En Belgique, les soldes s’appellent « de solden ». Aux Pays-Bas, on dit « de uitverkoop ».','في بلجيكا تسمى التخفيضات الموسمية «de solden». وفي هولندا يقولون «de uitverkoop».')]},

 {id:'vrachtwagen',icon:'🚛',file:'./modules/grammar/jobs/vrachtwagen.js?v=317',parts:25,nl:'Met de vrachtwagen',tr:T('Водій вантажівки','Lorry driver','Chauffeur poids lourd','سائق شاحنة'),
  words:W(`de vrachtwagen|вантажівка|lorry|camion|شاحنة
   de aanhangwagen|причіп|trailer|remorque|مقطورة
   de lading|вантаж|load|chargement|حمولة
   de laadkade|вантажна рампа|loading dock|quai de chargement|رصيف التحميل
   de vrachtbrief|накладна|waybill|lettre de voiture|بوليصة الشحن
   de pallet|палета|pallet|palette|منصة نقالة
   de autosnelweg|автомагістраль|motorway|autoroute|طريق سريع
   de afrit|з’їзд|exit|sortie|مخرج
   de file|затор|traffic jam|embouteillage|ازدحام
   de omleiding|об’їзд|diversion|déviation|تحويلة
   het tankstation|заправка|petrol station|station-service|محطة وقود
   de parking|стоянка|car park|parking|موقف سيارات
   de pauze|перерва|break|pause|استراحة
   de tachograaf|тахограф|tachograph|tachygraphe|مسجّل السرعة
   de spiegel|дзеркало|mirror|rétroviseur|مرآة
   de spanband|стяжний ремінь|lashing strap|sangle|حزام تثبيت
   het gewicht|вага|weight|poids|الوزن
   de grens|кордон|border|frontière|الحدود
   laden|завантажувати|to load|charger|يحمّل
   lossen|розвантажувати|to unload|décharger|يفرّغ`),
  hear:W(`Rij maar naar kade drie.|Їдь до рампи три.|Drive to dock three.|Va au quai trois.|اذهب إلى الرصيف ثلاثة.
   Er is een file op de E40.|На E40 затор.|There is a traffic jam on the E40.|Il y a un embouteillage sur l’E40.|يوجد ازدحام على E40.
   Mag ik uw vrachtbrief zien?|Можна побачити Вашу накладну?|May I see your waybill?|Puis-je voir votre lettre de voiture ?|هل يمكنني رؤية بوليصة الشحن؟
   U moet hier even wachten.|Вам треба тут трохи зачекати.|You have to wait here for a moment.|Vous devez attendre ici un instant.|عليك أن تنتظر هنا قليلًا.`),
  say:W(`Ik kom twintig pallets lossen.|Я приїхав розвантажити двадцять палет.|I’ve come to unload twenty pallets.|Je viens décharger vingt palettes.|جئت لتفريغ عشرين منصة.
   Ik ben een halfuur te laat.|Я запізнююся на пів години.|I’m half an hour late.|J’ai une demi-heure de retard.|تأخرت نصف ساعة.
   Waar moet ik tekenen?|Де мені підписати?|Where do I have to sign?|Où dois-je signer ?|أين يجب أن أوقّع؟
   De lading zit goed vast.|Вантаж добре закріплено.|The load is well secured.|Le chargement est bien attaché.|الحمولة مثبتة جيدًا.`),
  react:[['Hoe zwaar is de lading?','Ongeveer acht ton.|Tot vanavond.|Op de autosnelweg.','zwaar',T('Скільки важить вантаж?','How heavy is the load?','Quel est le poids du chargement ?','كم وزن الحمولة؟')],
   ['Hoe laat komt u aan?','Rond elf uur, denk ik.|Twintig pallets.|Met de spanband.','laat',T('О котрій Ви прибудете?','What time will you arrive?','À quelle heure arrivez-vous ?','في أي ساعة تصل؟')],
   ['Mag ik hier parkeren?','Nee, dit is de laadzone.|Ja, het is dinsdag.|Nee, ik heb geen honger.','parkeren',T('Можна тут припаркуватися?','May I park here?','Je peux me garer ici ?','هل يمكنني الوقوف هنا؟')]],
  build:[['S:de chauffeur|V:neemt|T:om tien uur|O:een pauze.','nemen',T('О десятій водій робить перерву.','The driver takes a break at ten o’clock.','Le chauffeur prend une pause à dix heures.','السائق يأخذ استراحة في الساعة العاشرة.')],
   ['T:morgen|V:rijd|S:ik|D:naar Antwerpen.','rijdt',T('Завтра я їду до Антверпена.','Tomorrow I’m driving to Antwerp.','Demain, je roule jusqu’à Anvers.','غدًا أقود إلى أنتويرب.')],
   ['V:kunnen|S:jullie|T:nu|O:de vrachtwagen|E:lossen?','kunt',T('Ви можете зараз розвантажити вантажівку?','Can you unload the lorry now?','Pouvez-vous décharger le camion maintenant ?','هل يمكنكم تفريغ الشاحنة الآن؟')]],
  turns:D(`Goedemorgen. Voor welke firma komt u?|Доброго ранку. Від якої Ви фірми?|Good morning. Which company are you here for?|Bonjour. Vous venez pour quelle firme ?|صباح الخير. من أي شركة أنت؟|Voor Transport Maes. Ik kom laden.|Від Transport Maes. Я на завантаження.|For Transport Maes. I’ve come to load.|Pour Transport Maes. Je viens charger.|من شركة Transport Maes. جئت للتحميل.
   Hebt u het nummer van de bestelling?|У Вас є номер замовлення?|Do you have the order number?|Avez-vous le numéro de commande ?|هل عندك رقم الطلب؟|Ja, het staat op mijn vrachtbrief.|Так, він у моїй накладній.|Yes, it is on my waybill.|Oui, il est sur ma lettre de voiture.|نعم، هو على بوليصة الشحن.
   Goed. U mag naar kade vijf.|Добре. Можете їхати до рампи п’ять.|Good. You may go to dock five.|Bien. Vous pouvez aller au quai cinq.|حسنًا. يمكنك الذهاب إلى الرصيف خمسة.|Moet ik lang wachten?|Мені довго чекати?|Do I have to wait long?|Je dois attendre longtemps ?|هل أنتظر طويلًا؟
   Nee, een kwartiertje.|Ні, хвилин п’ятнадцять.|No, about a quarter of an hour.|Non, un petit quart d’heure.|لا، ربع ساعة تقريبًا.|Is er hier een toilet?|Тут є туалет?|Is there a toilet here?|Il y a des toilettes ici ?|هل يوجد مرحاض هنا؟
   Ja, binnen, de tweede deur rechts.|Так, усередині, другі двері праворуч.|Yes, inside, the second door on the right.|Oui, à l’intérieur, deuxième porte à droite.|نعم، في الداخل، الباب الثاني على اليمين.|Dank u wel!|Дуже дякую!|Thank you!|Merci beaucoup !|شكرًا جزيلًا!`),
  q:[['Naar welke kade moet de chauffeur?',T('До якої рампи їхати водієві?','Which dock does the driver have to go to?','À quel quai le chauffeur doit-il aller ?','إلى أي رصيف يذهب السائق؟'),'Kade vijf.|Kade twee.|Kade drie.'],['Wat komt de chauffeur doen?',T('Що приїхав робити водій?','What has the driver come to do?','Que vient faire le chauffeur ?','ماذا جاء السائق ليفعل؟'),'Laden.|Lossen.|Tanken.']],
  be:['Hij rijdt met een camion.','spoken',T('У Фландрії вантажівку часто називають «de camion», а водія — «de camionneur». Стандартно: «de vrachtwagen», «de vrachtwagenchauffeur».','In Flanders people often say “de camion” and “de camionneur”. Standard: “de vrachtwagen”, “de vrachtwagenchauffeur”.','En Flandre, on dit souvent « de camion » et « de camionneur ». Standard : « de vrachtwagen », « de vrachtwagenchauffeur ».','في فلاندرز يقولون كثيرًا «de camion» و«de camionneur». الفصيح: «de vrachtwagen» و«de vrachtwagenchauffeur».')]},

 {id:'productie',icon:'🏭',file:'./modules/grammar/jobs/productie.js?v=317',parts:25,nl:'In de fabriek',tr:T('Оператор виробництва','Production worker','Ouvrier de production','عامل إنتاج'),
  words:W(`de fabriek|завод|factory|usine|مصنع
   de machine|верстат, машина|machine|machine|آلة
   de transportband|конвеєр|conveyor belt|chaîne|سير ناقل
   de ploeg|бригада|team|équipe|فريق
   de ploegleider|керівник зміни|shift leader|chef d’équipe|رئيس الوردية
   de shift|зміна|shift|poste (horaire)|وردية
   de nachtshift|нічна зміна|night shift|équipe de nuit|الوردية الليلية
   de knop|кнопка|button|bouton|زر
   de noodstop|аварійна зупинка|emergency stop|arrêt d’urgence|زر التوقف الطارئ
   de storing|збій|fault|panne|عطل
   de doos|коробка|box|boîte|صندوق
   het etiket|етикетка|label|étiquette|ملصق
   de verpakking|упаковка|packaging|emballage|تغليف
   de oordoppen|беруші|earplugs|bouchons d’oreilles|سدادات الأذن
   de handschoenen|рукавиці|gloves|gants|قفازات
   de badge|перепустка|badge|badge|بطاقة الدخول
   de kwaliteit|якість|quality|qualité|الجودة
   de fout|помилка, брак|mistake|erreur|خطأ
   inpakken|пакувати|to pack|emballer|يغلّف
   sorteren|сортувати|to sort|trier|يفرز`),
  hear:W(`Druk op de groene knop.|Натисни зелену кнопку.|Press the green button.|Appuie sur le bouton vert.|اضغط على الزر الأخضر.
   De machine staat stil.|Верстат стоїть.|The machine has stopped.|La machine est à l’arrêt.|الآلة متوقفة.
   Draag altijd oordoppen.|Завжди користуйся берушами.|Always wear earplugs.|Porte toujours des bouchons d’oreilles.|استعمل دائمًا سدادات الأذن.
   Jij werkt volgende week in de nachtshift.|Наступного тижня ти працюєш у нічну зміну.|You are on the night shift next week.|La semaine prochaine, tu travailles de nuit.|تعمل الأسبوع القادم في الوردية الليلية.`),
  say:W(`Er is een storing aan de machine.|У верстаті збій.|There is a fault in the machine.|La machine a une panne.|يوجد عطل في الآلة.
   Mijn badge werkt niet.|Моя перепустка не працює.|My badge doesn’t work.|Mon badge ne fonctionne pas.|بطاقتي لا تعمل.
   Deze doos is beschadigd.|Ця коробка пошкоджена.|This box is damaged.|Cette boîte est abîmée.|هذا الصندوق تالف.
   Wanneer is de pauze?|Коли перерва?|When is the break?|Quand est la pause ?|متى الاستراحة؟`),
  react:[['De band loopt te snel!','Ik roep de ploegleider.|Dat is lekker.|Ik neem de trein.','snel',T('Конвеєр рухається надто швидко!','The belt is running too fast!','La chaîne va trop vite !','السير يتحرك أسرع من اللازم!')],
   ['Hoeveel dozen zijn er klaar?','Veertig, en nog tien te gaan.|Op de rode knop.|Naast de kantine.','hoeveel',T('Скільки коробок готово?','How many boxes are ready?','Combien de boîtes sont prêtes ?','كم صندوقًا جاهزًا؟')],
   ['Kan je morgen vroeger beginnen?','Ja, hoe laat precies?|Ja, met handschoenen.|Nee, de doos is leeg.','vroeger',T('Можеш завтра почати раніше?','Can you start earlier tomorrow?','Peux-tu commencer plus tôt demain ?','هل يمكنك أن تبدأ أبكر غدًا؟')]],
  build:[['S:de machine|V:stopt|T:om tien uur.','stoppen',T('О десятій машина зупиняється.','The machine stops at ten o’clock.','La machine s’arrête à dix heures.','تتوقف الآلة في الساعة العاشرة.')],
   ['S:wij|V:pakken|T:vandaag|O:de flessen|E:in.','pakt',T('Сьогодні ми пакуємо пляшки.','We are packing the bottles today.','Nous emballons les bouteilles aujourd’hui.','نغلّف الزجاجات اليوم.')],
   ['V:werk|S:jij|T:morgen|P:in de fabriek?','werkt',T('Ти завтра працюєш на заводі?','Are you working at the factory tomorrow?','Tu travailles à l’usine demain ?','هل تعمل في المصنع غدًا؟')]],
  turns:D(`Hallo, jij bent nieuw in onze ploeg?|Привіт, ти новенький у нашій зміні?|Hello, are you new in our team?|Salut, tu es nouveau dans notre équipe ?|مرحبًا، أنت جديد في فريقنا؟|Ja, vandaag is mijn eerste dag.|Так, сьогодні мій перший день.|Yes, today is my first day.|Oui, c’est mon premier jour.|نعم، اليوم هو يومي الأول.
   Welkom! Jij sorteert de flessen.|Вітаю! Ти сортуєш пляшки.|Welcome! You sort the bottles.|Bienvenue ! Tu tries les bouteilles.|أهلًا! أنت تفرز الزجاجات.|Wat doe ik met een kapotte fles?|Що робити з розбитою пляшкою?|What do I do with a broken bottle?|Que faire d’une bouteille cassée ?|ماذا أفعل بزجاجة مكسورة؟
   Die leg je met handschoenen in de rode bak.|Її клади в рукавицях у червоний контейнер.|Put it in the red bin, with gloves on.|Tu la mets dans le bac rouge, avec des gants.|ضعها في الصندوق الأحمر وأنت تلبس القفازات.|En als de band stopt?|А якщо конвеєр зупиниться?|And if the belt stops?|Et si la chaîne s’arrête ?|وإذا توقف السير؟
   Dan roep je mij. Raak niets aan!|Тоді клич мене. Нічого не чіпай!|Then call me. Don’t touch anything!|Alors tu m’appelles. Ne touche à rien !|حينها نادني. لا تلمس شيئًا!|Begrepen. Wanneer is de pauze?|Зрозуміло. Коли перерва?|Understood. When is the break?|Compris. Quand est la pause ?|مفهوم. متى الاستراحة؟
   Om tien uur, een kwartier.|О десятій, чверть години.|At ten, a quarter of an hour.|À dix heures, un quart d’heure.|في العاشرة، ربع ساعة.|Prima, dank je.|Добре, дякую.|Fine, thank you.|Parfait, merci.|ممتاز، شكرًا.`),
  q:[['Waar gaan de kapotte flessen naartoe?',T('Куди кладуть розбиті пляшки?','Where do the broken bottles go?','Où vont les bouteilles cassées ?','أين توضع الزجاجات المكسورة؟'),'In de rode bak.|In de groene bak.|Op de band.'],['Hoelang duurt de pauze?',T('Скільки триває перерва?','How long is the break?','Combien de temps dure la pause ?','كم تستغرق الاستراحة؟'),'Een kwartier.|Een halfuur.|Een uur.']],
  be:['Ik sta met de vroege.','spoken',T('У Бельгії так кажуть про робочі зміни: «de vroege», «de late», «de nacht». Повністю: «Ik werk in de vroege shift».','In Belgium people talk about shifts this way: “de vroege”, “de late”, “de nacht”. In full: “Ik werk in de vroege shift”.','En Belgique, on parle ainsi des équipes : « de vroege », « de late », « de nacht ». Forme complète : « Ik werk in de vroege shift ».','في بلجيكا يقولون هكذا عن الورديات: «de vroege» و«de late» و«de nacht». والصيغة الكاملة: «Ik werk in de vroege shift».')]},

 {id:'hotel',icon:'🛎️',file:'./modules/grammar/jobs/hotel.js?v=317',parts:25,nl:'In het hotel',tr:T('Працівник готелю','Hotel worker','Employé d’hôtel','عامل فندق'),
  words:W(`de receptie|рецепція|reception|réception|الاستقبال
   de gast|гість|guest|client|ضيف
   de kamer|номер, кімната|room|chambre|غرفة
   de sleutelkaart|картка-ключ|key card|carte-clé|بطاقة المفتاح
   de verdieping|поверх|floor|étage|طابق
   de lift|ліфт|lift|ascenseur|مصعد
   de koffer|валіза|suitcase|valise|حقيبة سفر
   het bed|ліжко|bed|lit|سرير
   het laken|простирадло|sheet|drap|ملاءة
   het kussen|подушка|pillow|oreiller|وسادة
   de handdoek|рушник|towel|serviette de bain|منشفة
   de badkamer|ванна кімната|bathroom|salle de bains|حمّام
   de zeep|мило|soap|savon|صابون
   het ontbijt|сніданок|breakfast|petit déjeuner|فطور
   de reservatie|бронювання|reservation|réservation|حجز
   het vertrek|виїзд|departure|départ|المغادرة
   de aankomst|прибуття|arrival|arrivée|الوصول
   de stofzuiger|пилосос|vacuum cleaner|aspirateur|مكنسة كهربائية
   schoonmaken|прибирати|to clean|nettoyer|ينظّف
   verversen|замінювати на свіже|to change for fresh|changer (le linge)|يغيّر البياضات`),
  hear:W(`Mag ik een extra handdoek?|Можна ще один рушник?|May I have an extra towel?|Je peux avoir une serviette de plus ?|هل يمكنني الحصول على منشفة إضافية؟
   De gast van kamer acht vertrekt vandaag.|Гість із номера вісім сьогодні виїжджає.|The guest in room eight is leaving today.|Le client de la chambre huit part aujourd’hui.|ضيف الغرفة ثمانية يغادر اليوم.
   Hoe laat is het ontbijt?|О котрій сніданок?|What time is breakfast?|À quelle heure est le petit déjeuner ?|في أي ساعة الفطور؟
   Maak eerst de tweede verdieping schoon.|Спершу прибери третій поверх.|Clean the second floor first.|Nettoie d’abord le deuxième étage.|نظّف الطابق الثاني أولًا.`),
  say:W(`Mag ik de kamer schoonmaken?|Можна прибрати в номері?|May I clean the room?|Je peux faire la chambre ?|هل يمكنني تنظيف الغرفة؟
   Hebt u een reservatie?|У Вас є бронювання?|Do you have a reservation?|Avez-vous une réservation ?|هل عندك حجز؟
   Uw kamer is op de derde verdieping.|Ваш номер на четвертому поверсі.|Your room is on the third floor.|Votre chambre est au troisième étage.|غرفتك في الطابق الثالث.
   Kamer tien is klaar.|Номер десять готовий.|Room ten is ready.|La chambre dix est prête.|الغرفة عشرة جاهزة.`),
  react:[['De lamp in mijn kamer is kapot.','Ik stuur meteen iemand.|Het ontbijt is om acht uur.|De lift is links.','kapot',T('У моєму номері не працює лампа.','The lamp in my room is broken.','La lampe de ma chambre est cassée.','المصباح في غرفتي معطل.')],
   ['Mag ik mijn koffer hier laten?','Ja, wij bewaren hem.|Ja, met twee kussens.|Nee, dat is de receptie.','koffer',T('Можна залишити тут валізу?','May I leave my suitcase here?','Je peux laisser ma valise ici ?','هل يمكنني ترك حقيبتي هنا؟')],
   ['Is er een lift?','Ja, naast de receptie.|Ja, met zeep.|Nee, om zeven uur.','lift',T('Тут є ліфт?','Is there a lift?','Il y a un ascenseur ?','هل يوجد مصعد؟')]],
  build:[['S:ik|V:breng|T:meteen|O:schone lakens.','brengt',T('Я зараз же принесу чисті простирадла.','I’ll bring clean sheets right away.','J’apporte tout de suite des draps propres.','أحضر ملاءات نظيفة حالًا.')],
   ['S:de gasten|V:komen|T:vanavond|E:aan.','komt',T('Гості прибувають сьогодні ввечері.','The guests arrive this evening.','Les clients arrivent ce soir.','يصل الضيوف هذا المساء.')],
   ['V:hebt|S:u|O:nog handdoeken|A:nodig?','hebben',T('Вам потрібні ще рушники?','Do you need any more towels?','Avez-vous encore besoin de serviettes ?','هل تحتاج إلى مناشف أخرى؟')]],
  turns:D(`Goedenavond, ik heb een kamer gereserveerd.|Добрий вечір, я бронював номер.|Good evening, I have booked a room.|Bonsoir, j’ai réservé une chambre.|مساء الخير، حجزت غرفة.|Welkom! Wat is uw naam?|Ласкаво просимо! Як Вас звати?|Welcome! What is your name?|Bienvenue ! Quel est votre nom ?|أهلًا! ما اسمك؟
   Peter Claes, voor twee nachten.|Петер Клас, на дві ночі.|Peter Claes, for two nights.|Peter Claes, pour deux nuits.|بيتر كلاس، لليلتين.|U hebt kamer twintig, op de eerste verdieping.|У Вас номер двадцять, на другому поверсі.|You have room twenty, on the first floor.|Vous avez la chambre vingt, au premier étage.|لك الغرفة عشرون في الطابق الأول.
   Dank u. Is het ontbijt inbegrepen?|Дякую. Сніданок входить у ціну?|Thank you. Is breakfast included?|Merci. Le petit déjeuner est compris ?|شكرًا. هل الفطور مشمول؟|Ja, van zeven tot tien uur.|Так, від сьомої до десятої.|Yes, from seven to ten.|Oui, de sept heures à dix heures.|نعم، من السابعة إلى العاشرة.
   En is er wifi?|А вай-фай є?|And is there Wi-Fi?|Et il y a le wifi ?|وهل يوجد واي فاي؟|Ja, het wachtwoord staat op de kaart.|Так, пароль на картці.|Yes, the password is on the card.|Oui, le mot de passe est sur la carte.|نعم، كلمة السر على البطاقة.
   Heel goed. Tot morgen!|Дуже добре. До завтра!|Very good. See you tomorrow!|Très bien. À demain !|جيد جدًا. إلى الغد!|Goedenacht, meneer Claes!|На добраніч, пане Клас!|Good night, Mr Claes!|Bonne nuit, monsieur Claes !|تصبح على خير، سيد كلاس!`),
  q:[['Hoelang blijft de gast?',T('На скільки залишається гість?','How long is the guest staying?','Combien de temps reste le client ?','كم سيبقى الضيف؟'),'Twee nachten.|Een nacht.|Een week.'],['Waar staat het wachtwoord van de wifi?',T('Де написано пароль від вай-фаю?','Where is the Wi-Fi password?','Où est le mot de passe du wifi ?','أين كلمة سر الواي فاي؟'),'Op de kaart.|In de lift.|Op de rekening.']],
  be:['Uw kamer is op het gelijkvloers.','standard',T('У Бельгії перший (наземний) поверх називають «het gelijkvloers». У Нідерландах — «de begane grond». Отже «de eerste verdieping» — це наш другий поверх.','In Belgium the ground floor is “het gelijkvloers”. In the Netherlands it is “de begane grond”. “De eerste verdieping” is one floor higher.','En Belgique, le rez-de-chaussée s’appelle « het gelijkvloers ». Aux Pays-Bas : « de begane grond ». « De eerste verdieping » est un étage plus haut.','في بلجيكا يسمى الطابق الأرضي «het gelijkvloers». وفي هولندا «de begane grond». أما «de eerste verdieping» فهو الطابق الذي فوقه.')]},

 {id:'landbouw',icon:'🚜',file:'./modules/grammar/jobs/landbouw.js?v=317',parts:25,nl:'Op de boerderij',tr:T('Працівник ферми','Farm worker','Ouvrier agricole','عامل زراعي'),
  words:W(`de boerderij|ферма|farm|ferme|مزرعة
   de boer|фермер|farmer|agriculteur|مزارع
   het veld|поле|field|champ|حقل
   de serre|теплиця|greenhouse|serre|بيت زجاجي
   de tractor|трактор|tractor|tracteur|جرّار
   de koe|корова|cow|vache|بقرة
   het varken|свиня|pig|cochon|خنزير
   de kip|курка|chicken|poule|دجاجة
   de stal|хлів|barn|étable|حظيرة
   de oogst|врожай|harvest|récolte|محصول
   de aardbei|полуниця|strawberry|fraise|فراولة
   de tomaat|помідор|tomato|tomate|طماطم
   de peer|груша|pear|poire|إجاصة
   de aardappel|картопля|potato|pomme de terre|بطاطس
   de bak|ящик|crate|bac|صندوق
   de laarzen|чоботи|boots|bottes|جزمة
   het voer|корм|animal feed|nourriture (des animaux)|علف
   de regen|дощ|rain|pluie|مطر
   plukken|збирати, зривати|to pick|cueillir|يقطف
   planten|саджати|to plant|planter|يزرع`),
  hear:W(`Pluk alleen de rode aardbeien.|Збирай лише червоні полуниці.|Pick only the red strawberries.|Cueille seulement les fraises rouges.|اقطف الفراولة الحمراء فقط.
   We beginnen morgen om zes uur.|Завтра ми починаємо о шостій.|We start at six tomorrow.|Demain, on commence à six heures.|نبدأ غدًا في السادسة.
   Leg ze voorzichtig in de bak.|Клади їх обережно в ящик.|Put them carefully in the crate.|Mets-les doucement dans le bac.|ضعها بلطف في الصندوق.
   De koeien moeten nog eten.|Корови ще мають поїсти.|The cows still have to eat.|Les vaches doivent encore manger.|ما زال على الأبقار أن تأكل.`),
  say:W(`Mijn bak is vol.|Мій ящик повний.|My crate is full.|Mon bac est plein.|صندوقي ممتلئ.
   Waar begin ik?|Звідки мені починати?|Where do I start?|Je commence où ?|من أين أبدأ؟
   Mag ik wat water drinken?|Можна попити води?|May I drink some water?|Je peux boire un peu d’eau ?|هل يمكنني شرب بعض الماء؟
   Deze tomaten zijn nog groen.|Ці помідори ще зелені.|These tomatoes are still green.|Ces tomates sont encore vertes.|هذه الطماطم ما زالت خضراء.`),
  react:[['Hoeveel bakken heb je geplukt?','Al vijftien bakken.|Morgen om zes uur.|In de stal.','hoeveel',T('Скільки ящиків ти назбирав?','How many crates have you picked?','Combien de bacs as-tu cueillis ?','كم صندوقًا قطفت؟')],
   ['Heb je laarzen bij je?','Nee, ik heb alleen schoenen.|Ja, de koe eet gras.|Ja, om kwart over zes.','laarzen',T('У тебе є з собою чоботи?','Do you have boots with you?','Tu as des bottes avec toi ?','هل معك جزمة؟')],
   ['Het is vandaag heel warm.','Ja, ik drink veel water.|Ja, ik neem mijn jas.|Ja, het sneeuwt hard.','warm',T('Сьогодні дуже спекотно.','It is very hot today.','Il fait très chaud aujourd’hui.','الجو حار جدًا اليوم.')]],
  build:[['S:wij|V:plukken|T:vandaag|O:peren.','plukt',T('Сьогодні ми збираємо груші.','We are picking pears today.','Nous cueillons des poires aujourd’hui.','نقطف الإجاص اليوم.')],
   ['S:de boer|V:rijdt|T:nu|D:naar het veld.','rijden',T('Фермер зараз їде в поле.','The farmer is driving to the field now.','L’agriculteur va au champ maintenant.','يذهب المزارع الآن إلى الحقل.')],
   ['V:staan|S:de koeien|T:nu|P:in de stal?','staat',T('Корови зараз у хліві?','Are the cows in the barn now?','Les vaches sont dans l’étable maintenant ?','هل الأبقار في الحظيرة الآن؟')]],
  turns:D(`Goedemorgen! Ben je klaar voor de pluk?|Доброго ранку! Готовий до збирання?|Good morning! Are you ready for the picking?|Bonjour ! Prêt pour la cueillette ?|صباح الخير! هل أنت جاهز للقطف؟|Ja. Wat plukken we vandaag?|Так. Що ми сьогодні збираємо?|Yes. What are we picking today?|Oui. Qu’est-ce qu’on cueille aujourd’hui ?|نعم. ماذا نقطف اليوم؟
   Tomaten, in de tweede serre.|Помідори, у другій теплиці.|Tomatoes, in the second greenhouse.|Des tomates, dans la deuxième serre.|طماطم، في البيت الزجاجي الثاني.|Ook de oranje tomaten?|Помаранчеві теж?|The orange ones too?|Les tomates orange aussi ?|البرتقالية أيضًا؟
   Nee, alleen de rode.|Ні, лише червоні.|No, only the red ones.|Non, seulement les rouges.|لا، الحمراء فقط.|En waar zet ik de volle bakken?|А куди ставити повні ящики?|And where do I put the full crates?|Et où je mets les bacs pleins ?|وأين أضع الصناديق الممتلئة؟
   Naast de deur. Ik haal ze op.|Біля дверей. Я їх заберу.|Next to the door. I’ll collect them.|À côté de la porte. Je viens les chercher.|بجانب الباب. سآخذها أنا.|Tot hoe laat werken we?|До котрої ми працюємо?|What time do we work until?|On travaille jusqu’à quelle heure ?|حتى أي ساعة نعمل؟
   Tot twee uur, dan is het te warm.|До другої, потім надто спекотно.|Until two, then it is too hot.|Jusqu’à deux heures, après il fait trop chaud.|حتى الثانية، بعدها يصبح الجو حارًا جدًا.|Goed, ik begin eraan.|Добре, беруся до роботи.|Good, I’ll get started.|Bien, je m’y mets.|حسنًا، سأبدأ.`),
  q:[['Welke tomaten moet hij plukken?',T('Які помідори треба збирати?','Which tomatoes does he have to pick?','Quelles tomates doit-il cueillir ?','أي طماطم يجب أن يقطف؟'),'Alleen de rode.|Alleen de groene.|Alle tomaten.'],['Tot hoe laat werken ze?',T('До котрої вони працюють?','What time do they work until?','Jusqu’à quelle heure travaillent-ils ?','حتى أي ساعة يعملون؟'),'Tot twee uur.|Tot drie uur.|Tot zes uur.']],
  be:['Voor seizoenswerk krijg je een plukkaart.','standard',T('«De plukkaart» — картка сезонного працівника в Бельгії, у якій записують відпрацьовані дні.','“De plukkaart” is the seasonal worker’s card in Belgium. The days worked are written on it.','« De plukkaart » est la carte du travailleur saisonnier en Belgique. On y note les jours travaillés.','«de plukkaart» هي بطاقة العامل الموسمي في بلجيكا، وتُسجَّل فيها أيام العمل.')]},

 {id:'it',icon:'💻',file:'./modules/grammar/jobs/it.js?v=317',parts:25,nl:'Bij de IT-dienst',tr:T('Системний адміністратор','System administrator','Administrateur système','مدير أنظمة'),
  words:W(`de computer|комп’ютер|computer|ordinateur|حاسوب
   de laptop|ноутбук|laptop|ordinateur portable|حاسوب محمول
   het scherm|екран|screen|écran|شاشة
   het toetsenbord|клавіатура|keyboard|clavier|لوحة المفاتيح
   de muis|миша|mouse|souris|فأرة
   de printer|принтер|printer|imprimante|طابعة
   de server|сервер|server|serveur|خادم
   het netwerk|мережа|network|réseau|شبكة
   de kabel|кабель|cable|câble|كابل
   het wachtwoord|пароль|password|mot de passe|كلمة السر
   de gebruiker|користувач|user|utilisateur|مستخدم
   het account|обліковий запис|account|compte|حساب
   het bestand|файл|file|fichier|ملف
   de map|папка|folder|dossier|مجلد
   de back-up|резервна копія|backup|sauvegarde|نسخة احتياطية
   de update|оновлення|update|mise à jour|تحديث
   de foutmelding|повідомлення про помилку|error message|message d’erreur|رسالة خطأ
   het ticket|заявка|ticket|ticket (demande)|طلب دعم
   inloggen|входити в систему|to log in|se connecter|يسجّل الدخول
   opslaan|зберігати|to save|enregistrer|يحفظ`),
  hear:W(`Ik kan niet inloggen.|Я не можу увійти.|I can’t log in.|Je n’arrive pas à me connecter.|لا أستطيع تسجيل الدخول.
   Het internet is heel traag.|Інтернет дуже повільний.|The internet is very slow.|Internet est très lent.|الإنترنت بطيء جدًا.
   De printer doet niets.|Принтер нічого не робить.|The printer does nothing.|L’imprimante ne fait rien.|الطابعة لا تفعل شيئًا.
   Ik ben mijn wachtwoord vergeten.|Я забув свій пароль.|I have forgotten my password.|J’ai oublié mon mot de passe.|نسيت كلمة السر.`),
  say:W(`Start de computer opnieuw op.|Перезавантаж комп’ютер.|Restart the computer.|Redémarre l’ordinateur.|أعد تشغيل الحاسوب.
   Welke foutmelding ziet u?|Яке повідомлення про помилку Ви бачите?|Which error message do you see?|Quel message d’erreur voyez-vous ?|أي رسالة خطأ ترى؟
   Ik maak een ticket voor u.|Я створю для Вас заявку.|I’ll create a ticket for you.|Je crée un ticket pour vous.|سأنشئ لك طلب دعم.
   Het probleem is opgelost.|Проблему вирішено.|The problem is solved.|Le problème est résolu.|حُلّت المشكلة.`),
  react:[['Mijn scherm blijft zwart.','Zit de kabel er goed in?|Is de koffie warm?|Hij komt om vijf uur.','zwart',T('Мій екран лишається чорним.','My screen stays black.','Mon écran reste noir.','شاشتي تبقى سوداء.')],
   ['Hoelang duurt de update?','Ongeveer twintig minuten.|Drie nieuwe laptops.|Naast de server.','hoelang',T('Скільки триває оновлення?','How long does the update take?','Combien de temps dure la mise à jour ?','كم يستغرق التحديث؟')],
   ['Zijn mijn bestanden weg?','Nee, er is een back-up.|Nee, de muis is klein.|Ja, morgen is het maandag.','bestanden',T('Мої файли зникли?','Are my files gone?','Mes fichiers ont disparu ?','هل اختفت ملفاتي؟')]],
  build:[['S:ik|V:installeer|T:vandaag|O:de update.','installeert',T('Сьогодні я встановлюю оновлення.','I’m installing the update today.','J’installe la mise à jour aujourd’hui.','أثبّت التحديث اليوم.')],
   ['S:de gebruiker|V:moet|O:zijn wachtwoord|E:wijzigen.','moeten',T('Користувач має змінити свій пароль.','The user has to change his password.','L’utilisateur doit changer son mot de passe.','يجب على المستخدم تغيير كلمة السر.')],
   ['V:werkt|S:het netwerk|A:weer normaal?','werken',T('Мережа знову працює нормально?','Is the network working normally again?','Le réseau fonctionne de nouveau normalement ?','هل تعمل الشبكة بشكل طبيعي من جديد؟')]],
  turns:D(`Hallo, met de boekhouding. Mijn printer werkt niet.|Алло, це бухгалтерія. Мій принтер не працює.|Hello, accounts here. My printer doesn’t work.|Allô, ici la comptabilité. Mon imprimante ne marche pas.|مرحبًا، هنا المحاسبة. طابعتي لا تعمل.|Staat de printer aan?|Принтер увімкнено?|Is the printer on?|L’imprimante est allumée ?|هل الطابعة مشغّلة؟
   Ja, er brandt een groen lampje.|Так, горить зелена лампочка.|Yes, a green light is on.|Oui, un voyant vert est allumé.|نعم، يوجد ضوء أخضر.|Ziet u een foutmelding op uw scherm?|Бачите на екрані повідомлення про помилку?|Do you see an error message on your screen?|Voyez-vous un message d’erreur à l’écran ?|هل ترى رسالة خطأ على الشاشة؟
   Ja: “geen papier”.|Так: «немає паперу».|Yes: “no paper”.|Oui : « pas de papier ».|نعم: «لا يوجد ورق».|Kunt u papier in de lade leggen?|Можете покласти папір у лоток?|Can you put paper in the tray?|Pouvez-vous mettre du papier dans le bac ?|هل يمكنك وضع الورق في الدرج؟
   Een momentje. Ja, hij print!|Хвилинку. Так, друкує!|One moment. Yes, it is printing!|Un instant. Oui, elle imprime !|لحظة. نعم، إنها تطبع!|Mooi, dan sluit ik het ticket.|Чудово, тоді я закриваю заявку.|Great, then I’ll close the ticket.|Parfait, alors je ferme le ticket.|رائع، إذن أغلق الطلب.
   Dat was makkelijk. Bedankt!|Це було легко. Дякую!|That was easy. Thanks!|C’était facile. Merci !|كان ذلك سهلًا. شكرًا!|Graag gedaan. Nog een fijne dag!|Прошу. Гарного дня!|You’re welcome. Have a nice day!|Avec plaisir. Bonne journée !|على الرحب والسعة. يومًا سعيدًا!`),
  q:[['Wat is het probleem met de printer?',T('Яка проблема з принтером?','What is the problem with the printer?','Quel est le problème de l’imprimante ?','ما مشكلة الطابعة؟'),'Er is geen papier.|Hij staat uit.|De kabel is kapot.'],['Waar werkt de collega?',T('Де працює колега?','Where does the colleague work?','Où travaille le collègue ?','أين يعمل الزميل؟'),'In de boekhouding.|In het magazijn.|Aan de receptie.']],
  be:['Mijn gsm is plat.','spoken',T('У Бельгії мобільний телефон — «de gsm», у Нідерландах — «het mobieltje» або «de mobiel». «Plat» означає розряджений.','In Belgium a mobile phone is “de gsm”, in the Netherlands “het mobieltje” or “de mobiel”. “Plat” means out of battery.','En Belgique, le portable s’appelle « de gsm », aux Pays-Bas « het mobieltje » ou « de mobiel ». « Plat » veut dire déchargé.','في بلجيكا الهاتف المحمول هو «de gsm»، وفي هولندا «het mobieltje» أو «de mobiel». و«plat» تعني فارغ البطارية.')]},

 {id:'kinderen',icon:'🧸',file:'./modules/grammar/jobs/kinderen.js?v=317',parts:25,nl:'In de kinderopvang',tr:T('Вихователь у дитсадку','Childcare worker','Accueillant d’enfants','مربّي أطفال'),
  words:W(`het kind|дитина|child|enfant|طفل
   de baby|немовля|baby|bébé|رضيع
   de peuter|малюк (1–3 роки)|toddler|tout-petit|طفل دارج (1–3 سنوات)
   de ouder|батько або мати|parent|parent|أحد الوالدين
   de luier|підгузок|nappy|couche|حفاض
   de fles|пляшечка|bottle|biberon|رضّاعة
   de fopspeen|соска|dummy|tétine|لهّاية
   het speelgoed|іграшки|toys|jouets|ألعاب
   de knuffel|м’яка іграшка|soft toy|doudou|دمية قماشية
   de blokken|кубики|blocks|cubes|مكعبات
   het bedje|ліжечко|cot|petit lit|سرير الطفل
   het dutje|денний сон|nap|sieste|قيلولة
   het fruit|фрукти|fruit|fruits|فاكهة
   de slab|слинявчик|bib|bavoir|مريلة الطفل
   de jas|куртка|coat|manteau|معطف
   het boekje|книжечка|little book|petit livre|كتاب صغير
   de buggy|візочок|pushchair|poussette|عربة الطفل
   het liedje|пісенька|song|chanson|أغنية
   spelen|гратися|to play|jouer|يلعب
   troosten|заспокоювати|to comfort|consoler|يواسي`),
  hear:W(`Heeft Noor goed gegeten?|Ноор добре поїла?|Did Noor eat well?|Noor a bien mangé ?|هل أكلت نور جيدًا؟
   Zijn oma haalt hem vandaag op.|Сьогодні його забере його бабуся.|His grandma is picking him up today.|Sa grand-mère vient le chercher aujourd’hui.|جدته ستأخذه اليوم.
   Hij heeft een beetje koorts.|У нього невелика температура.|He has a slight fever.|Il a un peu de fièvre.|عنده حرارة خفيفة.
   Ik wil naar mama!|Я хочу до мами!|I want my mummy!|Je veux maman !|أريد ماما!`),
  say:W(`Kom, we wassen onze handen.|Ходімо мити руки.|Come, let’s wash our hands.|Viens, on se lave les mains.|تعال نغسل أيدينا.
   Ze heeft twee uur geslapen.|Вона спала дві години.|She slept for two hours.|Elle a dormi deux heures.|نامت ساعتين.
   Mama komt straks terug.|Мама скоро повернеться.|Mummy will be back soon.|Maman revient tout à l’heure.|ماما ستعود بعد قليل.
   Wie mag hem ophalen?|Хто може його забрати?|Who may pick him up?|Qui peut venir le chercher ?|من يمكنه أن يأخذه؟`),
  react:[['Waarom huilt Lucas?','Hij is moe, denk ik.|Hij speelt met blokken.|Hij is drie jaar.','waarom',T('Чому Лукас плаче?','Why is Lucas crying?','Pourquoi Lucas pleure-t-il ?','لماذا يبكي لوكاس؟')],
   ['Is ze allergisch voor iets?','Ja, voor melk.|Ja, om vier uur.|Nee, ze heet Emma.','allergisch',T('У неї є на щось алергія?','Is she allergic to anything?','Est-elle allergique à quelque chose ?','هل عندها حساسية من شيء؟')],
   ['Ik moet plassen!','Kom, we gaan naar het toilet.|Kom, we eten een appel.|Trek je jas aan.','plassen',T('Я хочу пісяти!','I need a wee!','Je dois faire pipi !','أريد التبول!')]],
  build:[['S:de kinderen|V:spelen|T:nu|P:in de tuin.','speelt',T('Діти зараз граються в саду.','The children are playing in the garden now.','Les enfants jouent dans le jardin maintenant.','يلعب الأطفال الآن في الحديقة.')],
   ['S:ik|V:lees|T:na het eten|O:een boekje|E:voor.','leest',T('Після їжі я читаю вголос книжечку.','After the meal I read a little book aloud.','Après le repas, je lis un petit livre à voix haute.','بعد الأكل أقرأ كتابًا صغيرًا بصوت عالٍ.')],
   ['V:heeft|S:de baby|T:al|E:gedronken?','hebben',T('Немовля вже пило?','Has the baby had a drink yet?','Le bébé a déjà bu ?','هل شرب الرضيع؟')]],
  turns:D(`Goedemiddag! Hoe was het met Mila?|Добрий день! Як там Міла?|Good afternoon! How was Mila?|Bonjour ! Comment ça s’est passé avec Mila ?|مساء الخير! كيف كانت ميلا؟|Heel goed. Ze heeft veel gespeeld.|Дуже добре. Вона багато гралася.|Very good. She played a lot.|Très bien. Elle a beaucoup joué.|جيدة جدًا. لعبت كثيرًا.
   Heeft ze ook geslapen?|А поспала?|Did she sleep too?|Elle a aussi dormi ?|هل نامت أيضًا؟|Ja, van een tot half drie.|Так, від першої до пів на третю.|Yes, from one to half past two.|Oui, d’une heure à deux heures et demie.|نعم، من الواحدة إلى الثانية والنصف.
   En heeft ze gegeten?|А поїла?|And did she eat?|Et elle a mangé ?|وهل أكلت؟|Een beetje soep en een banaan.|Трохи супу й банан.|A little soup and a banana.|Un peu de soupe et une banane.|قليلًا من الحساء وموزة.
   Fijn. Hebt u nog luiers?|Добре. У Вас ще є підгузки?|Good. Do you still have nappies?|Parfait. Avez-vous encore des couches ?|جيد. هل بقي عندكم حفاضات؟|Nog twee. Kunt u morgen nieuwe meebrengen?|Ще два. Можете завтра принести нові?|Two left. Can you bring new ones tomorrow?|Encore deux. Pouvez-vous en apporter de nouvelles demain ?|بقي اثنان. هل يمكنك إحضار حفاضات جديدة غدًا؟
   Dat doe ik. Kom, Mila, we gaan naar huis!|Принесу. Ходімо, Міло, додому!|I will. Come, Mila, we’re going home!|D’accord. Viens, Mila, on rentre !|سأفعل. تعالي يا ميلا، نذهب إلى البيت!|Dag Mila! Tot morgen!|Бувай, Міло! До завтра!|Bye Mila! See you tomorrow!|Au revoir Mila ! À demain !|مع السلامة يا ميلا! إلى الغد!`),
  q:[['Tot hoe laat heeft Mila geslapen?',T('До котрої спала Міла?','What time did Mila sleep until?','Jusqu’à quelle heure Mila a-t-elle dormi ?','حتى أي ساعة نامت ميلا؟'),'Tot half drie.|Tot een uur.|Tot half vier.'],['Wat moet de mama meebrengen?',T('Що має принести мама?','What does the mum have to bring?','Que doit apporter la maman ?','ماذا يجب أن تحضر الأم؟'),'Luiers.|Fruit.|Een jas.']],
  be:['Hij gaat naar de crèche.','standard',T('У Бельгії «de crèche» — для дітей приблизно до 2,5 року. Потім діти йдуть у «de kleuterschool». «De kinderopvang» — ширше слово, також для школярів.','In Belgium “de crèche” is for children up to about two and a half. Then they go to “de kleuterschool”. “De kinderopvang” is broader and also covers schoolchildren.','En Belgique, « de crèche » accueille les enfants jusqu’à deux ans et demi environ. Ensuite, ils vont à « de kleuterschool ». « De kinderopvang » est plus large et concerne aussi les écoliers.','في بلجيكا «de crèche» للأطفال حتى سنتين ونصف تقريبًا. بعدها يذهبون إلى «de kleuterschool». أما «de kinderopvang» فأوسع وتشمل تلاميذ المدارس أيضًا.')]}
 ];
 // Themes for everyone: the shape of a trade without the second level, not in the list of trades (ui.js shows them on the home screen). Ids never change.
 globalThis.LerenGrammarThemes=[
 {id:'auto',theme:true,icon:'🚗',nl:'Met de auto',tr:T('Автомобіль','The car','La voiture','السيارة'),
  words:W(`het rijbewijs|водійські права|driving licence|permis de conduire|رخصة القيادة
   de autosleutel|ключ від авто|car key|clé de voiture|مفتاح السيارة
   het stuur|кермо|steering wheel|volant|المقود
   de rem|гальмо|brake|frein|المكبح
   de versnelling|передача|gear|vitesse (rapport)|ترس السرعة
   het gaspedaal|педаль газу|accelerator|accélérateur|دواسة الوقود
   de veiligheidsgordel|пасок безпеки|seat belt|ceinture de sécurité|حزام الأمان
   de band|шина|tyre|pneu|إطار
   de koplamp|фара|headlight|phare|المصباح الأمامي
   de ruitenwisser|склоочисник|windscreen wiper|essuie-glace|ماسحة الزجاج
   de batterij|акумулятор|battery|batterie|البطارية
   de motor|двигун|engine|moteur|المحرّك
   de olie|олива|oil|huile|الزيت
   het tankstation|заправка|petrol station|station-service|محطة الوقود
   de garage|автосервіс|garage (repairs)|garage|ورشة السيارات
   de pech|поломка в дорозі|breakdown|panne|عطل في الطريق
   het ongeval|аварія|accident|accident|حادث
   de verzekering|страхування|insurance|assurance|التأمين
   de keuring|техогляд|vehicle inspection|contrôle technique|الفحص الفني
   de nummerplaat|номерний знак|number plate|plaque d’immatriculation|لوحة الأرقام`),
  hear:W(`Uw remmen zijn versleten.|Ваші гальма зношені.|Your brakes are worn.|Vos freins sont usés.|مكابحك مستهلكة.
   De auto is morgen klaar.|Авто буде готове завтра.|The car will be ready tomorrow.|La voiture sera prête demain.|ستكون السيارة جاهزة غدًا.
   Mag ik uw rijbewijs zien?|Можна побачити Ваші права?|May I see your driving licence?|Je peux voir votre permis de conduire ?|هل يمكنني رؤية رخصة قيادتك؟
   U mag hier niet parkeren.|Тут не можна паркуватися.|You may not park here.|Vous ne pouvez pas vous garer ici.|يُمنع الوقوف هنا.`),
  say:W(`Mijn auto start niet.|Моє авто не заводиться.|My car won’t start.|Ma voiture ne démarre pas.|محرك سيارتي لا يشتغل.
   Ik heb een lekke band.|У мене пробите колесо.|I have a flat tyre.|J’ai un pneu crevé.|عندي إطار مثقوب.
   Kunt u de olie controleren?|Можете перевірити оливу?|Can you check the oil?|Pouvez-vous vérifier l’huile ?|هل يمكنك فحص الزيت؟
   Hoeveel kost de herstelling?|Скільки коштує ремонт?|How much does the repair cost?|Combien coûte la réparation ?|كم يكلف الإصلاح؟`),
  react:[['Wanneer kunt u de auto brengen?','Morgen om acht uur.|Met de trein.|Drie euro.','wanneer',T('Коли Ви можете привезти авто?','When can you bring the car?','Quand pouvez-vous amener la voiture ?','متى يمكنك إحضار السيارة؟')],['Op welke brandstof rijdt uw auto?','Diesel.|Dertig kilometer.|Een rode auto.','brandstof',T('На якому пальному їздить Ваше авто?','What fuel does your car run on?','Avec quel carburant roule votre voiture ?','أي وقود تستعمل سيارتك؟')],['Is er iemand gewond?','Nee, gelukkig niet.|Ja, om tien uur.|Nee, ik heb een fiets.','gewond',T('Хтось постраждав?','Is anyone hurt?','Y a-t-il des blessés ?','هل أصيب أحد؟')]],
  build:[['S:ik|V:breng|T:morgen|O:de auto|D:naar de garage.','brengt',T('Завтра я відвезу авто в автосервіс.','I’m taking the car to the garage tomorrow.','J’amène la voiture au garage demain.','سآخذ السيارة إلى الورشة غدًا.')],['V:kunt|S:u|O:deze band|E:vervangen?','vervangt',T('Ви можете замінити цю шину?','Can you replace this tyre?','Pouvez-vous remplacer ce pneu ?','هل يمكنك تغيير هذا الإطار؟')],['T:volgende week|V:moet|S:mijn auto|D:naar de keuring.','moeten',T('Наступного тижня моєму авто треба на техогляд.','My car has to go for its inspection next week.','La semaine prochaine, ma voiture doit passer au contrôle technique.','الأسبوع القادم يجب أن تذهب سيارتي إلى الفحص الفني.')]],
  turns:[['Garage Peeters, goedemiddag.',T('Автосервіс «Пеетерс», добрий день.','Peeters garage, good afternoon.','Garage Peeters, bonjour.','ورشة بيترس، مساء الخير.'),'Goedemiddag, mijn auto maakt een raar geluid.',T('Добрий день, моє авто видає дивний звук.','Good afternoon, my car is making a strange noise.','Bonjour, ma voiture fait un bruit bizarre.','مساء الخير، سيارتي تُصدر صوتًا غريبًا.')],
   ['Wanneer hoort u dat geluid?',T('Коли Ви чуєте цей звук?','When do you hear that noise?','Quand entendez-vous ce bruit ?','متى تسمع هذا الصوت؟'),'Altijd als ik rem.',T('Завжди, коли гальмую.','Whenever I brake.','Chaque fois que je freine.','دائمًا عندما أكبح.')],
   ['Dan controleren we de remmen. Past vrijdag?',T('Тоді перевіримо гальма. П’ятниця підходить?','Then we’ll check the brakes. Does Friday suit you?','Alors nous vérifions les freins. Vendredi, ça va ?','إذن نفحص المكابح. هل يناسبك يوم الجمعة؟'),'Ja, vrijdagochtend is goed.',T('Так, у п’ятницю вранці добре.','Yes, Friday morning is fine.','Oui, vendredi matin, c’est bon.','نعم، صباح الجمعة مناسب.')],
   ['Hebt u een vervangwagen nodig?',T('Вам потрібне підмінне авто?','Do you need a replacement car?','Avez-vous besoin d’une voiture de remplacement ?','هل تحتاج إلى سيارة بديلة؟'),'Nee, ik neem de bus.',T('Ні, я поїду автобусом.','No, I’ll take the bus.','Non, je prends le bus.','لا، سآخذ الحافلة.')],
   ['Goed, we bellen u met de prijs.',T('Добре, ми зателефонуємо й назвемо ціну.','Good, we’ll call you with the price.','Bien, nous vous appelons pour le prix.','جيد، سنتصل بك لنخبرك بالسعر.'),'Perfect, tot vrijdag!',T('Чудово, до п’ятниці!','Perfect, see you on Friday!','Parfait, à vendredi !','ممتاز، إلى يوم الجمعة!')]],
  q:[['Wat is het probleem met de auto?',T('Що не так з авто?','What is the problem with the car?','Quel est le problème de la voiture ?','ما مشكلة السيارة؟'),'Hij maakt een raar geluid.|Hij start niet.|Hij heeft een lekke band.'],['Wanneer brengt de klant de auto?',T('Коли клієнт привезе авто?','When does the customer bring the car?','Quand le client amène-t-il la voiture ?','متى يحضر الزبون السيارة؟'),'Vrijdagochtend.|Maandagochtend.|Vrijdagavond.']],
  be:['Mijn auto moet naar de keuring.','standard',T('«De keuring» або «autokeuring» — обов’язковий техогляд у Бельгії. У Нідерландах це називають «apk».','“De keuring” or “autokeuring” is the compulsory vehicle inspection in Belgium. In the Netherlands it is called “apk”.','« De keuring » ou « autokeuring » est le contrôle technique obligatoire en Belgique. Aux Pays-Bas, on dit « apk ».','«De keuring» أو «autokeuring» هو الفحص الفني الإلزامي للسيارات في بلجيكا. وفي هولندا يسمى «apk».')]}
 ];
})();
