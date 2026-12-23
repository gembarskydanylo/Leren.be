/* EDU-003 · «Nederlands voor je werk», the cook at full size. Same shape as bouw.js (see the comment there): positions are exercise ids,
   add at the END only. Colleagues in the kitchen say «je». Burns: twenty minutes of lukewarm water, as Belgian first-aid courses teach. */
(()=>{'use strict';
 const T=(...a)=>a,X=s=>{const [nl,...t]=s.split('|');return {nl,tr:t}},W=s=>s.trim().split('\n').map(x=>X(x.trim())),D=s=>s.trim().split('\n').map(x=>{const a=x.trim().split('|');return [a[0],a.slice(1,5),a[5],a.slice(6)]});
 (globalThis.LerenGrammarJobsMore=globalThis.LerenGrammarJobsMore||{}).kok={
  packs:[T('Кухонне приладдя','Kitchen tools','Ustensiles de cuisine','أدوات المطبخ'),T('Продукти','Ingredients','Ingrédients','المكونات'),T('Страви й обслуговування','Dishes and service','Plats et service','الأطباق والخدمة')],
  alike:['de kom|de soep|de rijst','de pan|de pot','de ui|de knoflook','de kaas|de boter','het ei|de aardappel','de oven|het fornuis|de vaatwasser|de koelkast','het vlees|de kip'],
  words:W(`de lepel|ложка|spoon|cuillère|ملعقة
   de vork|виделка|fork|fourchette|شوكة
   de kom|миска|bowl|bol|زبدية
   de garde|вінчик|whisk|fouet|مضرب يدوي
   de rasp|тертка|grater|râpe|مبشرة
   het vergiet|друшляк|colander|passoire|مصفاة
   de weegschaal|ваги|scales|balance|ميزان
   het schort|фартух|apron|tablier|مريلة
   mengen|змішувати|to mix|mélanger|يخلط
   schillen|чистити (овочі)|to peel|éplucher|يقشّر
   de wortel|морква|carrot|carotte|جزرة
   de tomaat|помідор|tomato|tomate|طماطم
   de kaas|сир|cheese|fromage|جبن
   het ei|яйце|egg|œuf|بيضة
   de boter|масло|butter|beurre|زبدة
   de vis|риба|fish|poisson|سمك
   de kip|курка|chicken|poulet|دجاج
   de rijst|рис|rice|riz|أرز
   de bloem|борошно|flour|farine|طحين
   de knoflook|часник|garlic|ail|ثوم
   de saus|соус|sauce|sauce|صلصة
   de soep|суп|soup|soupe|حساء
   het voorgerecht|закуска|starter|entrée|طبق المقبلات
   het hoofdgerecht|основна страва|main course|plat principal|الطبق الرئيسي
   het nagerecht|десерт|dessert|dessert|حلوى
   de gast|гість|guest|client|ضيف
   de ober|офіціант|waiter|serveur|نادل
   de vaatwasser|посудомийна машина|dishwasher|lave-vaisselle|غسالة الصحون
   de vuilnisbak|смітник|rubbish bin|poubelle|سلة المهملات
   opdienen|подавати страви|to serve|servir|يقدّم الطعام`),
  hear:W(`Doe je schort aan.|Одягни фартух.|Put on your apron.|Mets ton tablier.|البس مريلتك.
   Was eerst je handen.|Спершу помий руки.|Wash your hands first.|Lave-toi d’abord les mains.|اغسل يديك أولًا.
   Zet het vuur lager.|Зменш вогонь.|Turn the heat down.|Baisse le feu.|اخفض النار.
   Roer de saus goed.|Добре помішуй соус.|Stir the sauce well.|Remue bien la sauce.|حرّك الصلصة جيدًا.
   Het water kookt al.|Вода вже кипить.|The water is already boiling.|L’eau bout déjà.|الماء يغلي الآن.
   De soep is te zout.|Суп пересолений.|The soup is too salty.|La soupe est trop salée.|الحساء مالح جدًا.
   Weeg tweehonderd gram bloem af.|Відваж двісті грамів борошна.|Weigh out two hundred grams of flour.|Pèse deux cents grammes de farine.|زِن مئتي غرام من الطحين.
   Zet de kip in de oven.|Постав курку в духовку.|Put the chicken in the oven.|Mets le poulet au four.|ضع الدجاج في الفرن.
   Tafel zes wacht al lang!|Стіл шість уже довго чекає!|Table six has been waiting a long time!|La table six attend depuis longtemps !|الطاولة ستة تنتظر منذ وقت طويل!
   Gooi dat niet weg.|Не викидай цього.|Don’t throw that away.|Ne jette pas ça.|لا ترمِ هذا.
   De keuken sluit om tien uur.|Кухня зачиняється о десятій.|The kitchen closes at ten.|La cuisine ferme à dix heures.|يغلق المطبخ في العاشرة.`),
  say:W(`Hoeveel borden heb je nodig?|Скільки тарілок тобі потрібно?|How many plates do you need?|Tu as besoin de combien d’assiettes ?|كم صحنًا تحتاج؟
   De vis is nog niet gaar.|Риба ще сира всередині.|The fish isn’t cooked yet.|Le poisson n’est pas encore cuit.|السمك لم ينضج بعد.
   Ik heb in mijn vinger gesneden.|У мене порізаний палець.|I’ve cut my finger.|Je me suis coupé le doigt.|جرحت إصبعي.
   Kun je even proeven?|Можеш скуштувати?|Can you have a taste?|Tu peux goûter ?|هل يمكنك أن تتذوق؟
   De tomaten zijn op.|Помідори закінчилися.|We’re out of tomatoes.|Il n’y a plus de tomates.|نفدت الطماطم.
   Moet hier nog zout bij?|Сюди ще додати солі?|Does this need more salt?|Il faut encore du sel ici ?|هل يحتاج هذا إلى ملح أكثر؟
   Waar staat de weegschaal?|Де стоять ваги?|Where are the scales?|Où est la balance ?|أين الميزان؟
   Voor welke tafel is dit?|Для якого столу це?|Which table is this for?|C’est pour quelle table ?|لأي طاولة هذا؟
   De oven is te heet.|Духовка надто гаряча.|The oven is too hot.|Le four est trop chaud.|الفرن ساخن جدًا.
   Ik maak eerst mijn werkblad proper.|Спершу я витру свою робочу поверхню.|I’ll clean my worktop first.|Je nettoie d’abord mon plan de travail.|أنظّف سطح عملي أولًا.
   Kan ik je helpen met de afwas?|Допомогти тобі з посудом?|Can I help you with the dishes?|Je peux t’aider pour la vaisselle ?|هل أساعدك في غسل الصحون؟`),
  instr:[
   ['Schil eerst de aardappelen en snijd ze daarna in blokjes.',T('Спершу почисти картоплю, потім наріж кубиками.','Peel the potatoes first, then dice them.','Épluche d’abord les pommes de terre, puis coupe-les en dés.','قشّر البطاطس أولًا ثم قطّعها مكعبات.'),T('Спершу звари картоплю, потім почисти.','Boil the potatoes first, then peel them.','Fais d’abord cuire les pommes de terre, puis épluche-les.','اسلق البطاطس أولًا ثم قشّرها.'),T('Помий картоплю й лиши цілою.','Wash the potatoes and leave them whole.','Lave les pommes de terre et laisse-les entières.','اغسل البطاطس واتركها كاملة.')],
   ['Laat de soep tien minuten koken, zonder deksel.',T('Вари суп 10 хвилин без кришки.','Boil the soup for 10 minutes without a lid.','Fais bouillir la soupe 10 minutes sans couvercle.','اترك الحساء يغلي 10 دقائق بلا غطاء.'),T('Вари суп 10 хвилин під кришкою.','Boil the soup for 10 minutes with the lid on.','Fais bouillir la soupe 10 minutes avec le couvercle.','اترك الحساء يغلي 10 دقائق مع الغطاء.'),T('Вари суп 2 хвилини без кришки.','Boil the soup for 2 minutes without a lid.','Fais bouillir la soupe 2 minutes sans couvercle.','اترك الحساء يغلي دقيقتين بلا غطاء.')],
   ['Bewaar de vis in de koelkast, niet in de diepvries.',T('Рибу треба покласти в холодильник.','The fish goes in the fridge.','Le poisson va au frigo.','يوضع السمك في الثلاجة.'),T('Рибу треба покласти в морозильник.','The fish goes in the freezer.','Le poisson va au congélateur.','يوضع السمك في المجمّد.'),T('Рибу треба лишити на столі.','The fish stays on the table.','Le poisson reste sur la table.','يبقى السمك على الطاولة.')],
   ['Gebruik voor kip altijd de gele snijplank.',T('Курку ріж на жовтій дошці.','Cut chicken on the yellow board.','Coupe le poulet sur la planche jaune.','قطّع الدجاج على اللوح الأصفر.'),T('Курку ріж на зеленій дошці.','Cut chicken on the green board.','Coupe le poulet sur la planche verte.','قطّع الدجاج على اللوح الأخضر.'),T('Рибу ріж на жовтій дошці.','Cut fish on the yellow board.','Coupe le poisson sur la planche jaune.','قطّع السمك على اللوح الأصفر.')],
   ['Maak drie porties zonder ui en één met extra kaas.',T('Три порції без цибулі, одна з додатковим сиром.','Three portions without onion, one with extra cheese.','Trois portions sans oignon, une avec supplément fromage.','ثلاث حصص بلا بصل وواحدة بجبن إضافي.'),T('Одна порція без цибулі, три з додатковим сиром.','One portion without onion, three with extra cheese.','Une portion sans oignon, trois avec supplément fromage.','حصة واحدة بلا بصل وثلاث بجبن إضافي.'),T('Три порції без сиру, одна з додатковою цибулею.','Three portions without cheese, one with extra onion.','Trois portions sans fromage, une avec supplément oignon.','ثلاث حصص بلا جبن وواحدة ببصل إضافي.')],
   ['Zet de borden klaar, maar dien nog niet op.',T('Приготуй тарілки, але ще не подавай.','Get the plates ready, but don’t serve yet.','Prépare les assiettes, mais ne sers pas encore.','جهّز الصحون لكن لا تقدّم بعد.'),T('Приготуй тарілки й одразу подавай.','Get the plates ready and serve at once.','Prépare les assiettes et sers tout de suite.','جهّز الصحون وقدّم فورًا.'),T('Помий тарілки й прибери їх.','Wash the plates and put them away.','Lave les assiettes et range-les.','اغسل الصحون ورتّبها.')]],
  dict:[['De lepels liggen naast de borden.','lepels',T('Ложки лежать біля тарілок.','The spoons are next to the plates.','Les cuillères sont à côté des assiettes.','الملاعق بجانب الصحون.')],
   ['Er staat een pot soep op het fornuis.','soep',T('На плиті стоїть каструля супу.','There is a pot of soup on the stove.','Il y a une casserole de soupe sur la cuisinière.','يوجد قدر حساء على الموقد.')],
   ['Vanavond komen er veel gasten.','gasten',T('Сьогодні ввечері буде багато гостей.','Many guests are coming tonight.','Beaucoup de clients viennent ce soir.','يأتي ضيوف كثيرون الليلة.')],
   ['We hebben nog twaalf eieren.','twaalf',T('У нас є ще дванадцять яєць.','We have twelve eggs left.','Il nous reste douze œufs.','عندنا اثنتا عشرة بيضة بعد.')]],
  gram:[
   ['c','De kok ___ de tomaten.','snijdt|snijden|snijd',['conj','de kok (hij)','snijdt','snijden'],T('Кухар ріже помідори.','The cook cuts the tomatoes.','Le cuisinier coupe les tomates.','الطباخ يقطّع الطماطم.')],
   ['c','Nu ___ de saus.','maak ik|ik maak|maakt ik',['inv','nu','maak','ik'],T('Зараз я роблю соус.','Now I am making the sauce.','Maintenant, je fais la sauce.','الآن أحضّر الصلصة.')],
   ['g','Wij ___ de aardappelen met de hand.','schillen',['conj','wij','schillen','schillen'],T('Ми чистимо картоплю вручну.','We peel the potatoes by hand.','Nous épluchons les pommes de terre à la main.','نقشّر البطاطس يدويًا.'),'schillen','schilen'],
   ['c','Er is ___ boter meer.','geen|niet|niets',['geen'],T('Масла вже немає.','There is no butter left.','Il n’y a plus de beurre.','لم تبقَ زبدة.')],
   ['w','De soep is niet warm.','De soep is geen warm.|De soep niet is warm.',['niet'],T('Суп не теплий.','The soup isn’t warm.','La soupe n’est pas chaude.','الحساء ليس دافئًا.')],
   ['g','Ik heb twee ___ nodig.','lepels',['pls','lepel','lepels'],T('Мені потрібні дві ложки.','I need two spoons.','J’ai besoin de deux cuillères.','أحتاج إلى ملعقتين.'),'lepel','lepelen|leppels'],
   ['c','Snijd vier ___ in plakjes.','tomaten|tomaaten|tomaat',['plone','tomaat','tomaten'],T('Наріж чотири помідори скибками.','Slice four tomatoes.','Coupe quatre tomates en tranches.','قطّع أربع حبات طماطم شرائح.')],
   ['c','___ mes ligt naast de snijplank.','Het|De|Die',['hetword','mes'],T('Ніж лежить біля дошки.','The knife is next to the chopping board.','Le couteau est à côté de la planche.','السكين بجانب لوح التقطيع.')],
   ['c','Is dit ___ schort, Daan?','jouw|jou|jij',['possjou'],T('Це твій фартух, Даане?','Is this your apron, Daan?','C’est ton tablier, Daan ?','هل هذه مريلتك يا دان؟')],
   ['b','V:heb|S:je|T:nu|O:de garde|E:nodig?','hebt',T('Тобі зараз потрібен вінчик?','Do you need the whisk now?','Tu as besoin du fouet maintenant ?','هل تحتاج إلى المضرب الآن؟')],
   ['b','S:ik|V:moet|T:nu|O:de oven|E:schoonmaken.','moeten',T('Зараз я маю помити духовку.','I have to clean the oven now.','Je dois nettoyer le four maintenant.','يجب أن أنظّف الفرن الآن.')],
   ['b','S:we|V:serveren|T:vandaag|O:geen vis.','niet',T('Сьогодні ми не подаємо рибу.','We aren’t serving fish today.','Nous ne servons pas de poisson aujourd’hui.','لا نقدّم السمك اليوم.')]],
  day:[
   {time:'9:00',nl:'De levering controleren',tr:T('Перевіряєш овочі й рибу від постачальника','You check the vegetables and fish','Tu contrôles la livraison','تفحص الخضار والسمك المستلمين'),
    turns:D(`Dag, ik breng de groenten en de vis.|Вітаю, я привіз овочі й рибу.|Hello, I’m bringing the vegetables and the fish.|Bonjour, j’apporte les légumes et le poisson.|مرحبًا، أحضرت الخضار والسمك.|Goedemorgen, zet alles hier maar neer.|Доброго ранку, ставте все сюди.|Good morning, just put everything here.|Bonjour, posez tout ici.|صباح الخير، ضع كل شيء هنا.
     Kunt u even kijken of alles er is?|Можете перевірити, чи все є?|Can you check that everything is there?|Vous pouvez vérifier que tout y est ?|هل يمكنك التأكد أن كل شيء موجود؟|Ja, ik neem de lijst erbij.|Так, візьму список.|Yes, I’ll get the list.|Oui, je prends la liste.|نعم، سآخذ القائمة.
     Tien kilo aardappelen en vijf kilo wortelen.|Десять кіло картоплі та п’ять кіло моркви.|Ten kilos of potatoes and five kilos of carrots.|Dix kilos de pommes de terre et cinq kilos de carottes.|عشرة كيلو بطاطس وخمسة كيلو جزر.|Dat klopt, maar waar zijn de tomaten?|Правильно, але де помідори?|That’s right, but where are the tomatoes?|C’est juste, mais où sont les tomates ?|هذا صحيح، لكن أين الطماطم؟
     O, die liggen nog in de wagen.|Ой, вони ще в машині.|Oh, they’re still in the van.|Oh, elles sont encore dans la camionnette.|أوه، ما زالت في السيارة.|En de vis is niet koud genoeg.|А риба недостатньо холодна.|And the fish isn’t cold enough.|Et le poisson n’est pas assez froid.|والسمك ليس باردًا بما يكفي.
     Dan neem ik die terug mee.|Тоді я заберу її назад.|Then I’ll take it back.|Alors je le reprends.|إذن سأعيده معي.|Goed, ik schrijf het op de bon.|Добре, я запишу це в накладній.|Good, I’ll write it on the delivery note.|Bien, je le note sur le bon.|حسنًا، سأكتب ذلك على الإيصال.`),
    q:[['Wat ligt er nog in de wagen?',T('Що ще лежить у машині?','What is still in the van?','Qu’y a-t-il encore dans la camionnette ?','ماذا بقي في السيارة؟'),'De tomaten.|De wortelen.|De aardappelen.'],['Wat is er mis met de vis?',T('Що не так із рибою?','What is wrong with the fish?','Quel est le problème avec le poisson ?','ما مشكلة السمك؟'),'Hij is niet koud genoeg.|Hij is te klein.|Hij is te duur.']]},
   {time:'10:00',nl:'Groenten snijden',tr:T('Готуєш овочі до обіду','You prepare the vegetables for lunch','Tu prépares les légumes du midi','تجهّز الخضار للغداء'),
    turns:D(`Heb je de uien al gesneden?|Цибуля вже нарізана?|Have you cut the onions yet?|Tu as déjà coupé les oignons ?|هل قطّعت البصل؟|Bijna, nog drie stuks.|Майже, ще три штуки.|Nearly, three more to go.|Presque, encore trois.|تقريبًا، بقيت ثلاث.
     Prima. Doe daarna de wortels in schijfjes.|Чудово. Потім наріж моркву кружальцями.|Great. Then slice the carrots.|Très bien. Après, coupe les carottes en rondelles.|ممتاز. بعدها قطّع الجزر شرائح.|Dikke of dunne schijfjes?|Товстими чи тонкими?|Thick or thin slices?|Des rondelles épaisses ou fines ?|شرائح سميكة أم رقيقة؟
     Dun, ongeveer drie millimeter.|Тонкими, приблизно три міліметри.|Thin, about three millimetres.|Fines, environ trois millimètres.|رقيقة، حوالي ثلاثة مليمترات.|Begrepen. Mag ik een ander mes?|Зрозуміло. Можна мені інший ніж?|Got it. Can I have another knife?|Compris. Je peux avoir un autre couteau ?|مفهوم. هل يمكنني أخذ سكين آخر؟
     Is dat mes niet scherp genoeg?|Цей ніж недостатньо гострий?|Isn’t that knife sharp enough?|Ce couteau ne coupe pas assez ?|أليس هذا السكين حادًا بما يكفي؟|Nee, het snijdt heel slecht.|Ні, він дуже погано ріже.|No, it cuts very badly.|Non, il coupe très mal.|لا، يقطع بشكل سيئ جدًا.
     Neem mijn mes, en let op je vingers!|Візьми мій ніж і бережи пальці!|Take my knife, and mind your fingers!|Prends mon couteau, et attention à tes doigts !|خذ سكيني وانتبه لأصابعك!|Dank je, ik ben voorzichtig.|Дякую, я буду обережно.|Thanks, I’ll be careful.|Merci, je fais attention.|شكرًا، سأكون حذرًا.`),
    q:[['Hoe moeten de wortels zijn?',T('Якою має бути морква?','How should the carrots be cut?','Comment faut-il couper les carottes ?','كيف يجب أن يكون الجزر؟'),'In dunne schijfjes.|In dikke stukken.|In blokjes.'],['Wat is er mis met het mes?',T('Що не так із ножем?','What is wrong with the knife?','Quel est le problème avec le couteau ?','ما مشكلة السكين؟'),'Het snijdt niet goed.|Het is vuil.|Het is te groot.']]},
   {time:'11:00',nl:'Een recept volgen',tr:T('Готуєш млинці за рецептом','You make pancakes from a recipe','Tu fais des crêpes avec une recette','تحضّر الفطائر حسب الوصفة'),
    turns:D(`Vandaag maak jij de pannenkoeken.|Сьогодні млинці готуєш ти.|Today you’re making the pancakes.|Aujourd’hui, c’est toi qui fais les crêpes.|اليوم أنت تحضّر الفطائر.|Leuk! Hoeveel eieren heb ik nodig?|Чудово! Скільки яєць мені треба?|Nice! How many eggs do I need?|Super ! J’ai besoin de combien d’œufs ?|جميل! كم بيضة أحتاج؟
     Zes eieren en een liter melk.|Шість яєць і літр молока.|Six eggs and a litre of milk.|Six œufs et un litre de lait.|ست بيضات ولتر حليب.|En hoeveel bloem?|А скільки борошна?|And how much flour?|Et combien de farine ?|وكم من الطحين؟
     Een halve kilo. Meng alles goed.|Пів кіло. Добре все змішай.|Half a kilo. Mix it all well.|Un demi-kilo. Mélange bien le tout.|نصف كيلو. اخلط كل شيء جيدًا.|Moet er ook suiker bij?|Цукор теж додавати?|Does it need sugar too?|Il faut aussi du sucre ?|هل أضيف السكر أيضًا؟
     Nee, alleen een beetje zout.|Ні, лише трохи солі.|No, just a little salt.|Non, juste un peu de sel.|لا، القليل من الملح فقط.|Hoelang moet het deeg rusten?|Скільки тісто має постояти?|How long should the batter rest?|Combien de temps la pâte doit-elle reposer ?|كم يجب أن يرتاح العجين؟
     Een halfuur. Dan mag je bakken.|Пів години. Тоді можна смажити.|Half an hour. Then you can fry.|Une demi-heure. Après, tu peux les cuire.|نصف ساعة. ثم يمكنك القلي.|Goed, dan maak ik intussen de saus.|Добре, а я тим часом зроблю соус.|Good, I’ll make the sauce meanwhile.|Bien, je fais la sauce en attendant.|حسنًا، سأحضّر الصلصة في هذه الأثناء.`),
    q:[['Hoeveel eieren gaan erin?',T('Скільки яєць туди йде?','How many eggs go in?','Combien d’œufs faut-il ?','كم بيضة نضع؟'),'Zes.|Twee.|Tien.'],['Wat moet er niet in?',T('Чого не треба додавати?','What must not go in?','Que ne faut-il pas mettre ?','ماذا يجب ألا نضيف؟'),'Suiker.|Zout.|Melk.']]},
   {time:'12:15',nl:'Het is druk',tr:T('Швидкі команди в обідню годину','Quick orders at lunchtime','Des ordres rapides à midi','أوامر سريعة وقت الغداء'),
    turns:D(`Twee keer friet en één keer vis!|Двічі картопля фрі й одна риба!|Two chips and one fish!|Deux frites et un poisson !|بطاطس مقلية مرتين وسمك مرة!|Begrepen, twee friet, één vis!|Зрозуміло, дві фрі, одна риба!|Got it, two chips, one fish!|Compris, deux frites, un poisson !|مفهوم، بطاطس مرتين وسمك مرة!
     Hoelang nog voor tafel vier?|Скільки ще чекати столу чотири?|How much longer for table four?|Encore combien de temps pour la table quatre ?|كم بقي للطاولة أربعة؟|Nog drie minuten, chef.|Ще три хвилини, шефе.|Three more minutes, chef.|Encore trois minutes, chef.|ثلاث دقائق بعد يا شيف.
     Waar is de saus voor de kip?|Де соус до курки?|Where is the sauce for the chicken?|Où est la sauce pour le poulet ?|أين صلصة الدجاج؟|Hier, ik geef ze meteen.|Ось, зараз подам.|Here, I’ll pass it right away.|Ici, je la donne tout de suite.|هنا، سأعطيها حالًا.
     Pas op, dat bord is heet!|Обережно, ця тарілка гаряча!|Careful, that plate is hot!|Attention, cette assiette est brûlante !|انتبه، هذا الصحن ساخن!|Dank je, ik neem een doek.|Дякую, візьму рушник.|Thanks, I’ll take a cloth.|Merci, je prends un torchon.|شكرًا، سآخذ قطعة قماش.
     Goed zo. Tafel vier mag weg!|Молодець. Стіл чотири можна віддавати!|Well done. Table four can go!|Bravo. La table quatre peut partir !|أحسنت. يمكن إرسال الطاولة أربعة!|Oké, ik roep de ober.|Гаразд, я покличу офіціанта.|OK, I’ll call the waiter.|D’accord, j’appelle le serveur.|حسنًا، سأنادي النادل.`),
    q:[['Hoelang wacht tafel vier nog?',T('Скільки ще чекатиме стіл чотири?','How much longer will table four wait?','Combien de temps la table quatre attend-elle encore ?','كم ستنتظر الطاولة أربعة بعد؟'),'Drie minuten.|Tien minuten.|Een halfuur.'],['Wat is er heet?',T('Що гаряче?','What is hot?','Qu’est-ce qui est brûlant ?','ما الشيء الساخن؟'),'Het bord.|De saus.|De doek.']]},
   {time:'13:00',nl:'Een gast met een allergie',tr:T('Гості не можна їсти горіхи','A guest cannot eat nuts','Une cliente ne peut pas manger de noix','ضيفة لا يمكنها أكل المكسرات'),
    turns:D(`De dame aan tafel twee mag geen noten eten.|Пані за столом два не можна їсти горіхів.|The lady at table two can’t eat nuts.|La dame de la table deux ne peut pas manger de noix.|السيدة على الطاولة اثنين لا يمكنها أكل المكسرات.|Goed dat je het zegt. Wat bestelt ze?|Добре, що кажеш. Що вона замовляє?|Good that you say so. What is she ordering?|Tu fais bien de le dire. Que commande-t-elle ?|جيد أنك أخبرتني. ماذا طلبت؟
     De kip met rijst.|Курку з рисом.|The chicken with rice.|Le poulet au riz.|الدجاج مع الأرز.|In de kip zitten geen noten.|У курці горіхів немає.|There are no nuts in the chicken.|Il n’y a pas de noix dans le poulet.|لا توجد مكسرات في الدجاج.
     En in de saus?|А в соусі?|And in the sauce?|Et dans la sauce ?|وفي الصلصة؟|Daar zit wel notenolie in.|А там є горіхова олія.|There is nut oil in that.|Là, il y a de l’huile de noix.|فيها زيت مكسرات.
     Kun je een andere saus maken?|Можеш зробити інший соус?|Can you make another sauce?|Tu peux faire une autre sauce ?|هل يمكنك تحضير صلصة أخرى؟|Ja, ik maak er een met tomaat.|Так, зроблю з помідорів.|Yes, I’ll make one with tomato.|Oui, j’en fais une à la tomate.|نعم، سأحضّر صلصة بالطماطم.
     Hoeveel tijd heb je nodig?|Скільки часу тобі треба?|How much time do you need?|Il te faut combien de temps ?|كم من الوقت تحتاج؟|Tien minuten, met een schone pan.|Десять хвилин, у чистій сковороді.|Ten minutes, with a clean pan.|Dix minutes, avec une poêle propre.|عشر دقائق، بمقلاة نظيفة.`),
    q:[['Waar zitten er noten in?',T('Де є горіхи?','What contains nuts?','Où y a-t-il des noix ?','أين توجد المكسرات؟'),'In de saus.|In de rijst.|In de kip.'],['Wat doet de kok?',T('Що робить кухар?','What does the cook do?','Que fait le cuisinier ?','ماذا يفعل الطباخ؟'),'Een andere saus maken.|De rijst weggooien.|De gast naar huis sturen.']]},
   {time:'14:30',nl:'Een klein ongeluk',tr:T('Обпечена рука: що сказати й зробити','A burnt hand: what to say and do','Une main brûlée : que dire et que faire','يد محروقة: ماذا تقول وماذا تفعل'),
    turns:D(`Wat is er gebeurd?|Що сталося?|What happened?|Qu’est-ce qui s’est passé ?|ماذا حدث؟|Ik heb mijn hand verbrand.|У мене обпечена рука.|I’ve burnt my hand.|Je me suis brûlé la main.|حرقت يدي.
     Hou ze meteen onder lauw water.|Одразу тримай її під ледь теплою водою.|Hold it under lukewarm water at once.|Mets-la tout de suite sous l’eau tiède.|ضعها فورًا تحت ماء فاتر.|Hoelang moet ik dat doen?|Як довго так робити?|How long should I do that?|Pendant combien de temps ?|كم من الوقت أفعل ذلك؟
     Twintig minuten. Doet het veel pijn?|Двадцять хвилин. Дуже болить?|Twenty minutes. Does it hurt a lot?|Vingt minutes. Ça fait très mal ?|عشرين دقيقة. هل يؤلم كثيرًا؟|Ja, het doet echt pijn.|Так, справді болить.|Yes, it really hurts.|Oui, ça fait vraiment mal.|نعم، يؤلم حقًا.
     Dan bel ik de dokter.|Тоді я подзвоню лікареві.|Then I’ll call the doctor.|Alors j’appelle le médecin.|إذن سأتصل بالطبيب.|Dank je. Wie let nu op het fornuis?|Дякую. А хто тепер стежить за плитою?|Thanks. Who’s watching the stove now?|Merci. Qui surveille la cuisinière maintenant ?|شكرًا. من يراقب الموقد الآن؟
     Dat doe ik. Blijf jij maar bij de kraan.|Я. А ти лишайся біля крана.|I will. You stay by the tap.|Moi. Toi, reste près du robinet.|أنا. ابقَ أنت عند الصنبور.|Goed. De soep staat nog op.|Добре. Там ще вариться суп.|All right. The soup is still on.|D’accord. La soupe est encore sur le feu.|حسنًا. الحساء ما زال على النار.`),
    q:[['Wat is er verbrand?',T('Що обпечено?','What is burnt?','Qu’est-ce qui est brûlé ?','ما الذي احترق؟'),'Een hand.|De soep.|Een schort.'],['Hoelang moet de hand onder water?',T('Скільки тримати руку під водою?','How long must the hand stay under water?','Combien de temps faut-il laisser la main sous l’eau ?','كم تبقى اليد تحت الماء؟'),'Twintig minuten.|Twee minuten.|Een uur.']]},
   {time:'15:30',nl:'Het werkrooster',tr:T('Домовляєшся про зміни й відпустку','You arrange shifts and holidays','Tu parles des horaires et des congés','تتفق على المناوبات والإجازة'),
    turns:D(`Kun je zaterdag ook werken?|Можеш попрацювати й у суботу?|Can you work on Saturday too?|Tu peux aussi travailler samedi ?|هل يمكنك العمل يوم السبت أيضًا؟|Zaterdag kan ik alleen in de avond.|У суботу я можу лише ввечері.|On Saturday I can only work the evening.|Samedi, je peux seulement le soir.|السبت أستطيع في المساء فقط.
     Dat is goed, van vijf tot elf.|Добре, з п’ятої до одинадцятої.|That’s fine, from five to eleven.|C’est bon, de cinq à onze heures.|حسنًا، من الخامسة حتى الحادية عشرة.|Prima. Ben ik zondag dan vrij?|Чудово. А в неділю в мене вихідний?|Great. Am I off on Sunday then?|Parfait. Alors je suis en congé dimanche ?|ممتاز. هل أنا في عطلة يوم الأحد إذن؟
     Ja, zondag en maandag ben je vrij.|Так, у неділю й понеділок у тебе вихідні.|Yes, you’re off on Sunday and Monday.|Oui, tu es en congé dimanche et lundi.|نعم، أنت في عطلة الأحد والاثنين.|Fijn. Kan ik in juli vakantie nemen?|Чудово. Можна взяти відпустку в липні?|Great. Can I take holiday in July?|Super. Je peux prendre des congés en juillet ?|رائع. هل يمكنني أخذ إجازة في تموز؟
     Hoeveel weken wil je?|Скільки тижнів ти хочеш?|How many weeks do you want?|Tu veux combien de semaines ?|كم أسبوعًا تريد؟|Twee weken, als het kan.|Два тижні, якщо можна.|Two weeks, if possible.|Deux semaines, si c’est possible.|أسبوعين إن أمكن.
     Schrijf het op de kalender in het bureau.|Запиши в календар у кабінеті.|Write it on the calendar in the office.|Note-le sur le calendrier du bureau.|اكتبها في التقويم في المكتب.|Dat doe ik straks. Bedankt!|Зроблю це трохи згодом. Дякую!|I’ll do that later. Thanks!|Je le fais tout à l’heure. Merci !|سأفعل ذلك لاحقًا. شكرًا!`),
    q:[['Wanneer werkt de kok op zaterdag?',T('Коли кухар працює в суботу?','When does the cook work on Saturday?','Quand le cuisinier travaille-t-il samedi ?','متى يعمل الطباخ يوم السبت؟'),'In de avond.|In de ochtend.|De hele dag.'],['Hoeveel vakantie wil de kok?',T('Яку відпустку хоче кухар?','How much holiday does the cook want?','Combien de congés veut le cuisinier ?','كم إجازة يريد الطباخ؟'),'Twee weken.|Een week.|Vier weken.']]},
   {time:'18:00',nl:'De avond begint',tr:T('Обговорюєш меню перед вечерею','You go over the menu before dinner','Tu parles du menu avant le service du soir','تناقش قائمة الطعام قبل العشاء'),
    turns:D(`Welke soep hebben we vandaag?|Який у нас сьогодні суп?|What soup do we have today?|Quelle soupe avons-nous aujourd’hui ?|أي حساء عندنا اليوم؟|Tomatensoep met balletjes.|Томатний із фрикадельками.|Tomato soup with meatballs.|Une soupe de tomates aux boulettes.|حساء طماطم مع كرات لحم.
     Is er ook iets zonder vlees?|А є щось без м’яса?|Is there anything without meat?|Il y a aussi quelque chose sans viande ?|هل يوجد شيء بلا لحم؟|Ja, pasta met groenten en kaas.|Так, паста з овочами й сиром.|Yes, pasta with vegetables and cheese.|Oui, des pâtes aux légumes et au fromage.|نعم، معكرونة بالخضار والجبن.
     Om acht uur komt er een groep van tien.|О восьмій буде група з десяти людей.|A group of ten is coming at eight.|Un groupe de dix arrive à huit heures.|تأتي مجموعة من عشرة أشخاص في الثامنة.|Weten we al wat ze eten?|Ми вже знаємо, що вони їдять?|Do we know what they’re eating?|On sait déjà ce qu’ils mangent ?|هل نعرف ماذا سيأكلون؟
     Zes keer vis en vier keer kip.|Шість разів риба й чотири рази курка.|Six fish and four chicken.|Six poissons et quatre poulets.|سمك ست مرات ودجاج أربع مرات.|Dan leg ik de vis alvast klaar.|Тоді я вже приготую рибу.|Then I’ll get the fish ready.|Alors je prépare déjà le poisson.|إذن سأجهّز السمك من الآن.
     Goed idee. En de nagerechten?|Гарна думка. А десерти?|Good idea. And the desserts?|Bonne idée. Et les desserts ?|فكرة جيدة. والحلويات؟|Die staan al in de koelkast.|Вони вже в холодильнику.|They’re already in the fridge.|Ils sont déjà au frigo.|إنها في الثلاجة.`),
    q:[['Hoe laat komt de groep?',T('О котрій прийде група?','What time is the group coming?','À quelle heure vient le groupe ?','متى تأتي المجموعة؟'),'Om acht uur.|Om zes uur.|Om tien uur.'],['Hoeveel gasten eten kip?',T('Скільки гостей їдять курку?','How many guests are having chicken?','Combien de clients mangent du poulet ?','كم ضيفًا يأكل الدجاج؟'),'Vier.|Zes.|Tien.']]},
   {time:'22:15',nl:'De keuken sluiten',tr:T('Прибираєте кухню після зміни','You clean up after the shift','Vous rangez la cuisine après le service','ترتبون المطبخ بعد المناوبة'),
    turns:D(`Is het fornuis uit?|Плита вимкнена?|Is the stove off?|La cuisinière est éteinte ?|هل الموقد مطفأ؟|Ja, en de oven ook.|Так, і духовка теж.|Yes, and the oven too.|Oui, et le four aussi.|نعم، والفرن أيضًا.
     Wat doen we met de rest van de soep?|Що робимо з рештою супу?|What do we do with the rest of the soup?|Que fait-on du reste de soupe ?|ماذا نفعل بباقي الحساء؟|In een doos, met de datum erop.|У контейнер, з датою зверху.|In a box, with the date on it.|Dans une boîte, avec la date dessus.|في علبة مع كتابة التاريخ عليها.
     Perfect. Wie doet de vloer?|Чудово. Хто миє підлогу?|Perfect. Who’s doing the floor?|Parfait. Qui s’occupe du sol ?|ممتاز. من ينظّف الأرض؟|Ik dweil, dan ruim jij de borden op.|Я мию, а ти прибери тарілки.|I’ll mop, then you put the plates away.|Je lave le sol, et toi tu ranges les assiettes.|أنا أمسح الأرض وأنت ترتّب الصحون.
     Het vuilnis moet ook nog naar buiten.|Ще треба винести сміття.|The rubbish still has to go out.|Il faut encore sortir les poubelles.|يجب أيضًا إخراج القمامة.|Dat neem ik straks mee.|Я заберу його, коли йтиму.|I’ll take it when I go.|Je les prends en partant.|سآخذها معي بعد قليل.
     Bedankt, het was een goede avond!|Дякую, гарний був вечір!|Thanks, it was a good evening!|Merci, c’était une bonne soirée !|شكرًا، كانت أمسية جيدة!|Zeker! Tot morgen, slaap lekker.|Так! До завтра, на добраніч.|It was! See you tomorrow, sleep well.|Oui ! À demain, dors bien.|بالتأكيد! إلى الغد، نومًا هنيئًا.`),
    q:[['Wat komt er op de doos met soep?',T('Що пишуть на контейнері із супом?','What goes on the box of soup?','Que met-on sur la boîte de soupe ?','ماذا يُكتب على علبة الحساء؟'),'De datum.|De prijs.|Een naam.'],['Wat moet er nog naar buiten?',T('Що ще треба винести?','What still has to go outside?','Que faut-il encore sortir ?','ماذا يجب إخراجه أيضًا؟'),'Het vuilnis.|De stoelen.|De borden.']]}],
  pic:{'het mes':'./img/emoji/card-1f52a.png','de snijplank':'./img/jobs/kok/snijplank.webp','de pan':'./img/jobs/kok/pan.webp',
   'de pot':'./img/jobs/kok/pot.webp','de oven':'./img/jobs/kok/oven.webp','het fornuis':'./img/jobs/kok/fornuis.webp',
   'de koelkast':'./img/jobs/kok/koelkast.webp','het bord':'./img/jobs/kok/bord.webp','het zout':'./img/jobs/kok/zout.webp',
   'de olie':'./img/jobs/kok/olie.webp','de ui':'./img/jobs/kok/ui.webp','de aardappel':'./img/jobs/kok/aardappel.webp',
   'het vlees':'./img/jobs/kok/vlees.webp','de lepel':'./img/emoji/card-1f944.png','de vork':'./img/jobs/kok/vork.webp',
   'de kom':'./img/jobs/kok/kom.webp','de garde':'./img/jobs/kok/garde.webp','de rasp':'./img/jobs/kok/rasp.webp',
   'het vergiet':'./img/jobs/kok/vergiet.webp','de weegschaal':'./img/jobs/kok/weegschaal.webp','het schort':'./img/jobs/kok/schort.webp',
   'de wortel':'./img/jobs/kok/wortel.webp','de tomaat':'./img/jobs/kok/tomaat.webp','de kaas':'./img/jobs/kok/kaas.webp',
   'het ei':'./img/jobs/kok/ei.webp','de boter':'./img/jobs/kok/boter.webp','de vis':'./img/jobs/kok/vis.webp',
   'de kip':'./img/jobs/kok/kip.webp','de rijst':'./img/jobs/kok/rijst.webp','de knoflook':'./img/jobs/kok/knoflook.webp',
   'de soep':'./img/emoji/card-1f372.png','de vaatwasser':'./img/jobs/kok/vaatwasser.webp','de vuilnisbak':'./img/study-302/bw_vuilnisbak.webp'}
 };
})();
