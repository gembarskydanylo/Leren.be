/* EDU-002 · Dutch for a job: seven trades (docs/edu-001/EDU-002-BEROEPEN.md says why these). Data only; written for Leren.be.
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
  be:['Ik woon op het gelijkvloers.','standard',T('У Бельгії перший поверх (на рівні вулиці) — «het gelijkvloers», а «de eerste verdieping» — уже наш другий. У Нідерландах кажуть «de begane grond».','In Belgium the ground floor is “het gelijkvloers”; “de eerste verdieping” is one floor up. In the Netherlands people say “de begane grond”.','En Belgique, le rez-de-chaussée est « het gelijkvloers » ; « de eerste verdieping » est le premier étage. Aux Pays-Bas, on dit « de begane grond ».','في بلجيكا الطابق الأرضي هو «het gelijkvloers» و«de eerste verdieping» هو الطابق الأول فوقه. في هولندا يقولون «de begane grond».')]}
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
