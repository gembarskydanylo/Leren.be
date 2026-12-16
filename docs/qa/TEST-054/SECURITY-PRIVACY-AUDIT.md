# TEST-054 — Аудит безпеки та приватності

Версія 298 · SHA `57508f09` · 2026-12-10.

**Що робили.** Статичний огляд коду в режимі лише читання та офлайн-відтворення на локальній копії. На production — лише 3 запити HEAD і 2 GET (заголовки та HTML).

**Чого не робили:**
- активних атак на production;
- звернень до справжнього Worker, Firebase чи Anthropic;
- читання чи зміни реальних документів Firestore;
- змін у Worker, Firebase Rules, DNS або конфігурації.

**App Check enforcement лишається вимкненим — це рішення власника.** Аудит його не вмикав і не пропонує вмикати в межах TEST-054.

Повні записи з file:line, доказами, кроками і рекомендаціями: `logs/security-findings.json`. Результати проб: `logs/security/`. Скрипти: `tests/qa054/security/`.

## Висновок

- **P0 — 0.** Не знайдено:
  - XSS, яку можна використати;
  - витоку секретів;
  - доступу до чужих даних.
- **1 знахідка P1 (приватність):** QA-054-009 — видалений акаунт «воскресає» з іншого пристрою разом із майже всім профілем. Спочатку оцінено як P2. Після окремої ізольованої перевірки (5 сценаріїв, ACCOUNT-DELETION-DEEP-CHECK.md) підвищено до P1, бо порушено обіцянку privacy.html про негайне видалення хмарних даних.
- **2 знахідки P2** стосуються прозорості та вартості AI:
  - QA-054-024 — Worker повертає квоту, хоча модель уже витратила токени;
  - QA-054-025 — privacy.html не згадує reCAPTCHA Enterprise / App Check.
- Решта — P3 (12) і info (5). Проблеми цілісності імпорту й синхронізації зачіпають лише власні дані учня.

| Тяжкість | Кількість |
|---|---|
| P0 | 0 |
| P1 | 1 |
| P2 | 2 |
| P3 | 12 |
| info | 5 |

## Метод

**Код.** Переглянуто:
- `index.html`, `app.js`, `boot.js`, `sw.js`;
- `reviews.js`, `privacy.html`;
- `modules/lexi/*`, `modules/ai-coach/*`, `modules/lesson-conversation/*`;
- `modules/sync/merge.js`, `modules/guided/core.js`;
- `firestore.rules`;
- `tools/ai-worker.js` (байт-у-байт = `docs/integration-3.0/ai-worker.lexi-proposed.js`);
- `wrangler.toml`, `.github/workflows/*`, `docs/security/*`, `docs/privacy/*`.

**Секрети.** Шукали в дереві та в доступній історії git (поверхневий клон, 720 комітів, `git log --all -p -G`): токени Anthropic, GitHub, Slack, Telegram, ключі PEM і service account.

**Production:** `curl -sI` для `/`, `/sw.js`, `/privacy.html` і GET для `/index.html`, `/privacy.html`. Більше нічого.

**Офлайн:**
- `python -m http.server` на 127.0.0.1 + Playwright Chromium;
- усі запити не на localhost перервано;
- Lexi — мок на тому ж origin;
- для видалення акаунта `https://lerenbe.com` віддавався з локальної копії, Firestore — мок, користувач — заглушка.

**Застереження.** Попри `abort` у Playwright, проксі агента зафіксував одну відхилену спробу з'єднання з `static.cloudflareinsights.com` (ймовірно, preconnect Chromium). Проксі відповів 403, дані не передано.

## Знахідка P1 і знахідки P2

| ID | Знахідка | Як підтверджено | Рекомендація |
|---|---|---|---|
| QA-054-009 (**P1**) | **Видалення акаунта не остаточне**, поки на іншому пристрої відкрито сесію. Наступна синхронізація там отримує 404 і створює `users/{uid}` заново (`currentDocument.exists=false`). Також видаляє зі свого localStorage синхронізовані ключі, які не змінював. `app.js:6221, 6239–6242, 6286` | Офлайн-відтворення: PATCH(precondition) → GET 404 → PATCH create, `docRecreated=true` (`logs/security/account-resurrect-result.json`). Матриця R1–R5: документ відтворюється в R1, R2, R5; у R2 (пристрій без бази злиття) повертаються власні слова з нотатками, помилки, цілі, прогрес, XP, згоди; ім'я та пам'ять Lexi не синхронізуються (`logs/security/account-resurrect-matrix.json`, ACCOUNT-DELETION-DEEP-CHECK.md). Реальне вікно — залишок життя ID-токена іншого пристрою (до 1 год) | На 404 після відомого `rev` не створювати документ, а вийти з акаунта. Зберігати маркер видалення. Firestore Rules: заборонити create після видалення |
| QA-054-024 | **Worker повертає денну квоту** при відмові моделі, JSON, обрізаному на `max_tokens: 4000`, і порожній відповіді, хоча модель уже витратила токени (`tools/ai-worker.js:452/460/464/518`). Скриптований клієнт може обійти денні ліміти 60 на пристрій і 150 на мережу. Лишаються тільки похвилинні | Лише огляд коду | Повертати квоту лише при помилці до виклику моделі |
| QA-054-025 | **privacy.html не згадує reCAPTCHA Enterprise / Firebase App Check (Google)**, які `reviews.js:8` ініціалізує для кожного відвідувача reviews.html | Огляд коду + GET privacy.html | Додати розділ у privacy.html |

## Знахідки P3

| ID / ENH | Знахідка | Підтвердження |
|---|---|---|
| (у QA-054-025) | Дрібні розбіжності тексту приватності:<br>• «Зберегти прогрес лише копіює в буфер», хоча також завантажується `.json`;<br>• у розділі про звіти про помилки немає країни й сторінки;<br>• голосова підказка Lexi не каже, що Chrome надсилає аудіо в Google | огляд |
| QA-054-026 | Імпорт резервної копії і хмарна синхронізація приймають необмежений XP: 999 999 999 999 або «Infinity» у шапці. Таблиці лідерів немає, тож це впливає лише на власний акаунт | офлайн, `screenshots/SEC-xp-overflow.png`, `SEC-backup-v4-selfsigned-xp.png` |
| QA-054-027 | `leren_mistakes` неправильного типу ламає Lexi з повідомленням «немає зв’язку»; синхронізація поширює це на всі пристрої | офлайн, `screenshots/SEC-typeconf-lexi.png` |
| QA-054-028 | Імпорт приймає 4000 довільних ключів `leren_*` (≈4 MB). Хмарна копія > 900 KB, синхронізація зупиняється з помилкою «size» без повтору | офлайн, `logs/security/backup-probe-result.json` |
| QA-054-029 | CSP:<br>• широкі хости Google у script-src;<br>• `https://*.googleapis.com` у connect-src;<br>• `'unsafe-inline'` у style-src;<br>• дві політики (заголовок Cloudflare і meta) треба синхронізувати вручну.<br>HSTS `max-age=86400` без includeSubDomains і preload | заголовки production (`logs/security/headers.txt`) |
| ENH-054-05 | Cloudflare Email Obfuscation змінює HTML: усі mailto стають `/cdn-cgi/l/email-protection`, зокрема інструкція «видалити через e-mail». Скрипт декодування не в кеші SW, тож офлайн видно «[email protected]» | GET index.html |
| ENH-054-04 | App Check працює fail-open, enforcement вимкнено (рішення власника). Анонімні ідентичності можуть писати блоби `users/{uid}` до 900 KB і заповнювати чергу відгуків. Ізоляція даних між користувачами в Rules правильна | огляд |
| ENH-054-04 | Worker перевіряє лише Origin; `localhost:8765` дозволено в production; ліміт 300/хв діє на локацію. Це відомі ризики W1–W3 з `docs/security/AI-WORKER-RISK-ASSESSMENT.md` | огляд |
| ENH-054-04 | Немає блокування старих клієнтів за версією: `v` блоба не перевіряється, Worker не отримує версію застосунку | огляд |
| ENH-054-04 | `retry_after` від Worker не обмежено: «спробуй через 999999999999 с» блокує чат | офлайн, `logs/security/ai-malformed-result.json` |
| QA-054-021 | HTTP 5xx показано як «немає зв’язку» | офлайн |
| QA-054-030 | Вихід з акаунта лишає на пристрої e-mail, нотатки AI і прогрес | огляд + офлайн |

## Негативні результати (перевірено, проблем немає)

- **Prototype pollution** через імпорт і злиття синхронізації: немає (офлайн).
- **Ін'єкція HTML і скриптів** у всіх перевірених точках: немає.
  - Що перевіряли: ключі сховища, ім'я учня, слова, помилки, пам'ять AI, а також мок-відповіді AI (reply, translation, explain, correction, answer, examples, memo).
  - Lexi екранує всі рядки і працює в shadow DOM.
  - Meta CSP блокує inline-обробники та inline-скрипти (`logs/security/xss-probe-result.json`, `csp-check-result.json`).
- **Зіпсовані відповіді AI** обробляються безпечно в 14 випадках: не JSON, HTML, неправильні типи, тіло 9 MB, `__proto__`, `<script>`.
- **Секрети:** лише публічні ідентифікатори — веб-ключ Firebase, ключ сайту reCAPTCHA, публічний VAPID, токен маяка Cloudflare. Приватних ключів у дереві та доступній історії немає.
- **Перше завантаження:** єдиний сторонній запит — маяк Cloudflare Web Analytics.
- **Голос і дані учня:**
  - ім'я учня лишається на пристрої і не надсилається в AI;
  - застосунок не записує аудіо: немає `getUserMedia` чи `MediaRecorder`, лише Web Speech API.
- `leren_ai_consent18` синхронізується між пристроями й відновлюється з резервної копії. Це задокументовано, проблемою не вважається.

## Не перевірено (BLOCKED / поза межами)

- **Поведінка production Firebase:**
  - чи ввімкнено enforcement App Check;
  - налаштування провайдерів Auth;
  - квота анонімних реєстрацій;
  - обмеження referrer для API-ключа;
  - скільки живе ID-токен після видалення.
  Вікно «воскресіння» оцінено за документованою семантикою токенів Firebase.
- **Production Worker:** реальні ліміти, зловживання поверненням квоти, стійкість моделі до prompt injection. Строк зберігання і вміст Cloudflare Workers Logs (чи є там IP або user agent).
- **Інші компоненти:**
  - збірка Android TWA / Google Play;
  - Telegram-бот (`deploy-tg-bot`);
  - розсилка нагадувань (`reminders.yml`, service account);
  - папки design-lab і proto.
- Історія git старша за поверхневий клон. Огляд залежностей на CVE (Firebase SDK 10.12.2 з gstatic).
- reviews.html і панель модерації — лише код (усюди `textContent`), без запуску.
