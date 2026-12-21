# TEST-060 · Регресійна перевірка

**Умови:** локально, Chromium headless (Playwright 1.63), синтетичні профілі, локальний сервер. Мережа поза localhost заблокована, Firebase і AI — лише заглушки та емулятор. Production, реальні документи Firestore і платні AI не використовувались.

## 1. Service Worker: проблемний сценарій (`sw-partial-offline`)

| Перехід | Прогонів поспіль | PASS | Час |
|---|---|---|---|
| 301 → 302 (`claude/302-continue` `8aaefe11`) | 30 | **30** | 32–41 с, середнє 34 с |
| 302 → 303 (`a591f6d9` + лише підняття номера, локальна копія) | 30 | **30** | 37–41 с |

Кожен прогін містить 3 випадки: 503 на `learning-path/core.js`, `today/ui.js`, `focus-lesson/style.css`. До виправлення тестів — 0 PASS на 301 → 302 і 302 → 303. Першопричина — `SERVICE-WORKER-ROOT-CAUSE.md`.

## 2. Повний набір на `claude/302-continue` (`b31e61fd`)
- **`tests/*.cjs`: 171 PASS / 1 FAIL з 172.**
  - `test051-prototype-browser` (прототип TEST-051) один раз не знайшов варіант «goedenacht» за 30 с; повторний запуск — PASS. Це нестабільний тест, а не регресія (T060-17).
- **`tests/v3/run.cjs`: 41 PASS, 0 FAIL**, 1 SKIP (`mobile-matrix-264`), 13 NOT RUN (тести лише для Leren.be-test, причини в `run.cjs`).
- Сюди входять нові тести TEST-060:
  - `wait-async-guard`, `sw-restart-during-update-browser`, `release-notice-short-screen-302`, `life-tts-guard-302`;
  - адаптовані `companion`, `focused-home`, `welcome-progress`, `life-audio-queue-302`;
  - v3 `life-quality` з новим випадком «тихий голос».

## 3. Блоки з брифу

| Блок | Перевірка | Результат |
|---|---|---|
| Міграції зі старих версій | `migration-287-browser`, `migration-progress-288` (279 / 284 → 302, відкат на 291), `upgrade-3-0`, `rollback-279-278` — тепер зі справжніми очікуваннями | PASS |
| Збереження прогресу й XP | **2040 синтетичних операцій** (`tests/diagnostics/test-060/progress-ops.cjs`): 584 XP без ключа, 145 нових ключів і 102 повторних (не платять удруге), 125 нових і 460 повторних уроків, 166 повторень, 183 зміни рівня, 125 перезавантажень, 150 одночасних записів із двох вкладок | **PASS**: після кожної операції реєстр = `poly_score`, бали не зменшуються, завершені уроки не губляться, урок оплачено рівно 5 × найкращий результат; підсумок 8255 XP, 60 уроків, після перезавантаження без змін |
| Синхронізація | `sync-browser`, `sync-safety`, `sync-v174` | PASS |
| Кілька вкладок | `multitab-browser`, `two-tabs-keyless-xp-browser`, `two-tabs-today-steps-browser`, `xp-multitab-stress-browser`, `today-plan-multitab-browser` | PASS |
| Офлайн-запуск | `sw-partial-offline` (30 + 30), `lazy-loading-browser`, `topic-art-offline-browser`, `test050-focus-browser` | PASS |
| Перерване оновлення | `upgrade-interrupted`, новий `sw-restart-during-update-browser` (браузер закрито посеред встановлення після 883 файлів) | PASS |
| Аудіо | `audio-manager`, `audio-recovery-302`, `pronunciation`, `test053-auto-speech-browser`, `life-audio-queue-302`, `life-tts-guard-302`, v3 `life-quality` | PASS |
| Lexi | `qa055b-lexi-browser`, `lexi-ui-fixes`, `ai-*`, v3 `lexi-*` (у межах набору v3) | PASS (mock-відповіді Worker, без реального AI) |
| Мобільний інтерфейс | `test050-guided-browser` (4 мови × 320 / 360 / 390 / 412 / 430), `ui-audit-browser`, `listen-step-browser`, `release-notice-short-screen-302` | PASS |
| Приватність | `qa055b-privacy`, `sync-*`; емулятор Firestore для PR #107 — `PRIVACY-REPORT.md` | PASS |
| Регресії TEST-055B | 11 тестів `qa055b-*` на main 301 і на 302 | PASS |

## 4. Інші гілки

| Гілка | Тести | Очікуваний FAIL |
|---|---|---|
| `claude/seo-growth` (#106) | `seo`, `seo-pages`, `seo-guides`, `seo-gsc-exclusions`, `guides-browser` (16 посібників × 4 ширини × з JS і без), `release-scope`, `asset-versions`, `sw-cache-name-unique`, `csp-browser` — PASS | — |
| `claude/privacy-delete-guard` (#107) | емулятор `firestore-delete-guard` PASS (на правилах main — FAIL), `firestore-a11-emulator-browser`, `sync-*`, `reviews-filter` — PASS | `asset-versions`, `sw-cache-name-unique` (зміна `app.js` потребує релізу) |
| `claude/pwa-install-sitemap` | `pwa-install-browser` (10 сценаріїв), `sitemap-lastmod`, `seo*`, `csp-browser`, `sw-install`, `first-lesson`, `ui-audit-browser` — PASS | `asset-versions`, `sw-cache-name-unique` (основа 301, потрібен rebase на реліз) |
| `claude/perf-woff2` | `sw-install`, `csp-browser`, `asset-versions`, `sw-cache-name-unique`, `first-lesson`, `ui-audit-browser`, `lazy-loading-browser`, `test050-guided-browser` — PASS | — |

## 5. Чи послаблено тести
Незалежна самоперевірка (окремий агент) знайшла одне незначне послаблення: `welcome-progress` перестав перевіряти, під яким полем (`min:`) зберігаються хвилини. Перевірку повернено (`min:LerenInsights.minutesOn(...)` плюс `week`).

Решта змін:
- **посилюють тести:** 23 очікування, що нічого не чекали, тепер справді чекають; дві перевірки «… && controller» тепер перевіряють і кеш;
- **або адаптують їх до нового коду** без зменшення перевірок.

Зміни кількостей:
- `sw-install`: +1 і +2 файли;
- посібники: 4 → 16;

обидві пов'язані з доданими файлами.

## 6. CI
CI запускає `tests/*.cjs` і зупиняється на першому падінні.
- **`claude/302-continue`:** Draft PR не створено, CI для гілки не запускався.
- **#106 і #107:** CI запускається на PR.
- **#107:** очікується червоний на `asset-versions`, бо змінено `app.js` без релізу.
