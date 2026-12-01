# app.js · notes moved out of the render-blocking script

Long explanatory comments moved here in release 279 to keep the first-screen budget (tests/v3/suite/perf-budget.cjs, 760 KB gzip). Each section starts with the comment line that stays in `app.js`.

## Device speech. Chrome can hang: after a blocked call (speech before the first tap → "not-allowed") o

```js
// Device speech. Chrome can hang: after a blocked call (speech before the first tap → "not-allowed") or a cancel()
// it may stay "speaking" forever and never start anything again. So: never speak before the first tap, give cancel()
// a moment, keep the utterances referenced (Chrome drops events of collected ones), and if nothing starts within
// 2.5 s reset the queue and retry once with the default voice; if that fails too, tell the learner how to fix it.
```

## AI CHAT with {N} (hidden until AI_ENDPOINT is set; server: tools/ai-worker.js)

```js
// ========== AI CHAT with {N} (hidden until AI_ENDPOINT is set; server: tools/ai-worker.js) ==========
// For local testing of tools/ai-worker.js: localStorage.leren_ai_endpoint="http://localhost:8787" (works on localhost only).
// TEST-031 · Lexi (app/modules/lexi/engine.js) is the one AI tutor: every AI request below goes through LerenLexi, which
// adds the identity, the minimal learning context and the scenario, and keeps the beta snapshot off the production AI
// (prodServices(): lerenbe.com without the leren-env=beta marker). A local endpoint works on localhost only (tests).
```

## Opens Lexi from anywhere (UI contract): scenario free | grammar | roleplay | lesson | speaking; ctx:

```js
// Opens Lexi from anywhere (UI contract): scenario free | grammar | roleplay | lesson | speaking; ctx: {topic, lesson, question, answer, scene, send}.
// TEST-032: this is the chat designed in TEST-030 (modules/lexi/chat.js, generated from design-lab/test-030/lexi by
// tools/lexi-ui-port.cjs), loaded on first use and shown full screen over the app in a shadow root (its styles cannot
// touch the app, the app's cannot touch it). It talks only to LerenLexi; XP, the mistakes list and notes keep the rules
// of the old chat. The A1.1 speaking exam and the exam writing check keep their own screens (aiStartExam / askStartExam).
```

## OTHER LANGUAGES: English (and later French/German) lessons and exams feed the shared progress

```js
// ========== OTHER LANGUAGES: English (and later French/German) lessons and exams feed the shared progress ==========
// Same rules as the Dutch route: points only for answers above the learner's own best in that lesson (+5 each) or in
// that exam skill (+10 each, like Toets), recorded in the course's own rewards key (leren_path_rewards_v1@en) and
// granted with a record key (p@en:…, x@en:…) so two devices never count the same lesson twice (sync keeps the
// maximum per record key). Minutes, the daily goal and the streak count by themselves: the course player opens on top
// of the route screen, which is a learning screen. The Dutch rewards key and the Dutch route are never touched.
```

## TEXT GAPS: no glued words when the page is read as plain text

```js
// ========== TEXT GAPS: no glued words when the page is read as plain text ==========
// Labels and hints, numbers and units, titles and counters are separate elements that the layout keeps apart (flex/grid
// gaps, separate lines). Their markup has no space between them, so copy & paste, reader modes, search snippets, some
// screen readers and text audits read them glued together: "0балів", "Автоозвученняслово", "(скоро)Вивчено", "ui1 / 3".
// One ordinary space is added between such neighbours — only where the layout ignores it (a flex or grid parent, or two
// block-level neighbours), so nothing moves on screen. It runs on the whole page and on everything the app renders later.
```
