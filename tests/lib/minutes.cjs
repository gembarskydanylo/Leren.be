// TEST-060B / FIX-061C: the learning-time counter (leren_minutes_v2, seconds per device and day) ticks every 5 s while a test runs, so
// «key unchanged» failed whenever an update took longer than a tick (also on main 301). It may only GROW, on the same devices, and by
// no more than the time that really passed. Every single value is checked: a lost, smaller, negative or non-numeric value, a new device,
// or a new day that is not the day right after the last one is a failure (a negative new entry can no longer hide an invented one).
const good = n => typeof n === 'number' && Number.isFinite(n) && n >= 0, nextDay = d => new Date(Date.parse(d + 'T00:00:00Z') + 864e5).toISOString().slice(0, 10);
module.exports.minutesGrew = (before, after, elapsedMs) => {
 try {
  const a = JSON.parse(before), b = JSON.parse(after); if (a.v !== b.v || !a.dev || !b.dev) return false; let grown = 0;
  const same = (x, y) => JSON.stringify(Object.keys(x).sort()) === JSON.stringify(Object.keys(y).sort());
  if (!same(a.dev, b.dev)) return false;
  for (const [dev, days] of Object.entries(b.dev)) { const old = a.dev[dev], last = Object.keys(old).sort().at(-1);
   for (const d of Object.keys(old)) if (!(d in days)) return false;
   for (const [d, n] of Object.entries(days)) { const was = d in old ? old[d] : 0; if (!good(n) || !good(was) || n < was) return false; if (!(d in old) && d !== nextDay(last)) return false; grown += n - was } }
  return grown <= elapsedMs / 1000 + 6; // + one tick already running when the first copy was taken
 } catch { return false }
};
// A damaged counter (not a {v, dev} object, so there is no time in it to lose) may be replaced by a correct new one that starts from zero:
// one device, only today (or the day midnight just passed from), no more time than really passed. Any readable counter must use minutesGrew.
module.exports.minutesHealed = (before, after, elapsedMs) => {
 try { const a = JSON.parse(before); if (a && typeof a === 'object') return false } catch {}
 try {
  const b = JSON.parse(after), devs = Object.values(b.dev), days = Object.entries(devs[0]), iso = t => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') }, now = Date.now(), ok = [iso(now), iso(now - elapsedMs - 6000)];
  return b.v === 2 && devs.length === 1 && days.length > 0 && days.every(([d, n]) => good(n) && ok.includes(d)) && days.reduce((t, [, n]) => t + n, 0) <= elapsedMs / 1000 + 6;
 } catch { return false }
};
