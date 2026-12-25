/* EDU-003 · «Nederlands voor je werk», delivery at full size: parcels by van and meals by bike or scooter. «U» to customers, «je» to colleagues. Positions are exercise ids,
   add at the END only. Same shape as bouw.js (see the comment there). */
(()=>{'use strict';
 const T=(...a)=>a,X=s=>{const [nl,...t]=s.split('|');return {nl,tr:t}},W=s=>s.trim().split('\n').map(x=>X(x.trim())),D=s=>s.trim().split('\n').map(x=>{const a=x.trim().split('|');return [a[0],a.slice(1,5),a[5],a.slice(6)]});
 (globalThis.LerenGrammarJobsMore=globalThis.LerenGrammarJobsMore||{}).koerier={
  packs:[T('Транспорт і спорядження','Vehicle and gear','Véhicule et équipement','المركبة والتجهيزات'),T('Дорога й адреса','The road and the address','La route et l’adresse','الطريق والعنوان'),T('Робота з клієнтом','Working with customers','Avec les clients','التعامل مع الزبائن')],
  alike:['de bestelwagen|de laadruimte','de fiets|de scooter','de rugzak|de fietstas','de deur|de poort','de brievenbus|de bel|de code','de route|het kruispunt|de snelweg','de lift|de trap'],
  words:W(`de scooter|скутер|scooter|scooter|دراجة نارية صغيرة
   de helm|шолом|helmet|casque|خوذة
   de rugzak|рюкзак|backpack|sac à dos|حقيبة ظهر
   de batterij|акумулятор|battery|batterie|بطارية
   het stuur|кермо|steering wheel|volant|مقود
   de band|шина|tyre|pneu|إطار
   het slot|замок|lock|cadenas|قفل
   de fietstas|велосумка|bike bag|sacoche de vélo|حقيبة الدراجة
   de regenjas|дощовик|raincoat|imperméable|معطف مطر
   de laadruimte|вантажний відсік|cargo space|espace de chargement|حيّز التحميل
   de benzine|бензин|petrol|essence|بنزين
   het gebouw|будівля|building|bâtiment|مبنى
   de ingang|вхід|entrance|entrée|مدخل
   de code|код|code|code|رمز الدخول
   de trap|сходи|stairs|escalier|درج
   de deur|двері|door|porte|باب
   de poort|брама|gate|portail|بوابة
   de hond|собака|dog|chien|كلب
   het kruispunt|перехрестя|crossroads|carrefour|تقاطع
   het verkeerslicht|світлофор|traffic light|feu de signalisation|إشارة مرور
   de parkeerplaats|місце для паркування|parking space|place de parking|موقف سيارة
   de snelweg|автомагістраль|motorway|autoroute|طريق سريع
   de boete|штраф|fine|amende|غرامة
   de fooi|чайові|tip|pourboire|بقشيش
   de betaalkaart|банківська картка|bank card|carte bancaire|بطاقة دفع
   bezorgen|привозити додому|to deliver to the door|livrer à domicile|يوصل إلى البيت
   ophalen|забирати|to pick up|aller chercher|يستلم
   inladen|завантажувати|to load up|charger|يحمّل
   wachten|чекати|to wait|attendre|ينتظر
   annuleren|скасовувати|to cancel|annuler|يلغي`),
  hear:W(`De bel werkt niet, klop maar op de deur.|Дзвінок не працює, постукайте у двері.|The bell doesn’t work, just knock on the door.|La sonnette ne marche pas, frappez à la porte.|الجرس لا يعمل، اطرق الباب.
   Ik ben niet thuis, bel mijn buurman.|Мене немає вдома, подзвоніть сусідові.|I’m not home, call my neighbour.|Je ne suis pas là, appelez mon voisin.|لست في البيت، اتصل بجاري.
   U staat hier fout geparkeerd.|Ви тут неправильно припаркувалися.|You’re parked wrongly here.|Vous êtes mal garé ici.|أنت متوقف هنا بشكل خاطئ.
   De code van de poort is 4712.|Код брами 4712.|The gate code is 4712.|Le code du portail est 4712.|رمز البوابة 4712.
   Mijn eten is koud!|Моя їжа холодна!|My food is cold!|Mon repas est froid !|طعامي بارد!
   Dit is niet wat ik besteld heb.|Це не те, що я замовляв.|This isn’t what I ordered.|Ce n’est pas ce que j’ai commandé.|هذا ليس ما طلبته.
   Kunt u het naar boven brengen?|Можете занести нагору?|Can you bring it upstairs?|Vous pouvez le monter ?|هل يمكنك إحضاره إلى الأعلى؟
   De bestelling is over drie minuten klaar.|Замовлення буде готове за три хвилини.|The order will be ready in three minutes.|La commande est prête dans trois minutes.|الطلب جاهز بعد ثلاث دقائق.
   De hond bijt niet, kom maar.|Собака не кусається, заходьте.|The dog doesn’t bite, come on in.|Le chien ne mord pas, venez.|الكلب لا يعض، تفضل.
   Hebt u een bewijs dat het geleverd is?|Маєте підтвердження доставки?|Do you have proof of delivery?|Vous avez une preuve de livraison ?|هل لديك إثبات للتسليم؟
   Hou het wisselgeld maar.|Решти не треба.|Keep the change.|Gardez la monnaie.|احتفظ بالباقي.`),
  say:W(`Ik kan uw huis niet vinden.|Я не можу знайти Ваш будинок.|I can’t find your house.|Je ne trouve pas votre maison.|لا أستطيع إيجاد بيتك.
   Aan welke kant is de ingang?|З якого боку вхід?|Which side is the entrance on?|L’entrée est de quel côté ?|من أي جهة المدخل؟
   Ik kom een bestelling ophalen.|Я прийшов забрати замовлення.|I’m here to pick up an order.|Je viens chercher une commande.|جئت لاستلام طلب.
   Mag ik uw naam noteren?|Можна записати Ваше ім’я?|May I write down your name?|Je peux noter votre nom ?|هل يمكنني كتابة اسمك؟
   Er was niemand thuis, ik kom morgen terug.|Нікого не було вдома, я повернуся завтра.|Nobody was home, I’ll come back tomorrow.|Il n’y avait personne, je reviens demain.|لم يكن أحد في البيت، سأعود غدًا.
   Ik heb een lekke band.|У мене пробите колесо.|I have a flat tyre.|J’ai un pneu crevé.|إطاري مثقوب.
   U moet nog twaalf euro betalen.|Ви маєте доплатити дванадцять євро.|You still have to pay twelve euros.|Vous devez encore payer douze euros.|عليك دفع اثني عشر يورو.
   Betaalt u met de kaart of cash?|Платите карткою чи готівкою?|Are you paying by card or cash?|Vous payez par carte ou en liquide ?|هل تدفع بالبطاقة أم نقدًا؟
   Pas op, het pakje is zwaar.|Обережно, посилка важка.|Careful, the parcel is heavy.|Attention, le colis est lourd.|انتبه، الطرد ثقيل.
   Ik zet een foto in de app.|Я додам фото в застосунок.|I’ll put a photo in the app.|Je mets une photo dans l’application.|سأضع صورة في التطبيق.
   Eet smakelijk en een fijne avond!|Смачного й гарного вечора!|Enjoy your meal and have a nice evening!|Bon appétit et bonne soirée !|شهية طيبة ومساء سعيد!`),
  instr:[
   ['Laad de grote pakken eerst in en de kleine als laatste.',T('Спершу завантажити великі пакунки, наприкінці малі.','Load the big parcels first and the small ones last.','Charger d’abord les gros colis, les petits en dernier.','حمّل الطرود الكبيرة أولًا والصغيرة أخيرًا.'),T('Спершу завантажити малі пакунки, наприкінці великі.','Load the small parcels first and the big ones last.','Charger d’abord les petits colis, les gros en dernier.','حمّل الطرود الصغيرة أولًا والكبيرة أخيرًا.'),T('Завантажити лише великі пакунки.','Load only the big parcels.','Charger seulement les gros colis.','حمّل الطرود الكبيرة فقط.')],
   ['Als er niemand thuis is, geef het pakje dan aan de buren.',T('Нікого немає вдома — віддати посилку сусідам.','Nobody home: give the parcel to the neighbours.','Personne à la maison : donner le colis aux voisins.','إن لم يكن أحد في البيت فسلّم الطرد للجيران.'),T('Нікого немає вдома — лишити посилку надворі.','Nobody home: leave the parcel outside.','Personne à la maison : laisser le colis dehors.','إن لم يكن أحد في البيت فاترك الطرد في الخارج.'),T('Нікого немає вдома — везти посилку назад на склад.','Nobody home: take the parcel back to the depot.','Personne à la maison : ramener le colis au dépôt.','إن لم يكن أحد في البيت فأعد الطرد إلى المستودع.')],
   ['Vraag bij wijn of bier altijd de identiteitskaart.',T('Коли везеш вино чи пиво, завжди просити посвідчення.','With wine or beer, always ask for the identity card.','Pour le vin ou la bière, toujours demander la carte d’identité.','مع النبيذ أو البيرة اطلب دائمًا بطاقة الهوية.'),T('Посвідчення просити в кожного клієнта.','Ask every customer for an identity card.','Demander la carte d’identité à chaque client.','اطلب بطاقة الهوية من كل زبون.'),T('Вино й пиво лишати біля дверей.','Leave wine and beer at the door.','Laisser le vin et la bière devant la porte.','اترك النبيذ والبيرة عند الباب.')],
   ['Bel de klant pas als je voor de deur staat.',T('Телефонувати, коли ти вже біля дверей.','Call only once you’re at the door.','Appeler seulement une fois devant la porte.','اتصل فقط عندما تصل إلى الباب.'),T('Телефонувати за десять хвилин до приїзду.','Call ten minutes before you arrive.','Appeler dix minutes avant d’arriver.','اتصل قبل الوصول بعشر دقائق.'),T('Клієнтам не телефонувати.','Don’t call customers.','Ne pas appeler les clients.','لا تتصل بالزبائن.')],
   ['Neem de tweede straat links, voorbij de apotheek.',T('Друга вулиця ліворуч, за аптекою.','Second street on the left, past the pharmacy.','Deuxième rue à gauche, après la pharmacie.','الشارع الثاني يسارًا بعد الصيدلية.'),T('Друга вулиця праворуч, перед аптекою.','Second street on the right, before the pharmacy.','Deuxième rue à droite, avant la pharmacie.','الشارع الثاني يمينًا قبل الصيدلية.'),T('Перша вулиця ліворуч, за аптекою.','First street on the left, past the pharmacy.','Première rue à gauche, après la pharmacie.','الشارع الأول يسارًا بعد الصيدلية.')],
   ['Zet je scooter op slot, ook als je maar even weg bent.',T('Замикати скутер, навіть якщо відходиш на хвилинку.','Lock the scooter, even if you’re only gone a moment.','Attacher le scooter, même pour un court instant.','اقفل الدراجة حتى لو غبت لحظة.'),T('Замикати скутер лише на ніч.','Lock the scooter only at night.','Attacher le scooter seulement la nuit.','اقفل الدراجة ليلًا فقط.'),T('Скутер не замикати, якщо відходиш на хвилинку.','Don’t lock the scooter for short stops.','Ne pas attacher le scooter pour un court arrêt.','لا تقفل الدراجة إن غبت لحظة.')]],
  dict:[['De ingang is achter het gebouw.','ingang',T('Вхід за будівлею.','The entrance is behind the building.','L’entrée est derrière le bâtiment.','المدخل خلف المبنى.')],
   ['Ik moet nog dertien pakjes leveren.','dertien',T('Мені лишилося доставити тринадцять посилок.','I still have to deliver thirteen parcels.','Je dois encore livrer treize colis.','ما زال عليّ تسليم ثلاثة عشر طردًا.')],
   ['Aan het kruispunt ga je naar rechts.','kruispunt',T('На перехресті йдеш праворуч.','At the crossroads you go right.','Au carrefour, tu vas à droite.','عند التقاطع اتجه يمينًا.')],
   ['Mijn batterij is bijna leeg.','batterij',T('Мій акумулятор майже сів.','My battery is almost empty.','Ma batterie est presque vide.','بطاريتي شبه فارغة.')]],
  gram:[
   ['c','De koerier ___ voor de deur.','wacht|wachten|wachtt',['conj','de koerier (hij)','wacht','wachten'],T('Кур’єр чекає перед дверима.','The courier is waiting at the door.','Le livreur attend devant la porte.','عامل التوصيل ينتظر أمام الباب.')],
   ['c','Straks ___ uw pakje.','breng ik|ik breng|brengt ik',['inv','straks','breng','ik'],T('Незабаром я привезу Вашу посилку.','I’ll bring your parcel soon.','Tout à l’heure, j’apporte votre colis.','سأحضر طردك بعد قليل.')],
   ['g','Wij ___ elke dag honderd pakjes.','leveren',['conj','wij','leveren','leveren'],T('Ми щодня доставляємо сто посилок.','We deliver a hundred parcels every day.','Nous livrons cent colis par jour.','نسلّم مئة طرد كل يوم.'),'leveren','leeveren'],
   ['c','Er is ___ parkeerplaats vrij.','geen|niet|niets',['geen'],T('Немає жодного вільного місця.','There is no parking space free.','Il n’y a pas de place de parking libre.','لا يوجد موقف شاغر.')],
   ['w','Het adres is niet juist.','Het adres is geen juist.|Het adres niet is juist.',['niet'],T('Адреса неправильна.','The address isn’t right.','L’adresse n’est pas correcte.','العنوان غير صحيح.')],
   ['g','Ik heb twee ___ bij me.','rugzakken',['pldouble','rugzak','rugzakken'],T('У мене із собою два рюкзаки.','I have two backpacks with me.','J’ai deux sacs à dos avec moi.','معي حقيبتا ظهر.'),'rugzak','rugzaken'],
   ['c','Hier wonen drie ___.','klanten|klantes|klant',['plen','klant','klanten'],T('Тут живуть троє клієнтів.','Three customers live here.','Trois clients habitent ici.','يسكن هنا ثلاثة زبائن.')],
   ['c','___ gebouw heeft geen lift.','Het|De|Die',['hetword','gebouw'],T('У будівлі немає ліфта.','The building has no lift.','Le bâtiment n’a pas d’ascenseur.','لا يوجد مصعد في المبنى.')],
   ['c','Is dit ___ pakje, mevrouw?','uw|jouw|je',['formal'],T('Це Ваша посилка, пані?','Is this your parcel, madam?','C’est votre colis, madame ?','هل هذا طردك يا سيدتي؟')],
   ['b','V:bent|S:u|T:straks|P:thuis?','ben',T('Ви будете згодом удома?','Will you be home later?','Vous serez chez vous tout à l’heure ?','هل ستكون في البيت لاحقًا؟')],
   ['b','S:ik|V:moet|T:vandaag|O:de bestelwagen|E:inladen.','moeten',T('Сьогодні я маю завантажити фургон.','I have to load the van today.','Je dois charger la camionnette aujourd’hui.','يجب أن أحمّل الشاحنة الصغيرة اليوم.')],
   ['b','S:we|V:leveren|T:op zondag|O:geen pakjes.','niet',T('У неділю ми не доставляємо посилок.','We don’t deliver parcels on Sundays.','Nous ne livrons pas de colis le dimanche.','لا نسلّم الطرود يوم الأحد.')]],
  day:[
   {time:'6:30',nl:'In het depot',tr:T('Забираєш маршрут і посилки','Collecting your route and parcels','Prendre la tournée et les colis','استلام المسار والطرود'),
    turns:D(`Dag! Jij hebt vandaag route zes.|Вітаю! У тебе сьогодні маршрут шість.|Hi! You have route six today.|Salut ! Tu as la tournée six aujourd’hui.|مرحبًا! لديك اليوم المسار ستة.|Hoeveel stops zijn dat?|Скільки це зупинок?|How many stops is that?|Ça fait combien d’arrêts ?|كم محطة هذا؟
     Vijfentachtig, vooral in Mechelen.|Вісімдесят п’ять, переважно в Мехелені.|Eighty-five, mostly in Mechelen.|Quatre-vingt-cinq, surtout à Malines.|خمس وثمانون، معظمها في ميخلن.|Is mijn bestelwagen al geladen?|Мій фургон уже завантажений?|Is my van loaded already?|Ma camionnette est déjà chargée ?|هل حُمّلت شاحنتي؟
     Nee, je pakjes liggen aan poort drie.|Ні, твої посилки біля воріт три.|No, your parcels are at gate three.|Non, tes colis sont à la porte trois.|لا، طرودك عند البوابة ثلاثة.|Goed, ik sorteer ze per straat.|Добре, посортую їх за вулицями.|Good, I’ll sort them by street.|Bien, je les trie par rue.|حسنًا، سأفرزها حسب الشارع.
     Let op: twee klanten willen hun pakje voor negen uur.|Увага: двоє клієнтів хочуть отримати посилку до дев’ятої.|Note: two customers want their parcel before nine.|Attention : deux clients veulent leur colis avant neuf heures.|انتبه: زبونان يريدان طردهما قبل التاسعة.|Oké, ik begin met die twee.|Гаразд, почну з цих двох.|OK, I’ll start with those two.|D’accord, je commence par ces deux-là.|حسنًا، سأبدأ بهذين الاثنين.
     Vergeet je scanner niet!|Не забудь сканер!|Don’t forget your scanner!|N’oublie pas ton scanner !|لا تنسَ الماسح!|Die heb ik hier. Tot straks!|Він тут. До зустрічі!|I have it here. See you later!|Je l’ai ici. À tout à l’heure !|إنه معي. إلى اللقاء!`),
    q:[['Hoeveel stops heeft hij?',T('Скільки в нього зупинок?','How many stops does he have?','Combien d’arrêts a-t-il ?','كم محطة لديه؟'),'Vijfentachtig.|Achtenvijftig.|Zesentachtig.'],['Waar liggen de pakjes?',T('Де посилки?','Where are the parcels?','Où sont les colis ?','أين الطرود؟'),'Aan poort drie.|Aan poort zes.|In de bestelwagen.']]},
   {time:'8:30',nl:'Een pakje aan de deur',tr:T('Просиш підпис і документ','Asking for a signature and ID','Demander une signature et une pièce','طلب توقيع وهوية'),
    turns:D(`Ja, hallo? Wie is dat?|Так, алло? Хто це?|Yes, hello? Who is it?|Oui, allô ? Qui est-ce ?|نعم، مرحبًا؟ من هناك؟|Goedemorgen, een pakje voor mevrouw Aerts.|Доброго ранку, посилка для пані Артс.|Good morning, a parcel for Mrs Aerts.|Bonjour, un colis pour Mme Aerts.|صباح الخير، طرد للسيدة آرتس.
     Dat ben ik. Ik kom naar beneden.|Це я. Я спускаюся.|That’s me. I’m coming down.|C’est moi. Je descends.|هذا أنا. سأنزل.|Mag ik uw identiteitskaart even zien?|Можна глянути Ваше посвідчення?|May I see your identity card?|Je peux voir votre carte d’identité ?|هل يمكنني رؤية بطاقة هويتك؟
     Waarom is dat nodig?|А навіщо?|Why is that necessary?|Pourquoi c’est nécessaire ?|لماذا هذا ضروري؟|De afzender vraagt dat, voor uw veiligheid.|Так просить відправник, для Вашої безпеки.|The sender asks for it, for your safety.|L’expéditeur le demande, pour votre sécurité.|المرسل يطلب ذلك لسلامتك.
     Oké, kijk eens. Alstublieft.|Гаразд, ось, прошу.|OK, here you are.|D’accord, voilà.|حسنًا، تفضل.|Dank u. Tekent u hier met uw vinger?|Дякую. Підпишіть тут пальцем.|Thank you. Could you sign here with your finger?|Merci. Vous signez ici avec le doigt ?|شكرًا. هل توقعين هنا بإصبعك؟
     Zo, is het goed?|Отак, добре?|There, is that all right?|Voilà, c’est bon ?|هكذا، هل هذا جيد؟|Perfect. Nog een prettige dag!|Чудово. Гарного дня!|Perfect. Have a nice day!|Parfait. Bonne journée !|ممتاز. يومًا سعيدًا!`),
    q:[['Voor wie is het pakje?',T('Для кого посилка?','Who is the parcel for?','Pour qui est le colis ?','لمن الطرد؟'),'Mevrouw Aerts.|Meneer Aerts.|De buren.'],['Wat moet ze laten zien?',T('Що вона має показати?','What must she show?','Que doit-elle montrer ?','ماذا يجب أن تُري؟'),'Haar identiteitskaart.|Haar rijbewijs.|Haar betaalkaart.']]},
   {time:'10:00',nl:'Het adres klopt niet',tr:T('Телефонуєш клієнтові','You phone the customer','Tu téléphones au client','تتصل بالزبون'),
    turns:D(`Met Bart Willems.|Барт Віллемс слухає.|Bart Willems speaking.|Bart Willems à l’appareil.|بارت ويلمس يتكلم.|Hallo, ik ben de koerier. Waar woont u?|Вітаю, я кур’єр. Де Ви живете?|Hello, I’m the courier. Where do you live?|Bonjour, je suis le livreur. Où habitez-vous ?|مرحبًا، أنا عامل التوصيل. أين تسكن؟
     In de Stationsstraat, op nummer 14.|На Стаціонстрат, номер 14.|In Stationsstraat, number 14.|Stationsstraat, au numéro 14.|في شارع ستاسيونسترات، رقم 14.|Op het pakje staat nummer 41.|На посилці номер 41.|The parcel says number 41.|Sur le colis, c’est le numéro 41.|مكتوب على الطرد الرقم 41.
     O, dat is fout. Het is veertien.|О, це помилка. Чотирнадцять.|Oh, that’s wrong. It’s fourteen.|Oh, c’est une erreur. C’est quatorze.|أوه، هذا خطأ. إنه أربعة عشر.|Geen probleem, ik ben vlakbij.|Нічого, я поруч.|No problem, I’m close by.|Pas de problème, je suis tout près.|لا مشكلة، أنا قريب جدًا.
     Het is het witte huis naast de bakker.|Це білий будинок біля пекарні.|It’s the white house next to the bakery.|C’est la maison blanche à côté du boulanger.|إنه البيت الأبيض بجانب المخبز.|Goed, ik ben er over twee minuten.|Добре, буду за дві хвилини.|Good, I’ll be there in two minutes.|Bien, j’arrive dans deux minutes.|حسنًا، سأصل بعد دقيقتين.
     Super, ik wacht buiten.|Супер, чекаю надворі.|Great, I’ll wait outside.|Super, j’attends dehors.|رائع، سأنتظر في الخارج.|Dank u, tot zo!|Дякую, до зустрічі!|Thank you, see you in a moment!|Merci, à tout de suite !|شكرًا، إلى اللقاء بعد قليل!`),
    q:[['Wat is het juiste nummer?',T('Який правильний номер?','What is the right number?','Quel est le bon numéro ?','ما الرقم الصحيح؟'),'Veertien.|Eenenveertig.|Vier.'],['Waar staat het huis?',T('Де стоїть будинок?','Where is the house?','Où est la maison ?','أين البيت؟'),'Naast de bakker.|Naast het station.|Achter de school.']]},
   {time:'11:15',nl:'Fout geparkeerd',tr:T('Розмова з полісменом','Talking to a police officer','Parler avec un agent','حديث مع شرطي'),
    turns:D(`Meneer, u mag hier niet staan.|Пане, тут стояти не можна.|Sir, you can’t park here.|Monsieur, vous ne pouvez pas rester ici.|سيدي، لا يمكنك التوقف هنا.|Sorry, ik lever alleen een pakje.|Вибачте, я лише доставляю посилку.|Sorry, I’m only delivering a parcel.|Désolé, je livre juste un colis.|آسف، أسلّم طردًا فقط.
     U staat op het fietspad.|Ви стоїте на велодоріжці.|You’re on the cycle path.|Vous êtes sur la piste cyclable.|أنت على مسار الدراجات.|U hebt gelijk. Ik rijd meteen weg.|Маєте рацію. Я одразу від’їду.|You’re right. I’ll move right away.|Vous avez raison. Je pars tout de suite.|أنت على حق. سأغادر حالًا.
     Dat is gevaarlijk voor de fietsers.|Це небезпечно для велосипедистів.|That’s dangerous for cyclists.|C’est dangereux pour les cyclistes.|هذا خطر على راكبي الدراجات.|Waar mag ik dan wel laden en lossen?|А де можна розвантажуватися?|Then where may I load and unload?|Alors, où est-ce que je peux décharger ?|أين يُسمح لي بالتحميل والتفريغ؟
     Om de hoek is een speciale plaats.|За рогом є спеціальне місце.|There is a special bay round the corner.|Il y a un emplacement au coin de la rue.|هناك مكان مخصص عند الزاوية.|Dank u wel. Krijg ik een boete?|Дуже дякую. Мені буде штраф?|Thank you. Do I get a fine?|Merci bien. J’ai une amende ?|شكرًا جزيلًا. هل سأحصل على غرامة؟
     Deze keer niet, maar let op.|Цього разу ні, але будьте уважні.|Not this time, but be careful.|Pas cette fois, mais faites attention.|ليس هذه المرة، لكن انتبه.|Ik zal het niet meer doen.|Більше так не робитиму.|I won’t do it again.|Je ne le ferai plus.|لن أكرر ذلك.`),
    q:[['Waar staat de bestelwagen?',T('Де стоїть фургон?','Where is the van?','Où est la camionnette ?','أين الشاحنة الصغيرة؟'),'Op het fietspad.|Op de snelweg.|Om de hoek.'],['Krijgt hij een boete?',T('Йому виписали штраф?','Does he get a fine?','A-t-il une amende ?','هل يحصل على غرامة؟'),'Nee, deze keer niet.|Ja, vijftig euro.|Ja, honderd euro.']]},
   {time:'12:30',nl:'Een pakje bij de buren',tr:T('Просиш сусідку прийняти посилку','Asking a neighbour to take a parcel','Demander à une voisine de prendre un colis','تطلب من جارة استلام طرد'),
    turns:D(`Dag, zoekt u iemand?|Вітаю, Ви когось шукаєте?|Hello, are you looking for someone?|Bonjour, vous cherchez quelqu’un ?|مرحبًا، هل تبحث عن أحد؟|Ja, uw buurman op nummer vijftien.|Так, Вашого сусіда з п’ятнадцятого.|Yes, your neighbour at number fifteen.|Oui, votre voisin du numéro quinze.|نعم، جارك في الرقم خمسة عشر.
     Die werkt tot vanavond.|Він працює до вечора.|He’s working until this evening.|Il travaille jusqu’à ce soir.|إنه يعمل حتى المساء.|Wilt u zijn pakje aannemen?|Приймете його посилку?|Would you take his parcel?|Vous voulez bien prendre son colis ?|هل تستلمين طرده؟
     Ja hoor. Is het groot?|Так, звісно. Вона велика?|Sure. Is it big?|Oui, bien sûr. Il est grand ?|نعم طبعًا. هل هو كبير؟|Nee, zo klein als een schoendoos.|Ні, як коробка з-під взуття.|No, the size of a shoebox.|Non, comme une boîte à chaussures.|لا، بحجم علبة أحذية.
     Zet het maar in de gang.|Поставте в коридорі.|Just put it in the hallway.|Mettez-le dans le couloir.|ضعه في الممر.|Ik steek een briefje in zijn brievenbus.|Я кину йому записку в скриньку.|I’ll put a note in his letterbox.|Je mets un mot dans sa boîte aux lettres.|سأضع ورقة في صندوق بريده.
     Prima, dan weet hij het.|Чудово, тоді він знатиме.|Fine, then he’ll know.|Parfait, comme ça il le sait.|ممتاز، سيعرف بذلك.|Heel vriendelijk van u!|Дуже люб’язно з Вашого боку!|Very kind of you!|C’est très gentil !|هذا لطف كبير منك!`),
    q:[['Hoe groot is het pakje?',T('Яка завбільшки посилка?','How big is the parcel?','Quelle est la taille du colis ?','ما حجم الطرد؟'),'Zo klein als een schoendoos.|Zo groot als een kast.|Zo groot als een fiets.'],['Waar komt het briefje?',T('Куди кладуть записку?','Where does the note go?','Où met-on le mot ?','أين توضع الورقة؟'),'In de brievenbus.|Op de deur.|In de gang.']]},
   {time:'15:00',nl:'Een lekke band',tr:T('Телефонуєш диспетчерові','You call the dispatcher','Tu appelles le dispatcheur','تتصل بالمنسّق'),
    turns:D(`Met de planning, zeg het maar.|Диспетчерська, слухаю.|Dispatch, go ahead.|Le planning, je vous écoute.|قسم التخطيط، تفضل.|Ik sta stil met een lekke band.|Я стою, пробите колесо.|I’ve stopped with a flat tyre.|Je suis à l’arrêt avec un pneu crevé.|أنا متوقف بسبب إطار مثقوب.
     Waar ben je precies?|Де ти точно?|Where are you exactly?|Tu es où exactement ?|أين أنت بالضبط؟|Op de parking naast het ziekenhuis.|На парковці біля лікарні.|In the car park next to the hospital.|Sur le parking à côté de l’hôpital.|في الموقف بجانب المستشفى.
     Sta je veilig?|Ти в безпечному місці?|Are you in a safe spot?|Tu es en sécurité ?|هل أنت في مكان آمن؟|Ja. Ik draag mijn fluohesje.|Так. Я у світловідбивному жилеті.|Yes. I’m wearing my hi-vis vest.|Oui. Je porte mon gilet fluo.|نعم. أرتدي السترة العاكسة.
     Goed. De garage komt binnen een uur.|Добре. Майстер буде протягом години.|Good. The garage will come within an hour.|Bien. Le garage arrive dans l’heure.|حسنًا. سيصل الميكانيكي خلال ساعة.|Ik heb nog twintig stops te doen.|У мене ще двадцять зупинок.|I still have twenty stops to do.|J’ai encore vingt arrêts à faire.|ما زال لدي عشرون محطة.
     Karim neemt er tien over.|Карім візьме десять.|Karim will take over ten.|Karim en reprend dix.|كريم سيأخذ عشرًا منها.|Bedankt, dan lukt het.|Дякую, тоді я встигну.|Thanks, then it will work.|Merci, alors ça ira.|شكرًا، هكذا سأتمكن من ذلك.`),
    q:[['Waar staat de koerier?',T('Де стоїть кур’єр?','Where is the courier?','Où est le livreur ?','أين عامل التوصيل؟'),'Naast het ziekenhuis.|Naast de garage.|Op de snelweg.'],['Hoeveel stops neemt Karim over?',T('Скільки зупинок візьме Карім?','How many stops does Karim take?','Combien d’arrêts Karim reprend-il ?','كم محطة سيأخذ كريم؟'),'Tien.|Twintig.|Eén.']]},
   {time:'18:00',nl:'In het restaurant',tr:T('Забираєш їжу для клієнта','Collecting food for a customer','Prendre un repas pour un client','استلام طعام لزبون'),
    turns:D(`Hallo, voor welke bestelling kom je?|Вітаю, по яке замовлення?|Hi, which order are you here for?|Bonjour, tu viens pour quelle commande ?|مرحبًا، لأي طلب جئت؟|Nummer 308, op naam van Lien.|Номер 308, на ім’я Лін.|Number 308, in the name of Lien.|Le numéro 308, au nom de Lien.|الرقم 308 باسم لين.
     Die is nog niet klaar.|Воно ще не готове.|That one isn’t ready yet.|Elle n’est pas encore prête.|ليس جاهزًا بعد.|Hoelang duurt het nog?|Скільки ще чекати?|How much longer will it take?|Ça prend encore combien de temps ?|كم يستغرق بعد؟
     Vijf minuutjes. Wil je water?|П’ять хвилинок. Хочеш води?|Five minutes. Want some water?|Cinq petites minutes. Tu veux de l’eau ?|خمس دقائق. هل تريد ماءً؟|Ja, dat is vriendelijk.|Так, дуже люб’язно.|Yes, that’s kind.|Oui, c’est gentil.|نعم، هذا لطف منك.
     Kijk, twee pizza’s en een slaatje.|Ось, дві піци й салат.|Here, two pizzas and a salad.|Voilà, deux pizzas et une salade.|تفضل، بيتزا عدد اثنين وسلطة.|Zijn de drankjes er ook?|Напої теж є?|Are the drinks there too?|Les boissons y sont aussi ?|هل المشروبات موجودة أيضًا؟
     Ja, onderaan in de zak.|Так, у пакеті знизу.|Yes, at the bottom of the bag.|Oui, au fond du sac.|نعم، في أسفل الكيس.|Prima, ik vertrek meteen.|Чудово, вже їду.|Great, I’m leaving right away.|Parfait, je pars tout de suite.|ممتاز، سأنطلق حالًا.`),
    q:[['Hoelang moet hij wachten?',T('Скільки йому чекати?','How long must he wait?','Combien de temps doit-il attendre ?','كم عليه أن ينتظر؟'),'Vijf minuten.|Vijftien minuten.|Een halfuur.'],['Waar zitten de drankjes?',T('Де напої?','Where are the drinks?','Où sont les boissons ?','أين المشروبات؟'),'Onderaan in de zak.|In de koelkast.|Op de toonbank.']]},
   {time:'18:30',nl:'Eten leveren',tr:T('Вручаєш замовлення й береш оплату','Handing over food and taking payment','Livrer le repas et encaisser','تسليم الطعام وأخذ الدفع'),
    turns:D(`Ah, daar is ons eten!|О, ось і наша їжа!|Ah, there’s our food!|Ah, voilà notre repas !|آه، وصل طعامنا!|Goedenavond! Twee pizza’s voor Lien?|Добрий вечір! Дві піци для Лін?|Good evening! Two pizzas for Lien?|Bonsoir ! Deux pizzas pour Lien ?|مساء الخير! بيتزا عدد اثنين للين؟
     Dat klopt. Is alles al betaald?|Правильно. Усе вже оплачено?|That’s right. Is it all paid for?|C’est ça. Tout est déjà payé ?|صحيح. هل دُفع كل شيء؟|Nee, het is nog zesentwintig euro.|Ні, ще двадцять шість євро.|No, it’s still twenty-six euros.|Non, il reste vingt-six euros.|لا، بقي ستة وعشرون يورو.
     Kan ik met de kaart betalen?|Можна карткою?|Can I pay by card?|Je peux payer par carte ?|هل يمكنني الدفع بالبطاقة؟|Zeker. Hou uw kaart hier maar tegen.|Звичайно. Прикладіть картку сюди.|Of course. Hold your card here.|Bien sûr. Tenez votre carte ici.|بالتأكيد. ضعي بطاقتك هنا.
     En hier is iets voor jou.|А це тобі.|And here’s something for you.|Et voici quelque chose pour toi.|وهذا شيء لك.|O, dank u wel voor de fooi!|О, дуже дякую за чайові!|Oh, thank you for the tip!|Oh, merci beaucoup pour le pourboire !|أوه، شكرًا جزيلًا على البقشيش!
     Rij voorzichtig, het regent hard.|Їдь обережно, сильний дощ.|Ride carefully, it’s raining hard.|Roule prudemment, il pleut fort.|قُد بحذر، المطر غزير.|Dat doe ik. Smakelijk!|Обов’язково. Смачного!|I will. Enjoy!|Promis. Bon appétit !|سأفعل. بالعافية!`),
    q:[['Hoeveel moet Lien betalen?',T('Скільки має заплатити Лін?','How much must Lien pay?','Combien Lien doit-elle payer ?','كم على لين أن تدفع؟'),'Zesentwintig euro.|Tweeënzestig euro.|Zestien euro.'],['Hoe is het weer?',T('Яка погода?','What is the weather like?','Quel temps fait-il ?','كيف الطقس؟'),'Het regent.|Het sneeuwt.|De zon schijnt.']]},
   {time:'20:00',nl:'Een klacht',tr:T('Клієнт незадоволений','An unhappy customer','Un client mécontent','زبون غير راضٍ'),
    turns:D(`Ik wacht al meer dan een uur!|Я чекаю вже понад годину!|I’ve been waiting for over an hour!|J’attends depuis plus d’une heure !|أنتظر منذ أكثر من ساعة!|Het spijt me, er was een ongeval.|Мені прикро, на дорозі була аварія.|I’m sorry, there was an accident.|Je suis désolé, il y a eu un accident.|أنا آسف، كان هناك حادث.
     Dat is niet mijn probleem.|Це не моя проблема.|That’s not my problem.|Ce n’est pas mon problème.|هذه ليست مشكلتي.|Ik begrijp dat u boos bent.|Я розумію, що Ви сердитеся.|I understand that you’re angry.|Je comprends que vous soyez fâché.|أفهم أنك غاضب.
     En er ontbreekt een drankje.|І бракує одного напою.|And a drink is missing.|Et il manque une boisson.|وينقص مشروب.|U kunt dat melden in de app.|Про це можна повідомити в застосунку.|You can report that in the app.|Vous pouvez le signaler dans l’application.|يمكنك الإبلاغ عن ذلك في التطبيق.
     Krijg ik dan mijn geld terug?|І мені повернуть гроші?|Will I get my money back then?|Je serai remboursé alors ?|هل أسترد مالي إذن؟|Voor het drankje wel, denk ik.|За напій, думаю, так.|For the drink, yes, I think.|Pour la boisson oui, je pense.|عن المشروب نعم، أظن.
     Goed, bedankt dat je eerlijk bent.|Добре, дякую за чесність.|OK, thanks for being honest.|Bon, merci d’être honnête.|حسنًا، شكرًا على صراحتك.|Nogmaals sorry, en een fijne avond.|Ще раз вибачте, гарного вечора.|Sorry again, and have a nice evening.|Encore désolé, et bonne soirée.|أعتذر مجددًا، ومساءً سعيدًا.`),
    q:[['Waarom is de koerier te laat?',T('Чому кур’єр запізнився?','Why is the courier late?','Pourquoi le livreur est-il en retard ?','لماذا تأخر عامل التوصيل؟'),'Er was een ongeval.|Hij had een lekke band.|Het restaurant was gesloten.'],['Wat ontbreekt er?',T('Чого бракує?','What is missing?','Que manque-t-il ?','ما الناقص؟'),'Een drankje.|Een pizza.|Het slaatje.']]}],
  pic:{'de scooter':'./img/jobs/koerier/scooter.webp','de helm':'./img/jobs/koerier/helm.webp','de rugzak':'./img/jobs/koerier/rugzak.webp',
   'de batterij':'./img/jobs/koerier/batterij.webp','het stuur':'./img/jobs/koerier/stuur.webp','de band':'./img/jobs/koerier/band.webp',
   'het slot':'./img/jobs/koerier/slot.webp','de fietstas':'./img/jobs/koerier/fietstas.webp','de regenjas':'./img/jobs/koerier/regenjas.webp',
   'de laadruimte':'./img/jobs/koerier/laadruimte.webp','de benzine':'./img/jobs/koerier/benzine.webp','het gebouw':'./img/jobs/koerier/gebouw.webp',
   'de code':'./img/jobs/koerier/code.webp','de trap':'./img/study-302/bw_trap.webp','de deur':'./img/jobs/koerier/deur.webp',
   'de poort':'./img/jobs/koerier/poort.webp','de hond':'./img/jobs/koerier/hond.webp','het kruispunt':'./img/jobs/koerier/kruispunt.webp',
   'het verkeerslicht':'./img/jobs/koerier/verkeerslicht.webp','de parkeerplaats':'./img/jobs/koerier/parkeerplaats.webp','de snelweg':'./img/jobs/koerier/snelweg.webp',
   'de boete':'./img/jobs/koerier/boete.webp','de fooi':'./img/jobs/koerier/fooi.webp','de betaalkaart':'./img/jobs/koerier/betaalkaart.webp',
   'het pakje':'./img/jobs/koerier/pakje.webp','de bestelwagen':'./img/jobs/koerier/bestelwagen.webp','de fiets':'./img/jobs/koerier/fiets.webp',
   'het huisnummer':'./img/study-302/bw_huisnummer.webp','de brievenbus':'./img/jobs/koerier/brievenbus.webp','de bel':'./img/study-302/bw_bel.webp',
   'de lift':'./img/jobs/koerier/lift.webp','de handtekening':'./img/jobs/koerier/handtekening.webp','de route':'./img/jobs/koerier/route.webp',
   'het rijbewijs':'./img/study-302/bw_rijbewijs.webp'}
 };
})();
