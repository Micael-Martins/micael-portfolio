import assert from 'node:assert/strict';
import {test} from 'node:test';
import {chromium} from 'playwright';
const base=process.env.PREVIEW_ORIGIN || 'http://127.0.0.1:3005';
for(const reducedMotion of ['reduce','no-preference']) {
 test(`Moody opens from its icon and restores focus (${reducedMotion})`,async()=>{
  const browser=await chromium.launch();
  try {
   const page=await browser.newPage({viewport:{width:393,height:852},reducedMotion});
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto(base+'/previa?iphone=1#projetos');
   const icon=page.getByRole('link',{name:'Abrir Moody',exact:true});
   await icon.focus();await icon.press('Enter');
   await page.locator('.phone-dialog[data-project="moody"][data-phase="project"]').waitFor();
   assert.equal(new URL(page.url()).hash,'#app-moody');
   assert.match(await page.locator('.moody-intro').innerText(),/principal desenvolvedor de front-end/);
   assert.equal(await page.locator('.moody-case').evaluate(el=>el.scrollWidth<=el.clientWidth),true);
   await page.getByRole('button',{name:'Explore o projeto',exact:true}).click();
   await page.locator('.moody-work').scrollIntoViewIfNeeded();
   await page.keyboard.press('Escape');
   await page.locator('.phone-dialog[open]').waitFor({state:'hidden'});
   assert.equal(await icon.evaluate(el=>el===document.activeElement),true);
   await page.goForward();
   await page.locator('.moody-case').waitFor();
   await page.getByRole('button',{name:'Projetos',exact:true}).click();
   await page.locator('.phone-dialog[open]').waitFor({state:'hidden'});
   assert.deepEqual(errors,[]);
  } finally {await browser.close();}
 });
}
test('Moody uses English copy and assets and handles a resized deep link',async()=>{
 const browser=await chromium.launch();
 try {
  const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  await page.addInitScript(()=>sessionStorage.setItem('previa-orbe-v1','true'));
  await page.goto(base+'/previa?iphone=1');
  await page.getByRole('button',{name:'Switch to English',exact:true}).click();
  await page.evaluate(()=>{location.hash='app-moody';});
  await page.locator('.moody-case').waitFor();
  assert.match(await page.locator('.moody-meta').innerText(),/Made for macOS/);
  assert.match(await page.locator('.moody-lead').innerText(),/main front-end developer/);
  await page.locator('.moody-team').scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>[...document.querySelectorAll('.moody-case img')].every(img=>img.complete&&img.naturalWidth>0));
  assert.equal(await page.locator('.moody-case img').evaluateAll(images=>images.every(img=>img.complete&&img.naturalWidth>0&&img.src.includes('/moody/en-'))),true);
  await page.setViewportSize({width:715,height:393});
  assert.equal(await page.locator('.moody-case').evaluate(el=>el.scrollWidth<=el.clientWidth),true);
  await page.getByRole('button',{name:'Projects',exact:true}).click();
  await page.locator('.phone-dialog[open]').waitFor({state:'hidden'});
  assert.equal(new URL(page.url()).hash,'#projetos');
 } finally {await browser.close();}
});
