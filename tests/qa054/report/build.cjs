// TEST-054 report builder: BUG-REGISTER.json + coverage.cjs (+ soak / suite logs) → BUG-REGISTER.md, COVERAGE-MATRIX.csv,
// QA-DASHBOARD.html (one standalone file, data embedded, Ukrainian). Usage: node tests/qa054/report/build.cjs
'use strict';
const fs = require('fs'), path = require('path');
const D = path.resolve(__dirname, '../../../docs/qa/TEST-054');
const reg = JSON.parse(fs.readFileSync(path.join(D, 'BUG-REGISTER.json'), 'utf8'));
const cov = require('./coverage.cjs').map(r => r.slice());
let soak = null; try { soak = JSON.parse(fs.readFileSync(path.join(D, 'logs/soak.json'), 'utf8')) } catch (e) {}
for (const r of cov) if (r[3] === 'SOAK') { r[3] = soak ? ((soak.errors || []).filter(e => !(soak.harness_errors || []).includes(e)).length ? 'FAIL' : 'PASS') : 'NOT TESTED'; if (soak) r[1] += ` — ${soak.minutes} хв, ${soak.cards} карток, ${soak.screens} екранів, heap ${soak.first.heapMB}→${soak.last.heapMB} MB, слухачі ${soak.first.listeners}→${soak.last.listeners}` }
const FIX = [
 {phase: 'Хвиля 1 · A. Контент і дистрактори — Claude Code', items: ['QA-054-001', 'QA-054-002'], note: 'Дані карток, makeOptions / same() / gap-варіанти, book-words/data.js. Тест: qa054-distractors-browser. Далі в хвилі 2: 006, 007, 008, 019 + знахідки контенту.'},
 {phase: 'Хвиля 1 · B. Акаунт і синхронізація — Codex', items: ['QA-054-009'], note: 'Не створювати users/{uid} на 404 після відомої бази; вихід з акаунта на іншому пристрої. Rules / Cloud Function — окремо з погодженням власника. Далі: 026, 027, 028, 030.'},
 {phase: 'Хвиля 1 · C. Навчальний шлях і мови — Claude Code', items: ['QA-054-003'], note: 'Guard у learning-path render()/intro(). Хвиля 2 після рішення власника: 004, 005, 023; також 010, 013.'},
 {phase: 'Хвиля 1 · G. Приватність — Claude Code', items: ['QA-054-025'], note: 'privacy.html: reCAPTCHA / App Check, .json, голос Chrome → Google. Data safety у Play Console — власник.'},
 {phase: 'Хвиля 2 · E. Продуктивність першого відкриття — Codex', items: ['QA-054-031'], note: 'Статичний перший екран, WOFF2, ліниві course-curriculum / book-words / аудіо-маніфести. Бюджет 760 KB не послаблювати.'},
 {phase: 'Хвиля 2 · A/C/D — Claude Code', items: ['QA-054-004', 'QA-054-005', 'QA-054-006', 'QA-054-007', 'QA-054-008', 'QA-054-020', 'QA-054-021', 'QA-054-022'], note: 'Контент + перегенерація аудіо; рівні й «Мова, яку вчу» (рішення власника); Lexi-статуси й оцінка.'},
 {phase: 'Інфраструктура (окремий дозвіл) · G-infra — Codex', items: ['QA-054-024', 'QA-054-029'], note: 'Worker: повернення квоти; Cloudflare: HSTS, CSP, кеш ?v=. Production Worker без дозволу не змінювати.'},
 {phase: 'Хвиля 3 · F. UI, доступність, i18n — Codex', items: ['QA-054-011', 'QA-054-012', 'QA-054-014', 'QA-054-015', 'QA-054-016', 'QA-054-017', 'QA-054-018', 'QA-054-019', 'QA-054-023', 'QA-054-026', 'QA-054-027', 'QA-054-028', 'QA-054-030'], note: 'Полірування. Версії й sw.js змінює лише пакет R «Реліз». Повний план: TEST-055-PLAN.md.'},
];
// ---------- BUG-REGISTER.md
const esc = s => String(s == null ? '' : s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
let md = `# TEST-054 · Реєстр дефектів\n\nВерсія **${reg.meta.version}**, SHA \`${reg.meta.sha.slice(0, 8)}\` · ${reg.meta.date} (${reg.meta.timezone}) · ${reg.meta.production}\n\n` +
 `Статуси підтвердження: ${reg.meta.statuses}.\n\nДжерело правди — \`BUG-REGISTER.json\`; цей файл і дашборд згенеровано \`node tests/qa054/report/build.cjs\`.\n\n`;
const cnt = p => reg.bugs.filter(b => b.priority === p).length;
md += `| P0 | P1 | P2 | P3 | UX | Покращення |\n|---|---|---|---|---|---|\n| ${cnt('P0')} | ${cnt('P1')} | ${cnt('P2')} | ${cnt('P3')} | ${reg.ux.length} | ${reg.enhancements.length} |\n\n`;
md += `## Зведення\n\n| ID | P | Тип | Статус | Назва |\n|---|---|---|---|---|\n` + reg.bugs.map(b => `| ${b.id} | ${b.priority} | ${b.type} | ${b.status} | ${esc(b.title)} |`).join('\n') + '\n\n';
for (const b of reg.bugs) {
 md += `## ${b.id} · ${b.priority} · ${b.title}\n\n` +
  `- **Версія / SHA:** ${reg.meta.version} / \`${reg.meta.sha.slice(0, 8)}\` · **Статус:** ${b.status} · **Тип:** ${b.type} · **Область:** ${b.area}\n` +
  `- **Середовище:** ${b.environment} · **Браузер:** ${b.browser} · **Екран:** ${b.screen} · **Мова:** ${b.language}\n` +
  `- **Передумови:** ${b.preconditions}\n- **Кроки:**\n${b.steps.map((s, i) => `  ${i + 1}. ${s}`).join('\n')}\n` +
  `- **Очікувано:** ${b.expected}\n- **Фактично:** ${b.actual}\n- **Частота:** ${b.frequency}\n` +
  `- **Докази:** ${[...b.evidence, ...b.logs].map(e => '`' + e + '`').join(', ') || '—'}${b.trace ? ' · трасування `' + b.trace + '`' : ''}\n` +
  `- **Ймовірна причина:** ${b.cause}\n${b.priority_note ? '- **Пріоритет:** ' + b.priority_note + '\n' : ''}${b.note_unlock ? '- **Примітка:** ' + b.note_unlock + '\n' : ''}- **Як виправити:** ${b.fix}\n- **Регресійний тест:** ${b.regression_test}\n\n`;
}
md += `## UX-зауваження (не дефекти)\n\n| ID | Тип | Що | Пропозиція | Доказ |\n|---|---|---|---|---|\n` + reg.ux.map(u => `| ${u.id} | ${u.priority} | ${esc(u.title)} | ${esc(u.suggestion)} | ${esc(u.evidence)} |`).join('\n') + '\n\n';
md += `## Покращення\n\n| ID | Область | Що |\n|---|---|---|\n` + reg.enhancements.map(u => `| ${u.id} | ${u.area} | ${esc(u.title)} |`).join('\n') + '\n';
fs.writeFileSync(path.join(D, 'BUG-REGISTER.md'), md);
// ---------- COVERAGE-MATRIX.csv
const q = s => '"' + String(s).replace(/"/g, '""') + '"';
fs.writeFileSync(path.join(D, 'COVERAGE-MATRIX.csv'), 'dimension,item,where,status,bugs,evidence\n' + cov.map(r => r.map(q).join(',')).join('\n') + '\n');
// ---------- QA-DASHBOARD.html
const data = {meta: reg.meta, bugs: reg.bugs.map(b => ({id: b.id, p: b.priority, type: b.type, area: b.area, status: b.status, title: b.title, screen: b.screen, lang: b.language, browser: b.browser, steps: b.steps, expected: b.expected, actual: b.actual, freq: b.frequency, ev: [...b.evidence, ...b.logs, ...(b.trace ? [b.trace] : [])], fix: b.fix, test: b.regression_test})),
 ux: reg.ux, enh: reg.enhancements, cov: cov.map(([dim, item, where, status, bugs, ev]) => ({dim, item, where, status, bugs, ev})), fix: FIX};
const tpl = fs.readFileSync(path.join(__dirname, 'dashboard.tpl.html'), 'utf8');
fs.writeFileSync(path.join(D, 'QA-DASHBOARD.html'), tpl.replace('/*DATA*/null', JSON.stringify(data).replace(/</g, '\\u003c')));
console.log('built', reg.bugs.length, 'bugs,', cov.length, 'coverage rows, soak:', !!soak);
