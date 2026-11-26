const {test} = require('node:test');
const assert = require('node:assert/strict');
const {fixture,finish,progress} = require('./recheck-fixture.cjs');

const lesson = 'comm:phrases:0';
async function shell(page) {
  return page.evaluate(async () => {
    const files = [...document.querySelectorAll('script[src],link[rel=stylesheet]')]
      .map(el => el.src || el.href).filter(url => new URL(url).origin === location.origin);
    const missing = [];
    for (const file of files) if (!(await caches.match(file))) missing.push(new URL(file).pathname);
    const model = typeof learningPath !== 'undefined' && !!learningPath?.model;
    return {release:typeof RELEASE_VERSION === 'undefined' ? null : RELEASE_VERSION,
      keys:await caches.keys(),model,missing,files:files.length,
      next:model ? learningPath.model.recommended()?.id : null};
  });
}

for (const fault of [
  {file:'app.js',drop:true},
  {file:'modules/learning-path/core.js',drop:false},
  {file:'modules/learning-path/ui.js',drop:true}
]) test('offline reload after update fault: '+fault.file+' '+(fault.drop?'disconnect':'503'), async t => {
  const {context,mode,tab} = await fixture(t,{upgrade:true});
  const page = await tab();
  await page.waitForFunction(() => navigator.serviceWorker.controller,null,{timeout:90000});
  await finish(page,lesson,5);
  const before = await progress(page);
  assert.deepEqual(before,{xp:25,rewards:{[lesson]:5},completed:{[lesson]:5}});

  // Establish that the installed prior version already runs offline with the learner's data.
  mode.offline = true;
  await context.setOffline(true);
  await page.reload();
  const old = await shell(page);
  assert.equal(old.release,'264');
  assert.deepEqual(old.missing,[]);
  assert.ok(old.model && old.next && old.files > 0);
  assert.deepEqual(await progress(page),before);

  await context.setOffline(false);
  mode.offline = false;
  mode.previous = false;
  mode.fault = fault;
  await page.evaluate(async () => {
    const reg = await navigator.serviceWorker.getRegistration();
    window.auditUpdateStates = [];
    reg.addEventListener('updatefound',() => {
      const worker = reg.installing;
      const observe = () => window.auditUpdateStates.push(worker.state);
      observe();
      worker.addEventListener('statechange',observe);
    },{once:true});
    await reg.update();
  });
  await page.waitForFunction(() => window.auditUpdateStates?.some(state => ['redundant','activated'].includes(state)),null,{timeout:90000});
  const states = await page.evaluate(() => window.auditUpdateStates);
  assert.ok(mode.hits>0,'the installer must actually encounter the injected fault');

  mode.offline = true; // Also cut the server socket for SW-initiated requests.
  await context.setOffline(true);
  const errors = [];
  page.on('pageerror',err => errors.push(err.message));
  await page.reload();
  const after = await shell(page);
  const saved = await progress(page);
  const canStart = await page.evaluate(() => typeof learningPath !== 'undefined' && !!learningPath?.startFirst());
  t.diagnostic(JSON.stringify({fault,hits:mode.hits,states,old,after,saved,canStart,errors}));
  assert.deepEqual(saved,before,'XP, rewards and completed lessons survive offline reload');
  assert.ok(after.model && after.next && canStart,'the installed offline route must open a lesson');
  assert.deepEqual(after.missing,[],'all same-origin scripts and styles used by this page must be cached');
  assert.deepEqual(errors,[]);
});
