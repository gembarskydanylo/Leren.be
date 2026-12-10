# Карта архітектури

```mermaid
flowchart TD
 H[index.html] --> B[boot.js / LerenLazy]
 H --> A[app.js / DOM, стан та маршрути]
 B --> C[Курси EN і FR та їхній CSS]
 A --> D[Навчальний шлях NL і денний план]
 A --> C
 D --> M[LearningPath core / локальний прогрес]
 C --> M
 A --> X[XP / транзакція / Web Locks]
 M --> X
 A --> R[Повторення, словник, статистика]
 D --> S[Audio Manager]
 C --> S
 A --> S
 A --> L[Lexi engine і відкладений chat]
 L --> AI[AI Coach / Worker]
 A --> F[Обліковий запис і синхронізація]
 F --> J[Sync merge / резервна копія]
 J --> X
 H --> SW[Service Worker / Cache Storage]
 SW --> B
 SW --> C
```

| Вузол | Інші компоненти |
|---|---|
| Навчальні картки | course-curriculum, book-words, learning-path, focused-home, focus-lesson, home-v2, home-showcase, desktop-home |
| Денні рекомендації | guided, today, review, insights, rewards, companion |
| Оцінювання й курси | course-player, courses, exam, test-library, dialogues, lesson-conversation |
| Ігри, тренажери та історії | afval, clock, kamer, word-builder, game-gallery, learn-life, diphthongs |
| Образи | card-art, scenes, emoji, design-system |
| Діалоги | ai-coach, lexi, lesson-conversation |

Карта показує точки входу й залежності виконання, які впливають на висновки аудиту. Для lazy-скриптів потрібно зберігати порядок і сумісні версії URL у HTML, SW та registry.
