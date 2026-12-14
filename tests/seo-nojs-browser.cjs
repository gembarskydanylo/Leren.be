// TEST-056: the static summary must actually render when scripting is disabled.
const assert = require('node:assert/strict');
const {start} = require('./lib/local-app.cjs');

async function run() {
  const app = await start();
  try {
    const page = await app.browser.newPage({javaScriptEnabled: false, serviceWorkers: 'block'});
    await page.route('**/*', route => route.request().url().startsWith(app.base)
      ? route.continue() : route.abort());
    for (const width of [360, 1440]) {
      await page.setViewportSize({width, height: 800});
      await page.goto(app.base);
      const shell = page.locator('.seo-shell');
      assert(await shell.isVisible(), 'static summary is hidden at ' + width);
      assert(await shell.locator('a[href="./guides/"]').isVisible());
      assert(await shell.locator('a[href="./privacy.html"]').isVisible());
    }
    const active = await app.tab();
    assert.equal(await active.locator('.seo-shell').isVisible(), false);
    console.log('PASS: static summary and links visible without JS, interactive view with JS');
  } finally {
    await app.close();
  }
}
run().catch(error => { console.error(error); process.exitCode = 1 });
