# TEST-055B · передача на незалежну перевірку (Codex)

Основа — main `57508f09` (production 298). Гілка `claude/test-055b-content-path-lexi`. План — `docs/qa/TEST-054/TEST-055-PLAN.md` (PR #99), пакети A, C, D, G. Паралельний пакет Codex — TEST-055A (PR #100).

## Власність файлів (без перетину з TEST-055A)

| Файл | Що змінено |
|---|---|
| `app.js` | дані карток (kt_3, kt_19, wk_6, vx_51, course_ex11_*), `makeOptions()` (правило спільного значення), `questionPicture()` (мітка gap), `guidedCourses()` (фільтр мови), перелік кодів у `LerenAICoach.tools(... message)` (`server`) |
| `modules/learning-path/ui.js` | `intro()` без сесії, `photo()` подія error, `options()` (Фішер–Єйтс, спільне значення, збереження порядку), хуки лише для читання `optionsFor` / `courseCards` |
| `modules/learning-path/invitation.js` | перемішування відповідей |
| `modules/today/ui.js` | мітка рахунку, скидання курсу в онбордингу |
| `modules/lexi/engine.js`, `chat.js`, `copy.js` | вердикт, код `server`, текст шапки в стані idle |
| `modules/ai-coach/core.js` | 5xx → `server` |
| `course-curriculum.js`, `modules/book-words/data.js`, `modules/courses/fr.js`, `audio/nl/texts.tsv` | контент |
| `privacy.html`, `index.html` (лише рядки опису) | текст |

**Під час злиття з PR #100** в `app.js` не повинно бути конфліктів: функції різні. В `index.html` Codex змінює `?v=`, а ця гілка — лише `<meta ... description>` і JSON-LD. Номер релізу й назву кешу піднімає пакет R після злиття обох гілок.

## Що перевірити

1. Отримати гілку в чистій копії, порівняти SHA з тим, для якого пройшов CI.
2. `node tests/qa055b-distractors-browser.cjs`, `qa055b-content-browser`, `qa055b-shuffle`, `qa055b-path-browser`, `qa055b-lexi-browser`, `qa055b-privacy`. Кожен має бути PASS. Щоб побачити FAIL на 298, скопіювати тести в робочу копію `57508f09` (`git worktree add <dir> 57508f09`).
3. Повний набір `tests/*.cjs` і `node tests/v3/run.cjs`.
4. Правило синонімів (`whole()` у `makeOptions` і `options`) прочитати разом із даними. Чи не прибирає воно дистрактори, які мають лишитися? Генерацій із < 4 варіантами було 160 до і після.
5. `modules/lexi/chat.js` — заголовок каже «згенеровано з design-lab/test-030». Якщо джерело є у вас, перенесіть туди зміну `stateText()`.
6. Тексти privacy.html (uk / en / nl) звірити з кодом: `appCheckHeaders()` і `fbApp()` в app.js, `reviews.js`. reCAPTCHA має завантажуватися лише для акаунта й синхронізації, нагадувань і сторінки відгуків.
7. Рішення власника щодо QA-054-004, 005, UX-054-01, 03, 04, 05 отримано й виконано в раунді 2 (нижче).

## Раунд 2 (12.12.2026): рішення власника

Повна таблиця всіх 46 записів TEST-054 і пунктів 054-B — REPORT.md, розділ 9.

### Файли раунду 2

| Файл | Що змінено |
|---|---|
| `app.js` | `questionPicture()` (перевірка «incorrect» до сцени); мови: міграція `poly_target`, `explainLang()`, `changeTargetLang()` (курс EN / FR через `LerenCourses` + `LerenCoursePlayer`), `renderLangRows()`, `changeExplainLang()`, `changeMicLang()`, `meaningFor` / `dictTr` / `omTr` / приклади; Lexi: `initial.explain`, memo лише в `lexiClose()` (`aiRemember`, `AI_MEMO_MIN`), лічильник memo в `lexiResume`; онбординг: `firstVisit()` у кінці `start()` |
| `index.html` | лише рядки налаштувань мов (`uiHint`, `targetHint`, `explainLangPicker`, `micChatPicker`, `micAskPicker`, опція `de`). Рядків `?v=` не торкався |
| `modules/learning-path/core.js` | `state.main`, `setMain()`; `session.missed` (помилка «Почуй» лишається) |
| `modules/learning-path/ui.js` | вкладки рівнів і підтвердження основного рівня; `xl()` — мова пояснень; повторна спроба «Почуй» |
| `modules/today/ui.js` | `doneLine()` / `planLeft` (мета дня) |
| `modules/focus-lesson/ui.js` | текст помилки без «Майже!» |
| `modules/lexi/chat.js` | поле відкрите після помилки; `s.explain` |

**Перетин із PR #100.** У `app.js` раунд 2 не змінює `say`, `switchCourse`, `afterLangChange`, `nextQuestion`, `setView`, `syncPullNow`, `SYNC_SKIP`. `changeTargetLang()` викликає `afterLangChange()` без змін у ній. PR #100 додає `leren_lexi_mic_v1` у `SYNC_SKIP` — це той самий ключ, який тепер задають рядки мікрофона в налаштуваннях; конфлікту немає. Звук повторної спроби «Почуй» іде через `LerenLessonWidgets.speak` → `LerenAudio.play` і не читає `LerenAudio.generation`.

**Файл пакета T.** `tests/course-progress-panel-browser.cjs` — змінено один рядок (засів `leren_welcome_seen`), як пропонував logs/flaky-course-progress-panel.md. Причину в застосунку (онбординг через 600 мс) виправлено. Якщо пакет T робить це сам, мій рядок можна замінити.

### QA-054-031 (LCP ≈ 9 с) — власник Codex, пакет E

Не дублюю: PR #100 змінює оболонку (`index.html`, `boot.js`, `sw.js`, `offline-shell.txt`). Що знайшов під час перевірки онбордингу (емуляція, Chromium, 390×844):
- головний екран «Сьогодні» малює `initLearningPath()` у `start()`, а `start()` чекає `DOMContentLoaded`, тобто всіх 13 `defer`-скриптів index.html. До цього видно лише статичну оболонку (кнопки `topic-bar`);
- у новому профілі на CPU ×4 кнопка «Почати навчання» з'являється через 0,7–1,0 с після старту навігації при FCP ≈ 0,25–0,4 с (локальний сервер, без мережі). Повільна мережа production додає до цього завантаження скриптів;
- раунд 2 відкриває онбординг новачка в тому ж `start()`, тож для новачка кандидатом LCP стає діалог, і він з'являється не пізніше, ніж головний екран (у 298 — на 0,34–0,55 с пізніше). Для учня, що повертається, нічого не змінилось.
Напрями (рішення за Codex): статичний перший екран в `index.html` або виклик `initLearningPath()` раніше за `defer`-скрипти, що не потрібні першому екрану.

### UX-054-05 — план для Worker

**Зміна Worker не потрібна.** Клієнт тепер просить memo щонайбільше раз за розмову (після ≥ 3 нових повідомлень, коли розмову закрито). Раніше було 3 з 11 запитів у розмові з 8 повідомлень. Квоту не збільшено, платних API не додано. Якщо колись знадобиться серверний захист: Worker може відхиляти `mode:"memo"` частіше, ніж раз на N хвилин для пристрою, без зміни денної квоти. Це лише пропозиція; деплой — власник.

### Що перевірити в раунді 2

1. `node tests/qa055b-pictures-browser.cjs`, `qa055b-levels-browser`, `qa055b-languages-browser`, `qa055b-motivation-listen-browser`, `qa055b-quota-onboarding-browser` — PASS. На `57508f09` — FAIL.
2. Змінені очікування чинних тестів (REPORT.md, розділ 7): кожна зміна прямо випливає з рішення власника.
3. Налаштування на 320 px, арабська (RTL): чотири рядки мов.
4. На фізичному Android (OWNER-MANUAL-CHECKLIST): новий учень, швидкий дотик одразу після відкриття — онбординг має з'явитися першим.

## Обмеження перевірки

Усе перевірено локально в Chromium/Playwright (емульований телефон 390×844 і десктоп), із синтетичними учнями. Lexi відповідав mock-даними, мікрофон був керованим SpeechRecognition. Реальних AI-запитів, реального мікрофона, фізичних пристроїв і production не використовувалось.

## Перехресна перевірка PR #100 + PR #101 (13.12.2026)

Перевірено лише в тимчасових локальних копіях: нічого не злито в main і не запушено в жодну гілку, крім цього документа.

**Основа:** PR #100 `5391542c` (CI PASS), PR #101 `4eab3c43`.

### 1. Злиття
Один конфлікт — `app.js`, `lexiClose`. PR #100 додав `LerenAudio.stop();`, PR #101 — `if(v.memo)aiRemember(v.memo);`. Потрібні обидва рядки:
```js
function lexiClose(fromHistory){const v=lexiView;if(!v)return;lexiView=null;LerenAudio.stop();if(v.memo)aiRemember(v.memo);
```
Решта (index.html та ін.) зливається автоматично. PR #101 не додає нових файлів: усі 15 змінених файлів уже є в списку кешу `sw.js`.

### 2. Без пакета R злиття ламає Service Worker
PR #100 тримає в `sw.js` хеші sha256 кожного файлу оболонки (`SHELL_INTEGRITY`), а `offline-shell.txt` — побайтову копію `index.html`. PR #101 змінює 13 файлів оболонки, тому хеші не збігаються, і встановлення SW падає:
- немає офлайн-режиму;
- не з'являється смуга оновлення.

`node tools/shell-integrity.cjs --check` — FAIL. Тести `migration-287-browser`, `migration-progress-288`, `lazy-loading-browser` — FAIL (чекають на `#updBar` або на кеш).

### 3. Пакет R, перевірений локально
1. `?v=299` для 13 змінених файлів:
   - `app.js` уже має 299 від PR #100;
   - `course-curriculum.js`, `modules/ai-coach/core.js`, `modules/book-words/data.js`, `modules/courses/fr.js`;
   - `modules/focus-lesson/ui.js`, `modules/learning-path/{core,invitation,ui}.js`;
   - `modules/lexi/{chat,copy,engine}.js`, `modules/today/ui.js`.
2. Каскад: `modules/courses/registry.js` посилається на `fr.js?v=`, тому й він отримує новий `?v=`.
3. `node tools/shell-integrity.cjs` (перегенерує `SHELL_INTEGRITY` і `offline-shell.txt`), потім `--check` — OK.
4. Закріплені номери в тестах (звичайна частина релізу):
   - `ai-coach`, `learning-path`, `book-words-browser`, `first-lesson`;
   - `sw-install`, `test050-guided`, v3 `home-v2`.

### 4. Результат на «#100 + #101 + пакет R»
- **`tests/*.cjs`:** 147 PASS / 7 FAIL з 154.
  - 6 FAIL — закріплені номери з п. 3.4: після оновлення номерів кожен PASS.
  - `rollback-279-278`: нестабільний усередині старого дерева 273 (`element was detached`), повторний запуск — PASS.
- **v3:** 40 PASS / 1 FAIL (`home-v2` — закріплений номер; після оновлення — PASS) / 1 SKIP / 13 NOT RUN.
- **Тести версій:** `asset-versions` і `sw-cache-name-unique` — PASS. `migration-287`, `migration-progress-288`, `lazy-loading` — PASS.

**Порядок для релізу 299:** злити #100 → злити #101 (конфлікт за п. 1) → пакет R за п. 3 → повний набір. Пункт 3.3 обов'язковий: без нього SW нового релізу не встановиться.
