# TEST-054 — security / privacy probes (offline)

Ці скрипти відтворюють знахідки з `docs/qa/TEST-054/SECURITY-PRIVACY-AUDIT.md`. Вони працюють лише з локальною копією коду.

Що вони роблять і чого не роблять:
- Усі запити не на localhost перериваються (`route.abort`).
- Firestore і AI — моки.
- Production, справжній Worker і реальні документи Firestore не використовуються.

Запуск з кореня репозиторію:

```bash
python3 -m http.server 8754 --bind 127.0.0.1 &   # probe1, xss, backup, typeconf, xp-overflow, malformed-ai, csp-check
mkdir -p tests/qa054/security/out
node tests/qa054/security/xss-probe.cjs           # результати й скриншоти → tests/qa054/security/out (або $EV)
```

`resurrect.cjs` сам віддає `https://lerenbe.com` з локальної копії через `route.fulfill` і мокає `firestore.googleapis.com` (QA-054-009).

Результати аудиту (JSON) лежать у `docs/qa/TEST-054/logs/security/`.
