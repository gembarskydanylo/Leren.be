// FIX-061C · the test helper tests/lib/minutes.cjs refuses every invented, lost or malformed time value (audit TEST-061B, 061C).
// Run: node tests/minutes-check.cjs
const assert = require('node:assert/strict'), {minutesGrew: g} = require('./lib/minutes.cjs');
const m = (dev, v = 2) => JSON.stringify({v, dev}), T = '2026-12-22', a = m({a: {[T]: 10}});
for (const [ok, after, ms, what] of [
 [true, a, 0, 'unchanged'], [true, m({a: {[T]: 15}}), 5000, 'one tick'], [true, m({a: {[T]: 12, '2026-12-23': 3}}), 5000, 'midnight passed'],
 [false, m({a: {[T]: 9}}), 1000, 'smaller'], [false, m({a: {[T]: 30}}), 1000, 'more than the real time'], [false, m({a: {[T]: 10}, b: {[T]: 1}}), 1000, 'a new device'],
 [false, m({a: {[T]: 100}, b: {other: -90}}), 1000, 'invented time hidden by a negative entry'], [false, m({a: {[T]: 100, '2026-12-23': -90}}), 1000, 'the same on the next day'],
 [false, m({a: {[T]: 11, '2027-01-05': 1}}), 5000, 'a day that cannot follow'], [false, m({a: {[T]: 11, '2026-12-21': 1}}), 5000, 'a new day in the past'], [false, m({a: {}}), 5000, 'a lost day'], [false, m({}), 5000, 'a lost device'],
 [false, m({a: {[T]: '12'}}), 5000, 'text'], [false, m({a: {[T]: null}}), 5000, 'null'], [false, m({a: {[T]: 12}}, 3), 5000, 'another format'], [false, 'x', 5000, 'damaged'], [false, null, 5000, 'missing']]) assert.equal(g(a, after, ms), ok, what);
console.log('PASS: time counter check — 3 kinds of real growth accepted, 14 wrong values refused');
