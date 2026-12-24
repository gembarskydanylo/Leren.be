// Scheduling regression: give the first screen a head start without serialising the rest of the app.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const tags = [...html.matchAll(/<(link|script)\b([^>]*)>/gi)].map(([tag, name, attrs]) => ({
  tag, name, ...Object.fromEntries([...attrs.matchAll(/([\w-]+)(?:="([^"]*)"|='([^']*)')?/g)]
    .map(([, key, a, b]) => [key, a ?? b ?? true]))
}));
const preloads = tags.filter(t => t.rel === 'preload');
const styles = tags.filter(t => t.rel === 'stylesheet' && !t.disabled);
const scripts = tags.filter(t => t.name === 'script' && t.src?.startsWith('./'));
const hints = preloads.filter(t => t.as === 'script');
const low = hints.filter(t => t.fetchpriority === 'low');
const start = hints.filter(t => !low.includes(t));
assert.deepEqual(start.map(t => t.href.split('?')[0]), ['./splash.js', './boot.js']);
assert(low.length > 0);
assert.deepEqual(hints.map(t => t.href).sort(), scripts.map(t => t.src).sort(), 'keep parallel discovery of every startup script');
assert.deepEqual(preloads.filter(t => t.as === 'style').map(t => t.href).sort(),
  styles.map(t => t.href).sort(), 'hint only active styles, never lazy styles');
for (const hint of preloads.filter(t => t.as === 'style' || start.includes(t))) {
  assert(tags.indexOf(hint) < tags.indexOf(low[0]), hint.href + ' should precede secondary requests');
}
const boot = scripts.find(t => t.src.startsWith('./boot.js?'));
assert(!boot.defer && !boot.async);
assert(html.indexOf('id="learningPath"') < html.indexOf(boot.tag));
assert(html.indexOf(boot.tag) < html.indexOf('class="seo-shell"'));
console.log('PASS: startup priority, ' + styles.length + ' active styles and ' + scripts.length + ' parallel scripts');
