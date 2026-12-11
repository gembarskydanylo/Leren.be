# Передача TEST-056

Основа — main 57508f09347760bdde2b4bcabef1817db3d52dc7. Вихідні докази містить PR #98, коміт 70d2372f1526f051818c2fdb333c3504d6a9949b. Паралельний аудит Claude містить PR #99. Кандидат використовує номер 299. Повторно перевірити його доступність перед інтеграцією.

## Власність файлів

- Оболонка та кеш — sw.js, offline-shell.txt, tools/shell-integrity.cjs, версійні посилання index.html.
- Відновлення стилів — boot.js.
- Аудіо — modules/audio-manager/audio.js та межі зміни екрана, картки й курсу в app.js.
- Приватність — блоки syncPullNow та SYNC_SKIP в app.js.
- Перевірки — tests/test055a-infrastructure.cjs, tests/diagnostics/test-055a, тести SW, версій, синхронізації і міграцій у tests/.
- Навчальний контент та інтерфейс залишаються у зоні Claude. При конфлікті app.js об’єднувати окремі функції.

## Незалежна перевірка

1. У чистій копії отримати гілку PR і порівняти її SHA з перевіреним CI.
2. Після інтеграції будь-яких змін оболонки виконати `node tools/shell-integrity.cjs`. Переглянути diff згенерованих ресурсів та виконати `node tools/shell-integrity.cjs --check`.
3. Установити Chromium для Playwright. Виконати `node tests/test055a-infrastructure.cjs`, `node tests/sync-browser.cjs`, `node tests/upgrade-interrupted.cjs`, основний набір і `node tests/v3/run.cjs`.
4. На Samsung встановити кандидата з ізольованого HTTPS-стенда. Перервати оновлення, вимкнути мережу, закрити PWA, відкрити урок і перевірити XP. Повторити після відновлення мережі. Перевірити запис і TTS при зміні уроку та увімкненні мікрофона.
5. Перевірити серверне відкликання права запису окремо на емуляторі. Рішення про production приймати після TEST-056.
