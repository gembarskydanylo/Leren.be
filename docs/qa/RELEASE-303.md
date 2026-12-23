# Реліз 303 і SEO-посібники · 22.12.2026

**Production — 303.** Опубліковано з дозволу власника. Firestore Rules, Worker і DNS не змінювались.

## Коміти

| Що | PR | Коміт гілки, перевірений CI | Злиття в main | CI |
|---|---|---|---|---|
| 12 нових посібників | #106 | `b761d81e` | `934c8ad1` (10:21 UTC) | [зелений](https://github.com/gembarskydanylo/Leren.be/actions/runs/50903213985/job/157128742336) |
| Реліз 303 | #112 | `71ac5430` | **`a96550c84a7c8433945e8e7c77bf6ad6158002de`** (11:17 UTC) | [зелений](https://github.com/gembarskydanylo/Leren.be/actions/runs/51035739085/job/157571135912), 40 хв |

Дерево файлів злиття 303 тотожне тому, яке перевірив CI: `tests/*.cjs`, v3, перевірки запропонованого Worker (імітації, без розгортання) — усі success.

## Що змінилось у 303
- **Дефект 301 (T060-30):** новому відвідувачу онбординг відкривався поверх «Оберіть мову», а після «Пропустити й почати урок» екран мови повертався й закривав урок. Тепер `firstVisit()` чекає на вибір мови.
- **Файли застосунку:** `app.js`, `splash.js`, `index.html`, `sw.js`, `offline-shell.txt`. Кеш `leren-be-v303`, `app.js?v=303`, `splash.js?v=303`.
- **Номер:** 302 пропущено, бо його використовують відкриті #105, #108, #110 і #111.
- **Тести:** новий `first-visit-language-browser`; у `sw-partial-offline`, `migration-287-browser`, `rollback-279-278` виправлено очікування (T060-01, T060-27) без послаблення перевірок.

## Production smoke tests (lerenbe.com, синтетичні профілі)
Firebase, AI й аналітику під час перевірок заблоковано; реальні дані не читались і не змінювались.

| Перевірка | Результат |
|---|---|
| Новий відвідувач: uk, en, fr, ar × повний онбординг і «Пропустити» | 8 / 8: мова → онбординг цією мовою → перший урок; арабська справа наліво |
| Повторне відкриття нового відвідувача | 8 / 8: екран мови й онбординг не повертаються, урок на місці |
| Старий клієнт 301 → 303 (два окремі профілі, створені на живій 301 до релізу) | смуга «Оновити» → 303 одним натисканням |
| Збереження прогресу | 50 XP, 2 уроки, ім'я — збережено; з усіх ключів змінився лише `leren_release_seen` |
| Повторне нарахування XP | ті самі уроки ще по 2 рази → +0; після двох перезавантажень 50 XP |
| Змішування версій | лише кеш `leren-be-v303`; 1103 з 1104 файлів побайтно дорівнюють коміту релізу. `privacy.html` відрізняється тільки захистом email від Cloudflare (так само було в 301). Файлів `?v=302` і старих `app.js` / `splash.js` немає |
| Офлайн після оновлення | 303 відкривається, 50 XP, 2 уроки, урок запускається (перевірено на одному з двох профілів) |
| Firestore Rules / Worker | нових запусків розгортання немає: останні — 08.11 і 07.12 |
| 16 посібників, перевірено **після** релізу 303 | усі 200; 21 адреса sitemap; canonical; 22 внутрішні посилання; 68 макетів 320–1440 px без вад |

## Адреси для Google Search Console
Спершу надіслати `https://lerenbe.com/sitemap.xml`, потім запросити індексацію:

```
https://lerenbe.com/guides/niderlandska-dlia-roboty-v-belhii.html
https://lerenbe.com/guides/niderlandska-v-komuni.html
https://lerenbe.com/guides/niderlandska-u-likaria-i-v-aptetsi.html
https://lerenbe.com/guides/100-niderlandskykh-fraz.html
https://lerenbe.com/guides/pidhotovka-do-nt2-a1.html
https://lerenbe.com/guides/flamandska-chy-niderlandska.html
https://lerenbe.com/guides/niderlandska-dlia-poshuku-zhytla.html
https://lerenbe.com/guides/niderlandska-dlia-batkiv-shkoliariv.html
https://lerenbe.com/guides/kotra-hodyna-niderlandskoiu.html
https://lerenbe.com/guides/niderlandska-v-supermarketi.html
https://lerenbe.com/guides/niderlandska-dlia-budivnytstva-i-remontu.html
https://lerenbe.com/guides/niderlandska-dlia-vodiiv.html
https://lerenbe.com/guides/
```

## Залишкові ризики
- **Лише Chromium-емуляція.** Фізичний Android, iPhone і Safari не перевірялись.
- **Cloudflare тримав старий `sw.js` близько 10 хв** після публікації (до 11:27 UTC). В інших точках мережі старий файл може жити довше; тоді старі клієнти просто пізніше побачать «Оновити».
- **Посібники, текст 200 % на 320–390 px:** довгі слова в заголовках дають горизонтальну прокрутку. Виправлення — у #111.
- **Нідерландські фрази посібників** не вичитував носій мови.
- **Перший запуск на повільному 4G** — як і раніше ≈ 8 с до готовності. Прискорення — у #111.
- **Захист видаленого акаунта** (#107) не розгорнуто.

## Відкат
Скасувати злиття `a96550c8` і випустити як **новий, вищий** номер. Знижувати номер не можна: Service Worker його не прийме як нову версію. Дані учнів реліз не змінював. Резервна гілка попереднього main — `backup/test-060-main-301`.
