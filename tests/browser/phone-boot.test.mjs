import assert from 'node:assert/strict';
import {test} from 'node:test';
import {chromium, webkit} from 'playwright';

const origin = process.env.PREVIEW_ORIGIN || 'http://127.0.0.1:3000';
const engine = process.env.BROWSER === 'webkit' ? webkit : chromium;

for (const width of [1440,393]) test(`iPhone welcomes once and wakes on scroll at ${width}px`, async t => {
  const browser = await engine.launch();
  t.after(()=>browser.close());
  const desktop = width > 767;
  const page = await browser.newPage({viewport:{width,height:desktop ? 900 : 852},reducedMotion:'no-preference'});
  page.setDefaultTimeout(12000);
  const errors = [];
  page.on('pageerror',error=>errors.push(error.message));
  const stage = page.locator('#projetos');
  const visit = async () => {
    await page.goto(origin+'/#sobre');
    await page.locator('.phone-boot[style]').waitFor({state:'attached'});
  };
  const move = async top => {
    await stage.evaluate((el,top)=>window.scrollTo({
      top:scrollY+el.getBoundingClientRect().top-innerHeight*top,behavior:'instant'
    }),top);
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  };
  async function opacity(selector) {
    return page.locator(selector).evaluate(el=>Number(getComputedStyle(el).opacity));
  }
  async function capture(name) {
    if (!process.env.BOOT_CAPTURES) return;
    if (name==='hello' || name==='apps') {
      await page.locator('.topbar').waitFor({state:'hidden'});
      if (name==='apps') await page.locator('.phone-instruction').waitFor({state:'hidden'});
    }
    await page.screenshot({path:`${process.env.BOOT_CAPTURES}/${width}-${name}.png`});
  }
  await visit();
  await move(desktop ? .3 : .45);
  if (desktop && await page.evaluate(()=>!!document.createElement('canvas').getContext('webgl2'))) {
    await page.locator('.phone-projected').waitFor();
  }
  assert.equal(await opacity('.phone-boot'),1);
  assert.equal(await opacity('.phone-apple'),0);
  await capture('off');
  const apple = desktop ? .12 : 0;
  const hello = desktop ? -1.54 : -.4;
  const home = desktop ? -2.25 : -.85;
  await move(apple);
  assert.ok(await opacity('.phone-apple')>.85);
  await capture('apple');
  await move(desktop ? -1.2 : -.14);
  const line = page.locator('.phone-hello path').last();
  await page.waitForFunction(()=>{
    const path = document.querySelector('.phone-hello g:last-child path');
    return parseFloat(getComputedStyle(path).strokeDasharray) >= .999;
  },null,{timeout:4000}).catch(async error=>{
    t.diagnostic(await line.evaluate(el=>el.outerHTML.slice(-360)));
    throw error;
  });
  assert.equal(await opacity('.phone-boot'),1);
  await move(apple);
  await move(desktop ? -1.2 : -.14);
  assert.ok(await line.evaluate(el=>parseFloat(getComputedStyle(el).strokeDasharray) >= .999));
  await move(hello);
  assert.equal(await opacity('.phone-hello'),1);
  assert.equal(await opacity('.phone-apple'),0);
  await capture('hello');
  await move(desktop ? -1.87 : -.62);
  const fade = await opacity('.phone-boot');
  assert.ok(fade>.25 && fade<.75, `expected partial fade, got ${fade}`);
  await move(home);
  assert.equal(await opacity('.phone-boot'),0);
  await capture('apps');
  await page.locator('[data-phone-app=flipp]').click();
  await page.locator('.flipp-case').waitFor();
  await page.keyboard.press('Escape');
  await page.locator('.phone-dialog[open]').waitFor({state:'hidden'});
  assert.equal(await opacity('.phone-boot'),0);
  await move(hello);
  assert.equal(await opacity('.phone-hello'),0);
  await page.reload();
  await page.locator('.phone-boot[style]').waitFor({state:'attached'});
  await move(apple);
  assert.equal(await opacity('.phone-apple'),0);
  await move(hello);
  assert.equal(await opacity('.phone-hello'),0);
  assert.equal(await opacity('.phone-boot'),1);
  await move(home);
  assert.equal(await opacity('.phone-boot'),0);
  assert.deepEqual(errors,[]);
});

test('a quick swipe after the logo counts only when the apps light up',async t=>{
  const browser = await engine.launch();
  t.after(()=>browser.close());
  const page = await browser.newPage({viewport:{width:393,height:852},reducedMotion:'no-preference'});
  page.setDefaultTimeout(8000);
  const stage = page.locator('#projetos');
  await page.goto(origin+'/#projetos');
  const logo = () => page.waitForFunction(()=>Number(getComputedStyle(document.querySelector('.phone-apple')).opacity)>.8);
  await logo();
  await page.reload();
  await logo();
  await stage.evaluate(el=>el.scrollIntoView({block:'end',behavior:'instant'}));
  await page.locator('#projetos[data-awake]').waitFor();
  await stage.evaluate(el=>el.scrollIntoView({block:'start',behavior:'instant'}));
  await page.locator('#projetos:not([data-awake])').waitFor();
  assert.equal(await page.locator('.phone-apple').evaluate(el=>getComputedStyle(el).opacity),'0');
});
