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
7. Рішення власника потрібні для QA-054-004 і 005 (BLOCKED), а також UX-054-01, 03, 04, 05 (не змінено).

## Обмеження перевірки

Усе перевірено локально в Chromium/Playwright (емульований телефон 390×844 і десктоп), із синтетичними учнями. Lexi відповідав mock-даними, мікрофон був керованим SpeechRecognition. Реальних AI-запитів, реального мікрофона, фізичних пристроїв і production не використовувалось.
