# TEST-060 · Передача Codex (після 22.12.2026)

Нічого не злито в main і нічого не опубліковано. Production — 301. Твоя гілка `codex/301-study-art` (PR #105) **не змінювалась**.

## 1. Гілки й PR

| Гілка | PR | Основа | Що в ній |
|---|---|---|---|
| `claude/302-continue` | — (Draft не створено; можна взяти в #105) | твій #105 `68393a20` | виправлення 302 і тестів (див. 2) |
| `claude/seo-growth` | #106 (Draft) | main `3d5ed117` | 12 нових посібників, хаб, sitemap; лише статичні сторінки, без релізу |
| `claude/privacy-delete-guard` | #107 (Draft) | main `3d5ed117` | надгробок `deleted/{uid}` + Firestore Rules (QA-054-009 R2) |
| `claude/pwa-install-sitemap` | — | main `3d5ed117` | промпт встановлення PWA, `lastmod` у sitemap |
| `backup/test-060-*` | — | — | резервні точки до TEST-060: 302-continue, codex-302, seo-growth, main-301 |

## 2. Що змінено поверх #105 (`claude/302-continue`)
- **`9e5eb819`** — тести, що не встигли за кодом:
  - `companion`: заглушка DOM із `after()`;
  - `focused-home`: перевірку `releaseFirstVisit` перенесено на `announceRelease()`.
- **`5075ecc8`:**
  - `showUpdateBar` показує смугу для будь-якої іншої версії, тобто й під час відкату;
  - черга голосів LIFE має захисний таймер на випадок, коли пристрій не надсилає `onend`;
  - повідомлення «Що нового» на низьких екранах;
  - `aria-hidden` для декоративної сцени;
  - адаптовано `welcome-progress` і `life-quality`.
- **`8aaefe11`** — **першопричина `sw-partial-offline` у тестах:** `waitForFunction` не чекав на Promise. Додано `tests/lib/wait-async.cjs`, 23 очікування в 11 файлах і охоронець `wait-async-guard`. Деталі — `SERVICE-WORKER-ROOT-CAUSE.md`.
- **`a591f6d9`** — виправлення після незалежної самоперевірки:
  - повідомлення ставиться після `#learningPath`, бо всередині його видаляло перемальовування;
  - захисний таймер голосу рахує від `onstart` і чекає ще раз, поки голос говорить;
  - у `waitAsync` обмежено кожне виконання предиката;
  - охоронець розбирає аргумент за дужками;
  - нові тести: `release-notice-short-screen-302`, `life-tts-guard-302`, `sw-restart-during-update-browser`.
- Документи: `docs/qa/TEST-060/*`, `docs/qa/RELEASE-302-CONTINUE.md`.

## 3. Що перевірити тобі
1. **Повідомлення «Що нового».** Чи влаштовує розміщення на екранах до 700 px заввишки: одразу після блоку `#learningPath`, а не над «Сьогодні».
2. **Захисний таймер TTS у LIFE.** Оцінка ~75 мс на символ / швидкість + 1 с, відлік від `onstart`, одне повторне очікування, поки `speechSynthesis.speaking`. Варто перевірити на справжньому Android з повільним голосом.
3. **`showUpdateBar`** при `v === ""`: смуга з'являється без номера версії, як у 301. Рецензент пропонував приховувати її. Я лишив поведінку 301, бо після `controllerchange` новий воркер уже керує сторінкою.
4. **Порядок релізу 302:**
   - взяти `claude/302-continue` (або перенести коміти в #105);
   - потім на реліз 303 (або в 302, якщо ще не опубліковано) — `claude/pwa-install-sitemap` з rebase: `SHELL_INTEGRITY`, `?v=`, `app.js` (`SYNC_SKIP`);
   - клієнтську частину #107 (`fsTombstone`) — у той самий реліз.
5. **#107:** злиття в main **автоматично розгортає production-правила** (`deploy-firestore-rules.yml`). Узгодь момент із власником.
6. **Прогалини:**
   - тест-охоронець не бачить предикатів, переданих за іменем змінної;
   - емуляторний тест правил не запускається в CI (немає Java / firebase-tools).

## 4. Чого я не робив
- Не змінював production Worker, DNS, Firebase Rules, реальні документи Firestore.
- Не піднімав номер релізу для `claude/pwa-install-sitemap` і `claude/privacy-delete-guard`, тому там очікувано падають `asset-versions` і `sw-cache-name-unique`.
- Не перевіряв звук на слух і на фізичних пристроях.
