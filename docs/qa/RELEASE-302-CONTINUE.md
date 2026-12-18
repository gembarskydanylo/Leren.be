# Release 302 · continued by Claude while Codex is unavailable (until 22 Dec 2026)

Base: Codex's Draft PR #105 (`codex/301-study-art`, `68393a20`). This branch: `claude/302-continue` (on top of #105, Codex's branch untouched).
Nothing merged or published. Production is still 301.

## What #105 CI hid
CI stops at the first failing test (`companion`). A full local run of #105 found 10 FAIL; on this branch 1 FAIL remains.

| Test | Cause | What was done |
|---|---|---|
| `companion` | test DOM stub had no `Element.after()`; `courseMap` now puts level progress after the level tabs | stub keeps parents and supports `after()` (`9e5eb819`) |
| `focused-home` | `releaseFirstVisit` removed by the new release notice | same rule (denied storage, first visit loads, no notice) checked on `announceRelease()` (`9e5eb819`) |
| `migration-progress-288`, `rollback-279-278` | **bug**: `showUpdateBar` showed the bar only for a *higher* version; an emergency rollback (302 → 291) showed no bar | bar for any different version; same version (stale edge) still none (`5075ecc8`) |
| v3 `life-quality` | **bug**: the LIFE queue now waits for the device voice's `onend`; a phone that never sends it stops the dialogue for good | guard releases the queue after the line's estimated time (≤ 15 s); new test case with a silent device voice FAILs without the guard (`5075ecc8`) |
| `test050-guided-browser` | **UX**: on 320×640 the new «What's new» notice above Today pushed «Почати навчання» out of the first screen (653 > 562 px) | on phones ≤ 700 px tall the notice goes after the Today screen; still marked seen only when on screen (`5075ecc8`) |
| `text-gaps-browser` | Today scene picture `alt=""` without `aria-hidden` | `aria-hidden="true"` (decorative) (`5075ecc8`) |
| `welcome-progress` | pinned the exact 301 source of the stats bridge | checks the fields; minutes today counted as before (`5075ecc8`) |
| `life-audio-queue-302` | sandbox without timers (needed by the guard) | browser timers in the sandbox |
| `afval-browser` | flaky drag under full-run load | PASS 2/2 alone on #105 and on 301; not changed |
| `sw-partial-offline` | see below | **open** |

Full run on `5075ecc8`: `tests/*.cjs` 168 PASS / 1 FAIL (`sw-partial-offline`), `tests/v3/run.cjs` 41 PASS / 0 FAIL / 1 SKIP / 13 NOT RUN.

## Open: update after a failed first attempt keeps the old page (present in production 301)
`sw-partial-offline`: the first update attempt fails (one shell file 503), the retry installs and activates the new release and the
old cache is deleted, but the next reload still opens the **old** page; the old cache reappears.

Evidence (each a full run of the test, synthetic profiles, local server):
- 300 → 301: PASS. 301 → «301 with only the version raised»: **FAIL**. 300 → the same tree: PASS. ⇒ the defect is in the 301 worker.
- 302 → «302 with only the version raised» (this branch): **FAIL** ⇒ 302 keeps it; every later release would hit it too.
- Normal 301 → 302 upgrade with the update bar (no failed attempt): **PASS** (bar, one tap, 302, one cache, offline lesson).
- Removing 302's new `sw.js` parts (optional study art and audio, version message listener): still FAIL ⇒ not caused by #105.
- `clients.claim()` before deleting old caches: still FAIL.
- Bisect on the worker being upgraded *from*: removing `event.waitUntil(healCache())` from the pinned entry-page navigation
  (added in 301, «Pin the entry page… including runtime repairs») ⇒ **PASS**. Keeping the heal but skipping it while a newer
  worker installs / waits, or running it detached (no `waitUntil`) with a `caches.has` guard ⇒ still FAIL.

Impact: rare path (an edge serving one file as an error during an update check, then a retry); the learner sees the old page
once more, no data loss seen (XP and lessons unchanged in the test). Users already on 301 go through the 301 worker, which a
302 change cannot alter. To protect 302 → 303 and later, the heal on the entry-page navigation needs a fix; removing it changes
when optional art / audio holes get refilled (only on other pages), so it is a decision for Codex / the owner, not taken here.

## Not checked
Real device voices and recordings by ear, physical Samsung / iPhone, real installs. All checks here: Chromium headless, emulation.
