// TEST-054 report builder: BUG-REGISTER.json + coverage.cjs (+ soak / suite logs) → BUG-REGISTER.md, COVERAGE-MATRIX.csv,
// QA-DASHBOARD.html (one standalone file, data embedded, Ukrainian). Usage: node tests/qa054/report/build.cjs
'use strict';
const fs = require('fs'), path = require('path');
const D = path.resolve(__dirname, '../../../docs/qa/TEST-054');
const reg = JSON.parse(fs.readFileSync(path.join(D, 'BUG-REGISTER.json'), 'utf8'));
const cov = require('./coverage.cjs').map(r => r.slice());
let soak = null; try { soak = JSON.parse(fs.readFileSync(path.join(D, 'logs/soak.json'), 'utf8')) } catch (e) {}
for (const r of cov) if (r[3] === 'SOAK') { r[3] = soak ? (soak.errors.length ? 'FAIL' : 'PASS') : 'NOT TESTED'; if (soak) r[1] += ` — ${soak.minutes} хв, ${soak.cards} карток, ${soak.screens} екранів, heap ${soak.first.heapMB}→${soak.last.heapMB} MB, слухачі ${soak.first.listeners}→${soak.last.listeners}` }
const FIX = [
 {phase: 'Фаза 1 — до публікації в Google Play (блокери)', items: ['QA-054-001', 'QA-054-002', 'QA-054-003', 'QA-054-025', 'QA-054-009'], note: 'Дані (grp, =id-зв’язки синонімів), guard у learning-path, розділ у privacy.html, захист від «воскресіння» акаунта. Регресійні тести tests/qa054/regression/* мають стати зеленими.'},
 {phase: 'Фаза 2 — разом із фазою 1, якщо є час, або наступний реліз', items: ['QA-054-004', 'QA-054-005', 'QA-054-006', 'QA-054-007', 'QA-054-008', 'QA-054-024'], note: 'UX-рішення власника щодо вкладок рівнів і «Мова, яку вчу»; контентні виправлення + перегенерація аудіо; квота Worker.'},
 {phase: 'Фаза 3 — полірування', items: reg.bugs.filter(b => b.priority === 'P3').map(b => b.id), note: 'Візуал 320 px, картинки без заміни, офлайн-емодзі, доступність, Lexi-статуси, i18n, безпека P3.'},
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
  `- **Ймовірна причина:** ${b.cause}\n- **Як виправити:** ${b.fix}\n- **Регресійний тест:** ${b.regression_test}\n\n`;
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
