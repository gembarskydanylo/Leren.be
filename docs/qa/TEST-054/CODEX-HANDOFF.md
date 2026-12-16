# TEST-054 → Codex: передача результатів аудиту

Версія 298 (main `57508f09`, SW `leren-be-v298`) · 2026-12-11 · гілка `qa/test-054-full-product-audit`.

Цей документ — для рецензії аудиту Codex і для старту TEST-055. **Виправлення production-коду не починаються, доки Codex не підтвердить або не оскаржить знахідки нижче.** Під час TEST-054 код застосунку, main, Worker, Firebase Rules, DNS і production-конфігурацію не змінювали, нічого не публікували.

## 1. Що просимо від Codex

1. **Рецензія P1 і P2** (розділ 3): відтворити кожен дефект за кроками з BUG-REGISTER.md або відповідним скриптом і позначити його «підтверджено», «не відтворюється» чи «інший пріоритет» (з причиною). Найважливіші — три P1 і QA-054-031.
2. **Перевірка регресійних тестів** (розділ 4): чи перевіряють вони саме дефект, а не деталь реалізації, і чи не стануть хибно зеленими.
3. **Згода з розподілом пакетів** у TEST-055-PLAN.md. Codex відповідає за пакети B, E, F, T і G-infra (лише PR). Claude Code — за A, C, D, G і R. Один файл — один власник.
4. Якщо знайдено дублікат, вигаданий або неточний дефект — зазначити це в коментарі до Draft PR. Реєстр оновить Claude Code.

## 2. Документи

| Файл | Що в ньому |
|---|---|
| EXECUTIVE-SUMMARY.md | Вердикт CONDITIONAL GO, цифри, достатність даних |
| BUG-REGISTER.md / .json | 32 дефекти (P1 3, P2 10, P3 19), 9 UX, 5 ENH. JSON — джерело істини |
| TEST-CASES.md, COVERAGE-MATRIX.csv | Сценарії й статуси PASS / FAIL / BLOCKED / PARTIAL / FLAKY |
| ACCOUNT-DELETION-DEEP-CHECK.md | QA-054-009: матриця R1–R5, механізм, наслідки для GDPR і Google Play, рекомендації |
| PERFORMANCE-AUDIT.md | QA-054-031: Lighthouse на ненавантаженій машині, причина LCP, склад ваги, INP, soak |
| LANGUAGE-CONTENT-AUDIT.md | 51 контентна знахідка, зведена в QA-054-001/002/006/007/008 |
| SECURITY-PRIVACY-AUDIT.md | 20 знахідок безпеки (P1 1, P2 2, P3 12, info 5) |
| UX-UI-AUDIT.md, LEXI-AUDIT.md | Візуал, доступність, ландшафт; Lexi лише з моками |
| FIX-PLAN.md | Що і де виправляти, по фазах, з колонкою «Пакет» |
| TEST-055-PLAN.md | Пакети, власники, хвилі, правила паралельної роботи |
| OWNER-MANUAL-CHECKLIST.md | Що власник перевіряє на фізичному пристрої |
| QA-DASHBOARD.html | Огляд українською, працює офлайн |

## 3. Знахідки для рецензії

| ID | Пр. | Пакет | Суть | Як відтворити |
|---|---|---|---|---|
| QA-054-009 | P1 | B | Після видалення акаунта на пристрої A пристрій B, що вже синхронізувався, отримує 404, скидає `acct.rev` і робить `PATCH ?currentDocument.exists=false`, тобто створює `users/{uid}` знову з локальними даними. `app.js` ≈ 6219–6245 (`syncPullNow`), `acctDeleteNow` | `node tests/qa054/security/resurrect-matrix.cjs` (ізольовано: `lerenbe.com` віддається з локальної копії, Firestore — мок у пам'яті, користувач-заглушка `uSYNTH`). Очікувано на 298: R1, R2, R5 → `docRecreated=true` |
| QA-054-001 | P1 | A | Gap-картки kt_19 «tijdens» (300/300 показів) і kt_3 «longen» (112/300) пропонують правильну відповідь як неправильний варіант | `node tests/qa054/regression/qa054-distractors-browser.cjs` |
| QA-054-002 | P1 | A | Синоніми з однаковим перекладом як дистрактори: balie/loket, afval/vuilnis, bovenbeen/heup, speeksel/spuug, ongeval/ongeluk, appartement/flat | той самий тест |
| QA-054-003 | P2 | C | TypeError `Cannot read properties of null (reading 'lesson')` у `modules/learning-path/ui.js` під час зміни мови після зміни рівня на екрані вступу | `node tests/qa054/regression/qa054-lp-intro-null-browser.cjs`; monkey-сіди 47, 98 |
| QA-054-004 | P2 | C | Перегляд вкладки A1.2 / A2 мовчки змінює `leren_path_v1.course`. Обходу умов розблокування A1.2 **немає**: A1.1 / A1.2 / A2 відкриті задумано (`levelUnlocked`, `app.js:1434`) | TEST-CASES.md TC-NAV-04 |
| QA-054-005 | P2 | C | Налаштування → «Мова, яку вчу → English» відкриває старі NL-теми з англійськими відповідями, а не курс EN з онбордингу | `node tests/qa054/profile-b-browser.cjs out` → B-09 FAIL |
| QA-054-031 | P2 | E | Перше відкриття на мобільному: Lighthouse Mobile 0,55 / 0,62 / 0,63, LCP 8,9–9,2 с, 1607 KB. Перший екран малюється JS після ≈44 defer-скриптів (665 KB gzip), шрифти WOFF (`unbounded.woff` 254 KB). Тепле відкриття з SW — LCP ≈ 1,4 с | PERFORMANCE-AUDIT.md; `logs/lighthouse-prod-mobile-idle.json`, `logs/lcp-production.json` |
| QA-054-032 | P2 | C | Навчальний шлях: правильна відповідь першою або останньою в 67 % питань (`sort(()=>Math.random()-.5)`, `modules/learning-path/ui.js:364`, `invitation.js:80`). Знайдено в TEST-057A; виправлення там (Фішер — Єйтс + стабільний порядок) чекає рецензії | χ² у `tests/smart-engine.cjs` (TEST-057A) |
| QA-054-024 | P2 | G-infra | Worker повертає денну квоту після відповіді моделі, за яку вже заплачено (`tools/ai-worker.js:452/460/464/518`) | Лише огляд коду. Production Worker не викликали |
| QA-054-025 | P2 | G | privacy.html не згадує reCAPTCHA Enterprise / App Check з `reviews.js:8` | Огляд коду + GET privacy.html |
| QA-054-006/007/008 | P2 | A | Граматика (прикметник без -e), порядок слів, неточні переклади | LANGUAGE-CONTENT-AUDIT.md |

Решта (P3, UX, ENH) — у BUG-REGISTER.md. Кожен запис має кроки, очікуваний і фактичний результат, частоту, докази та причину, якщо її знайдено.

### Що перевірено і **не** є дефектом

- `course-progress-panel-browser` FLAKY — вада тесту. При паралельному запуску модальне вікно онбордингу `td-onb` (таймер 600 мс, `app.js:6704`) перехоплює клік. З `leren_welcome_seen` у сховищі — 12/12 PASS. Деталі: `logs/flaky-course-progress-panel.md`. Пакет T.
- Помилка «reading 'update'» у soak — артефакт стенда: з `serviceWorkers:'block'` у Playwright `register()` повертає `undefined`, а `app.js:6545` викликає `reg.update()`. У справжньому браузері цього немає.
- Подвійного XP у двох вкладках немає (B-13, D-01, D-02).

## 4. Регресійні тести

Усі лежать поза CI-набором (`tests/qa054/`), тому зелений CI цього PR нічого не каже про продукт. На 298 вони **мають падати**:

| Тест | Що перевіряє | На 298 |
|---|---|---|
| `tests/qa054/regression/qa054-distractors-browser.cjs` | Власний `makeOptions()` застосунку 300 разів на картку: жоден неправильний варіант не є правильною відповіддю | FAIL (001, 002) |
| `tests/qa054/regression/qa054-lp-intro-null-browser.cjs` | Зміна рівня на екрані вступу + перерендер не кидає помилок | FAIL (003) |
| `tests/qa054/regression/qa054-ui-browser.cjs` | 012 бренд обрізано на 320 px; 018 прогрес-бар без доступної назви; 010 зламана картинка без заглушки | FAIL (3–4 перевірки) |
| `tests/qa054/security/resurrect-matrix.cjs` | QA-054-009, сценарії R1–R5. Зараз фіксує факти. Пакет B має додати асерти `docRecreated=false` для R1, R2, R5 | факти відтворення |

Під час виправлень очікування в цих тестах не змінюються. Якщо тест здається хибним, про це пишуть у PR, а не правлять тест мовчки.

## 5. Як перезапустити

Потрібні Node, Playwright із Chromium. Мережа для локальних скриптів не потрібна: усі запити не на localhost перериваються, AI і Firestore — моки, профілі синтетичні.

```bash
node tests/qa054/regression/qa054-distractors-browser.cjs
node tests/qa054/regression/qa054-lp-intro-null-browser.cjs
node tests/qa054/regression/qa054-ui-browser.cjs
node tests/qa054/security/resurrect-matrix.cjs          # QA-054-009
node tests/qa054/profile-b-browser.cjs /tmp/qa-b        # профіль B
node tests/qa054/deep-local.cjs /tmp/qa-deep            # профілі C–E, сховище, офлайн, часові пояси
node tests/qa054/monkey-browser.cjs /tmp/qa-monkey 1 100 40 3   # out, перший сід, кількість, дій, воркерів
node tests/qa054/soak.cjs /tmp/qa-soak 35
node tests/qa054/inp-local.cjs /tmp/qa-inp
QA_H=390 QA_MOBILE=1 node tests/qa054/screen-tour.cjs /tmp/qa-land 844 uk,ar light,dark   # ландшафт; без QA_H — портрет
node tests/qa054/report/build.cjs                       # BUG-REGISTER.md, COVERAGE-MATRIX.csv, QA-DASHBOARD.html
```

Lighthouse і axe-core в репозиторій не додавалися. Версії: Lighthouse 12.2.1, axe-core 4.10.2 (шлях до axe — змінна `AXE`). Для порівняння Lighthouse запускати на ненавантаженій машині, 3 прогони.

## 6. BLOCKED — не перевірено і не видається за перевірене

- Фізичні пристрої, Safari / iOS, Firefox, Samsung Internet, Edge. Ширини емулювалися в Chromium.
- Справжній мікрофон: лише емуляція, це не розпізнавання голосу.
- Якість відповідей реального AI: погодженого бюджету немає, платних запитів не було.
- Реальний Firebase / Firestore: документи не читалися й не змінювалися.

## 7. Межі для TEST-055

- Не вмикати App Check enforcement.
- Не змінювати production Worker, Firebase Rules, DNS або Cloudflare без окремого погодження власника. Для них — окремі PR (G-infra, B-infra).
- Не послаблювати бюджет першого екрана 760 KB (зараз 729 KB).
- Номер релізу змінює лише пакет R. Наступний реліз — 299 або вище.
- TEST-057A (Smart Learning у Leren.be-test, гілка `claude/test-057a-smart-learning`) інтегрується в production лише після хвилі 1, на базі 299+.
