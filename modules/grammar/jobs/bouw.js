/* EDU-003 · «Nederlands voor je werk», the builder at full size: the model for the other trades. Loaded when the trade is opened
   (not part of the first install). It ADDS to modules/grammar/jobs.js: words 21–50, hear / say 5–15; positions are exercise ids, so add at the END only.
   instr: [said, right meaning, wrong meaning, wrong meaning] · dict: [said, missing word, meaning] · gram: like lessons.js
   day: the working day, nine more conversations {time, nl, tr, turns, q} · pic: 3D pictures by word (sources: img/jobs/README.md). */
(()=>{'use strict';
 const T=(...a)=>a,X=s=>{const [nl,...t]=s.split('|');return {nl,tr:t}},W=s=>s.trim().split('\n').map(x=>X(x.trim())),D=s=>s.trim().split('\n').map(x=>{const a=x.trim().split('|');return [a[0],a.slice(1,5),a[5],a.slice(6)]});
 (globalThis.LerenGrammarJobsMore=globalThis.LerenGrammarJobsMore||{}).bouw={
  packs:[T('Інструменти й машини','Tools and machines','Outils et machines','الأدوات والآلات'),T('Матеріали','Materials','Matériaux','المواد'),T('Частини будинку','Parts of the building','Parties du bâtiment','أجزاء المبنى')],
  alike:['de plank|de balk','de baksteen|de muur','de emmer|de verf','de schroef|de spijker'], // never each other’s wrong answer in the picture game
  words:W(`de schroevendraaier|викрутка|screwdriver|tournevis|مفك
   de tang|плоскогубці|pliers|pince|كماشة
   de zaag|пилка|saw|scie|منشار
   de schop|лопата|shovel|pelle|مجرفة
   de emmer|відро|bucket|seau|دلو
   de betonmolen|бетономішалка|concrete mixer|bétonnière|خلاطة خرسانة
   de verfborstel|пензель|paintbrush|pinceau|فرشاة دهان
   de kraan|підіймальний кран|crane|grue|رافعة
   boren|свердлити|to drill|percer|يثقب
   zagen|пиляти|to saw|scier|ينشر
   het cement|цемент|cement|ciment|إسمنت
   het zand|пісок|sand|sable|رمل
   het beton|бетон|concrete|béton|خرسانة
   het hout|деревина|wood|bois|خشب
   de plank|дошка|board|planche|لوح خشب
   de balk|балка|beam|poutre|عارضة
   de isolatie|утеплення|insulation|isolation|عزل
   de gipsplaat|гіпсокартон|plasterboard|plaque de plâtre|لوح جبس
   de verf|фарба|paint|peinture|دهان
   de buis|труба|pipe|tuyau|أنبوب
   de vloer|підлога|floor|sol|أرضية
   het plafond|стеля|ceiling|plafond|سقف الغرفة
   het dak|дах|roof|toit|سطح المبنى
   de trap|сходи|stairs|escalier|درج
   de kelder|підвал|cellar|cave|قبو
   de gevel|фасад|front of the building|façade|واجهة
   de kabel|кабель|cable|câble|كابل
   het stopcontact|розетка|socket|prise de courant|مقبس كهرباء
   graven|копати|to dig|creuser|يحفر
   dragen|нести|to carry|porter|يحمل`),
  hear:W(`Geef me de schroevendraaier, alsjeblieft.|Дай мені, будь ласка, викрутку.|Give me the screwdriver, please.|Donne-moi le tournevis, s’il te plaît.|أعطني المفك من فضلك.
   Pas op, het beton is nog nat!|Обережно, бетон ще мокрий!|Careful, the concrete is still wet!|Attention, le béton est encore frais !|انتبه، الخرسانة ما زالت رطبة!
   Zet de ladder tegen de muur.|Постав драбину до стіни.|Put the ladder against the wall.|Mets l’échelle contre le mur.|ضع السلّم على الجدار.
   Maak de emmer eerst proper.|Спершу помий відро.|Clean the bucket first.|Nettoie d’abord le seau.|نظّف الدلو أولًا.
   Zaag de plank op één meter.|Відпиляй дошку до довжини один метр.|Saw the board to one metre.|Scie la planche à un mètre.|انشر اللوح بطول متر واحد.
   Draag altijd handschoenen.|Завжди носи рукавиці.|Always wear gloves.|Porte toujours des gants.|البس القفازات دائمًا.
   Ruim je gereedschap op.|Прибери свої інструменти.|Put your tools away.|Range tes outils.|رتّب أدواتك.
   We stoppen vandaag om vier uur.|Сьогодні закінчуємо о четвертій.|We finish at four today.|On arrête à quatre heures aujourd’hui.|نتوقف اليوم في الرابعة.
   Blijf uit de buurt van de kraan!|Тримайся подалі від крана!|Stay away from the crane!|Reste loin de la grue !|ابقَ بعيدًا عن الرافعة!
   Zet de stroom eerst uit.|Спершу вимкни струм.|Switch the power off first.|Coupe d’abord le courant.|اقطع الكهرباء أولًا.
   Morgen beginnen we om zeven uur.|Завтра починаємо о сьомій.|We start at seven tomorrow.|Demain, on commence à sept heures.|غدًا نبدأ في السابعة.`),
  say:W(`Waar ligt het gereedschap?|Де лежать інструменти?|Where are the tools?|Où sont les outils ?|أين الأدوات؟
   Is dit goed zo?|Так добре?|Is this all right?|C’est bon comme ça ?|هل هذا جيد هكذا؟
   Kunt u dat nog eens zeggen?|Можете сказати це ще раз?|Can you say that again?|Pouvez-vous répéter ?|هل يمكنك أن تعيد ذلك؟
   Hoe laat beginnen we morgen?|О котрій ми завтра починаємо?|What time do we start tomorrow?|À quelle heure commence-t-on demain ?|متى نبدأ غدًا؟
   De boormachine werkt niet.|Дриль не працює.|The drill doesn’t work.|La perceuse ne marche pas.|المثقاب لا يعمل.
   Ik heb pijn aan mijn rug.|У мене болить спина.|My back hurts.|J’ai mal au dos.|ظهري يؤلمني.
   Het cement is op.|Цемент закінчився.|We’re out of cement.|Il n’y a plus de ciment.|نفد الإسمنت.
   Ik heb hulp nodig met de balk.|Мені потрібна допомога з балкою.|I need help with the beam.|J’ai besoin d’aide pour la poutre.|أحتاج إلى مساعدة في العارضة.
   Mag ik even pauze nemen?|Можна мені зробити коротку перерву?|May I take a short break?|Je peux faire une petite pause ?|هل يمكنني أخذ استراحة قصيرة؟
   Ik kom tien minuten later.|Я прийду на десять хвилин пізніше.|I’ll be ten minutes late.|J’arrive dix minutes plus tard.|سأتأخر عشر دقائق.
   Morgen moet ik naar de dokter.|Завтра мені треба до лікаря.|I have to see the doctor tomorrow.|Demain, je dois aller chez le médecin.|غدًا يجب أن أذهب إلى الطبيب.`),
  instr:[
   ['Haal eerst zand en breng daarna twee zakken cement.',T('Спершу пісок, потім два мішки цементу.','Sand first, then two bags of cement.','D’abord le sable, puis deux sacs de ciment.','الرمل أولًا ثم كيسان من الإسمنت.'),T('Спершу цемент, потім два мішки піску.','Cement first, then two bags of sand.','D’abord le ciment, puis deux sacs de sable.','الإسمنت أولًا ثم كيسان من الرمل.'),T('Спершу вода, потім один мішок цементу.','Water first, then one bag of cement.','D’abord l’eau, puis un sac de ciment.','الماء أولًا ثم كيس واحد من الإسمنت.')],
   ['Zet de stelling links van de deur, niet rechts.',T('Риштування ліворуч від дверей.','Scaffolding to the left of the door.','L’échafaudage à gauche de la porte.','السقالة على يسار الباب.'),T('Риштування праворуч від дверей.','Scaffolding to the right of the door.','L’échafaudage à droite de la porte.','السقالة على يمين الباب.'),T('Риштування перед дверима.','Scaffolding in front of the door.','L’échafaudage devant la porte.','السقالة أمام الباب.')],
   ['Boor vier gaten, maar niet dieper dan vijf centimeter.',T('Чотири отвори, щонайбільше 5 см завглибшки.','Four holes, at most 5 cm deep.','Quatre trous, 5 cm de profondeur au maximum.','أربعة ثقوب بعمق 5 سم على الأكثر.'),T('П’ять отворів, щонайбільше 4 см завглибшки.','Five holes, at most 4 cm deep.','Cinq trous, 4 cm de profondeur au maximum.','خمسة ثقوب بعمق 4 سم على الأكثر.'),T('Чотири отвори, щонайменше 5 см завглибшки.','Four holes, at least 5 cm deep.','Quatre trous, 5 cm de profondeur au minimum.','أربعة ثقوب بعمق 5 سم على الأقل.')],
   ['Wacht met schilderen tot de muur droog is.',T('Фарбуй, коли стіна висохне.','Paint once the wall is dry.','Peins quand le mur est sec.','ادهن عندما يجف الجدار.'),T('Фарбуй одразу, поки стіна мокра.','Paint now, while the wall is wet.','Peins tout de suite, tant que le mur est mouillé.','ادهن الآن والجدار رطب.'),T('Стіну сьогодні треба помити.','The wall has to be washed today.','Il faut laver le mur aujourd’hui.','يجب غسل الجدار اليوم.')],
   ['Leg de planken binnen, want straks gaat het regenen.',T('Занеси дошки всередину: буде дощ.','Put the boards inside: it is going to rain.','Mets les planches à l’intérieur : il va pleuvoir.','ضع الألواح في الداخل: ستمطر.'),T('Винеси дошки надвір: буде сонце.','Put the boards outside: the sun will shine.','Mets les planches dehors : il va faire soleil.','ضع الألواح في الخارج: سيكون الجو مشمسًا.'),T('Накрий цеглу: буде дощ.','Cover the bricks: it is going to rain.','Couvre les briques : il va pleuvoir.','غطِّ الطوب: ستمطر.')],
   ['Bel mij als de vrachtwagen er is.',T('Зателефонуй, коли приїде вантажівка.','Ring me when the lorry is here.','Appelle-moi quand le camion est là.','اتصل بي عندما تصل الشاحنة.'),T('Зателефонуй водієві вантажівки.','Ring the lorry driver.','Appelle le chauffeur du camion.','اتصل بسائق الشاحنة.'),T('Чекай на мене біля вантажівки.','Wait for me by the lorry.','Attends-moi près du camion.','انتظرني قرب الشاحنة.')]],
  dict:[['De emmer staat naast de betonmolen.','emmer',T('Відро стоїть біля бетономішалки.','The bucket is next to the concrete mixer.','Le seau est à côté de la bétonnière.','الدلو بجانب خلاطة الخرسانة.')],
   ['Vandaag werken we op het dak.','dak',T('Сьогодні ми працюємо на даху.','We’re working on the roof today.','Aujourd’hui, on travaille sur le toit.','نعمل اليوم على السطح.')],
   ['Er ligt een kabel op de vloer.','kabel',T('На підлозі лежить кабель.','There is a cable on the floor.','Il y a un câble sur le sol.','يوجد كابل على الأرضية.')],
   ['We hebben nog zes balken nodig.','zes',T('Нам потрібно ще шість балок.','We need six more beams.','Il nous faut encore six poutres.','نحتاج إلى ست عوارض أخرى.')]],
  gram:[
   ['c','De ploegbaas ___ de muur.','meet|meten|meetet',['conj','de ploegbaas (hij)','meet','meten'],T('Бригадир міряє стіну.','The foreman measures the wall.','Le chef d’équipe mesure le mur.','رئيس الفريق يقيس الجدار.')],
   ['c','Vandaag ___ de kelder uit.','graven we|we graven|we graaf',['inv','vandaag','graven','we'],T('Сьогодні ми викопуємо підвал.','Today we are digging out the cellar.','Aujourd’hui, nous creusons la cave.','نحفر القبو اليوم.')],
   ['g','Wij ___ de planken naar boven.','dragen',['conj','wij','dragen','dragen'],T('Ми несемо дошки нагору.','We are carrying the boards upstairs.','Nous montons les planches.','نحمل الألواح إلى الأعلى.'),'dragen'],
   ['c','Ik heb ___ hamer bij me.','geen|niet|niets',['geen'],T('Я не маю із собою молотка.','I don’t have a hammer with me.','Je n’ai pas de marteau avec moi.','ليس معي مطرقة.')],
   ['w','De muur is niet recht.','De muur is geen recht.|De muur niet is recht.',['niet'],T('Стіна нерівна.','The wall isn’t straight.','Le mur n’est pas droit.','الجدار غير مستقيم.')],
   ['g','We hebben tien ___ nodig.','planken',['plen','plank','planken'],T('Нам потрібно десять дощок.','We need ten boards.','Il nous faut dix planches.','نحتاج إلى عشرة ألواح.'),'plank','planks|plannen'],
   ['c','Er liggen twee ___ in de container.','hamers|hameren|hamer',['pls','hamer','hamers'],T('У контейнері лежать два молотки.','There are two hammers in the container.','Il y a deux marteaux dans le conteneur.','توجد مطرقتان في الحاوية.')],
   ['c','___ dak is bijna klaar.','Het|De|Die',['hetword','dak'],T('Дах майже готовий.','The roof is almost finished.','Le toit est presque terminé.','السطح جاهز تقريبًا.')],
   ['c','Waar is ___ helm, Oleh?','jouw|jou|jij',['possjou'],T('Де твоя каска, Олеже?','Where is your helmet, Oleh?','Où est ton casque, Oleh ?','أين خوذتك يا أوليه؟')],
   ['b','V:heb|S:je|O:de boormachine|E:nodig?','hebt',T('Тобі потрібен дриль?','Do you need the drill?','Tu as besoin de la perceuse ?','هل تحتاج إلى المثقاب؟')],
   ['b','S:ik|V:moet|T:morgen|O:het plafond|E:schilderen.','moeten',T('Завтра я маю пофарбувати стелю.','I have to paint the ceiling tomorrow.','Je dois peindre le plafond demain.','يجب أن أدهن السقف غدًا.')],
   ['b','S:we|V:gebruiken|T:vandaag|O:geen cement.','niet',T('Сьогодні ми не використовуємо цемент.','We aren’t using any cement today.','Nous n’utilisons pas de ciment aujourd’hui.','لا نستخدم الإسمنت اليوم.')]],
  day:[
   {time:'7:30',nl:'Materiaal halen',tr:T('Бригадир просить принести матеріали','The foreman asks you to fetch materials','Le chef te demande d’apporter du matériel','رئيس الفريق يطلب منك إحضار المواد'),
    turns:D(`Kun je twee zakken cement halen?|Можеш принести два мішки цементу?|Can you fetch two bags of cement?|Tu peux aller chercher deux sacs de ciment ?|هل يمكنك إحضار كيسين من الإسمنت؟|Ja, waar ligt het cement?|Так, де лежить цемент?|Yes, where is the cement?|Oui, où est le ciment ?|نعم، أين الإسمنت؟
     Achter de container, naast het zand.|За контейнером, біля піску.|Behind the container, next to the sand.|Derrière le conteneur, à côté du sable.|خلف الحاوية، بجانب الرمل.|Oké, ik neem de kruiwagen.|Гаразд, я візьму тачку.|OK, I’ll take the wheelbarrow.|D’accord, je prends la brouette.|حسنًا، سآخذ عربة اليد.
     Goed idee. Breng ook een emmer water mee.|Гарна думка. Принеси ще й відро води.|Good idea. Bring a bucket of water too.|Bonne idée. Apporte aussi un seau d’eau.|فكرة جيدة. أحضر أيضًا دلو ماء.|Moet het water warm zijn?|Вода має бути теплою?|Does the water have to be warm?|L’eau doit être chaude ?|هل يجب أن يكون الماء دافئًا؟
     Nee, koud water is goed.|Ні, холодна підійде.|No, cold water is fine.|Non, de l’eau froide, ça va.|لا، الماء البارد جيد.|Goed. Is dat alles?|Добре. Це все?|Good. Is that all?|Bien. C’est tout ?|حسنًا. هل هذا كل شيء؟
     Ja. Daarna maken we samen mortel.|Так. Потім разом зробимо розчин.|Yes. Then we’ll make mortar together.|Oui. Après, on fait le mortier ensemble.|نعم. بعد ذلك نحضّر الملاط معًا.|Prima, ik ben zo terug.|Чудово, я зараз повернуся.|Great, I’ll be right back.|Parfait, je reviens tout de suite.|ممتاز، سأعود حالًا.`),
    q:[['Waar ligt het cement?',T('Де лежить цемент?','Where is the cement?','Où est le ciment ?','أين الإسمنت؟'),'Achter de container.|In de kelder.|Op de stelling.'],['Wat moet er nog mee?',T('Що ще треба принести?','What else is needed?','Que faut-il encore apporter ?','ماذا يجب إحضاره أيضًا؟'),'Een emmer water.|Een ladder.|Drie planken.']]},
   {time:'9:00',nl:'Meten en zagen',tr:T('Міряєш і пиляєш дошки','You measure and saw boards','Tu mesures et tu scies des planches','تقيس الألواح وتنشرها'),
    turns:D(`Heb je de rolmeter bij je?|Рулетка в тебе із собою?|Do you have the tape measure?|Tu as le mètre ruban ?|هل معك شريط القياس؟|Ja, hier is hij.|Так, ось вона.|Yes, here it is.|Oui, le voici.|نعم، ها هو.
     Hoe lang is deze plank?|Якої довжини ця дошка?|How long is this board?|Quelle est la longueur de cette planche ?|ما طول هذا اللوح؟|Twee meter en dertig centimeter.|Два метри тридцять сантиметрів.|Two metres thirty.|Deux mètres trente.|متران وثلاثون سنتيمترًا.
     Dat is te lang. Ze moet twee meter zijn.|Задовга. Має бути два метри.|That’s too long. It has to be two metres.|C’est trop long. Il faut deux mètres.|هذا طويل جدًا. يجب أن يكون مترين.|Dan zaag ik dertig centimeter af.|Тоді я відпиляю тридцять сантиметрів.|Then I’ll saw off thirty centimetres.|Alors je scie trente centimètres.|إذن سأنشر ثلاثين سنتيمترًا.
     Juist. Teken eerst een lijn.|Правильно. Спершу накресли лінію.|Right. Draw a line first.|Exact. Trace d’abord une ligne.|صحيح. ارسم خطًا أولًا.|Heb je een potlood voor mij?|Маєш для мене олівець?|Do you have a pencil for me?|Tu as un crayon pour moi ?|هل عندك قلم رصاص لي؟
     Ja, in mijn jas. We hebben vier planken nodig.|Так, у моїй куртці. Нам потрібні чотири дошки.|Yes, in my jacket. We need four boards.|Oui, dans ma veste. Il nous faut quatre planches.|نعم، في سترتي. نحتاج إلى أربعة ألواح.|Oké, ik zaag er vier.|Гаразд, напиляю чотири.|OK, I’ll saw four.|D’accord, j’en scie quatre.|حسنًا، سأنشر أربعة.`),
    q:[['Hoe lang moet de plank zijn?',T('Якої довжини має бути дошка?','How long should the board be?','Quelle longueur doit avoir la planche ?','كم يجب أن يكون طول اللوح؟'),'Twee meter.|Twee meter dertig.|Dertig centimeter.'],['Hoeveel planken zijn er nodig?',T('Скільки дощок потрібно?','How many boards are needed?','Combien de planches faut-il ?','كم لوحًا يلزم؟'),'Vier.|Drie.|Twee.']]},
   {time:'10:00',nl:'In de pauze',tr:T('Розмова з колегою за кавою','A chat with a colleague over coffee','Tu discutes avec un collègue au café','حديث مع زميل أثناء القهوة'),
    turns:D(`Wil je koffie of thee?|Будеш каву чи чай?|Would you like coffee or tea?|Tu veux du café ou du thé ?|هل تريد قهوة أم شايًا؟|Koffie met melk, alsjeblieft.|Каву з молоком, будь ласка.|Coffee with milk, please.|Un café au lait, s’il te plaît.|قهوة بالحليب من فضلك.
     Hoelang werk je al in de bouw?|Як довго ти працюєш на будівництві?|How long have you worked in construction?|Depuis combien de temps travailles-tu dans le bâtiment ?|منذ متى تعمل في البناء؟|Al zes jaar, vroeger in Oekraïne.|Уже шість років, раніше в Україні.|Six years now, before that in Ukraine.|Depuis six ans, avant en Ukraine.|منذ ست سنوات، سابقًا في أوكرانيا.
     En wat doe je het liefst?|А що ти найбільше любиш робити?|And what do you like doing most?|Et que préfères-tu faire ?|وماذا تفضّل أن تعمل؟|Ik leg graag tegels.|Мені подобається класти плитку.|I like laying tiles.|J’aime poser du carrelage.|أحب تركيب البلاط.
     Mooi, volgende week doen we de badkamer.|Чудово, наступного тижня робимо ванну.|Nice, next week we’re doing the bathroom.|Super, la semaine prochaine on fait la salle de bains.|جميل، الأسبوع القادم نعمل في الحمّام.|Dan kan ik goed helpen.|Тоді я зможу добре допомогти.|Then I can be a real help.|Alors je pourrai bien aider.|إذن يمكنني أن أساعد جيدًا.
     Zeker! Kom, de pauze is bijna voorbij.|Авжеж! Ходімо, перерва майже скінчилася.|Definitely! Come on, the break is nearly over.|C’est sûr ! Viens, la pause est presque finie.|بالتأكيد! هيا، الاستراحة تكاد تنتهي.|Ja, ik kom eraan.|Так, уже йду.|Yes, I’m coming.|Oui, j’arrive.|نعم، أنا قادم.`),
    q:[['Wat doet de nieuwe collega graag?',T('Що новий колега любить робити?','What does the new colleague like doing?','Qu’est-ce que le nouveau collègue aime faire ?','ماذا يحب الزميل الجديد أن يعمل؟'),'Tegels leggen.|Muren schilderen.|Koffie zetten.'],['Wat doen ze volgende week?',T('Що вони робитимуть наступного тижня?','What are they doing next week?','Que font-ils la semaine prochaine ?','ماذا سيعملون الأسبوع القادم؟'),'De badkamer.|Het dak.|De kelder.']]},
   {time:'11:00',nl:'De machine is kapot',tr:T('Повідомляєш про несправність','You report a broken machine','Tu signales une panne','تبلّغ عن عطل'),
    turns:D(`Waarom werk je niet verder?|Чому ти не працюєш далі?|Why have you stopped working?|Pourquoi tu ne continues pas ?|لماذا لا تتابع العمل؟|De betonmolen draait niet meer.|Бетономішалка більше не крутиться.|The concrete mixer has stopped turning.|La bétonnière ne tourne plus.|خلاطة الخرسانة توقفت عن الدوران.
     Zit de stekker in het stopcontact?|Вилка в розетці?|Is the plug in the socket?|La fiche est dans la prise ?|هل القابس في المقبس؟|Ja, maar de kabel is stuk.|Так, але кабель пошкоджений.|Yes, but the cable is damaged.|Oui, mais le câble est abîmé.|نعم، لكن الكابل تالف.
     Raak hem niet aan! Ik zet de stroom uit.|Не торкайся його! Я вимкну струм.|Don’t touch it! I’ll switch the power off.|N’y touche pas ! Je coupe le courant.|لا تلمسه! سأقطع الكهرباء.|Oké. Hebben we een andere kabel?|Гаразд. У нас є інший кабель?|OK. Do we have another cable?|D’accord. On a un autre câble ?|حسنًا. هل عندنا كابل آخر؟
     Ja, in mijn bestelwagen. Haal hem even.|Так, у моєму фургоні. Принеси його.|Yes, in my van. Go and get it.|Oui, dans ma camionnette. Va le chercher.|نعم، في شاحنتي الصغيرة. أحضره.|Mag ik je sleutels, alsjeblieft?|Можна твої ключі, будь ласка?|Can I have your keys, please?|Je peux avoir tes clés, s’il te plaît ?|هل يمكنني أخذ مفاتيحك من فضلك؟
     Hier. Goed dat je het meteen zegt.|Тримай. Добре, що ти одразу сказав.|Here. Good that you told me right away.|Tiens. C’est bien de l’avoir dit tout de suite.|تفضل. جيد أنك أخبرتني فورًا.|Graag gedaan. Ik ben zo terug.|Прошу. Зараз повернуся.|You’re welcome. I’ll be right back.|De rien. Je reviens tout de suite.|عفوًا. سأعود حالًا.`),
    q:[['Wat is er stuk?',T('Що пошкоджено?','What is damaged?','Qu’est-ce qui est abîmé ?','ما الشيء التالف؟'),'De kabel.|Het stopcontact.|De bestelwagen.'],['Waar is de andere kabel?',T('Де інший кабель?','Where is the other cable?','Où est l’autre câble ?','أين الكابل الآخر؟'),'In de bestelwagen.|In de container.|In de kelder.']]},
   {time:'12:30',nl:'Een levering',tr:T('Приймаєш цеглу від водія','You receive bricks from the driver','Tu reçois une livraison de briques','تستلم الطوب من السائق'),
    turns:D(`Hallo, ik heb vier pallets bakstenen. Waar mag dat?|Вітаю, я маю чотири палети цегли. Куди їх?|Hello, I have four pallets of bricks. Where do they go?|Bonjour, j’ai quatre palettes de briques. Je les mets où ?|مرحبًا، معي أربع منصات طوب. أين أضعها؟|Zet ze naast de kraan, alstublieft.|Поставте їх біля крана, будь ласка.|Put them next to the crane, please.|Mettez-les à côté de la grue, s’il vous plaît.|ضعها بجانب الرافعة من فضلك.
     Is de grond daar hard genoeg?|Земля там досить тверда?|Is the ground hard enough there?|Le sol est assez dur là-bas ?|هل الأرض هناك صلبة بما يكفي؟|Ja, daar ligt beton.|Так, там бетон.|Yes, there is concrete there.|Oui, il y a du béton là-bas.|نعم، توجد هناك خرسانة.
     Goed. Kunt u hier tekenen?|Добре. Можете тут підписати?|Good. Can you sign here?|Bien. Vous pouvez signer ici ?|جيد. هل يمكنك التوقيع هنا؟|Een moment, ik tel eerst.|Хвилинку, спершу порахую.|One moment, I’ll count first.|Un instant, je compte d’abord.|لحظة، سأعدّ أولًا.
     Natuurlijk. Klopt het?|Звісно. Усе правильно?|Of course. Is it correct?|Bien sûr. C’est correct ?|طبعًا. هل العدد صحيح؟|Nee, ik zie maar drie pallets.|Ні, я бачу лише три палети.|No, I only see three pallets.|Non, je ne vois que trois palettes.|لا، أرى ثلاث منصات فقط.
     De vierde staat nog in de vrachtwagen.|Четверта ще у вантажівці.|The fourth is still in the lorry.|La quatrième est encore dans le camion.|الرابعة ما زالت في الشاحنة.|Ah, dan is het in orde.|А, тоді все гаразд.|Ah, then it’s fine.|Ah, alors c’est en ordre.|آه، إذن كل شيء على ما يرام.`),
    q:[['Waar komen de pallets?',T('Куди ставлять палети?','Where do the pallets go?','Où met-on les palettes ?','أين توضع المنصات؟'),'Naast de kraan.|Achter het zand.|Voor de deur.'],['Waar staat de vierde pallet?',T('Де четверта палета?','Where is the fourth pallet?','Où est la quatrième palette ?','أين المنصة الرابعة؟'),'In de vrachtwagen.|Naast de kraan.|Op het dak.']]},
   {time:'13:30',nl:'Veilig werken',tr:T('Перевірка безпеки на риштуванні','A safety check on the scaffolding','Un contrôle de sécurité sur l’échafaudage','فحص السلامة على السقالة'),
    turns:D(`Stop even. Is deze stelling gecontroleerd?|Зупинися на хвилинку. Це риштування перевірено?|Stop a moment. Has this scaffolding been checked?|Arrête un instant. Cet échafaudage a été contrôlé ?|توقف لحظة. هل فُحصت هذه السقالة؟|Dat weet ik niet.|Я цього не знаю.|I don’t know.|Je ne sais pas.|لا أعرف.
     Dan mag je er niet op.|Тоді тобі не можна на нього підійматися.|Then you may not go up.|Alors tu ne peux pas monter.|إذن لا يجوز لك الصعود عليها.|Oké, aan wie moet ik het vragen?|Гаразд, у кого мені спитати?|OK, who should I ask?|D’accord, à qui dois-je demander ?|حسنًا، من يجب أن أسأل؟
     Aan Karim. Hij controleert ze elke ochtend.|У Каріма. Він перевіряє їх щоранку.|Karim. He checks them every morning.|À Karim. Il les contrôle chaque matin.|اسأل كريم. هو يفحصها كل صباح.|Goed, ik ga naar Karim.|Добре, піду до Каріма.|Good, I’ll go to Karim.|Bien, je vais voir Karim.|حسنًا، سأذهب إلى كريم.
     En waar zijn je handschoenen?|А де твої рукавиці?|And where are your gloves?|Et où sont tes gants ?|وأين قفازاتك؟|Ze liggen beneden. Ik haal ze.|Вони внизу. Зараз принесу.|They’re downstairs. I’ll get them.|Ils sont en bas. Je vais les chercher.|إنها في الأسفل. سأحضرها.
     Dank je. Veiligheid komt eerst.|Дякую. Безпека передусім.|Thank you. Safety comes first.|Merci. La sécurité d’abord.|شكرًا. السلامة أولًا.|Je hebt gelijk.|Ти маєш рацію.|You’re right.|Tu as raison.|أنت على حق.`),
    q:[['Wie controleert de stellingen?',T('Хто перевіряє риштування?','Who checks the scaffolding?','Qui contrôle les échafaudages ?','من يفحص السقالات؟'),'Karim.|De klant.|De chauffeur.'],['Waar liggen de handschoenen?',T('Де рукавиці?','Where are the gloves?','Où sont les gants ?','أين القفازات؟'),'Beneden.|Op de stelling.|Thuis.']]},
   {time:'14:30',nl:'De klant heeft een vraag',tr:T('Замовник питає, коли буде готово','The client asks when it will be ready','Le client demande quand ce sera prêt','الزبون يسأل متى سينتهي العمل'),
    turns:D(`Dag meneer, wanneer is het dak klaar?|Добрий день, коли буде готовий дах?|Hello, when will the roof be finished?|Bonjour monsieur, quand le toit sera-t-il prêt ?|مرحبًا سيدي، متى ينتهي السطح؟|Vrijdag, als het niet regent.|У п’ятницю, якщо не буде дощу.|On Friday, if it doesn’t rain.|Vendredi, s’il ne pleut pas.|يوم الجمعة إذا لم تمطر.
     En de ramen?|А вікна?|And the windows?|Et les fenêtres ?|والنوافذ؟|De ramen komen volgende week.|Вікна будуть наступного тижня.|The windows are coming next week.|Les fenêtres arrivent la semaine prochaine.|النوافذ تصل الأسبوع القادم.
     Mag ik even binnen kijken?|Можна мені зазирнути всередину?|May I have a look inside?|Je peux regarder à l’intérieur ?|هل يمكنني أن ألقي نظرة في الداخل؟|Ja, maar zet eerst een helm op.|Так, але спершу надягніть каску.|Yes, but put a helmet on first.|Oui, mais mettez d’abord un casque.|نعم، لكن البس خوذة أولًا.
     Natuurlijk. Kan er nog een stopcontact bij?|Звісно. Чи можна додати ще одну розетку?|Of course. Can we have one more socket?|Bien sûr. On peut ajouter une prise ?|طبعًا. هل يمكن إضافة مقبس آخر؟|Vraag dat aan de ploegbaas, alstublieft.|Запитайте про це бригадира, будь ласка.|Please ask the foreman about that.|Demandez-le au chef d’équipe, s’il vous plaît.|اسأل رئيس الفريق عن ذلك من فضلك.
     Goed, waar is hij?|Добре, де він?|All right, where is he?|D’accord, où est-il ?|حسنًا، أين هو؟|Hij staat achter het huis.|Він за будинком.|He is behind the house.|Il est derrière la maison.|هو خلف البيت.`),
    q:[['Wanneer komen de ramen?',T('Коли будуть вікна?','When are the windows coming?','Quand arrivent les fenêtres ?','متى تصل النوافذ؟'),'Volgende week.|Vrijdag.|Morgen.'],['Wat wil de klant nog?',T('Чого ще хоче замовник?','What else does the client want?','Que veut encore le client ?','ماذا يريد الزبون أيضًا؟'),'Een stopcontact.|Een trap.|Een deur.']]},
   {time:'15:15',nl:'Een klein ongeval',tr:T('Кажеш, що стався нещасний випадок','You say there has been an accident','Tu signales un petit accident','تبلّغ عن حادث صغير'),
    turns:D(`Wat is er gebeurd?|Що сталося?|What happened?|Que s’est-il passé ?|ماذا حدث؟|Ik ben van de ladder gevallen.|Я впав із драбини.|I fell off the ladder.|Je suis tombé de l’échelle.|سقطت عن السلّم.
     Blijf zitten! Waar heb je pijn?|Сиди! Де болить?|Stay seated! Where does it hurt?|Reste assis ! Où as-tu mal ?|ابقَ جالسًا! أين الألم؟|Aan mijn voet. Hij is dik.|Болить нога. Вона набрякла.|My foot. It is swollen.|Au pied. Il est gonflé.|في قدمي. إنها متورمة.
     Kun je op je voet staan?|Можеш стати на ногу?|Can you stand on it?|Tu peux poser le pied ?|هل يمكنك الوقوف عليها؟|Nee, dat doet te veel pijn.|Ні, дуже болить.|No, it hurts too much.|Non, ça fait trop mal.|لا، هذا يؤلم كثيرًا.
     Dan bel ik een dokter.|Тоді я викличу лікаря.|Then I’ll call a doctor.|Alors j’appelle un médecin.|إذن سأتصل بطبيب.|Kunt u ook mijn vrouw bellen?|Можете зателефонувати й моїй дружині?|Can you ring my wife too?|Pouvez-vous aussi appeler ma femme ?|هل يمكنك الاتصال بزوجتي أيضًا؟
     Ja. We melden het ongeval ook vandaag.|Так. І сьогодні ж повідомимо про нещасний випадок.|Yes. And we’ll report the accident today.|Oui. Et nous déclarons l’accident aujourd’hui.|نعم. وسنبلّغ عن الحادث اليوم أيضًا.|Dank u voor de hulp.|Дякую за допомогу.|Thank you for your help.|Merci pour votre aide.|شكرًا على المساعدة.`),
    q:[['Waar heeft de man pijn?',T('Що болить у чоловіка?','Where does it hurt?','Où l’homme a-t-il mal ?','أين يشعر الرجل بالألم؟'),'Aan zijn voet.|Aan zijn hand.|Aan zijn rug.'],['Naar wie belt de ploegbaas ook?',T('Кому ще телефонує бригадир?','Who else does the foreman ring?','Qui le chef appelle-t-il aussi ?','بمن يتصل رئيس الفريق أيضًا؟'),'Naar zijn vrouw.|Naar de klant.|Naar de chauffeur.']]},
   {time:'16:00',nl:'Einde van de dag',tr:T('Прибираєте й домовляєтеся про завтра','You tidy up and plan tomorrow','Vous rangez et vous parlez de demain','ترتبون وتتفقون على الغد'),
    turns:D(`We zijn klaar voor vandaag. Goed gewerkt!|На сьогодні все. Гарна робота!|We’re done for today. Good work!|C’est fini pour aujourd’hui. Bon travail !|انتهينا لهذا اليوم. عمل جيد!|Dank je. Zal ik nog opruimen?|Дякую. Мені ще прибрати?|Thanks. Shall I tidy up?|Merci. Je range encore ?|شكرًا. هل أرتّب المكان؟
     Ja, leg alles in de container, alsjeblieft.|Так, поклади все в контейнер, будь ласка.|Yes, put everything in the container, please.|Oui, mets tout dans le conteneur, s’il te plaît.|نعم، ضع كل شيء في الحاوية من فضلك.|Moet de container op slot?|Контейнер замкнути?|Should I lock the container?|Il faut fermer le conteneur à clé ?|هل يجب إقفال الحاوية؟
     Ja. Hoeveel uren heb je gewerkt?|Так. Скільки годин ти відпрацював?|Yes. How many hours did you work?|Oui. Combien d’heures as-tu travaillé ?|نعم. كم ساعة عملت؟|Acht uur, met een halfuur pauze.|Вісім годин, із півгодинною перервою.|Eight hours, with a half-hour break.|Huit heures, avec une demi-heure de pause.|ثماني ساعات مع نصف ساعة استراحة.
     Schrijf het op je blad.|Запиши це у свій аркуш.|Write it on your sheet.|Note-le sur ta feuille.|اكتبها في ورقتك.|Dat doe ik. Tot morgen!|Зроблю. До завтра!|I will. See you tomorrow!|Je le fais. À demain !|سأفعل. إلى الغد!
     Tot morgen, en vergeet je helm niet!|До завтра, і не забудь каску!|See you tomorrow, and don’t forget your helmet!|À demain, et n’oublie pas ton casque !|إلى الغد، ولا تنسَ خوذتك!|Nee, die neem ik altijd mee.|Ні, я завжди беру її із собою.|I won’t, I always bring it.|Non, je le prends toujours.|لا، آخذها معي دائمًا.`),
    q:[['Hoeveel uren heeft hij gewerkt?',T('Скільки годин він відпрацював?','How many hours did he work?','Combien d’heures a-t-il travaillé ?','كم ساعة عمل؟'),'Acht uur.|Een halfuur.|Zes uur.'],['Waar komt het gereedschap?',T('Куди складають інструменти?','Where do the tools go?','Où met-on les outils ?','أين توضع الأدوات؟'),'In de container.|In de kelder.|In de auto.']]}],
  pic:{'de helm':'./img/jobs/bouw/helm.webp','de veiligheidsschoenen':'./img/jobs/bouw/veiligheidsschoenen.webp','de handschoenen':'./img/jobs/bouw/handschoenen.webp',
   'de ladder':'./img/jobs/bouw/ladder.webp','de stelling':'./img/jobs/bouw/stelling.webp','de hamer':'./img/jobs/bouw/hamer.webp',
   'de boormachine':'./img/jobs/bouw/boormachine.webp','de schroef':'./img/jobs/bouw/schroef.webp','de spijker':'./img/jobs/bouw/spijker.webp',
   'de waterpas':'./img/jobs/bouw/waterpas.webp','de rolmeter':'./img/jobs/bouw/rolmeter.webp','de baksteen':'./img/jobs/bouw/baksteen.webp',
   'de tegel':'./img/jobs/bouw/tegel.webp','de muur':'./img/study-302/bw_muur.webp','de kruiwagen':'./img/jobs/bouw/kruiwagen.webp',
   'de schroevendraaier':'./img/jobs/bouw/schroevendraaier.webp','de tang':'./img/jobs/bouw/tang.webp','de zaag':'./img/jobs/bouw/zaag.webp',
   'de schop':'./img/jobs/bouw/schop.webp','de emmer':'./img/jobs/bouw/emmer.webp','de betonmolen':'./img/jobs/bouw/betonmolen.webp',
   'de verfborstel':'./img/jobs/bouw/verfborstel.webp','de kraan':'./img/jobs/bouw/kraan.webp','het zand':'./img/jobs/bouw/zand.webp',
   'de plank':'./img/jobs/bouw/plank.webp','de verf':'./img/jobs/bouw/verf.webp','de buis':'./img/jobs/bouw/buis.webp',
   'de trap':'./img/study-302/bw_trap.webp','het dak':'./img/study-302/bw_dak.webp','de kabel':'./img/jobs/bouw/kabel.webp',
   'het stopcontact':'./img/study-302/bw_stopcontact.webp','de balk':'./img/jobs/bouw/balk.webp'}
 };
})();
