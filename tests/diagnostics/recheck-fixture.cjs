// Serve either audit target or pinned previous release on loopback only.
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const {execFileSync} = require('node:child_process');
const {chromium} = require('playwright');

const root = path.resolve(process.env.AUDIT_TARGET || path.join(__dirname, '../..'));
const previous = '1312d866fdc28c22302ca977c2845f79ef128d1f';
const mime = {html:'text/html', js:'text/javascript', mjs:'text/javascript', css:'text/css',
  json:'application/json', webmanifest:'application/manifest+json', svg:'image/svg+xml',
  webp:'image/webp', png:'image/png', woff2:'font/woff2', m4a:'audio/mp4'};
function git(...args) {
  return execFileSync('git', ['-C', root, ...args], {maxBuffer:32*1024*1024});
}

async function fixture(t, {upgrade = false} = {}) {
  const oldFiles = upgrade ? new Set(git('ls-tree','-rz','--name-only',previous).toString().split('\0')) : null;
  const oldContent = new Map();
  const mode = {previous:upgrade, offline:false, fault:null, hits:0};
  const server = http.createServer((req, res) => {
    const file = new URL(req.url, 'http://localhost').pathname.slice(1) || 'index.html';
    if (mode.offline) return req.socket.destroy();
    if (!mode.previous && file === mode.fault?.file) {
      mode.hits++;
      if (mode.fault.drop) return req.socket.destroy();
      res.writeHead(503); return res.end();
    }
    let data;
    if (mode.previous && oldFiles.has(file)) {
      if (!oldContent.has(file)) oldContent.set(file, git('cat-file','blob',previous+':'+file));
      data = oldContent.get(file);
    } else if (!mode.previous) {
      const p = path.resolve(root, file);
      if (p.startsWith(root+path.sep) && fs.statSync(p,{throwIfNoEntry:false})?.isFile()) data = fs.readFileSync(p);
    }
    if (!data) { res.writeHead(404); return res.end(); }
    res.writeHead(200, {'content-type':mime[path.extname(file).slice(1)] || 'application/octet-stream','cache-control':'no-store'});
    res.end(data);
  });
  await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
  t.after(() => new Promise(resolve => { server.close(resolve); server.closeAllConnections(); }));
  const base = 'http://localhost:'+server.address().port;
  const browser = await chromium.launch({args:['--no-proxy-server','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost']});
  t.after(() => browser.close());
  const context = await browser.newContext({serviceWorkers:upgrade?'allow':'block'});
  await context.route('**/*', route => new URL(route.request().url()).origin === base ? route.continue() : route.abort());
  await context.addInitScript(() => {
    if (localStorage.getItem('audit-seeded')) return;
    for (const [key,value] of Object.entries({poly_ui:'en',leren_welcome_seen:'true',leren_tour_done:'true',
      leren_onboarding_language_v1:'1',leren_level_asked:'1',leren_start_known_v1:'"zero"',
      leren_profile_v1:'{"v":1,"pace":"balanced","namePrompt":"done","source":"existing"}'})) localStorage.setItem(key,value);
    localStorage.setItem('audit-seeded','1');
  });
  async function tab() {
    const page = await context.newPage();
    await page.goto(base);
    await page.waitForFunction(() => typeof learningPath !== 'undefined' && learningPath?.model);
    return page;
  }
  return {context,mode,tab};
}

// Exercise the actual route stages and reward bridge with synthetic learner answers.
async function finish(page, lesson, correct) {
  return page.evaluate(({lesson,correct}) => {
    const model = learningPath.model;
    const entry = model.lesson(lesson);
    if (!entry || !model.begin(lesson)) throw Error('Cannot start fixture lesson '+lesson);
    for (let phase=0; phase<3; phase++) {
      for (const [i,id] of entry.ids.entries()) {
        if (!model.advance(id,i<correct)) throw Error('Fixture answer rejected');
      }
      if (phase<2 && !model.nextPhase()) throw Error('Fixture phase rejected');
    }
    const result = model.finish();
    if (!result || result.correct !== correct) throw Error('Unexpected fixture score');
    return recordPathResult(lesson,result.correct,result.total);
  },{lesson,correct});
}
async function progress(page) {
  return page.evaluate(() => ({
    xp:Number(localStorage.getItem('poly_score')),
    completed:JSON.parse(localStorage.getItem('leren_path_v1'))?.completed || {},
    rewards:JSON.parse(localStorage.getItem('leren_path_rewards_v1')) || {}
  }));
}
module.exports = {fixture,finish,progress,root};
