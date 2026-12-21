// TEST-060B: the learning-time counter (leren_minutes_v2, seconds per device and day) ticks every 5 s while a test runs, so «key
// unchanged» failed whenever an update took longer than a tick (also on main 301). It may only GROW, on the same devices and days,
// and by no more than the time that really passed; a lost, smaller or invented value is still a failure.
module.exports.minutesGrew = (before, after, elapsedMs) => {
 try {
  const a = JSON.parse(before), b = JSON.parse(after); if (a.v !== b.v) return false; let grown = 0;
  for (const [dev, days] of Object.entries(a.dev)) for (const [day, n] of Object.entries(days)) { const m = b.dev?.[dev]?.[day]; if (!(m >= n)) return false; grown += m - n }
  for (const [dev, days] of Object.entries(b.dev)) for (const [day, n] of Object.entries(days)) if (!(day in (a.dev[dev] || {}))) grown += n;
  return grown <= elapsedMs / 1000 + 6; // + one tick already running when the first copy was taken
 } catch { return false }
};
