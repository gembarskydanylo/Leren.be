/* EDU-003 · «Nederlands voor je werk», care at full size: always «u» to residents. The learner is a care assistant and leaves medical decisions to the nurse. Positions are exercise ids,
   add at the END only. Same shape as bouw.js (see the comment there). */
(()=>{'use strict';
 const T=(...a)=>a,X=s=>{const [nl,...t]=s.split('|');return {nl,tr:t}},W=s=>s.trim().split('\n').map(x=>X(x.trim())),D=s=>s.trim().split('\n').map(x=>{const a=x.trim().split('|');return [a[0],a.slice(1,5),a[5],a.slice(6)]});
 (globalThis.LerenGrammarJobsMore=globalThis.LerenGrammarJobsMore||{}).zorg={
  packs:[T('Засоби для догляду','Care aids','Le matériel de soin','أدوات الرعاية'),T('Здоров’я','Health','La santé','الصحة'),T('Щоденний догляд','Daily care','Les soins quotidiens','الرعاية اليومية')],
  alike:['de medicatie|de pil','het verband|de pleister','de kruk|de wandelstok|de rollator','de zeep|het washandje|de handdoek','de tillift|de rolstoel','het kussen|de deken|het bed'],
  words:W(`de tillift|підйомник для пацієнта|patient hoist|lève-personne|رافعة المريض
   de kruk|милиця|crutch|béquille|عكاز
   de wandelstok|ціпок|walking stick|canne|عصا المشي
   de handschoenen|рукавички|gloves|gants|قفازات
   het washandje|рукавичка для миття|washcloth|gant de toilette|ليفة قماشية
   de handdoek|рушник|towel|serviette|منشفة
   de zeep|мило|soap|savon|صابون
   de tandenborstel|зубна щітка|toothbrush|brosse à dents|فرشاة أسنان
   het kunstgebit|зубний протез|dentures|dentier|طقم أسنان
   de bril|окуляри|glasses|lunettes|نظارة
   het hoorapparaat|слуховий апарат|hearing aid|appareil auditif|سماعة أذن طبية
   de thermometer|термометр|thermometer|thermomètre|ميزان حرارة
   de spuit|шприц|syringe|seringue|حقنة
   de pil|пігулка|pill|pilule|حبة دواء
   de pleister|пластир|plaster|pansement|لصقة جروح
   de stethoscoop|стетоскоп|stethoscope|stéthoscope|سماعة الطبيب
   de huid|шкіра|skin|peau|جلد
   de ademhaling|дихання|breathing|respiration|تنفّس
   de allergie|алергія|allergy|allergie|حساسية
   het dossier|картка пацієнта|patient file|dossier|ملف المريض
   de zorgkundige|доглядальниця|care assistant|aide-soignante|مساعدة رعاية
   het dienblad|таця|tray|plateau|صينية
   de drinkbeker|чашка з носиком|sippy cup|gobelet à bec|كوب للشرب
   de pantoffels|капці|slippers|pantoufles|خفّ منزلي
   de pyjama|піжама|pyjamas|pyjama|بيجاما
   het bezoek|відвідувачі|visitors|visite|زوّار
   de familie|родина|family|famille|عائلة
   verzorgen|доглядати|to care for|soigner|يعتني
   vallen|падати|to fall|tomber|يسقط
   meten|вимірювати|to measure|mesurer|يقيس`),
  hear:W(`Ik heb het koud, mag het raam dicht?|Мені холодно, можна зачинити вікно?|I’m cold, can you close the window?|J’ai froid, on peut fermer la fenêtre ?|أشعر بالبرد، هل يمكن إغلاق النافذة؟
   Waar is mijn bril gebleven?|Куди поділися мої окуляри?|Where have my glasses gone?|Où sont passées mes lunettes ?|أين ذهبت نظارتي؟
   Ik heb geen honger vandaag.|Сьогодні я не голодна.|I’m not hungry today.|Je n’ai pas faim aujourd’hui.|لست جائعة اليوم.
   Wanneer komt mijn dochter?|Коли прийде моя донька?|When is my daughter coming?|Quand vient ma fille ?|متى تأتي ابنتي؟
   Ik ben een beetje duizelig.|У мене трохи паморочиться голова.|I feel a bit dizzy.|J’ai un peu la tête qui tourne.|أشعر بدوار خفيف.
   Mevrouw Claes is gevallen!|Пані Клас упала!|Mrs Claes has fallen!|Madame Claes est tombée !|السيدة كلاس سقطت!
   Kunt u wat luider spreken?|Можете говорити трохи голосніше?|Can you speak a bit louder?|Vous pouvez parler un peu plus fort ?|هل يمكنك التحدث بصوت أعلى؟
   Schrijf het in het dossier.|Запиши це в картку.|Write it in the file.|Écris-le dans le dossier.|اكتبي ذلك في الملف.
   Deze man mag geen suiker eten.|Цьому чоловікові не можна цукру.|This man must not eat sugar.|Cet homme ne peut pas manger de sucre.|هذا الرجل ممنوع من السكر.
   Laat mij maar, ik doe het zelf.|Дайте мені, я сама.|Let me, I’ll do it myself.|Laissez-moi, je le fais moi-même.|دعيني، سأفعل ذلك بنفسي.
   U hebt zachte handen, dank u.|У Вас лагідні руки, дякую.|You have gentle hands, thank you.|Vous avez les mains douces, merci.|يداك لطيفتان، شكرًا.`),
  say:W(`Mag ik uw bloeddruk meten?|Можна поміряти Вам тиск?|May I take your blood pressure?|Je peux prendre votre tension ?|هل يمكنني قياس ضغط دمك؟
   Zit u zo goed?|Вам так зручно сидіти?|Are you sitting comfortably?|Vous êtes bien assis comme ça ?|هل جلستك مريحة؟
   Ik draai u nu op uw zij.|Зараз я поверну Вас на бік.|I’m going to turn you on your side now.|Je vous tourne sur le côté maintenant.|سأقلبك الآن على جنبك.
   Is het water warm genoeg?|Вода досить тепла?|Is the water warm enough?|L’eau est assez chaude ?|هل الماء دافئ بما يكفي؟
   Wilt u iets drinken?|Хочете щось випити?|Would you like something to drink?|Vous voulez boire quelque chose ?|هل تريد أن تشرب شيئًا؟
   Hou u maar goed vast aan mij.|Тримайтеся за мене міцно.|Hold on to me tightly.|Tenez-vous bien à moi.|تمسّك بي جيدًا.
   Neem rustig de tijd.|Не поспішайте.|Take your time.|Prenez votre temps.|خذ وقتك.
   Ik kom over vijf minuten terug.|Я повернуся за п’ять хвилин.|I’ll be back in five minutes.|Je reviens dans cinq minutes.|سأعود بعد خمس دقائق.
   Meneer Janssens wil niet eten.|Пан Янсенс не хоче їсти.|Mr Janssens doesn’t want to eat.|Monsieur Janssens ne veut pas manger.|السيد يانسنس لا يريد أن يأكل.
   De huid op zijn rug is rood.|Шкіра в нього на спині почервоніла.|The skin on his back is red.|La peau de son dos est rouge.|جلد ظهره أحمر.
   Dat mag ik niet doen, ik vraag het even.|Мені цього не можна робити, я запитаю.|I’m not allowed to do that, I’ll ask.|Je ne peux pas faire ça, je demande.|لا يُسمح لي بذلك، سأسأل.`),
  instr:[
   ['Was mevrouw eerst en kleed haar daarna aan.',T('Спершу помити пані, потім одягнути.','Wash her first, then dress her.','D’abord la laver, puis l’habiller.','غسل السيدة أولًا ثم إلباسها.'),T('Спершу одягнути пані, потім помити.','Dress her first, then wash her.','D’abord l’habiller, puis la laver.','إلباس السيدة أولًا ثم غسلها.'),T('Пані сьогодні лише помити.','Only wash her today.','Seulement la laver aujourd’hui.','غسل السيدة فقط اليوم.')],
   ['Gebruik voor meneer Maes altijd de tillift, met twee personen.',T('Пана Маса піднімати підйомником і завжди вдвох.','Always lift Mr Maes with the hoist, two people.','Toujours lever M. Maes avec le lève-personne, à deux.','رفع السيد ماس دائمًا بالرافعة وبشخصين.'),T('Пана Маса піднімати підйомником самому.','Lift Mr Maes with the hoist alone.','Lever M. Maes seul avec le lève-personne.','رفع السيد ماس بالرافعة بشخص واحد.'),T('Пан Мас встає сам, із ходунками.','Mr Maes gets up alone with the rollator.','M. Maes se lève seul avec le rollator.','السيد ماس ينهض وحده بالمشّاية.')],
   ['Geef mevrouw Peeters niets te eten voor de bloedafname.',T('До аналізу крові пані Петерс нічого не їсть.','Mrs Peeters eats nothing before the blood test.','Mme Peeters ne mange rien avant la prise de sang.','السيدة بيترس لا تأكل قبل سحب الدم.'),T('Після аналізу крові пані Петерс нічого не їсть.','Mrs Peeters eats nothing after the blood test.','Mme Peeters ne mange rien après la prise de sang.','السيدة بيترس لا تأكل بعد سحب الدم.'),T('До аналізу крові пані Петерс легко снідає.','Mrs Peeters has a light breakfast before the blood test.','Mme Peeters prend un petit repas avant la prise de sang.','السيدة بيترس تفطر قليلًا قبل سحب الدم.')],
   ['Meet om tien uur de temperatuur en noteer ze in het dossier.',T('О десятій поміряти температуру й записати в картку.','At ten, take the temperature and write it in the file.','À dix heures, prendre la température et la noter.','قياس الحرارة في العاشرة وتسجيلها في الملف.'),T('О десятій поміряти тиск і записати в картку.','At ten, take the blood pressure and write it in the file.','À dix heures, prendre la tension et la noter.','قياس ضغط الدم في العاشرة وتسجيله في الملف.'),T('О другій поміряти температуру й записати в картку.','At two, take the temperature and write it in the file.','À deux heures, prendre la température et la noter.','قياس الحرارة في الثانية وتسجيلها في الملف.')],
   ['Trek handschoenen aan en ontsmet daarna je handen.',T('Вдягти рукавички, а потім продезінфікувати руки.','Wear gloves, then disinfect your hands afterwards.','Mettre des gants, puis se désinfecter les mains.','لبس القفازات ثم تعقيم اليدين بعد ذلك.'),T('Рукавички не потрібні, досить помити руки.','No gloves needed, washing hands is enough.','Pas besoin de gants, se laver les mains suffit.','لا حاجة للقفازات، غسل اليدين يكفي.'),T('Рукавички після роботи не знімати.','Keep the gloves on after the work.','Garder les gants après le travail.','إبقاء القفازات بعد العمل.')],
   ['Laat de bel altijd binnen handbereik van de bewoner.',T('Кнопка виклику має бути під рукою в мешканця.','The call button must be within the resident’s reach.','La sonnette doit être à portée de main du résident.','يجب أن يكون جرس النداء في متناول يد المقيم.'),T('Кнопку виклику класти на шафу.','Put the call button on the cupboard.','Mettre la sonnette sur l’armoire.','وضع جرس النداء على الخزانة.'),T('Кнопку виклику вночі вимикати.','Switch the call button off at night.','Éteindre la sonnette la nuit.','إطفاء جرس النداء ليلًا.')]],
  dict:[['De bewoner heeft een nieuw hoorapparaat.','hoorapparaat',T('Мешканець має новий слуховий апарат.','The resident has a new hearing aid.','Le résident a un nouvel appareil auditif.','لدى المقيم سماعة أذن جديدة.')],
   ['Haar ademhaling is weer rustig.','ademhaling',T('Її дихання знову спокійне.','Her breathing is calm again.','Sa respiration est de nouveau calme.','تنفّسها هادئ من جديد.')],
   ['Op kamer negen ligt een nieuwe patiënt.','negen',T('У дев’ятій кімнаті новий пацієнт.','There is a new patient in room nine.','Il y a un nouveau patient dans la chambre neuf.','يوجد مريض جديد في الغرفة تسعة.')],
   ['Zijn pantoffels staan onder het bed.','pantoffels',T('Його капці під ліжком.','His slippers are under the bed.','Ses pantoufles sont sous le lit.','خفّه تحت السرير.')]],
  gram:[
   ['c','De zorgkundige ___ de bewoner.','helpt|helpen|help',['conj','de zorgkundige (zij)','helpt','helpen'],T('Доглядальниця допомагає мешканцеві.','The care assistant helps the resident.','L’aide-soignante aide le résident.','مساعدة الرعاية تساعد المقيم.')],
   ['c','Straks ___ uw bloeddruk.','meet ik|ik meet|meten ik',['inv','straks','meet','ik'],T('Незабаром я поміряю Вам тиск.','I’ll take your blood pressure soon.','Tout à l’heure, je prends votre tension.','سأقيس ضغط دمك بعد قليل.')],
   ['g','Wij ___ de bewoners elke ochtend.','wassen',['conj','wij','wassen','wassen'],T('Ми щоранку миємо мешканців.','We wash the residents every morning.','Nous lavons les résidents chaque matin.','نغسل المقيمين كل صباح.'),'wassen','wasen'],
   ['c','Meneer heeft ___ koorts meer.','geen|niet|niets',['geen'],T('У пана вже немає температури.','He no longer has a fever.','Monsieur n’a plus de fièvre.','لم يعد لدى السيد حمى.')],
   ['w','De wond is niet diep.','De wond is geen diep.|De wond niet is diep.',['niet'],T('Рана не глибока.','The wound isn’t deep.','La plaie n’est pas profonde.','الجرح ليس عميقًا.')],
   ['g','Er liggen twee ___ op het bed.','dekens',['pls','deken','dekens'],T('На ліжку дві ковдри.','There are two blankets on the bed.','Il y a deux couvertures sur le lit.','توجد بطانيتان على السرير.'),'deken','dekenen'],
   ['c','Mevrouw neemt drie ___ per dag.','pillen|pilen|pil',['pldouble','pil','pillen'],T('Пані приймає три пігулки на день.','She takes three pills a day.','Madame prend trois pilules par jour.','تتناول السيدة ثلاث حبات يوميًا.')],
   ['c','___ verband is nat.','Het|De|Die',['hetword','verband'],T('Пов’язка мокра.','The bandage is wet.','Le bandage est mouillé.','الضمادة مبللة.')],
   ['c','Is dit ___ kamer, mevrouw?','uw|jouw|je',['formal'],T('Це Ваша кімната, пані?','Is this your room, madam?','C’est votre chambre, madame ?','هل هذه غرفتك يا سيدتي؟')],
   ['b','V:hebt|S:u|T:vandaag|O:veel pijn?','heb',T('У Вас сьогодні сильний біль?','Are you in a lot of pain today?','Vous avez très mal aujourd’hui ?','هل لديك ألم شديد اليوم؟')],
   ['b','S:ik|V:moet|T:eerst|O:mijn handen|E:wassen.','moeten',T('Спершу я маю помити руки.','I have to wash my hands first.','Je dois d’abord me laver les mains.','يجب أن أغسل يديّ أولًا.')],
   ['b','S:meneer Maes|V:krijgt|T:vandaag|O:geen bezoek.','niet',T('Сьогодні до пана Маса ніхто не прийде.','Mr Maes has no visitors today.','Monsieur Maes n’a pas de visite aujourd’hui.','لا زوّار للسيد ماس اليوم.')]],
  day:[
   {time:'6:45',nl:'De overdracht',tr:T('Нічна зміна передає новини','The night shift passes on the news','L’équipe de nuit transmet les nouvelles','وردية الليل تنقل الأخبار'),
    turns:D(`Goedemorgen! De nacht was vrij rustig.|Доброго ранку! Ніч минула досить спокійно.|Good morning! The night was fairly quiet.|Bonjour ! La nuit a été assez calme.|صباح الخير! كانت الليلة هادئة نسبيًا.|Fijn. Is er nieuws over kamer negen?|Добре. Є новини про дев’яту кімнату?|Nice. Any news about room nine?|Bien. Des nouvelles de la chambre neuf ?|جيد. هل من أخبار عن الغرفة تسعة؟
     Mevrouw Claes heeft weinig geslapen.|Пані Клас мало спала.|Mrs Claes slept very little.|Madame Claes a peu dormi.|السيدة كلاس نامت قليلًا.|Had ze pijn?|Їй боліло?|Was she in pain?|Elle avait mal ?|هل كانت تتألم؟
     Ja, aan haar heup. De arts weet het.|Так, стегно. Лікар знає.|Yes, in her hip. The doctor knows.|Oui, à la hanche. Le médecin est au courant.|نعم، في وركها. الطبيب يعلم.|Mag ze dan uit bed?|То їй можна вставати?|Can she get out of bed then?|Elle peut quand même se lever ?|هل يمكنها إذن مغادرة السرير؟
     Alleen met de tillift vandaag.|Сьогодні лише з підйомником.|Only with the hoist today.|Seulement avec le lève-personne aujourd’hui.|بالرافعة فقط اليوم.|Goed. Dan vraag ik Sofie om hulp.|Добре. Тоді попрошу Софі допомогти.|Good. Then I’ll ask Sofie for help.|Bien. Alors je demande de l’aide à Sofie.|حسنًا. سأطلب مساعدة صوفي.
     Alles staat ook in het dossier.|Усе є також у картці.|Everything is in the file too.|Tout est aussi dans le dossier.|كل شيء مكتوب أيضًا في الملف.|Dank je, slaap lekker straks!|Дякую, гарно виспися!|Thanks, sleep well later!|Merci, dors bien tout à l’heure !|شكرًا، نومًا هنيئًا!`),
    q:[['Wie heeft slecht geslapen?',T('Хто погано спав?','Who slept badly?','Qui a mal dormi ?','من نام نومًا سيئًا؟'),'Mevrouw Claes.|Sofie.|Meneer Maes.'],['Hoe komt mevrouw uit bed?',T('Як пані встане з ліжка?','How does she get out of bed?','Comment madame sort-elle du lit ?','كيف تغادر السيدة السرير؟'),'Met de tillift.|Met de rollator.|Helemaal alleen.']]},
   {time:'7:15',nl:'Helpen met wassen',tr:T('Ранковий догляд','Morning care','La toilette du matin','العناية الصباحية'),
    turns:D(`Is het al tijd om op te staan?|Уже час вставати?|Is it time to get up already?|C’est déjà l’heure de se lever ?|هل حان وقت النهوض؟|Ja, meneer. Zal ik het licht aandoen?|Так, пане. Увімкнути світло?|Yes, sir. Shall I turn on the light?|Oui, monsieur. J’allume la lumière ?|نعم يا سيدي. هل أشعل الضوء؟
     Doe maar. Brr, het is koud.|Вмикайте. Брр, холодно.|Go ahead. Brr, it’s cold.|Allez-y. Brr, il fait froid.|تفضلي. الجو بارد.|Ik leg een handdoek op uw schouders.|Я покладу Вам рушник на плечі.|I’ll put a towel on your shoulders.|Je mets une serviette sur vos épaules.|سأضع منشفة على كتفيك.
     Dat is beter. Mijn gezicht doe ik zelf.|Так краще. Обличчя я помию сам.|That’s better. I’ll do my face myself.|C’est mieux. Je me lave le visage moi-même.|هذا أفضل. سأغسل وجهي بنفسي.|Prima. Hier is het washandje.|Чудово. Ось рукавичка для миття.|Great. Here is the washcloth.|Parfait. Voici le gant de toilette.|ممتاز. هذه الليفة.
     Kunt u mijn rug wassen?|Можете помити мені спину?|Can you wash my back?|Vous pouvez me laver le dos ?|هل يمكنك غسل ظهري؟|Natuurlijk. Zegt u het als het pijn doet?|Звісно. Скажете, якщо буде боляче?|Of course. Will you tell me if it hurts?|Bien sûr. Vous me dites si ça fait mal ?|طبعًا. هل تخبرني إن آلمك؟
     Nee hoor, dat voelt goed.|Ні-ні, це приємно.|No, that feels good.|Non, non, ça fait du bien.|لا، هذا مريح.|Dan drogen we u goed af.|Тепер добре Вас витремо.|Now we’ll dry you well.|Maintenant, on vous sèche bien.|والآن نجففك جيدًا.`),
    q:[['Wat wast meneer zelf?',T('Що пан миє сам?','What does he wash himself?','Que lave-t-il lui-même ?','ماذا يغسل السيد بنفسه؟'),'Zijn gezicht.|Zijn rug.|Zijn voeten.'],['Wat ligt er op zijn schouders?',T('Що в нього на плечах?','What is on his shoulders?','Qu’y a-t-il sur ses épaules ?','ماذا على كتفيه؟'),'Een handdoek.|Een deken.|Een pyjama.']]},
   {time:'8:15',nl:'Het ontbijt',tr:T('Допомагаєш за сніданком','Helping at breakfast','Aider au petit-déjeuner','المساعدة في الفطور'),
    turns:D(`Wat is er vandaag bij het ontbijt?|Що сьогодні на сніданок?|What’s for breakfast today?|Qu’y a-t-il au petit-déjeuner ?|ماذا يوجد على الفطور اليوم؟|Brood met kaas of confituur.|Хліб із сиром або джемом.|Bread with cheese or jam.|Du pain avec du fromage ou de la confiture.|خبز مع جبن أو مربى.
     Geef mij maar confituur.|Мені, будь ласка, джем.|Jam for me, please.|De la confiture pour moi.|أعطني المربى.|Zal ik uw brood snijden?|Порізати Вам хліб?|Shall I cut your bread?|Je coupe votre pain ?|هل أقطع لك الخبز؟
     Ja, kleine stukjes graag.|Так, маленькими шматочками.|Yes, small pieces please.|Oui, en petits morceaux.|نعم، قطعًا صغيرة من فضلك.|Drinkt u er koffie of thee bij?|Питимете каву чи чай?|Coffee or tea with it?|Vous prenez du café ou du thé ?|هل تشربين قهوة أم شايًا؟
     Thee, maar niet te heet.|Чай, тільки не гарячий.|Tea, but not too hot.|Du thé, mais pas trop chaud.|شاي، لكن ليس ساخنًا جدًا.|Ik neem uw drinkbeker, die is veilig.|Візьму Вашу чашку з носиком, вона безпечна.|I’ll take your sippy cup, it’s safe.|Je prends votre gobelet à bec, c’est plus sûr.|سآخذ كوبك الخاص، فهو آمن.
     U denkt aan alles.|Ви про все подумали.|You think of everything.|Vous pensez à tout.|أنت تفكرين في كل شيء.|Smakelijk! Eet maar rustig.|Смачного! Їжте спокійно.|Enjoy! Eat slowly.|Bon appétit ! Mangez tranquillement.|بالعافية! كُلي على مهل.`),
    q:[['Wat eet mevrouw?',T('Що їсть пані?','What does she eat?','Que mange madame ?','ماذا تأكل السيدة؟'),'Brood met confituur.|Brood met kaas.|Alleen fruit.'],['Hoe wil ze haar thee?',T('Який чай вона хоче?','How does she want her tea?','Comment veut-elle son thé ?','كيف تريد الشاي؟'),'Niet te heet.|Heel heet.|Met melk.']]},
   {time:'9:30',nl:'De verpleegkundige meet',tr:T('Помічаєш, що щось не так','You notice something is wrong','Tu remarques un problème','تلاحظ أن هناك خطبًا ما'),
    turns:D(`Is er iets met meneer Janssens?|Щось із паном Янсенсом?|Is something wrong with Mr Janssens?|Il y a un problème avec M. Janssens ?|هل هناك مشكلة مع السيد يانسنس؟|Ja, hij is warm en erg moe.|Так, він гарячий і дуже втомлений.|Yes, he is hot and very tired.|Oui, il est chaud et très fatigué.|نعم، جسمه حار وهو متعب جدًا.
     Heb je de temperatuur al gemeten?|Ти вже міряла температуру?|Have you taken his temperature?|Tu as déjà pris sa température ?|هل قستِ الحرارة؟|Ja, achtendertig en een half.|Так, тридцять вісім і п’ять.|Yes, thirty-eight and a half.|Oui, trente-huit et demi.|نعم، ثمانية وثلاثون ونصف.
     Goed gezien. Drinkt hij genoeg?|Добре, що помітила. Він досить п’є?|Well spotted. Is he drinking enough?|Bien vu. Il boit assez ?|ملاحظة جيدة. هل يشرب ما يكفي؟|Nee, maar één glas vanochtend.|Ні, зранку лише одну склянку.|No, only one glass this morning.|Non, un seul verre ce matin.|لا، كأسًا واحدة فقط هذا الصباح.
     Dan bel ik meteen de dokter.|Тоді я одразу дзвоню лікарю.|Then I’ll call the doctor right away.|Alors j’appelle tout de suite le médecin.|سأتصل بالطبيب حالًا.|Blijf ik ondertussen bij hem?|Мені поки що побути з ним?|Shall I stay with him meanwhile?|Je reste avec lui en attendant ?|هل أبقى معه في هذه الأثناء؟
     Ja, en geef hem kleine slokjes water.|Так, і давай йому воду маленькими ковтками.|Yes, and give him small sips of water.|Oui, et donne-lui de petites gorgées d’eau.|نعم، وأعطيه رشفات ماء صغيرة.|Doe ik. Ik noteer alles.|Зроблю. Я все запишу.|Will do. I’ll write everything down.|D’accord. Je note tout.|سأفعل. سأسجل كل شيء.`),
    q:[['Hoeveel koorts heeft meneer?',T('Яка в пана температура?','What is his temperature?','Combien de fièvre a-t-il ?','كم حرارة السيد؟'),'Achtendertig en een half.|Zevenendertig.|Negenendertig en een half.'],['Wie belt de dokter?',T('Хто дзвонить лікарю?','Who calls the doctor?','Qui appelle le médecin ?','من يتصل بالطبيب؟'),'De verpleegkundige.|De zorgkundige.|De familie.']]},
   {time:'10:30',nl:'Mevrouw is gevallen',tr:T('Спокійно реагуєш на падіння','Reacting calmly to a fall','Réagir calmement à une chute','التصرف بهدوء عند السقوط'),
    turns:D(`Help! Ik lig op de grond!|Допоможіть! Я лежу на підлозі!|Help! I’m on the floor!|Au secours ! Je suis par terre !|ساعدوني! أنا على الأرض!|Ik ben bij u. Beweeg nog niet.|Я біля Вас. Поки що не рухайтеся.|I’m with you. Don’t move yet.|Je suis là. Ne bougez pas encore.|أنا معك. لا تتحركي الآن.
     Ik wou alleen mijn boek pakken.|Я лише хотіла взяти книжку.|I just wanted to get my book.|Je voulais juste prendre mon livre.|أردت فقط أن آخذ كتابي.|Hebt u uw hoofd gestoten?|Ви вдарилися головою?|Did you hit your head?|Vous vous êtes cogné la tête ?|هل ضربتِ رأسك؟
     Nee, alleen mijn elleboog.|Ні, лише ліктем.|No, only my elbow.|Non, seulement le coude.|لا، مرفقي فقط.|Ik druk op de bel voor hulp.|Я натисну кнопку виклику.|I’ll press the button for help.|J’appuie sur la sonnette pour de l’aide.|سأضغط الجرس لطلب المساعدة.
     Blijft u bij mij?|Ви побудете зі мною?|Will you stay with me?|Vous restez avec moi ?|هل تبقين معي؟|Ja, ik ga nergens naartoe.|Так, я нікуди не йду.|Yes, I’m not going anywhere.|Oui, je ne vais nulle part.|نعم، لن أذهب إلى أي مكان.
     Dat stelt me gerust.|Це мене заспокоює.|That reassures me.|Ça me rassure.|هذا يطمئنني.|De verpleegkundige komt eraan.|Медсестра вже йде.|The nurse is on her way.|L’infirmière arrive.|الممرضة قادمة.`),
    q:[['Wat wou mevrouw pakken?',T('Що пані хотіла взяти?','What did she want to get?','Que voulait-elle prendre ?','ماذا أرادت السيدة أن تأخذ؟'),'Haar boek.|Haar bril.|Haar glas.'],['Wat heeft ze gestoten?',T('Чим вона вдарилася?','What did she hit?','Que s’est-elle cogné ?','ماذا ضربت؟'),'Haar elleboog.|Haar hoofd.|Haar knie.']]},
   {time:'12:15',nl:'Het middageten',tr:T('Дієти й алергії','Diets and allergies','Régimes et allergies','الحميات والحساسية'),
    turns:D(`Voor wie is dit dienblad?|Для кого ця таця?|Who is this tray for?|Ce plateau est pour qui ?|لمن هذه الصينية؟|Voor kamer elf, zonder zout.|Для одинадцятої кімнати, без солі.|For room eleven, without salt.|Pour la chambre onze, sans sel.|للغرفة أحد عشر، بدون ملح.
     En mevrouw Wouters? Zij eet geen vis.|А пані Ваутерс? Вона не їсть риби.|And Mrs Wouters? She doesn’t eat fish.|Et Mme Wouters ? Elle ne mange pas de poisson.|والسيدة ووترز؟ هي لا تأكل السمك.|Klopt, zij heeft een allergie.|Так, у неї алергія.|Right, she has an allergy.|C’est juste, elle a une allergie.|صحيح، عندها حساسية.
     Wat krijgt zij dan?|То що їй дати?|What does she get then?|Alors, qu’est-ce qu’elle reçoit ?|ماذا تأخذ إذن؟|Kip met rijst en groenten.|Курку з рисом та овочами.|Chicken with rice and vegetables.|Du poulet avec du riz et des légumes.|دجاج مع أرز وخضار.
     Moet het eten gemalen worden?|Їжу треба подрібнити?|Does the food have to be minced?|Il faut mixer le repas ?|هل يجب طحن الطعام؟|Alleen voor meneer Maes.|Лише для пана Маса.|Only for Mr Maes.|Seulement pour M. Maes.|للسيد ماس فقط.
     Oké, ik breng alles rond.|Гаразд, я все рознесу.|OK, I’ll take everything round.|D’accord, je distribue tout.|حسنًا، سأوزع كل شيء.|Ik help meneer Maes met eten.|Я допоможу панові Масу їсти.|I’ll help Mr Maes eat.|J’aide M. Maes à manger.|سأساعد السيد ماس على الأكل.`),
    q:[['Wat eet mevrouw Wouters niet?',T('Чого не їсть пані Ваутерс?','What does Mrs Wouters not eat?','Que ne mange pas Mme Wouters ?','ماذا لا تأكل السيدة ووترز؟'),'Vis.|Kip.|Rijst.'],['Voor wie is het eten gemalen?',T('Для кого подрібнюють їжу?','Whose food is minced?','Pour qui le repas est-il mixé ?','لمن يُطحن الطعام؟'),'Meneer Maes.|Kamer elf.|Mevrouw Wouters.']]},
   {time:'14:00',nl:'De familie komt op bezoek',tr:T('Розмова з донькою мешканки','Talking to a resident’s daughter','Parler avec la fille d’une résidente','حديث مع ابنة مقيمة'),
    turns:D(`Dag, hoe gaat het met mama?|Вітаю, як почувається мама?|Hello, how is Mum doing?|Bonjour, comment va maman ?|مرحبًا، كيف حال أمي؟|Ze heeft goed gegeten vandaag.|Сьогодні вона добре поїла.|She ate well today.|Elle a bien mangé aujourd’hui.|أكلت جيدًا اليوم.
     Gelukkig. Is ze ook buiten geweest?|Слава Богу. А надворі вона була?|Good. Has she been outside too?|Tant mieux. Elle est aussi sortie ?|الحمد لله. هل خرجت أيضًا؟|Ja, we hebben in de tuin gewandeld.|Так, ми гуляли в саду.|Yes, we walked in the garden.|Oui, on s’est promenées dans le jardin.|نعم، تمشّينا في الحديقة.
     En welke medicatie krijgt ze nu?|А які ліки вона тепер приймає?|And what medication is she on now?|Et quels médicaments prend-elle ?|وما الأدوية التي تأخذها الآن؟|Dat vraagt u beter aan de verpleegkundige.|Про це краще запитати медсестру.|You’d better ask the nurse about that.|Demandez plutôt à l’infirmière.|من الأفضل أن تسألي الممرضة عن ذلك.
     Natuurlijk. Waar vind ik haar?|Звісно. Де її знайти?|Of course. Where can I find her?|Bien sûr. Où est-elle ?|طبعًا. أين أجدها؟|In het bureau aan het einde.|У кабінеті в кінці коридору.|In the office at the end.|Dans le bureau au bout.|في المكتب في آخر الممر.
     Dank u voor de goede zorgen.|Дякую за турботу.|Thank you for the good care.|Merci pour les bons soins.|شكرًا على الرعاية الطيبة.|Graag gedaan. Ze is heel lief.|Прошу. Вона дуже мила.|You’re welcome. She is very sweet.|Avec plaisir. Elle est très gentille.|على الرحب. إنها لطيفة جدًا.`),
    q:[['Waar heeft mama gewandeld?',T('Де гуляла мама?','Where did Mum walk?','Où maman s’est-elle promenée ?','أين تمشّت الأم؟'),'In de tuin.|In het park.|In de gang.'],['Wie weet alles over de medicatie?',T('Хто знає про ліки?','Who knows about the medication?','Qui connaît les médicaments ?','من يعرف عن الأدوية؟'),'De verpleegkundige.|De dochter.|De kok.']]},
   {time:'16:00',nl:'Iemand is verward',tr:T('Говориш із людиною з деменцією','Talking to someone with dementia','Parler avec une personne démente','الحديث مع شخص مصاب بالخرف'),
    turns:D(`Ik moet naar huis, mijn kinderen wachten.|Мені треба додому, діти чекають.|I have to go home, my children are waiting.|Je dois rentrer, mes enfants attendent.|يجب أن أعود إلى البيت، أولادي ينتظرون.|U denkt veel aan uw kinderen, hè?|Ви багато думаєте про дітей, правда?|You think about your children a lot, don’t you?|Vous pensez beaucoup à vos enfants, hein ?|تفكرين كثيرًا في أولادك، أليس كذلك؟
     Ja, An en Pieter. Ze zijn nog klein.|Так, Ан і Пітер. Вони ще малі.|Yes, An and Pieter. They are still small.|Oui, An et Pieter. Ils sont encore petits.|نعم، آن وبيتر. ما زالا صغيرين.|Zullen we samen de foto’s bekijken?|Подивимося разом фотографії?|Shall we look at the photos together?|On regarde les photos ensemble ?|هل ننظر إلى الصور معًا؟
     O ja, dat vind ik leuk.|О так, це мені подобається.|Oh yes, I like that.|Oh oui, j’aime bien ça.|نعم، أحب ذلك.|Wie is die jongen met de hond?|Хто цей хлопчик із собакою?|Who is the boy with the dog?|Qui est ce garçon avec le chien ?|من ذلك الولد مع الكلب؟
     Dat is Pieter, aan zee.|Це Пітер, на морі.|That’s Pieter, at the seaside.|C’est Pieter, à la mer.|هذا بيتر على شاطئ البحر.|Wat een mooie dag was dat!|Який гарний був день!|What a lovely day that was!|Quelle belle journée c’était !|يا له من يوم جميل!
     Drinken we er een koffie bij?|Вип’ємо кави?|Shall we have a coffee with it?|On boit un café avec ça ?|هل نشرب قهوة معها؟|Goed idee, ik haal twee kopjes.|Гарна ідея, я принесу дві чашки.|Good idea, I’ll get two cups.|Bonne idée, j’apporte deux tasses.|فكرة جيدة، سأحضر فنجانين.`),
    q:[['Hoe heten de kinderen?',T('Як звуть дітей?','What are the children’s names?','Comment s’appellent les enfants ?','ما أسماء الأولاد؟'),'An en Pieter.|An en Sofie.|Jan en Pieter.'],['Wat bekijken ze samen?',T('Що вони розглядають разом?','What do they look at together?','Que regardent-ils ensemble ?','ماذا ينظران معًا؟'),'Foto’s.|Een film.|Een boek.']]},
   {time:'20:30',nl:'Naar bed',tr:T('Вечірній догляд','Evening care','Les soins du soir','العناية المسائية'),
    turns:D(`Ik ben moe, ik wil slapen.|Я втомлений, хочу спати.|I’m tired, I want to sleep.|Je suis fatigué, je veux dormir.|أنا متعب، أريد أن أنام.|Zal ik uw pyjama klaarleggen?|Приготувати Вам піжаму?|Shall I get your pyjamas ready?|Je prépare votre pyjama ?|هل أجهز لك البيجاما؟
     Graag. En mijn tanden?|Так. А мої зуби?|Please. And my teeth?|Oui. Et mes dents ?|من فضلك. وأسناني؟|Uw kunstgebit leg ik in het bakje.|Протез я покладу в коробочку.|I’ll put your dentures in the container.|Je mets votre dentier dans sa boîte.|سأضع طقم أسنانك في العلبة.
     Mijn hoorapparaat mag ook uit.|Слуховий апарат теж можна зняти.|My hearing aid can come out too.|Mon appareil auditif aussi, on l’enlève.|يمكن نزع سماعتي أيضًا.|Ik leg het naast uw bril.|Я покладу його біля окулярів.|I’ll put it next to your glasses.|Je le pose à côté de vos lunettes.|سأضعها بجانب نظارتك.
     Mag het nachtlampje aan blijven?|Можна лишити нічник?|Can the night light stay on?|La veilleuse peut rester allumée ?|هل يبقى ضوء الليل مضاءً؟|Natuurlijk. De bel ligt hier.|Звісно. Кнопка виклику ось тут.|Of course. The call button is here.|Bien sûr. La sonnette est ici.|طبعًا. الجرس هنا.
     Dan ben ik gerust. Goedenacht.|Тоді я спокійний. Добраніч.|Then I feel safe. Good night.|Alors je suis tranquille. Bonne nuit.|إذن أنا مطمئن. تصبحين على خير.|Slaap wel, tot morgenvroeg.|Гарних снів, до ранку.|Sleep well, see you in the morning.|Dormez bien, à demain matin.|نومًا هنيئًا، إلى الغد صباحًا.`),
    q:[['Waar ligt het hoorapparaat?',T('Де лежить слуховий апарат?','Where is the hearing aid?','Où est l’appareil auditif ?','أين سماعة الأذن؟'),'Naast de bril.|In het bakje.|Onder het kussen.'],['Wat blijft er aan?',T('Що лишається увімкненим?','What stays on?','Qu’est-ce qui reste allumé ?','ما الذي يبقى مضاءً؟'),'Het nachtlampje.|De radio.|De televisie.']]}],
  pic:{'de tillift':'./img/jobs/zorg/tillift.webp','de kruk':'./img/jobs/zorg/kruk.webp','de wandelstok':'./img/jobs/zorg/wandelstok.webp',
   'de handschoenen':'./img/jobs/bouw/handschoenen.webp','het washandje':'./img/jobs/zorg/washandje.webp','de handdoek':'./img/study-302/bw_handdoek.webp',
   'de zeep':'./img/jobs/zorg/zeep.webp','de tandenborstel':'./img/jobs/zorg/tandenborstel.webp','het kunstgebit':'./img/jobs/zorg/kunstgebit.webp',
   'de bril':'./img/jobs/zorg/bril.webp','het hoorapparaat':'./img/jobs/zorg/hoorapparaat.webp','de thermometer':'./img/jobs/zorg/thermometer.webp',
   'de spuit':'./img/jobs/zorg/spuit.webp','de pil':'./img/jobs/zorg/pil.webp','de pleister':'./img/jobs/zorg/pleister.webp',
   'de stethoscoop':'./img/jobs/zorg/stethoscoop.webp','het dossier':'./img/jobs/zorg/dossier.webp','het dienblad':'./img/jobs/zorg/dienblad.webp',
   'de drinkbeker':'./img/jobs/zorg/drinkbeker.webp','de pantoffels':'./img/jobs/zorg/pantoffels.webp','de pyjama':'./img/jobs/zorg/pyjama.webp',
   'het bed':'./img/jobs/zorg/bed.webp','de rolstoel':'./img/jobs/zorg/rolstoel.webp','de rollator':'./img/jobs/zorg/rollator.webp',
   'het kussen':'./img/jobs/zorg/kussen.webp','de deken':'./img/jobs/zorg/deken.webp','de medicatie':'./img/jobs/zorg/medicatie.webp',
   'de bloeddruk':'./img/study-302/bw_bloeddruk.webp','het verband':'./img/jobs/zorg/verband.webp','de bel':'./img/jobs/zorg/bel.webp'}
 };
})();
