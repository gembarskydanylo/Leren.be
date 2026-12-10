# TEST-054 — Аудит мови та навчального контенту

Версія 298 · 2026-12-10. Аудит робили як викладач NT2 (нідерландська як друга мова) з перевіркою українських, англійських і французьких перекладів. Використано лише локальні файли репозиторію. Мережа та AI не викликалися, файли репозиторію не змінювалися.

Повний перелік із джерелом кожної знахідки: `logs/content-findings.json` (51 запис). Структурні перевірки каталогу: `logs/catalog-structural.json`.

## Висновок

- **Артиклі de/het: 0 помилок** на всіх 2140 картках (бельгійські варіанти приймаються). **Множина: 0 помилок.** Порожніх полів nl/uk/en/fr немає.
- Головний ризик не в окремих словах, а в **оцінюванні**:
  - на gap-картці правильна відповідь потрапляє в «неправильні» варіанти;
  - у квізі uk→nl синоніми з однаковим перекладом стоять поруч.
  Учень відповідає правильно, а застосунок рахує помилку. Це **QA-054-001** і **QA-054-002** (P1), обидва відтворено в браузері.
- Друга група — граматика в самих картках: прикметники без -e (**QA-054-006**), порядок слів і значення (**QA-054-007**), неточні українські переклади (**QA-054-008**).
- Решта — P3: відповідність картки темі вкладки, дрібні неточності en/fr, рівень (рішення викладача).

| Тяжкість | Кількість |
|---|---|
| P1 | 5 |
| P2 | 16 |
| P3 | 30 |
| Разом | 51 (nl 48, en 1, fr 2). Вісім позначено `needs_teacher` |

| Категорія | Кількість |
|---|---|
| інше (переважно відмінювання прикметників, природність, тема вкладки) | 16 |
| переклад | 14 |
| неоднозначний квіз | 12 |
| gap-картки | 3 |
| дублікати | 2 |
| рівень | 2 |
| порядок слів | 1 |
| дієвідміна | 1 |

Знахідки контент-аудиту в реєстрі багів зведено в групи, щоб не плодити дублікатів одного дефекту:

| Баг | Що об'єднує | Знахідки контенту |
|---|---|---|
| QA-054-001 (P1) | Правильна відповідь серед «неправильних» варіантів gap-картки | kt_19, kt_3 |
| QA-054-002 (P1) | Синоніми-дистрактори з однаковим перекладом | balie/loket, afval/vuilnis, bovenbeen/heup, speeksel/spuug, ongeval/ongeluk, appartement/flat |
| QA-054-006 (P2) | Прикметник без -e після артикля | course_ex11_14/15/29, bw_gemaaidgras, bw_bruinglas, bw_groenglas, bw_kleurloosglas, bw_giftigafval |
| QA-054-007 (P2) | Порядок слів і значення | vx_51, cit_10 у bwwonen2, course_ex11_2 |
| QA-054-008 (P2) | Українські переклади | course_a2volwassen_7, course_a2zich_7, wk_6 / vx_40 |
| QA-054-019 (P3) | aria-label картинки на gap-картці = відповідь | код, усі gap-картки |

## Підтвердження в браузері (не лише читання даних)

Скрипт `tests/qa054/regression/qa054-distractors-browser.cjs` відкриває картку 300 разів і рахує, як часто правильна альтернатива стоїть серед варіантів:

| Картка | Конкурентна правильна відповідь | Частота серед варіантів |
|---|---|---|
| kt_19 «voor of ___ de maaltijd» | tijdens | 300 / 300 |
| kt_3 «slecht voor de ___» | longen | 112 / 300 |
| bw_balie «віконце» | het loket | 79 / 300 |
| bw_afval «сміття» | het vuilnis | 50 / 300 |
| bw_vuilnis «сміття» | het afval | 38 / 300 |
| bovenbeen / heup «стегно» | одне одного | 43 / 44 з 300 |
| speeksel / spuug «слина» | одне одного | 44 / 46 з 300 |

Скриншоти: `screenshots/QA-054-001-*`, `screenshots/QA-054-002-*`.

## Причина в коді (для розробника)

`same()` у `app.js` (makeOptions) відкидає лише дистрактори з ідентичним «голим» значенням або пов'язані пари. `clash()` порівнює підписи варіантів між собою, а не зі значенням запитання. Для gap-карток дистрактори беруться спершу з тієї ж групи `grp`: для kt_3 це частини тіла, серед яких «longen».

Більшість випадків QA-054-002 виправляється без змін коду: синоніми зв'язуються через `=id` у `modules/book-words/data.js`. QA-054-001 потребує власного масиву `grp` або перефразування речення.

**Після будь-якої зміни рядка `nl` або `ex_nl` треба перегенерувати озвучку** (`audio/nl/texts.tsv`).

## Що переглянуто

| Курс / рівень | Вкладок | Карток (артикль + переклад) | Прикладів прочитано |
|---|---|---|---|
| NL A1.1 | 55 | 1051 | 725 |
| NL A1.2 | 66 | 809 | 628 |
| NL A2.1 | 35 | 280 | 144 |
| **NL разом** | 156 | **2140 (усі)** | **усі 1721 приклад (1433 унікальні ex_nl + ex_uk)** |
| EN | 36 тем | 360 (усі) + граматичні нотатки uk | — |
| FR | 18 тем | 180 (усі) + граматичні нотатки uk | — |

Метод:
1. Вивантажено каталог (156 вкладок, 2140 карток, 2073 унікальні id).
2. Автоматично перевірено:
   - дублікати id;
   - порожні поля;
   - однакові nl/uk/en у межах вкладки;
   - однакове nl з різним uk між вкладками;
   - перекриття значень у вкладці;
   - узгодженість gap (`gap` з відповіддю = `ex_nl`);
   - чи є цільове слово в прикладі.
3. Кожну картку прочитано вручну: артикль, множина, форма дієслова, порядок слів, природність, рід і відмінок в українському перекладі, русизми, en/fr.
4. Прочитано код квізу, щоб визначити, які неоднозначності реально доходять до учня як «помилка».

67 id повторюються між вкладками, і в усіх однаковий вміст. Дублікати nl у `klanken` задумані.

## Не перевірено (чесні межі)

- Поля `ar` (арабська) у всіх курсах. Потрібен носій мови.
- Вкладки `vervoegen` і `diphthongs`: є в меню, але відсутні у вивантаженні каталогу.
- Модулі іспиту, діалогів і розмов уроку поза каталогом: лише пошук за шаблонами, не повне читання.
- **Картинки** (чи зображення відповідає слову) і **аудіо** (вимова, чи збігається запис із текстом). Потрібна людська перевірка.
- Прозу граматичних нотаток EN/FR лише проглянуто. Переклади слів прочитано повністю.
- Оцінки рівня (2 знахідки) — рішення викладача (`needs_teacher`).

## Усі 51 знахідка

Стовпці «Проблема» і «Пропозиція» подано англійською, як у `content-findings.json`. Нідерландські й українські рядки — без змін.

| # | Тяжк. | id | Вкладка | Курс | Категорія | Зараз | Проблема | Пропозиція | Викладач? |
|---|---|---|---|---|---|---|---|---|---|
| 1 | P1 | kt_3 | kaartjes | nl | ambiguous-quiz | Sigaretten zijn niet gezond: ze zijn slecht voor de ___. (answer: gezondheid; distractors drawn from grp 'lijf') | Distractors come from the 'lijf' group (longen, ogen, hand, neus, voet, been, schouder). 'slecht voor de longen' is a correct, even more natural answer, and 'longen' is drawn in about 3 of 7 rounds (3 distractors from 7 candidates). The picture is only a 'hint'. A correct answer is then graded wrong. | Give kt_3 its own grp array without body parts, e.g. ["ziekte","dokter","apotheek"], or rephrase: 'Sporten is goed voor je ___.' with non-body distractors. |  |
| 2 | P1 | vx_51 | verbs | nl | word-order | Kunnen we afspreken morgen? | Word order: in a main clause with a modal, the infinitive goes at the end (the app teaches this rule itself in toekomst/b_tk_eind). The adverb must come before the infinitive. This is an A1.1 example, so it teaches the wrong order to beginners. | Kunnen we morgen afspreken? |  |
| 3 | P1 | course_ex11_14 | ex11 | nl | other | het zoet beleg | Missing adjective inflection: after the definite article 'het' the attributive adjective takes -e. This is the headword of an A1.1 exam card, so quizzes show the wrong form as the correct answer. Colloquial Flemish speech drops the -e, but standard Belgian Dutch keeps it. | het zoete beleg (or: zoet beleg, without article) |  |
| 4 | P1 | course_ex11_15 | ex11 | nl | other | het hartig beleg | Missing adjective inflection: after the definite article 'het' the attributive adjective takes -e. This is the headword of an A1.1 exam card, so quizzes show the wrong form as the correct answer. Colloquial Flemish speech drops the -e, but standard Belgian Dutch keeps it. | het hartige beleg (or: hartig beleg) |  |
| 5 | P1 | course_ex11_29 | ex11 | nl | other | het wit brood | Missing adjective inflection: after the definite article 'het' the attributive adjective takes -e. This is the headword of an A1.1 exam card, so quizzes show the wrong form as the correct answer. Colloquial Flemish speech drops the -e, but standard Belgian Dutch keeps it. | het witte brood (or: wit brood / het witbrood) |  |
| 6 | P2 | bw_gemaaidgras | bwsort2 | nl | other | het gemaaid gras | Missing adjective inflection after 'het'. The headword is shown as the correct quiz answer. The example 'Het gemaaid gras gaat in de gft-bak.' has the same error. | het gemaaide gras |  |
| 7 | P2 | bw_bruinglas | bwsort2 | nl | other | het bruin glas | Missing adjective inflection after 'het'. The headword is shown as the correct quiz answer. | het bruine glas (or: bruin glas) |  |
| 8 | P2 | bw_groenglas | bwsort2 | nl | other | het groen glas | Missing adjective inflection after 'het'. The headword is shown as the correct quiz answer. | het groene glas (or: groen glas) |  |
| 9 | P2 | bw_kleurloosglas | bwsort2 | nl | other | het kleurloos glas | Missing adjective inflection after 'het'. The headword is shown as the correct quiz answer. The example itself is correct: 'Kleurloos glas gaat bij het witte glas'. | het kleurloze glas (or: kleurloos glas) |  |
| 10 | P2 | bw_giftigafval | bwsort3 | nl | other | het giftig afval | Missing adjective inflection after 'het'. The headword is shown as the correct quiz answer. | het giftige afval (or: giftig afval) |  |
| 11 | P2 | course_ex11_2 | ex11 | nl | conjugation | Ik snij het brood met een mes. | Verb spelling: 1st person singular of snijden is 'ik snijd' (stem + no ending; d stays). Elsewhere the app writes it correctly ('Ik snijd de komkommer', 'Snijd het brood'). | Ik snijd het brood met een mes. |  |
| 12 | P2 | cit_10 | bwwonen2 | nl | translation | de bank → банк (установа); ex 'De bank sluit om vijf uur.' | The book list for 'Home 2 · furniture' reuses the city card cit_10 (@cit_10 in modules/book-words/data.js, right after 'de sofa'). In this tab 'de bank' means a sofa or couch (диван), but the card teaches 'bank (financial institution)' with a bank-opening-hours example. Learners learn the wrong sense in a furniture lesson. | Create a separate card: de bank = диван / sofa / le canapé, ex 'We zitten samen op de bank.' Keep cit_10 in the city tab only. Optionally note 'BE: de zetel'. |  |
| 13 | P2 | kt_19 | kaartjes | nl | ambiguous-quiz | Moet ik dit medicijn voor of ___ de maaltijd nemen? (answer na; grp [tijdens, met, zonder]) | The distractor 'tijdens' gives 'voor of tijdens de maaltijd', which is also grammatical and plausible on a medicine leaflet. Only 'na' is accepted. The picture is only a 'hint'. | Replace 'tijdens' with a non-fitting preposition (e.g. ["op","met","zonder"]), or make the sentence unambiguous. |  |
| 14 | P2 | bw_bovenbeen / bw_heup | bwlichaam3 | nl | ambiguous-quiz | het bovenbeen = стегно; de heup = стегно, кульшовий суглоб | In quiz mode (Ukrainian prompt, Dutch options), the prompt 'стегно' (bovenbeen) can show 'de heup' as a distractor, and its translation also starts with 'стегно'. The same() filter only removes identical meanings, not overlapping ones. Two options are then correct. | heup → 'кульшовий суглоб, бік (стегна)'; bovenbeen → 'стегно (верхня частина ноги)'. |  |
| 15 | P2 | bw_afval / bw_vuilnis | bwafval1 | nl | ambiguous-quiz | het afval = сміття, відходи; het vuilnis = сміття | The prompt 'сміття' (vuilnis) allows 'het afval' as a distractor, and 'het afval' is also correct for 'сміття'. This makes the quiz ambiguous. | vuilnis → 'сміття (побутове)'; afval → 'відходи'. Or link them as a pair (=id) so that neither is offered as a distractor for the other. |  |
| 16 | P2 | hom_13 / bw_flat | bwwonen3 | nl | ambiguous-quiz | het appartement = квартира; de flat = квартира, багатоповерхівка | The prompt 'квартира' (appartement) can offer 'de flat' as a wrong option, but its translation also includes 'квартира'. | flat → 'багатоповерховий будинок (квартира в ньому)', or link the two cards as a pair. |  |
| 17 | P2 | bw_ongeluk / course_a2nieuwsw_3 | bwzh2 | nl | ambiguous-quiz | het ongeluk = нещасний випадок, аварія; het ongeval = нещасний випадок, ДТП | These are synonyms in the same tab. Their English is identical ('accident'), so English UI users never see one as a distractor for the other. Ukrainian UI users do (overlapping, not identical, meaning), and 'het ongeval' is then marked wrong. | Link them as a pair (=id), like the other synonym pairs in book-words, or give identical uk 'нещасний випадок, аварія'. |  |
| 18 | P2 | bw_speeksel / bw_spuug | bwlichaam3 | nl | ambiguous-quiz | het speeksel = слина; het spuug = слина, плювок | The prompt 'слина' can offer 'het spuug' as a distractor, and spuug also means 'слина'. | spuug → 'плювок; слина (розм.)', or link them as a pair. |  |
| 19 | P2 | bw_balie / gem_11 | bwgemeente1 | nl | ambiguous-quiz | de balie = стійка, віконце; het loket = віконце / каса | Both translations contain 'віконце', so either can be a wrong-but-correct distractor for the other in the town-hall tab. | balie → 'стійка (реєстрації, прийому)'; loket → 'віконце, каса'. |  |
| 20 | P2 | course_a2volwassen_7 | a2volwassen | nl | translation | визнати диплом / 'Я хочу визнати свій диплом.' | 'Laten erkennen' means 'to have something recognised'. 'Я хочу визнати свій диплом' means that I myself recognise it, which is misleading for a key admin phrase. | uk: 'підтвердити (нострифікувати) диплом'; ex_uk: 'Я хочу підтвердити свій диплом (домогтися його визнання).' |  |
| 21 | P2 | course_a2zich_7 | a2zich | nl | translation | Ze verheugt zich op de vakantie. → Вона радіє канікулам. | 'Zich verheugen op' means looking forward to something in the future. 'Радіє канікулам' means being glad about holidays now, which is the meaning of 'zich verheugen over'. The A2 learner gets the wrong nuance of op vs over. | Вона з нетерпінням чекає на відпустку (канікули). |  |
| 22 | P3 | b_tk_eind | toekomst | nl | other | Ik ga morgen met de trein naar Gent rijden. | Unnatural: a passenger does not 'rijden' by train. A native speaker would say 'Ik ga morgen met de trein naar Gent' or 'met de trein naar Gent reizen'. The rule card needs an example that sounds natural. | Ik ga morgen met de trein naar Gent reizen. / Ik ga morgen in Gent werken. | так |
| 23 | P3 | course_a2contract_4 | a2contract | nl | other | Het brutoloon is het bedrag voor de belastingen. | 'voor' can be read as 'for (the taxes)'. The meaning 'before taxes' needs the accent: 'vóór'. | Het brutoloon is het bedrag vóór de belastingen (vóór aftrek van belastingen). |  |
| 24 | P3 | vx_40 | verbs | nl | other | Heb je de email ontvangen? | Spelling: official spelling is 'e-mail'. The app itself uses 'de e-mail' (b_email). | Heb je de e-mail ontvangen? |  |
| 25 | P3 | wk_6 | werk | nl | translation | de email → електронна пошта | Spelling 'email' should be 'e-mail'. Also, the uk 'електронна пошта' is the e-mail service; for one message (ex 'Ik stuur een email') use 'електронний лист' (as b_email does). | de e-mail → електронний лист (імейл) |  |
| 26 | P3 | bw_recycleren | bwafval1 | nl | other | Van oud papier kun je nieuw papier recycleren. | The object of 'recycleren' is the old material, so 'recycling new paper' is semantically off. | Oud papier kun je recycleren tot nieuw papier. |  |
| 27 | P3 | bw_theater | bwschouwburg | nl | other | Het theater begint om acht uur. | A building does not 'begin'. The exuk had to paraphrase it ('Вистава в театрі…'). | De voorstelling in het theater begint om acht uur. / We gaan vanavond naar het theater. |  |
| 28 | P3 | mv_15 | lichaammv | nl | other | Alle hoofden draaien om. | Not idiomatic: the usual form is reflexive 'Alle hoofden draaien zich om' (or 'Iedereen draait zijn hoofd om'). | Alle hoofden draaien zich om. | так |
| 29 | P3 | course_ex9_28 | ex9 | nl | gap | card: Ik ben aan het lezen. / ex: Ik kan niet, want ik ben aan het koken. | The example does not contain the target phrase ('lezen'). | Ik kan niet, want ik ben aan het lezen. |  |
| 30 | P3 | course_a2ziek_8 | a2ziek | nl | gap | card: terug aan het werk gaan / ex: Maandag ga ik weer aan het werk. | The example uses 'weer' instead of the target 'terug'. 'Terug aan het werk' is Belgian Dutch, which is fine, but the card and example should match. | Maandag ga ik terug aan het werk. |  |
| 31 | P3 | kt_25 | kaartjes | nl | gap | — Waarom kom je niet naar de les? — ___ ik geen tijd heb. (answer 'omdat') | The gap starts a sentence, but the answer/option is lowercase 'omdat'. The filled sentence reads '— omdat ik…', which does not match ex_nl ('Omdat'). | Answer option 'Omdat' for this card (or move the gap mid-sentence). |  |
| 32 | P3 | kt_10 / kt_11 / kt_12 / kt_13 / kt_14 | kaartjes | nl | ambiguous-quiz | Wat scheelt er? — Ik heb ___. (keelpijn/buikpijn/hoofdpijn/oorpijn/tandpijn, grp 'pijn') | All distractors from the same group fit the sentence. Only the picture shows which one is meant. That is fine for sighted users with the 'ok' pictures, but there is no text cue at all. | Add a cue to the gap sentence (e.g. 'Mijn keel doet pijn. Ik heb ___.') or keep as is if the pictures are reviewed. |  |
| 33 | P3 | course_apotheek_7 | apotheek | nl | translation | Smeer de zalf twee keer per dag. → Намащуй мазь двічі на день. | 'Намащувати' takes the surface as object (намастити руку маззю), not the ointment. | Наноси мазь двічі на день. |  |
| 34 | P3 | course_a2fonds_1 | a2fonds | nl | translation | Ik ben aangesloten bij een mutualiteit. → Я приєднаний до лікарняної каси. | This is a calque and unnatural in Ukrainian. | Я член лікарняної каси / Я застрахований у лікарняній касі. |  |
| 35 | P3 | course_a2fonds_7 | a2fonds | nl | translation | de verwijzing → la référence | 'Référence' is not used for a medical referral in Belgian or French usage (it is a Canadian anglicism). | la lettre de renvoi / l'orientation vers un spécialiste | так |
| 36 | P3 | b_beste | mail | nl | translation | Beste Jan, → Привіт, Яне! (на початку листа) | 'Beste' is a neutral letter opening ('Dear'). 'Привіт' is the equivalent of 'Hoi/Hallo'. The English course uses 'Дорога Анно,' for 'Dear Anna,'. | Дорогий Яне, / Шановний Яне, |  |
| 37 | P3 | b_groetjes | mail | nl | translation | Groetjes, → Обіймаю, (неформально) | 'Обіймаю' ('I hug you') is more intimate than the casual sign-off 'Groetjes' ('greetings, bye'). | Вітаю, / Бувай, / Усього найкращого, | так |
| 38 | P3 | course_werkplek_6 | werkplek | nl | translation | het interimkantoor → кадрове агентство | An interimkantoor is a temporary-work agency. 'Кадрове агентство' is a recruitment agency. | агентство тимчасового працевлаштування (інтерим) |  |
| 39 | P3 | course_a2weer_8 | a2weer | nl | translation | de kermis → ярмарок | A kermis is a funfair (rides, attractions). 'Ярмарок' is a trade fair or market. | ярмарок з атракціонами, парк розваг (kermis) |  |
| 40 | P3 | gr_lopen / k2_lopen | graag / klanken | nl | duplicate | lopen = бігати (graag) vs lopen = ходити (klanken) | The same verb is glossed 'run' in one tab and 'walk' in another without explanation. Both are valid (BE 'lopen' = run, NL = walk), but a learner meeting both may be confused. | Gloss once as 'ходити; (BE) бігати' or add a note on the graag card. |  |
| 41 | P3 | v_doen_1 | verbs | nl | other | card 'ik doe' / ex 'Ik doe de deur open.' | The example shows the separable verb 'opendoen' ('Я відчиняю двері'), not 'doen = робити'. That is confusing on the conjugation card. | Ik doe mijn huiswerk. / Wat doe ik vandaag? |  |
| 42 | P3 | d_1..d_7 / course_prices_3 / course_prices_4 / course_ongoing_5 / course_pt_plurals_13 | weather / prices / ongoing / plurals | nl | other | weather tab holds d_1..d_7 (days of the week); prices tab holds 'Het is vandaag tien graden.' and 'Het regent vandaag.'; ongoing (aan het + inf.) holds 'Ga maar zitten.'; plurals holds 'het glas' without a plural | The cards do not match the tab topic, so a tab quiz mixes unrelated content. In plurals, 'het glas' has no plural form, unlike all the others ('de glazen'). | Move the days to a 'days' tab or rename the tab. Move the weather sentences to the weather tab. Replace 'Ga maar zitten.' with an 'aan het'-sentence. Change course_pt_plurals_13 to 'het glas – de glazen'. |  |
| 43 | P3 | adj_3 / adj_20 | adjectives | nl | ambiguous-quiz | goed = добрий / хороший; aardig = добрий / привітний | In quiz mode (uk prompt, nl options) 'aardig' can be a distractor for 'добрий / хороший' (shared part 'добрий'). The clash filter in makeOptions only applies to the option labels, not the prompt meaning. | goed → 'хороший, добрий (якісний)'; aardig → 'привітний, люб’язний'. |  |
| 44 | P3 | course_pt_invitation_22 / _2 / _24 | invitation | nl | duplicate | 'Het spijt me, ik ben te moe.' / 'Nee, het spijt me, ik ben te moe.' / 'Ik ben te moe.' | Three near-identical sentence cards in one tab. The prompt 'Мені шкода, я надто втомлений.' allows the 'Nee, …' card as a distractor that is essentially also right. | Keep one, or make the translations differ clearly. |  |
| 45 | P3 | bw_gips / bw_gipsverband | bwzh1 | nl | ambiguous-quiz | het gips = гіпс; het gipsverband = гіпсова пов’язка | The English is identical ('plaster cast'). In Ukrainian the prompt 'гіпс' admits 'het gipsverband' as a distractor. | Link the two cards as a pair, or gloss gips as 'гіпс (матеріал; гіпсова пов’язка)'. |  |
| 46 | P3 | course_omdat_3 / course_omdat_4 | omdat | nl | ambiguous-quiz | want → 'Я їду автобусом, бо мій велосипед зламався.' / omdat → '… тому що велосипед зламаний.' | The same content appears in both tabs. Only the convention бо=want / тому що=omdat separates them, so a learner who doesn't know the convention sees two correct options. | Keep it if the convention is taught explicitly, or add '(want)' or '(omdat)' hints to the prompt. | так |
| 47 | P3 | (book 2 words) | bwafval2, bwsort1-3, bwzh2, bwpolitie1-3, bwstadion | nl | level | e.g. de verontreiniging, het bestrijdingsmiddel, de wortelstronk, de kettingbotsing, berispen, fouilleren, de schurk, de couveuse, de kraamverzorgster, het zijaanzicht, de inschrijvingskaart van het voertuig, de lijnrechter, sluikstorten | These are low-frequency or B1+ words labelled A1.2. They come from the 'Book 2' booklet, so the choice may be deliberate, but they inflate A1.2 load. | A teacher should decide whether to mark them as 'extra' or move them to A2/B1. | так |
| 48 | P3 | course_a2regelszin_* | a2regelszin | nl | level | hoewel, zodat, zowel…als, niet alleen…maar ook, zodra, tenzij, doordat, zolang | Several of these conjunctions (tenzij, doordat, zolang, zodra) are usually taught at B1 in NT2 programmes. | Teacher decision: keep as A2 'receptive' or move. | так |
| 49 | P3 | en:busy | en_people | en | translation | busy → druk | A Dutch speaker says 'ik heb het druk' or 'ik ben bezig' about a person. 'Ik ben druk' means 'I am hyperactive or noisy'. Only the Dutch helper gloss is wrong; the English is fine. | het druk hebben / bezig |  |
| 50 | P3 | fr:email | fr_details | fr | translation | l'adresse e-mail → електронна пошта | This is an address, not the mail service. The English course uses 'електронна адреса'. | електронна адреса |  |
| 51 | P3 | fr:maison_communale | fr_places | fr | translation | la maison communale → комуна (міська адміністрація) | 'Комуна' is misleading in Ukrainian (it suggests a commune or collective). The Dutch course uses 'будинок громади (мерія)'. | будинок громади (мерія) |  |
