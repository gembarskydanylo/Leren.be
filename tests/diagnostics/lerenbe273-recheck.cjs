const {test} = require('node:test');
const assert = require('node:assert/strict');
const {fixture,finish,progress} = require('./recheck-fixture.cjs');

const lessons = ['comm:phrases:0','comm:phrases:5','comm:phrases:10','comm:phrases:15'];

test('two open tabs: worse replay cannot lower the best result or pay twice', async t => {
  const {tab} = await fixture(t);
  const a = await tab(), b = await tab(), id = lessons[0];
  assert.equal(await finish(a,id,5),25);
  assert.equal(await finish(b,id,2),0);
  await b.reload();
  const saved = await progress(b);
  t.diagnostic(JSON.stringify(saved));
  assert.equal(saved.xp,25);
  assert.equal(saved.rewards[id],5);
  assert.equal(saved.completed[id],5);
});

test('three open tabs: independently earned lessons survive a stale navigation write', async t => {
  const {tab} = await fixture(t);
  const a = await tab(), b = await tab(), c = await tab();
  await finish(a,lessons[0],5);
  await finish(b,lessons[1],3);
  const before = await progress(a);
  await c.evaluate(() => learningPath.start());
  await c.reload();
  const after = await progress(c);
  t.diagnostic(JSON.stringify({before,after}));
  const expected = {[lessons[0]]:5,[lessons[1]]:3};
  assert.equal(after.xp,40);
  assert.deepEqual(after.rewards,expected);
  assert.deepEqual(after.completed,expected);
});

test('two writers launched together: both completions and their XP survive reload', async t => {
  const {tab} = await fixture(t);
  const a = await tab(), b = await tab();
  await Promise.all([finish(a,lessons[0],5),finish(b,lessons[1],5)]);
  await a.reload();
  const saved = await progress(a);
  t.diagnostic(JSON.stringify(saved));
  const expected = {[lessons[0]]:5,[lessons[1]]:5};
  assert.deepEqual(saved,{xp:50,completed:expected,rewards:expected});
});

test('failed XP writes: retry after reload recovers one reward', async t => {
  const {tab} = await fixture(t), page = await tab();
  await page.evaluate(() => {
    const set = Storage.prototype.setItem;
    Storage.prototype.setItem = function(key,value) {
      if (['poly_score','leren_xp_v2'].includes(key)) throw new DOMException('quota','QuotaExceededError');
      return set.call(this,key,value);
    };
  });
  const id = lessons[0];
  await finish(page,id,5);
  const partial = await progress(page);
  await page.reload(); // original storage methods restored
  await finish(page,id,5);
  const retry = await progress(page);
  t.diagnostic(JSON.stringify({partial,retry}));
  assert.deepEqual(retry,{xp:25,completed:{[id]:5},rewards:{[id]:5}});
});

test('profile cannot acknowledge a rejected write as Saved', async t => {
  const {tab} = await fixture(t), page = await tab();
  await page.evaluate(() => {
    window.auditDenied = 0;
    const set = Storage.prototype.setItem;
    Storage.prototype.setItem = function(key,value) {
      if (key === 'leren_learner_name' || key === 'leren_profile_v1') {
        window.auditDenied++;
        throw new DOMException('quota','QuotaExceededError');
      }
      return set.call(this,key,value);
    };
    openProfile();
  });
  await page.locator('.td-profile input[type=text]').fill('Audit Learner');
  await page.locator('[data-action=save-profile]').click();
  const observed = await page.evaluate(() => ({
    denied:window.auditDenied, name:LerenGuided.name(localStorage).name,
    status:document.querySelector('.td-profile [role=status]')?.textContent
  }));
  t.diagnostic(JSON.stringify(observed));
  assert.ok(observed.denied > 0);
  assert.equal(observed.name,'');
  assert.doesNotMatch(observed.status || '',/^Saved$|^Збережено$/i);
});

for (const correct of [0,5]) test('conversation readiness after three lessons at '+correct+'/5', async t => {
  const {tab} = await fixture(t), page = await tab();
  for (const id of lessons.slice(0,3)) await finish(page,id,correct);
  await page.reload();
  const observed = await page.evaluate(id => ({
    coverage:learningPath.talkCoverage(id), ready:learningPath.talkReady(id),
    completed:learningPath.model.state.completed
  }),lessons[3]);
  t.diagnostic(JSON.stringify(observed));
  assert.deepEqual(observed.completed,Object.fromEntries(lessons.slice(0,3).map(id=>[id,correct])));
  assert.equal(observed.ready,observed.coverage>=0.7);
  if (!correct) assert.ok(!observed.ready,'0/5 in every lesson must not unlock the conversation');
  // Perfect scores may still leave vocabulary unseen in the fourth lesson.
});

for (const count of [12,13,15]) test('daily plan round-trips '+count+' steps, paid IDs and summary', async t => {
  const {tab} = await fixture(t), page = await tab();
  const expected = await page.evaluate(count => {
    const g = LerenGuided;
    const plan = g.plan({goal:30,pace:'intensive',practice:true});
    const state = g.start(localStorage,{steps:plan,course:'A1.1'});
    while (state.steps.length < count) {
      for (const step of state.steps.filter(s => !s.done)) {
        if (!g.complete(localStorage,state,step.id,{correct:1,total:1,gain:5})) throw Error('Completion rejected');
      }
      g.extend(localStorage,state,plan.slice(0,count-state.steps.length));
    }
    return {ids:state.steps.map(s=>s.id),paid:state.paid,summary:g.summary(state),round:state.round};
  },count);
  assert.equal(expected.ids.length,count);
  assert.equal(new Set(expected.ids).size,count);
  await page.reload();
  const actual = await page.evaluate(() => {
    const g = LerenGuided, s = g.today(localStorage);
    return s && {ids:s.steps.map(x=>x.id),paid:s.paid,summary:g.summary(s),round:s.round};
  });
  assert.ok(actual,'today() discarded '+count+' persisted steps');
  assert.deepEqual(actual,expected);
});


test('three open tabs retry the same full result: only one grant', async t => {
  const {tab} = await fixture(t);
  const a = await tab(), b = await tab(), c = await tab(), id = lessons[0];
  const gains = [await finish(a,id,5),await finish(b,id,5),await finish(c,id,5)];
  await c.reload();
  const saved = await progress(c);
  t.diagnostic(JSON.stringify({gains,saved}));
  assert.deepEqual(gains,[25,0,0]);
  assert.deepEqual(saved,{xp:25,completed:{[id]:5},rewards:{[id]:5}});
});

test('rejected daily completion: caller may retry until the paid marker is durable', async t => {
  const {tab} = await fixture(t), page = await tab();
  const observed = await page.evaluate(() => {
    const g = LerenGuided, steps = g.plan({goal:5,pace:'calm'});
    const s = g.start(localStorage,{steps,course:'A1.1'}), id = s.steps[0].id;
    const set = Storage.prototype.setItem;
    let denied = 0;
    Storage.prototype.setItem = function(key,value) {
      if (key === g.TODAY_KEY) { denied++; throw new DOMException('quota','QuotaExceededError'); }
      return set.call(this,key,value);
    };
    let first;
    try { first = g.complete(localStorage,s,id,{correct:1,total:1,gain:5}); }
    catch { first = false; }
    finally { Storage.prototype.setItem = set; }
    const durableBeforeRetry = g.today(localStorage).paid.includes(id);
    const retried = g.complete(localStorage,s,id,{correct:1,total:1,gain:5});
    return {denied,first,durableBeforeRetry,retried,paid:g.today(localStorage).paid};
  });
  t.diagnostic(JSON.stringify(observed));
  assert.ok(observed.denied > 0);
  assert.ok(!observed.first && !observed.durableBeforeRetry,'a rejected completion cannot acknowledge payment');
  assert.ok(observed.retried && observed.paid.length === 1,'retry must persist exactly one paid marker');
});
